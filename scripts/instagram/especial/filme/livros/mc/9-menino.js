// inclui: ../../roteiros/mc-1-14-20.js
const Q = (f, v, t, d, o = {}) => ({ f, ref: `Mc 9,${v}`, t, d, ...o });
const RAPAZ = { tunica: "#8fc0c6", manto: "#e0a85a", faixa: "#4f7f8a", pele: 1, cabelo: "#4a2c16" };
const PAI = { tunica: "#b08a68", manto: "#5f7f74", faixa: "#4a3526", pele: 1, cabelo: "#54402f" };
const rapaz = (x, y, s, t, o = {}) => P("homem2", x, y, s * 0.8, t, { k: 3, ...o, roupa: RAPAZ });
const pai = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 7, ...o, roupa: PAI });
const joao = (x, y, s, t, o = {}) => P("evangelista", x, y, s, t, { k: 6, ...o, roupa: JOVEM });
const escriba = (x, y, s, t, o = {}) => P("fariseu", x, y, s, t, { k: 5, ...o, roupa: { tunica: "#e8dcc0", manto: "#8a5a4a", faixa: "#8a5a4a", cabelo: "#d9d5cc" } });
// u = 0 deitado de lado, u = 1 em pé
const erguido = (x, y, s, t, u, o = {}) => g(x, y, s * 0.8, `<ellipse rx="${n1(lerp(170, 78, u))}" ry="14" fill="#000" opacity=".18"/><g transform="translate(${n1(110 * (1 - u))} ${n1(-62 * (1 - u))}) rotate(${n1(-90 * (1 - u))})">${boneco({ tipo: "homem2", pose: "parado", k: 3, ...o, voa: 1, roupa: RAPAZ }, t)}</g>`);
const VARIOS = ["mulher", "homem2", "idoso", "mulher2", "menina", "homem", "idosa", "menino2"];
const povo = (t, xs, y, s, o = () => ({})) => multidao(t, xs, y, s, VARIOS, o);
const chao = (cor = "#efd9a0") => `<path d="M-900 1130 Q200 1090 1000 1130 T2400 1110 V1262 Q1500 1240 700 1272 T-900 1280Z" fill="${cor}"/>`;
const folhas = (t, n = 10) => vezes(n, (i) => { const u = (t * (0.5 + sem(i) * 0.4) + i / n) % 1; return g(lerp(1650, -560, u), 340 + sem(i + 4) * 800 + S(t * 5 + i) * 60, 1, `<path d="M-24 0 Q0 -22 24 0 Q0 20 -24 0Z" fill="${i % 2 ? "#8fae52" : "#c98f4a"}"/>`, t * 300 + i * 40); });
const maoGrande = (cor, pele, dedos = 1) => `<path d="M-620 70 L-70 6" stroke="${cor}" stroke-width="150" stroke-linecap="round"/><path d="M-90 8 L-10 0" stroke="${pele}" stroke-width="86" stroke-linecap="round"/><ellipse rx="66" ry="54" fill="${pele}"/>${dedos ? `<path d="M20 -34 H104 M28 -8 H120 M26 18 H112 M14 42 H86" stroke="${pele}" stroke-width="27" stroke-linecap="round"/><path d="M40 -21 H96 M44 5 H104 M40 30 H92" stroke="#000" stroke-opacity=".12" stroke-width="4" stroke-linecap="round"/>` : ""}`;
const macieira = `<circle r="24" fill="#d9483a"/><path d="M0 -22 Q4 -36 14 -40" stroke="#5a3a1e" stroke-width="5" fill="none"/><circle cx="-8" cy="-8" r="6" fill="#fff" opacity=".5"/>`;
const planta = (t, u) => `<path d="M-46 0 L-36 84 H36 L46 0Z" fill="#c9663f"/><rect x="-54" y="-14" width="108" height="24" rx="10" fill="#a8502f"/><path d="M0 -10 Q${n1(8 + 30 * u)} -90 ${n1(70 * u + S(t * 2) * 4)} ${n1(-190 + 90 * u)}" stroke="${u > 0.5 ? "#9a8a4a" : "#4f9a55"}" stroke-width="10" fill="none" stroke-linecap="round"/>${[[-50, -70], [50, -100], [-44, -140]].map(([x, y], i) => `<path transform="translate(${n1(10 + 20 * u)} ${n1(y + 60 * u)}) rotate(${n1(x > 0 ? 20 + 60 * u : 160 - 60 * u)})" d="M0 0 Q30 -26 64 0 Q30 22 0 0Z" fill="${u > 0.5 ? "#b09a52" : "#5fae5a"}"/>`).join("")}${g(70 * u, -196 + 100 * u, 1 - 0.35 * u, `${vezes(6, (i) => `<ellipse cy="-20" rx="12" ry="19" fill="${u > 0.5 ? "#c9a58a" : "#ff9bb0"}" transform="rotate(${i * 60})"/>`)}<circle r="12" fill="${OURO}"/>`, 130 * u)}`;
const escuro = (o = 0.4) => multiplica("#4a4574", o);

const planos = [
  Q(1, 14, "Quando voltaram para junto dos discípulos,", (t, d) => {
    const x = 330 + 170 * t, c = [x + 170, 790, 1.02];
    return colinas(c, t) + cam(c, chao() + P("jesus", x + 190, 1205, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + P("pedro", x - 20, 1230, 2, t, { anda: "anda", cara: "riso", olhar: 0.7, k: 2 }) + joao(x - 200, 1195, 1.9, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + P("tiago", x - 370, 1230, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.7, k: 4 })) + bando(200 + t * 180, 400, t, 5, "#fff");
  }, { som: [[0.1, "passos"], [1.2, "passos"]] }),
  Q(1, 14, "Jesus viu ao redor deles uma grande multidão,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.5], [d, 540, 770, 0.98]]);
    return aldeia(c, t) + cam(c, povo(t, [-430, -270, -110, 50, 210, 370, 530, 690, 850, 1010, 1170, 1330, 1490], 1060, 1.5, (i) => ({ dir: i % 2 ? -1 : 1, pose: ["prega", "maos", "aponta", "peito"][i % 4], fala: i % 3 ? 0 : 1, cara: i % 2 ? "surpresa" : "feliz", olhar: S(t * 3 + i) * 0.8 })) + povo(t, [-350, -190, -30, 130, 290, 780, 940, 1100, 1260, 1420], 1200, 1.7, (i) => ({ dir: i % 2 ? 1 : -1, pose: ["peito", "procura", "maos"][i % 3], cara: i % 3 ? "feliz" : "surpresa", olhar: S(t * 3 + i * 2) * 0.8, k: i * 2.3 + 4 })) + P("jesus", 540, 1240, 2.3, t, { pose: [[0, "parado"], [d * 0.6, "peito"]], cara: "serio", olhar: [[0, -0.7], [d * 0.5, 0.7], [d, 0]] }));
  }, { tr: "desliza", som: [[0.3, "vento"]] }),
  Q(1, 14, "e os escribas discutindo com eles.", (t, d) => {
    const q = Math.floor(t / 0.55) % 2, c = [540, 790, lerp(1.05, 1.16, t / d)];
    return aldeia(c, t) + cam(c, P("fariseu", 130, 1190, 2.1, t, { pose: q ? "aponta" : "maos", fala: q, cara: "serio", olhar: 0.8 }) + escriba(330, 1225, 2.1, t, { pose: q ? "apontaAlto" : "prega", fala: q, cara: "serio", olhar: 0.8 }) + P("andre", 790, 1225, 2.1, t, { dir: -1, pose: q ? "nega" : "prega", fala: 1 - q, cara: "surpresa", olhar: 0.8 }) + P("homem2", 990, 1190, 2.05, t, { dir: -1, pose: q ? "cobre" : "aponta", fala: 1 - q, cara: "serio", olhar: 0.8, roupa: { barba: 1 } }) + g(560, 1250, [q ? -1.3 : 1.3, 1.3], ovelha(t)));
  }, { som: [[0.2, "batida"], [1.1, "risada"]] }),
  Q(2, 15, "Logo que viu Jesus, todo o povo", (t, d) => {
    const c = chaves(t, [[0, 330, 800, 1.2], [d, 540, 780, 1]]), v = (i) => t > 0.55 + i * 0.12;
    return aldeia(c, t) + cam(c, povo(t, [-330, -150, 40, 230, 430, 620], 1090, 1.7, (i) => ({ dir: v(6 - i) ? 1 : -1, pose: v(6 - i) ? "procura" : "maos", cara: v(6 - i) ? "surpresa" : "feliz", olhar: 0.8 })) + P("menina2", 380, 1230, 2.3, t, { pose: [[0, "parado"], [0.25, "aponta"]], fala: [[0, 0], [0.3, 2]], cara: "riso", olhar: 0.8, cima: 0.2 }) + clarao(960, 860, 460, 0.8) + P("jesus", lerp(1240, 940, sai(t / d)), 1215, 2.2, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.3, "passos"]] }),
  Q(2, 15, "ficou espantado e cheio de temor,", (t, d) => {
    const ss = (i) => pop(t, 0.08 + i * 0.16, 0.4);
    return aldeia([540, 760, 1.3], t) + clarao(1000, 640, 1000, 0.8) + [["idoso", 90, 2.6], ["mulher2", 330, 2.7], ["menino2", 555, 3], ["homem", 790, 2.7], ["mulher", 1010, 2.6], ["idosa", -200, 2.6], ["homem2", 1270, 2.6]].map(([p, x, s], i) => P(p, x, 1390 + 90 * (1 - ss(i)), s, t, { pose: [[0, "parado"], [0.2 + i * 0.16, i % 2 ? "cobre" : "peito"]], cara: "surpresa", olhar: 0.6, cima: 0.3, k: i * 1.7 })).join("");
  }, { som: [[0.1, "vento"]] }),
  Q(2, 15, "e correram para saudá-lo.", (t, d) => {
    const u = sai(t / (d * 0.9)), c = [540, 790, 1.04], xs = [-560, -380, -200, -40, 130];
    return aldeia(c, t) + cam(c, clarao(820, 860, 560, 0.8) + povo(t, xs.map((x) => x + 420 * u), 1130, 1.8, () => ({ anda: "corre", cara: "riso", olhar: 0.8 })) + P("menino", 90 + 480 * u, 1235, 2.1, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.8, cima: 0.3 }) + P("jesus", 850, 1215, 2.35, t, { dir: -1, pose: [[0, "parado"], [0.4, "abre"]], cara: "riso", olhar: 0.7 }) + g(1010 + 90 * t, 1260 - Math.abs(S(t * 9)) * 30, 1.1, galinha(t, 0, { corre: 1 }))) + vezes(8, (i) => `<circle cx="${n1(-60 + i * 80 + 340 * u)}" cy="${1240 + (i % 2) * 22}" r="${n1(16 + 12 * Math.abs(S(t * 7 + i)))}" fill="#e8cfa0" opacity=".6"/>`);
  }, { som: [[0, "passos"], [0.6, "passos"], [1, "risada"]] }),
  Q(3, 16, "Ele lhes perguntou:", (t, d) => {
    const x = lerp(700, 540, sai(t / 0.8)), c = [540, 780, lerp(1, 1.12, t / d)];
    return aldeia(c, t) + cam(c, escriba(60, 1180, 1.9, t, { pose: [[0, "prega"], [0.6, "maos"]], cara: "serio", olhar: 0.7 }) + P("fariseu", 260, 1215, 1.95, t, { pose: [[0, "aponta"], [0.5, "peito"]], cara: "serio", olhar: 0.7 }) + P("andre", 830, 1215, 1.95, t, { dir: -1, pose: [[0, "prega"], [0.5, "maos"]], cara: "surpresa", olhar: 0.7 }) + P("homem2", 1020, 1180, 1.9, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, roupa: { barba: 1 } }) + P("jesus", x, 1240, 2.4, t, { dir: -1, anda: t < 0.75 ? "anda" : 0, pose: t < 0.75 ? undefined : "estende", cara: "serio", olhar: [[0, 0.5], [d, -0.5]] }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(3, 16, "“O que estais discutindo entre vós?”", (t, d) => {
    const h = d * 0.5;
    return aldeia([540, 740, 1.4], t) + clarao(540, 800, 900, 0.6) + P("fariseu", -60, 1430, 2.6, t, { pose: "maos", cara: "serio", olhar: [[0, 0.8], [h, -0.6]], cima: [[0, 0], [h, -0.7]] }) + P("andre", 1130, 1430, 2.6, t, { dir: -1, pose: [[0, "peito"], [h, "coca"]], cara: "triste", olhar: [[0, 0.8], [h, -0.4]], cima: [[0, 0], [h, -0.8]] }) + P("jesus", 540, 1490, 3.4, t, { pose: [[0, "maos"], [0.4, "estende"], [h, "prega"]], fala: 1, cara: "serio", olhar: [[0, -0.7], [h, -0.7], [h + 0.5, 0.7]] });
  }),
  Q(4, 17, "Um homem do meio da multidão respondeu:", (t, d) => {
    const u = ease((t - 0.35) / 0.9), c = chaves(t, [[0, 540, 780, 1], [d, 540, 800, 1.16]]);
    return aldeia(c, t) + cam(c, povo(t, [-300, -120, 60, 240, 420, 660, 840, 1020, 1200, 1380].map((x) => x + (x < 540 ? -90 : 90) * u), 1100, 1.75, (i) => ({ dir: i < 5 ? 1 : -1, cara: "surpresa", pose: i % 2 ? "maos" : "peito", olhar: 0.7 })) + pai(540, lerp(1120, 1225, u), lerp(1.6, 2.4, u), t, { anda: t < 1.2 ? "anda" : 0, pose: "acena", cara: "triste", fala: [[0, 0], [0.8, 1]], olhar: 0.3, cima: 0.2 }));
  }, { tr: "desliza", som: [[0.5, "passos"]] }),
  Q(4, 17, "“Mestre, eu te trouxe o meu filho,", (t, d) => {
    const x = 330 + 110 * t, c = [x + 130, 790, 1.08];
    return deserto(c, t, "tarde") + clarao(900, 560, 700, 0.6) + cam(c, chao("#e8bf86") + pai(x + 190, 1205, 2.35, t, { anda: "anda", pose: "estende", cara: "serio", olhar: 0.7, tomba: 5 }) + rapaz(x - 60, 1220, 2.35, t, { anda: "anda", pose: "leva", cara: "triste", olhar: 0.4, cima: -0.4 }) + g(x + 560, 1140, 1.2, palmeira(t)) + g(x - 420, 1230, 1.1, ovelha(t * 3))) + bando(900 - t * 120, 330, t, 4, "#6a4a4a");
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  Q(4, 17, "que está possuído por um espírito mudo.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.16, t / d)];
    return aldeia(c, t, "tarde") + escuro(0.35) + cam(c, P("menina", 60, 1180, 1.9, t, { pose: "alegria", fala: 1, cara: "riso", olhar: 0.5 }) + P("menino2", 235, 1215, 1.9, t, { pose: "abre", fala: 1, cara: "riso", olhar: 0.5, k: 4 }) + fumaca(730, 1090, 1.35, t, ease(t / 0.9) * 0.95) + rapaz(730, 1225, 2.6, t, { pose: [[0, "maos"], [d * 0.45, "grita"], [d * 0.75, "peito"]], cara: "triste", olhar: [[0, -0.7], [d * 0.6, -0.7], [d, 0.2]], cima: [[0, 0.1], [d, -0.6]] }));
  }, { tr: "luz", musica: "tenso", som: [[0.3, "sombra"]] }),
  Q(5, 18, "Quando o espírito se apodera dele, joga o rapaz no chão,", (t, d) => {
    const h = 0.8, u = ease((t - h) / 0.7), c = [540, 790, 1.06];
    return aldeia(c, t, "tarde") + escuro(0.35 + 0.25 * u) + cam(c, fumaca(560, 1090, 1.5, t * 1.5, u) + rapaz(560, 1215, 2.3, t, { ajoelha: [[0, 0], [h, 0], [h + 0.6, 1]], pose: [[0, "carrega"], [h, "cobre"]], cara: [[0, "feliz"], [h - 0.2, "surpresa"], [h + 0.3, "triste"]], cima: -0.3 }) + g(lerp(565, 760, u), lerp(1000, 1235, u * u), 0.95, cesto(), 118 * u) + vezes(6, (i) => { const v = ease((t - h - i * 0.05) / 0.9); return g(lerp(540 + i * 12, 720 + i * 66, v), t < h ? 960 - (i % 2) * 16 : lerp(960, 1262, v) - 120 * S(PI * v), 1.05, macieira, v * 420); }) + pai(lerp(-260, 180, sai((t - h) / 1.1)), 1225, 2.35, t, { anda: t < h + 1.1 ? "corre" : 0, pose: [[0, "estende"], [h + 0.6, "oferece"]], cara: "surpresa", olhar: 0.8 })) + (t > h ? rajada(t, 8) + folhas(t, 8) : "");
  }, { som: [[0.5, "vento"], [0.95, "sombra"]] }),
  Q(5, 18, "e ele espuma pela boca, range os dentes", (t, d) => {
    const h = d * 0.5, s = lerp(2.9, 3.3, ease(t / d));
    return aldeia([540, 740, 1.4], t) + clarao(820, 800, 700, 0.6) + P("jesus", 870, 1450, 2.9, t, { dir: -1, pose: [[0, "peito"], [h, "estende"]], cara: "triste", olhar: 0.7 }) + pai(310, 1470 + (s - 2.9) * 120, s, t, { pose: [[0, "maos"], [h, "cobre"], [d - 0.6, "peito"]], fala: t < h ? 1 : 0, cara: "triste", lagrima: 1, olhar: 0.6, cima: [[0, 0.1], [h, -0.7]] });
  }, { tr: "funde" }),
  Q(5, 18, "e vai perdendo as forças.", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [540, 780, lerp(1.02, 1.12, t / d)];
    return casaDentro(c, t) + escuro(0.3 + 0.25 * u) + cam(c, g(860, 890, 1.35, planta(t, u)) + `<rect x="700" y="1000" width="330" height="26" rx="10" fill="#6b4426"/><path d="M740 1020 V1190 M990 1020 V1190" stroke="#6b4426" stroke-width="20"/>` + rapaz(430, 1225, 2.7, t, { ajoelha: [[0, 0], [d * 0.7, 1]], pose: "carrega", cara: "triste", olhar: 0.7, cima: [[0, 0.2], [d, -0.7]], tomba: 8 * u }));
  }, { som: [[0.2, "vento"]] }),
  Q(6, 18, "Pedi aos teus discípulos que expulsassem o espírito,", (t, d) => {
    const v = 0.6 + 0.4 * S(t * 6), c = [540, 790, 1.04];
    return aldeia(c, t) + escuro(0.35) + cam(c, fumaca(540, 1080, 1.4, t, 0.95) + rapaz(540, 1200, 2, t, { ajoelha: 1, pose: "cobre", cara: "triste" }) + P("andre", 190, 1215, 2.2, t, { pose: [[0, "peito"], [0.4, "impoe"]], fala: 1, cara: "serio", olhar: 0.8 }) + P("homem2", 890, 1215, 2.2, t, { dir: -1, pose: [[0, "peito"], [0.6, "impoe"]], fala: 1, cara: "serio", olhar: 0.8, roupa: { barba: 1 } }) + clarao(470, 800, 170 * v * cl(t - 0.4), 0.8) + clarao(610, 800, 170 * v * cl(t - 0.6), 0.8) + pai(-90, 1190, 2, t, { pose: "ora", cara: "triste", olhar: 0.8 }));
  }, { tr: "desliza", som: [[0.4, "vento"]] }),
  Q(6, 18, "e eles não conseguiram.”", (t, d) => {
    const u = ease(t / 0.7), c = [540, 790, 1.04];
    return aldeia(c, t) + escuro(0.5) + cam(c, fumaca(540, 1090, 1.4 + 0.7 * u, t * 1.6, 1) + rapaz(540, 1200, 2, t, { ajoelha: 1, pose: "cobre", cara: "triste" }) + P("andre", lerp(190, 90, u), 1215, 2.2, t, { pose: [[0, "impoe"], [0.5, "olhaMao"]], cara: [[0, "surpresa"], [0.7, "triste"]], olhar: 0.4, cima: -0.5, tomba: -9 * S(PI * cl(t / 0.8)) }) + P("homem2", lerp(890, 990, u), 1215, 2.2, t, { dir: -1, pose: [[0, "impoe"], [0.6, "olhaMao"]], cara: [[0, "surpresa"], [0.8, "triste"]], olhar: 0.4, cima: -0.5, tomba: -9 * S(PI * cl(t / 0.8)), roupa: { barba: 1 } })) + rajada(t, 6);
  }, { som: [[0, "sombra"]] }),

  Q(7, 19, "Jesus lhes respondeu: “Ó geração incrédula,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 740, 1.16]]);
    return aldeia(c, t) + cam(c, povo(t, [-280, -90, 100, 290, 790, 980, 1170, 1360], 1110, 1.8, (i) => ({ dir: i < 4 ? 1 : -1, pose: i % 2 ? "maos" : "peito", cara: [[0, "surpresa"], [d * 0.5 + i * 0.06, "triste"]], cima: [[0, 0.2], [d * 0.5 + i * 0.06, 0.2], [d * 0.5 + 0.5, -0.8]], olhar: 0.5 })) + P("jesus", 540, 1235, 2.55, t, { pose: [[0, "abre"], [1.4, "peito"]], fala: 1, cara: "triste", olhar: [[0, -0.7], [d * 0.45, 0.7], [d, 0]] }));
  }, { tr: "funde" }),
  Q(8, 19, "até quando estarei convosco?", (t, d) => {
    const s = lerp(3.2, 3.6, ease(t / d));
    return colinas([540, 720, 1.4], t, "tarde") + clarao(760, 480, 900, 0.8) + P("jesus", 540, 1470 + (s - 3.2) * 190, s, t, { pose: [[0, "peito"], [0.7, "maos"]], fala: 1, cara: "triste", olhar: [[0, -0.5], [d * 0.6, 0.4]], cima: [[0, 0], [d * 0.6, 0.8]] }) + bando(100 + 260 * t, 400, t, 5, "#7a4a3a");
  }, { som: [[0.2, "vento"]] }),
  Q(8, 19, "Até quando vos suportarei?", (t, d) => {
    const h = d * 0.5, u = ease((t - h) / 0.5), x = lerp(180, 520, sai(t / h)), c = [540, 790, 1.06];
    return colinas(c, t, "tarde") + cam(c, chao("#e6bd84") + (t < h + 0.1 ? g(lerp(560, 660, t / h), 1235 - Math.abs(S(t * 11)) * 36, 1.35, ovelha(t * 4)) : "") + P("jesus", t < h ? x : 540, 1220, 2.5, t, { anda: t < h ? "corre" : 0, pose: t < h ? "estende" : "carrega", cara: t < h ? "serio" : "feliz", olhar: [[0, 0.8], [h, 0.8], [h + 0.4, 0]], cima: [[0, -0.2], [h, -0.5]] }) + (t >= h + 0.1 ? g(530, lerp(1235, 1070, u), 1.7, ovelha(t * 0.8)) + `<path d="M430 ${n1(lerp(1180, 1040, u))} Q540 ${n1(lerp(1230, 1098, u))} 660 ${n1(lerp(1180, 1036, u))}" stroke="#f7f1e6" stroke-width="60" fill="none" stroke-linecap="round"/><circle cx="668" cy="${n1(lerp(1180, 1030, u))}" r="32" fill="${PELE[0]}"/>` : "")) + g(900, 1330, 1.4, flor(t, 2, "#ff9bb0"));
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q(8, 19, "Trazei-o aqui.”", (t, d) => {
    const u = ease((t - 0.3) / 0.6), c = [540, 780, 1.06];
    return aldeia(c, t) + cam(c, povo(t, [-240, -60, 1150, 1330], 1100, 1.8, (i) => ({ dir: i < 2 ? 1 : -1, pose: "maos", cara: "surpresa", olhar: 0.7 })) + `<path d="M330 1180 H1500 V1290 H330Z" fill="#fff3c0" opacity="${(0.55 * u).toFixed(2)}"/>` + clarao(330, 860, 640, 0.8) + P("jesus", 300, 1215, 2.5, t, { pose: [[0, "peito"], [0.25, "estende"]], fala: 1, cara: "feliz", olhar: 0.8 }) + pai(850, 1215, 2.25, t, { dir: -1, pose: [[0, "cobre"], [0.6, "peito"]], cara: [[0, "triste"], [0.7, "surpresa"]], olhar: 0.7, cima: 0.1 }));
  }, { som: [[0.3, "coro"]] }),

  Q(9, 20, "Então o trouxeram.", (t, d) => {
    const x = lerp(980, 720, t / d), c = [540, 790, 1.04];
    return aldeia(c, t) + escuro(0.25) + cam(c, povo(t, [600, 1150, 1310, 1470], 1080, 1.6, (i) => ({ dir: i % 2 ? 1 : -1, pose: "peito", cara: i % 2 ? "surpresa" : "triste", olhar: 0.6 })) + clarao(190, 860, 600, 0.9) + fumaca(x + 60, 1080, 1.1, t, 0.85, 0.9) + pai(x + 190, 1195, 2.2, t, { dir: -1, anda: "anda", pose: "leva", cara: "serio", olhar: 0.7 }) + rapaz(x, 1225, 2.35, t, { dir: -1, anda: "anda", pose: "carrega", cara: "triste", olhar: 0.3, cima: -0.7 }) + P("jesus", 190, 1215, 2.45, t, { pose: "estende", cara: "feliz", olhar: 0.8 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "sombra"]] }),
  Q(10, 20, "Assim que o rapaz viu Jesus,", (t, d) => {
    const u = ease((t - 0.35) / 0.5);
    return aldeia([540, 740, 1.4], t) + escuro(0.45 - 0.2 * u) + fumaca(700, 1180, 2.3, t * (1 + u), 1, 0.5 * u) + clarao(120, 760, 1100 * u, 0.9) + rapaz(560, 1480, 4.1, t, { dir: -1, pose: [[0, "carrega"], [0.6, "peito"]], cara: [[0, "triste"], [0.45, "surpresa"]], olhar: [[0, 0.1], [0.5, 0.8]], cima: [[0, -0.8], [0.5, 0.3]] });
  }, { som: [[0.4, "vento"]] }),
  Q(10, 20, "o espírito impuro começou a sacudi-lo com violência,", (t, d) => {
    const [x, y] = treme(t, 7), c = [540 + x, 780 + y, 1.06], vento = { balanca: -1.8 };
    return aldeia(c, t, "tempestade") + escuro(0.55) + cam(c, P("mulher", 90, 1160, 1.9, t, { pose: "cobre", cara: "triste", tomba: -8, ...vento, k: 2 }) + P("idoso", 1010, 1160, 1.9, t, { dir: -1, pose: "grita", cara: "surpresa", tomba: -8, balanca: 1.8 }) + fumaca(640, 1110, 2, t * 2.4, 1, S(t * 6)) + pai(330, 1220, 2.35, t, { pose: "estende", cara: "triste", olhar: 0.8, tomba: 6 + S(t * 9) * 3, ...vento }) + rapaz(650, 1220, 2.2, t, { dir: -1, ajoelha: 0.5, pose: "cobre", cara: "triste", tomba: S(t * 5) * 5, ...vento }) + vezes(4, (i) => { const u = (t * 1.1 + i / 4) % 1; return `<ellipse cx="650" cy="${n1(1230 - 520 * u)}" rx="${n1(200 + 190 * u)}" ry="${n1(40 + 30 * u)}" fill="none" stroke="#cfd3ee" stroke-width="7" opacity="${(0.55 * S(u * PI)).toFixed(2)}" stroke-dasharray="180 120" stroke-dashoffset="${n1(-t * 700)}"/>`; })) + rajada(t * 1.3, 12) + folhas(t * 1.6, 14);
  }, { som: [[0, "vento"], [1, "sombra"]] }),
  Q(10, 20, "e ele caiu no chão,", (t, d) => {
    const u = ease((t - 0.1) / 0.6), c = [540, lerp(790, 850, u), lerp(1.05, 1.18, u)];
    return aldeia(c, t, "tempestade") + escuro(0.5) + cam(c, fumaca(560, 1160, 1.5, t * 1.4, 0.8) + pai(lerp(150, 420, sai(t / 0.8)), 1195, 2.4, t, { ajoelha: [[0, 0], [0.7, 1]], pose: [[0, "estende"], [0.6, "maos"]], cara: "surpresa", olhar: 0.5, cima: -0.7 }) + erguido(700, 1235, 2.5, t, 1 - u, { cara: "triste", pose: "peito" })) + rajada(t, 8);
  }, { som: [[0.1, "vento"]] }),
  Q(10, 20, "onde rolava, espumando pela boca.", (t, d) => {
    const c = chaves(t, [[0, 700, 780, 1.1], [d, 430, 770, 1.2]]);
    return aldeia(c, t, "tempestade") + escuro(0.45) + cam(c, clarao(260, 820, 640, 0.9) + povo(t, [-300, -120, 700, 1240, 1420], 1110, 1.8, (i) => ({ dir: i < 2 ? 1 : -1, pose: "cobre", cara: "triste", cima: -0.4 })) + P("mulher", 960, 1215, 2.2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.5, cima: -0.5 }) + P("menina", 850, 1245, 2, t, { pose: "cobre", cara: "reza", tomba: 10 }) + fumaca(640, 1290, 1, t * 1.4, 0.8) + P("jesus", lerp(180, 330, t / d), 1225, 2.55, t, { anda: "anda", pose: "estende", cara: "triste", olhar: 0.8, cima: -0.5, balanca: -0.8 })) + rajada(t, 7);
  }, { som: [[0.2, "vento"]] }),

  Q(11, 21, "Jesus perguntou ao pai dele:", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.16, t / d)];
    return aldeia(c, t) + escuro(0.25) + cam(c, clarao(420, 900, 620, 0.9) + erguido(910, 1235, 2.2, t, 0, { cara: "triste", pose: "peito" }) + fumaca(930, 1190, 0.8, t, 0.7) + pai(680, 1215, 2.3, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "triste", lagrima: 1, olhar: [[0, 0], [0.9, 0.7]], cima: [[0, -0.8], [0.9, 0.2]] }) + P("jesus", 360, 1200, 2.5, t, { ajoelha: [[0, 0], [0.7, 1]], pose: [[0, "peito"], [0.6, "estende"]], cara: "feliz", olhar: 0.7, cima: -0.1 }));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "vento"]] }),
  Q(11, 21, "“Há quanto tempo isso lhe acontece?”", (t, d) => aldeia([540, 760, 1.45], t) + clarao(380, 800, 900, 0.7) + pai(850, 1500, 3, t, { dir: -1, pose: [[0, "maos"], [d * 0.6, "peito"]], cara: "triste", lagrima: 1, olhar: 0.7, cima: [[0, 0.1], [d * 0.6, -0.5]] }) + P("jesus", lerp(300, 340, t / d), 1500, 3.4, t, { pose: [[0, "maos"], [0.4, "estende"]], fala: 1, cara: "feliz", olhar: 0.7 })),
  Q(12, 21, "Ele respondeu: “Desde a infância.", (t, d) => {
    const h = d * 0.5, u = ease((t - h) / 0.8), bx = lerp(260, 640, t / h), c = [540, 790, 1.06];
    return colinas(c, t) + escuro(0.45 * u) + cam(c, P("menino", t < h ? lerp(160, 520, t / h) : 520, 1235, 2.2, t, { roupa: { tunica: "#8fc0c6", manto: "#8fc0c6", faixa: "#4f7f8a", pele: 1, cabelo: "#4a2c16" }, anda: t < h ? "corre" : 0, pose: t < h ? "alegria" : "peito", cara: [[0, "riso"], [h, "surpresa"], [h + 0.5, "triste"]], olhar: 0.7, cima: [[0, 0.6], [h, 0.6], [h + 0.5, -0.3]] }) + pai(850, 1205, 2.4, t, { dir: -1, pose: [[0, "abre"], [h + 0.2, "cobre"]], cara: [[0, "riso"], [h + 0.2, "surpresa"]], olhar: 0.7, cima: -0.3, roupa: PAI }) + fumaca(500, 1100, 1.1, t, u * 0.9)) + g(bx - 130 - 300 * u, 700 - 260 * u + S(t * 8) * 40, 1.2, borboleta(t)) + nuvem(lerp(-900, 260, u), 300, 2.6, 0.9, "#6d7488");
  }, { tr: "luz", som: [[0.2, "risada"], [1.4, "sombra"]] }),
  Q(13, 22, "E o demônio muitas vezes o tem jogado", (t, d) => {
    const c = [540, 790, 1.04], h = d * 0.4;
    return casaDentro(c, t, { noite: 1 }) + escuro(0.35) + cam(c, fumaca(980, 1060, 1.6, t * 1.4, 0.95, -0.5) + g(330, 1190, 1.25, cama(`<path d="M-230 -60 Q-60 -130 220 -66 L240 -20 H-250Z" fill="#6f8fc0"/>`)) + rapaz(lerp(760, 900, t / d), 1220, 2.2, t, { anda: "anda", pose: "cobre", cara: "triste", tomba: 6 }) + (t < h ? "" : pai(lerp(300, 540, sai((t - h) / 0.9)), 1225, 2.35, t, { anda: "corre", pose: "estende", cara: "surpresa", olhar: 0.8 })) + (t < h ? pai(300, lerp(1300, 1190, pop(t, 0.2, 0.4)), 2.1, t, { pose: "maos", cara: [[0, "dorme"], [0.25, "surpresa"]], olhar: 0.8 }) : ""));
  }, { tr: "funde", som: [[0.2, "sombra"], [1, "passos"]] }),
  Q(13, 22, "no fogo e na água, para matá-lo.", (t, d) => {
    const h = d * 0.42, c = [540, 790, 1.06], x = lerp(560, 430, sai(t / 0.6));
    if (t < h) return deserto(c, t, "noite", ["#3a4378", "#333b6c", "#4a4a74"]) + cam(c, clarao(960, 1080, 620, 0.9) + `<path d="M860 1240 L1080 1200 M860 1200 L1080 1240" stroke="#6b4426" stroke-width="28" stroke-linecap="round"/>` + [0, 1, 2].map((i) => g(910 + i * 58, 1200, 1.5 + (i % 2) * 0.7, chama(t + i * 0.6))).join("") + rapaz(x + 210, 1225, 2.2, t, { dir: -1, pose: "peito", cara: "triste", tomba: -4 }) + pai(x - 60, 1225, 2.4, t, { dir: 1, pose: "leva", cara: "surpresa", olhar: [[0, 0.8], [0.6, 0.2]], tomba: -6 }));
    const q = t - h;
    return praia(c, t, "tarde") + escuro(0.25) + cam(c, rapaz(640, 1220, 2.2, t, { dir: -1, pose: "carrega", cara: "triste", cima: -0.4, tomba: -4 }) + pai(360, 1220, 2.4, t, { pose: "leva", cara: "triste", lagrima: 1, olhar: 0.7, cima: -0.2 }) + `<path d="M560 ${n1(1000)} Q640 970 722 1000 L750 1190 Q640 1220 530 1190Z" fill="#c9a062" opacity="${cl(q * 3).toFixed(2)}"/><path d="M560 1000 Q640 970 722 1000" stroke="#a87f42" stroke-width="10" fill="none" opacity="${cl(q * 3).toFixed(2)}"/>` + vezes(6, (i) => { const u = (t * 1.4 + i / 6) % 1; return `<path d="M${575 + i * 26} ${n1(860 + u * 330)} q8 14 0 21 q-10 -7 0 -21Z" fill="#8fd4f5" opacity="${(1 - u).toFixed(2)}"/>`; }));
  }, { som: [[0, "vento"], [1.2, "agua"]] }),
  Q(14, 22, "Mas, se podes alguma coisa,", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.18, t / d)];
    return aldeia(c, t) + escuro(0.2) + cam(c, clarao(780, 860, 640, 0.85) + P("jesus", 800, 1205, 2.5, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.3 }) + pai(350, 1225, 2.45, t, { ajoelha: 1, pose: [[0, "maos"], [d * 0.5, "oferece"]], fala: 1, cara: "triste", lagrima: 1, olhar: [[0, 0], [d * 0.5, 0.7]], cima: [[0, -0.7], [d * 0.5, 0.5]] }));
  }, { tr: "funde" }),
  Q(14, 22, "ajuda-nos, tem compaixão de nós.”", (t, d) => {
    const s = lerp(1, 1.12, ease(t / d)), c = [540, 850, 1.1 * s];
    return aldeia(c, t) + escuro(0.2) + cam(c, clarao(900, 720, 900, 0.9) + pai(350, 1190, 2.4, t, { ajoelha: 1, pose: [[0, "peito"], [0.5, "estende"]], fala: 1, cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.7 }) + erguido(540, 1250, 2.4, t, 0, { cara: "reza", pose: "peito" }) + P("jesus", lerp(960, 860, sai(t / d)), 1200, 2.5, t, { dir: -1, pose: [[0, "peito"], [0.8, "estende"]], cara: "feliz", olhar: 0.7, cima: -0.4 }));
  }),

  Q(15, 23, "Jesus lhe disse: “Se tu podes crer,", (t, d) => {
    const s = lerp(3.3, 3.75, ease(t / d));
    return aldeia([540, 720, 1.4], t, "ouro") + clarao(540, 760, 1000, 0.95) + raios(540, 760, 1100, t, 24, 0.35) + P("jesus", 540, 1470 + (s - 3.3) * 170, s, t, { pose: [[0, "maos"], [0.8, "estende"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [d, -0.1]], cima: -0.2 });
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(15, 23, "tudo é possível a quem crê.”", (t, d) => {
    const u = ease((t - 0.35) / 1.1), c = [540, 790, lerp(1.14, 1, t / d)];
    return deserto(c, t, "madrugada") + op(u, colinas(c, t, "ouro")) + cam(c, clarao(540, 950, 260 + 760 * u, 1) + raios(540, 950, 1200 * u, t, 24, 0.6) + g(150, 1180, 1.6 * pop(t, 0.5, 0.6), arvore(t, 1)) + g(940, 1180, 1.6 * pop(t, 0.7, 0.6), arvore(t, 4)) + pai(540, 1230, 2.6, t, { ajoelha: 1, pose: [[0, "maos"], [d * 0.6, "abre"]], cara: [[0, "triste"], [0.7, "surpresa"]], cima: [[0, -0.7], [0.6, -0.5], [1.4, 0.7]] }) + (t < d * 0.6 ? g(540, 975, 0.7 + 0.5 * u, chama(t)) : "") + vezes(9, (i) => g(-240 + i * 195, 1300 + (i % 2) * 26, 1.4 * pop(t, 0.5 + i * 0.07, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  Q(16, 24, "No mesmo instante,", (t, d) => aldeia([540, 740, 1.4], t) + clarao(540, 760, 900, 0.7) + pai(540, 1470, lerp(3.3, 3.7, ease(t / d)), t, { pose: "maos", cara: [[0, "triste"], [0.35, "surpresa"]], lagrima: 1, olhar: [[0, 0], [0.4, 0.5]], cima: [[0, -0.7], [0.4, 0.5]] }), { tr: "desliza" }),
  Q(16, 24, "o pai do rapaz gritou, chorando:", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 0.98], [d, 540, 770, 1.35]]);
    return aldeia(c, t) + cam(c, povo(t, [-340, -150, 40, 1040, 1230, 1410], 1090, 1.75, (i) => ({ dir: i < 3 ? 1 : -1, pose: "peito", cara: "surpresa", olhar: 0.7 })) + clarao(540, 900, 640, 0.8) + pai(540, 1230, 2.5, t, { ajoelha: [[0, 1], [0.5, 1], [1, 0]], pose: [[0, "cobre"], [0.6, "abre"], [d * 0.7, "ergue"]], fala: [[0, 0], [0.7, 2]], cara: "triste", lagrima: 1, olhar: 0.2, cima: [[0, -0.6], [0.8, 0.5]] }));
  }, { som: [[0.5, "vento"]] }),
  Q(17, 24, "“Sim, Senhor, eu creio!", (t, d) => {
    const s = lerp(3.5, 4, ease(t / d)), lx = (i) => 540 + (i ? 1 : -1) * 105;
    return aldeia([540, 720, 1.5], t, "ouro") + clarao(540, 620, 1200, 0.95) + raios(540, 500, 1300, t, 26, 0.45) + pai(540, 1500 + (s - 3.5) * 200, s, t, { pose: [[0, "abre"], [0.7, "peito"]], fala: 2, cara: [[0, "triste"], [0.6, "surpresa"]], olhar: 0, cima: 0.45 }) + [0, 1].map((i) => vezes(2, (j) => { const u = (t * 0.7 + j / 2 + i * 0.25) % 1; return `<path d="M${n1(lx(i))} ${n1(740 + u * 190)} q15 27 0 40 q-19 -13 0 -40Z" fill="#9fdcf7" stroke="#fff" stroke-width="3" opacity="${S(u * PI).toFixed(2)}"/>`; })).join("");
  }, { tr: "luz", som: [[0.1, "coro"]], pausa: 0.6 }),
  Q(18, 24, "Ajuda a minha incredulidade.”", (t, d) => {
    const u = ease((t - d * 0.4) / 0.7), treme1 = (1 - u) * S(t * 15), c = [540, 800, lerp(1.04, 1.18, t / d)];
    return ret("#2a2342") + estrelas(t, 40, 700) + cam(c, clarao(560, 940, 300 + 640 * u, 0.95) + raios(560, 930, 1000 * u, t, 24, 0.45 * u) + `<path d="M-900 1190 Q540 1150 2000 1190 V2400 H-900Z" fill="#4a3f66"/>` + op(u, P("jesus", lerp(1060, 880, u), 1225, 2.75, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.6, cima: -0.3 })) + pai(270, 1235, 2.6, t, { pose: "oferece", cara: [[0, "triste"], [d * 0.62, "surpresa"], [d * 0.8, "feliz"]], olhar: [[0, 0.5], [d * 0.6, 0.5], [d * 0.8, 0.8]], cima: [[0, -0.6], [d * 0.7, 0.2]] }) + g(560, 925, 0.75 + treme1 * 0.22 + 1.25 * u, chama(t), treme1 * 26)) + op(1 - u, rajada(t, 9));
  }, { tr: "funde", som: [[0, "vento"], [1, "coro"]], pausa: 0.9 }),

  Q(19, 25, "Jesus, vendo que o povo vinha correndo,", (t, d) => {
    const u = sai(t / d), c = [540, 790, lerp(1, 1.08, t / d)];
    return aldeia(c, t) + escuro(0.2) + cam(c, povo(t, [-760, -580, -400, -220].map((x) => x + 330 * u), 1120, 1.75, () => ({ anda: "corre", cara: "surpresa", olhar: 0.8 })) + povo(t, [1300, 1480, 1660, 1840].map((x) => x - 330 * u), 1120, 1.75, (i) => ({ dir: -1, anda: "corre", cara: "surpresa", olhar: 0.8, k: i * 2 + 3 })) + pai(970, 1185, 2.1, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "surpresa", olhar: 0.5, cima: 0.4 }) + clarao(500, 880, 560, 0.8) + erguido(870, 1255, 2.1, t, 0, { cara: "reza", pose: "peito" }) + P("jesus", 400, 1220, 2.5, t, { pose: [[0, "estende"], [d * 0.5, "abre"]], cara: "serio", olhar: [[0, -0.8], [d * 0.5, 0.8], [d, 0]] }));
  }, { tr: "desliza", musica: "tenso", som: [[0, "passos"], [0.8, "passos"]] }),
  Q(19, 25, "repreendeu o espírito impuro, dizendo:", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.2], [d, 540, 780, 1.04]]);
    return aldeia(c, t, "tempestade") + escuro(0.45) + cam(c, clarao(300, 840, 760, 0.95) + erguido(860, 1235, 2.2, t, 0, { cara: "reza", pose: "peito" }) + fumaca(870, 1080, 2, t * 1.4, 1, 0.5) + P("jesus", lerp(210, 340, sai(t / 0.9)), 1220, 2.65, t, { anda: t < 0.9 ? "anda" : 0, pose: t < 0.9 ? undefined : "peito", cara: "serio", olhar: 0.8, balanca: -1.4, tomba: 3 })) + rajada(t, 9);
  }, { som: [[0, "vento"], [0.8, "sombra"]] }),
  Q(20, 25, "“Espírito surdo e mudo, eu te ordeno:", (t, d) => {
    const s = lerp(3, 3.35, ease(t / d));
    return aldeia([540, 720, 1.35], t, "tempestade") + escuro(0.35) + fumaca(1010, 1150, 2.1, t * 1.6, 1, 0.8) + clarao(380, 760, 1000, 0.95) + raios(380, 760, 1200, t, 24, 0.4) + [0, 0.5, 1].map((q) => { const v = (t * 0.7 + q / 1.5) % 1; return `<circle cx="760" cy="960" r="${n1(640 * v)}" fill="none" stroke="#fff3c0" stroke-width="${n1(34 * (1 - v))}" opacity="${(1 - v).toFixed(2)}"/>`; }).join("") + P("jesus", 370, 1460 + (s - 3) * 170, s, t, { pose: [[0, "peito"], [0.35, "estende"]], fala: 1, cara: "serio", olhar: 0.7, balanca: -1 });
  }, { som: [[0.3, "explosao"]] }),
  Q(20, 25, "sai desse rapaz", (t, d) => {
    const u = ease((t - 0.15) / (d * 0.8)), c = [540, 790, 1.05];
    return aldeia(c, t, "tempestade") + escuro(0.45 * (1 - u)) + cam(c, clarao(600, 1000, 900 * u, 0.95) + raios(600, 1100, 1000 * u, t, 22, 0.5) + erguido(760, 1240, 2.3, t, 0, { cara: "reza", pose: "peito" }) + fumaca(lerp(760, 900, u), lerp(1130, 640, u), lerp(1.5, 2, u), t * 2, 1, 0.8) + P("jesus", 260, 1220, 2.6, t, { pose: "estende", fala: 1, cara: "serio", olhar: 0.8, balanca: -1.2 })) + rajada(t * 1.3, 9);
  }, { som: [[0.1, "vento"]] }),
  Q(20, 25, "e não tornes a entrar nele.”", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [540, 800, 1.06];
    return aldeia(c, t, "tempestade") + op(u, aldeia(c, t, "ouro")) + fumaca(lerp(820, 1500, u), lerp(620, 260, u), lerp(1.6, 0.5, u), t * 2, 1 - 0.8 * u, 1.4) + cam(c, clarao(540, 900, 500 + 500 * u, 0.9) + pai(970, 1190, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "surpresa", olhar: 0.6, cima: [[0, 0.8], [d, 0.2]] }) + erguido(830, 1255, 2.2, t, 0, { cara: "reza", pose: "peito" }) + P("jesus", 370, 1215, 2.6, t, { pose: [[0, "estende"], [0.7, "abre"]], fala: 1, cara: "serio", olhar: 0.7, cima: [[0, 0.6], [d, 0]] }));
  }, { som: [[0.2, "vento"], [1, "coro"]] }),
  Q(21, 26, "Então o espírito deu grandes gritos, sacudiu o rapaz com força", (t, d) => {
    const [x, y] = treme(t, 6), c = [540 + x, 780 + y, 1.04];
    return aldeia(c, t, "tempestade") + escuro(0.45) + cam(c, vezes(3, (i) => g(-160 + i * 620, 1130, 1.35, arvore(t, i), -16 + S(t * 9 + i) * 5)) + vezes(5, (i) => { const u = (t * 0.9 + i / 5) % 1; return `<circle cx="600" cy="640" r="${n1(90 + 620 * u)}" fill="none" stroke="#cfd3ee" stroke-width="${n1(22 * (1 - u) + 3)}" opacity="${(0.8 * (1 - u)).toFixed(2)}"/>`; }) + fumaca(600, 760, 1.9, t * 2.6, 1, S(t * 5)) + P("idoso", 180, 1225, 2.1, t, { pose: "cobre", cara: "surpresa", olhar: 0.4, cima: 0.6, tomba: -10, balanca: -2 }) + P("mulher2", 890, 1225, 2.1, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.4, cima: 0.6, tomba: 10, balanca: 2 })) + rajada(t * 1.5, 14) + folhas(t * 1.8, 16);
  }, { som: [[0, "trovao"], [0.4, "vento"]] }),
  Q(21, 26, "e saiu dele.", (t, d) => {
    const h = d * 0.5, u = ease((t - h) / 0.8), c = [540, 790, 1.05];
    return aldeia(c, t, "tempestade") + op(u, aldeia(c, t, "ouro")) + escuro(0.45 * (1 - u)) + cam(c, clarao(540, 940, 400 + 700 * u, 0.9) + raios(540, 1000, 1100 * u, t, 24, 0.6) + fumaca(lerp(680, 980, u), lerp(1130, 380, u), 1.7 * (1 - 0.5 * u), t * 2.4, 1 - u, S(t * 7) * 0.8) + pai(330, 1200, 2.4, t, { ajoelha: 1, pose: "maos", cara: [[0, "triste"], [h + 0.4, "surpresa"]], olhar: 0.7, cima: [[0, -0.2], [h, -0.2], [h + 0.5, 0.7]] }) + erguido(650, 1245, 2.35, t, 0, { cara: "reza", pose: "peito" })) + op(1 - u, rajada(t * 1.4, 10)) + (t > h ? vezes(3, (i) => g(620 + (i - 1) * (60 + (t - h) * 240), 720 - (t - h) * (240 + i * 50), 0.7, ave(t, "#fff", i))) : "");
  }, { som: [[0, "vento"], [1.2, "coro"]] }),
  Q(22, 26, "O rapaz ficou como morto,", (t, d) => {
    const c = [540, lerp(900, 930, t / d), lerp(1.25, 1.38, t / d)], u = t / d;
    return aldeia(c, t, "ouro") + escuro(0.2) + cam(c, clarao(560, 1080, 560, 0.7) + pai(300, 1220, 2.3, t, { ajoelha: 1, pose: [[0, "estende"], [0.7, "cobre"]], cara: "triste", lagrima: 1, olhar: 0.7, cima: -0.7 }) + erguido(640, 1235, 2.5, t * 0.3, 0, { cara: "reza", pose: "peito" }) + g(lerp(860, 620, u) + S(t * 3) * 40, lerp(740, 1090, u), 1.3, `<path d="M-26 0 Q0 -20 26 0 Q0 18 -26 0Z" fill="#8fae52"/>`, S(t * 3) * 40));
  }, { tr: "funde" }),
  Q(22, 26, "de modo que muitos diziam: “Ele morreu.”", (t, d) => {
    const c = chaves(t, [[0, 330, 780, 1.1], [d, 750, 780, 1.1]]);
    return aldeia(c, t, "ouro") + escuro(0.25) + cam(c, [["idosa", -150], ["mulher", 90], ["homem", 310], ["idoso", 560], ["mulher2", 790], ["homem2", 1010], ["menina2", 1220]].map(([p, x], i) => { const q = 0.3 + i * 0.3; return P(p, x, 1210 + (i % 2) * 28, 2.2, t, { dir: i % 2 ? -1 : 1, pose: [[0, "peito"], [q, i % 3 ? "cobre" : "ora"]], fala: i === 2 || i === 4 ? 1 : 0, cara: "triste", olhar: 0.6, cima: [[q, 0], [q + 0.5, -0.8]], k: i * 1.9 }); }).join(""));
  }, { tr: "desliza" }),
  Q(23, 27, "Mas Jesus o tomou pela mão", (t, d) => {
    const u = sai(t / (d * 0.55)), x = lerp(1080, 640, u), v = ease((t - d * 0.6) / 0.4);
    return ret("#d9a766") + clarao(560, 860, 700 + 300 * v, 0.95) + raios(560, 860, 1100 * v, t, 26, 0.6) + `<path d="M-900 1060 Q500 1010 2200 1070 V2400 H-900Z" fill="#c78f52"/>` + g(440, 960 - 40 * v, 1.55, maoGrande("#8fc0c6", PELE[1]), 6 - 10 * v) + g(x, 900 - 40 * v, 1.75, `<g transform="scale(-1 1)">${maoGrande("#f7f1e6", PELE[0])}</g>`, 12 - 6 * v) + faiscas(540, 860, t, d * 0.55, 18, 340);
  }, { musica: "gloria", tr: "luz", som: [[0.7, "coro"]] }),
  Q(23, 27, "e o levantou,", (t, d) => {
    const u = ease((t - 0.1) / (d * 0.8)), c = [540, 790, 1.08];
    return aldeia(c, t, "ouro") + clarao(560, 800, 900, 0.9) + raios(560, 800, 1200 * u, t, 26, 0.5) + cam(c, erguido(500, 1230, 2.6, t, u, { cara: [[0, "reza"], [d * 0.45, "surpresa"]], pose: [[0, "peito"], [0.2, "estende"]], olhar: 0.6, cima: 0.4 }) + P("jesus", 900, 1215, 2.6, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.7, cima: -0.4 + 0.4 * u, tomba: -8 * (1 - u) + 3 }));
  }, { som: [[0.2, "vento"]] }),
  Q(23, 27, "e ele ficou de pé.", (t, d) => {
    const u = sai((t - 0.3) / 0.7), c = chaves(t, [[0, 560, 780, 1.12], [d, 540, 790, 1]]);
    return aldeia(c, t, "ouro") + clarao(560, 760, 1000, 0.9) + raios(560, 760, 1300, t, 28, 0.55) + cam(c, povo(t, [-290, -100, 1190, 1380], 1100 + salto(t % 0.6, 0, 40, 0.55), 1.8, (i) => ({ dir: i < 2 ? 1 : -1, pose: "alegria", cara: "riso", olhar: 0.7 })) + P("jesus", 900, 1200, 2.5, t, { dir: -1, pose: [[0, "estende"], [0.6, "maos"]], cara: "riso", olhar: 0.7 }) + rapaz(545, 1225, 2.6, t, { dir: u < 0.5 ? 1 : -1, pose: [[0, "olhaMao"], [0.8, "peito"]], cara: [[0, "surpresa"], [0.5, "riso"]], olhar: [[0, 0], [0.8, 0.6]] }) + pai(lerp(-60, 290, u), 1225, 2.5, t, { anda: u < 0.97 ? "corre" : 0, pose: "estende", cara: "riso", lagrima: 1, olhar: 0.7 })) + vezes(5, (i) => g(200 + i * 170 + S(t * 3 + i) * 20, 470 - t * (110 + i * 24), 0.7, ave(t, "#fff", i)));
  }, { som: [[0.4, "coro"], [1, "risada"]] }),

  Q(24, 28, "Depois que Jesus entrou em casa,", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, t / d)], u = ease(t / 0.6);
    return casaDentro(c, t, { noite: 1 }) + cam(c, fechaPortas(260, 1132, 330, 600, 1 - u, "#2a3a6e") + clarao(260, 860, 420 * u, 0.6) + P("jesus", lerp(270, 610, t / d), lerp(1150, 1220, t / d), lerp(2, 2.4, t / d), t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(930, 1235, 1.3, galinha(t, 1, { dorme: 1 })) + roncos(980, 1140, t));
  }, { tr: "funde", musica: "noite", som: [[0.1, "porta"], [0.7, "passos"]] }),
  Q(24, 28, "os seus discípulos lhe perguntaram em particular:", (t, d) => {
    const c = [540, 780, 1.05], h = d * 0.45, e = salto(t, h, 30, 0.35);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(300, 860, 620, 0.7) + g(190, 1130, 1.5, `<path d="M-90 0 V60 M90 0 V60" stroke="#5a3a22" stroke-width="22"/><rect x="-120" y="-20" width="240" height="32" rx="12" fill="#8a5a34"/>`) + P("jesus", 200, 1190, 2.35, t, { ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.7 }) + P("andre", lerp(720, 520, ease((t - h) / 0.5)), 1220 + e, 2.05, t, { dir: -1, pose: [[0, "peito"], [h + 0.3, "silencio"]], cara: [[0, "surpresa"], [h, "surpresa"], [h + 0.6, "serio"]], fala: t > h + 0.6 ? 1 : 0, olhar: 0.7 }) + P("homem2", lerp(960, 760, ease((t - h) / 0.6)), 1200, 2, t, { dir: -1, pose: [[0, "peito"], [h - 0.2, "estende"], [h + 0.5, "maos"]], cara: "triste", olhar: 0.7, roupa: { barba: 1 } }) + P("pedro", 985, 1225, 2, t, { dir: -1, pose: "procura", cara: "surpresa", olhar: S(t * 3) * 0.8, k: 2 }));
  }, { tr: "desliza", som: [[0.4, "passos"]] }),
  Q(25, 28, "“Por que nós não conseguimos expulsá-lo?”", (t, d) => casaDentro([540, 740, 1.4], t, { noite: 1 }) + P("andre", 320, 1480, 3.1, t, { pose: [[0, "olhaMao"], [d * 0.6, "abre"]], fala: 1, cara: "triste", olhar: [[0, 0], [d * 0.6, 0.7]], cima: [[0, -0.6], [d * 0.6, 0.1]] }) + P("homem2", 1000, 1500, 2.7, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, roupa: { barba: 1 } }) + balao(720, 440, 1.25 * pop(t, 0.2, 0.5), `<clipPath id="lembra"><path d="M-150 -90 Q-150 -170 -60 -170 H70 Q160 -170 160 -90 V10 Q160 90 70 90 H-60 Q-150 90 -150 10Z"/></clipPath><g clip-path="url(#lembra)"><rect x="-160" y="-180" width="330" height="280" fill="#cfe3ee"/>${fumaca(50, 50, 0.5, t, 1)}${P("andre", -70, 100, 0.72, t, { pose: "estende", cara: "serio", olhar: 0.7 })}</g>`)),
  Q(26, 29, "Ele lhes disse: “Essa espécie de demônios", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.22], [d, 540, 790, 1]]);
    return casaDentro(c, t, { noite: 1 }) + cam(c, vezes(3, (i) => fumaca(760 + i * 150, 900 - i * 60, 0.8 + 0.3 * i, t + i, ease((t - 0.9) / 0.8) * 0.75, -0.4)) + clarao(420, 860, 700, 0.8) + P("jesus", 400, 1220, 2.6, t, { pose: [[0, "maos"], [1, "aponta"]], fala: 1, cara: "serio", olhar: 0.6 }) + joao(80, 1240, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.8, cima: 0.2 }) + P("andre", 930, 1240, 2.05, t, { dir: -1, pose: [[0, "maos"], [1.2, "grita"]], cara: "surpresa", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  Q(26, 29, "só pode ser expulsa", (t, d) => {
    const e = S(t * 5), c = [540, 790, 1.05];
    return aldeia(c, t, "noite", 0.6) + cam(c, fumaca(700 + e * 30, 1100, 1.9, t * 1.2, 1) + P("andre", 430 + e * 30, 1220, 2.2, t, { pose: "oferece", cara: "bravo", olhar: 0.8, tomba: 14 + e * 4 }) + P("tiago", 150 + e * 24, 1240, 2.15, t, { pose: "oferece", cara: "serio", olhar: 0.8, tomba: 14 + e * 4, k: 4 }));
  }, { som: [[0.1, "sombra"]] }),
  Q(26, 29, "pela oração", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.7)), c = [540, 790, lerp(1, 1.1, t / d)];
    return aldeia(c, t, "noite", 0.6) + op(u * 0.8, aldeia(c, t, "madrugada", 0.6)) + cam(c, fumaca(lerp(760, 1500, u), 900, 1.7 * (1 - 0.6 * u), t, 1 - u, 1) + clarao(540, 880, 300 + 700 * u, 0.9) + raios(540, 700, 1100 * u, t, 24, 0.45) + P("andre", 190, 1240, 2.1, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + P("tiago", 880, 1240, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", k: 4 }) + P("jesus", 540, 1215, 2.5, t, { ajoelha: 1, pose: [[0, "ora"], [d * 0.5, "ergue"]], cara: [[0, "reza"], [d * 0.6, "feliz"]], cima: 0.8 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(26, 29, "e pelo jejum.”", (t, d) => {
    const h = d * 0.14, u = ease((t - h) / 0.6), c = [540, 790, 1.08], [px, py] = chaves(t, [[h, 90, 1095], [d * 0.36, 540, 890], [d * 0.5, 540, 890], [d * 0.74, 705, 965]]);
    return casaDentro(c, t) + cam(c, clarao(560, 900, 700 * u, 0.8) + P("pedro", 300, 1200, 2.4, t, { pose: [[0, "maos"], [h, "oferece"]], cara: [[0, "serio"], [h, "feliz"], [h + 0.6, "riso"]], olhar: 0.7, cima: [[0, -0.6], [h, -0.1]] }) + P("menina2", 830, 1235, 2.4, t, { dir: -1, pose: [[0, "peito"], [d * 0.5, "oferece"]], cara: [[0, "triste"], [d * 0.3, "surpresa"], [d * 0.6, "riso"]], olhar: 0.7, cima: 0.3 }) + `<path d="M-60 1150 H430 V1320 H-60Z" fill="#8a5a34"/><rect x="-80" y="1130" width="530" height="34" rx="12" fill="#a56d3f"/>` + g(80, 1118, 1.5, `<ellipse rx="60" ry="14" fill="#c9663f"/>`) + g(px, py, 1.6, pao(1)));
  }, { tr: "funde", som: [[0.5, "vento"]], pausa: 0.6 }),
];
POSES.impoe = (t) => ({ d: [128, -190 + S(t * 3) * 3], e: [-58, -80] });
POSES.olhaMao = (t) => ({ d: [56, -176 + S(t * 6) * 4], e: [-56, -176 - S(t * 6) * 4], frente: 1 });
POSES.leva = (t) => ({ d: [96, -108 + S(t * 6) * 4], e: [-52, -84], frente: 1 });
POSES.coca = (t) => ({ d: [44 + S(t * 13) * 10, -272], e: [-60, -84], frente: 1 });
POSES.silencio = () => ({ d: [14, -160], e: [-62, -76], frente: 1 });
