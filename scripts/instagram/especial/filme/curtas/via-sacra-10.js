// inclui: pecas-viasacra.js
const TITULO = "X estação: Jesus é despojado das suas vestes";
const [A, B] = ["idoso", "mulher2"];

const planos = [
  capa(10, "Décima estação. Jesus é despojado das suas vestes.", "Jesus é despojado", "das suas vestes", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 960);
    return calvario([540, 560, 1.15], t, "tarde", { luz: [540, 900, 1000], semCidade: 1 }) + cam(c, clarao(420, 1220, 760, 0.95) + jesus2(380, 1710, 2.45, t, { pose: "amarrado", cara: "triste", olhar: 0.2, cima: -0.2, roupa: SEM_MANTO }) + soldadoV(1, 850, 1690, 2.2, t, { pose: "oferece", cara: "sereno", olhar: 0.2, cima: -0.4, mao: g(-60, 10, 0.75, mantoVermelho()) }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "No Calvário,", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return calvario(c, t, "tarde", { luz: [540, 460, 900] }) + cam(c, clarao(540, 900, 520, 0.85) + soldadoV(0, 270, 1200, 1.6, t, { pose: "maos", olhar: 0.5 }) + jesus2(540, 1215, 1.75, t, { pose: "amarrado", cara: "triste", olhar: 0, cima: 0.2 }) + soldadoV(1, 810, 1200, 1.6, t, { dir: -1, pose: "maos", olhar: 0.5 }));
  }, { tr: "funde" }),
  Q(1, "tiram as vestes de Jesus.", (t, d) => {
    const u = ease((t - 0.3) / 1), c = zoom(t, d, 1.02, 1.12, 540, 800);
    return calvario(c, t, "tarde", { luz: [540, 460, 900], semCidade: 1 }) + cam(c, clarao(540, 840, 620, 0.9) + soldadoV(0, 190, 1215, 1.95, t, { pose: "maos", cara: "sereno", olhar: 0.5, cima: -0.4 }) + jesus2(520, 1235, 2.2, t, { pose: "amarrado", cara: "triste", olhar: 0, cima: [[0, 0], [1.2, -0.3]], roupa: u > 0.35 ? SEM_MANTO : {} }) + soldadoV(1, lerp(800, 880, u), 1225, 2, t, { dir: -1, pose: "leva", cara: "sereno", olhar: 0.5, cima: -0.3 }) + (u > 0.3 ? op((u - 0.3) * 4, g(lerp(620, 760, u), lerp(900, 960, u), 0.7, mantoVermelho())) : ""));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  Q(1, "“E as dividiram em quatro partes,", (t, d) => {
    const c = [540, 780, lerp(0.92, 1.12, t / d)], u = ease((t - 0.2) / 0.8);
    return ret("#a98c74") + cam(c, vezes(18, (i) => `<rect x="${-560 + (i % 6) * 390 + (Math.floor(i / 6) % 2) * 160}" y="${240 + Math.floor(i / 6) * 330}" width="370" height="310" rx="26" fill="${i % 2 ? "#b89b82" : "#a08268"}" opacity=".7"/>`) + clarao(540, 740, 760, 0.5) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => g(540 + a * lerp(60, 230, u), 740 + b * lerp(50, 205, u), 1.65, pano2(...PARTES4[i]), a * b * 5 * u)).join("") + `<g opacity="${n1(0.8 * u)}">${sombraDaCruz(540, 1500, 1.1, 0, 0.35)}</g>`);
  }, { tr: "funde" }),
  Q(1, "uma para cada soldado.”", (t, d) => {
    const c = [540, 800, lerp(1.12, 1.02, t / d)], xs = [-30, 330, 720, 1090];
    return calvario(c, t, "tarde", { luz: [540, 460, 800], semCidade: 1 }) + cam(c, xs.map((x, i) => soldadoV(i, x, 1225 + (i % 2) * 16, 2.05, t, { pose: "oferece", cara: "sereno", dir: i > 1 ? -1 : 1, olhar: [[0, 0.5], [0.4 + i * 0.12, 0.1]], cima: [[0, 0], [0.4 + i * 0.12, -0.7]], mao: g(-22, -6, 0.42, pano2(...PARTES4[i])) })).join(""));
  }, { tr: "funde" }),
  Q(2, "Pela túnica sem costura, tiram a sorte.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 760), v = cl((t - 0.5) / 1);
    return calvario([540, 900, 1.3], t, "tarde", { luz: [540, 560, 900], semCidade: 1 }) + cam(c, clarao(540, 700, 760, 0.9) + g(540, 400, 1.05, tunica2(t)) + soldadoV(1, 130, 1255, 2.1, t, { pose: "maos", cara: "sereno", olhar: 0.7, cima: -0.4 }) + soldadoV(2, 950, 1255, 2.1, t, { dir: -1, pose: "oferece", cara: "sereno", olhar: 0.7, cima: -0.4 }) + [0, 1, 2].map((i) => dado2(lerp(820, 400 + i * 130, sai(v)), lerp(1000, 1190, cl(v * 2)) - 120 * Math.abs(S(v * 7 + i)) * (1 - v), 0.95, (1 - v) * 500 + [8, -10, 14][i])).join(""));
  }, { tr: "funde", som: [[0.7, "batida"]] }),
  Q(3, "Já dizia o salmo:", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 800);
    return noiteAntiga(c, t, { estrela: [760, 430] }) + cam(c, clarao(460, 880, 520, 0.6) + autor("davi", 440, 1240, 2.4, t, { pose: "maos", cara: "triste", fala: 1, olhar: 0.5, cima: 0.4 }) + g(560, 1030, 1.9, harpa(1), 6));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(3, "“tiraram a sorte sobre a minha túnica.”", (t, d) => {
    const c = chaves(t, [[0, 440, 560, 1.9], [d, 540, 800, 0.95]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 700, 1000, 1) + raios(540, 700, 1200, t, 26, 0.35), 0.3) + cam(c, g(540, 360, 1.35, tunica2(t)) + clarao(540, 700, 500, 0.35));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(4, "Jesus fica sem nada, por amor de nós.", (t, d) => calvario([540, 740, 1.4], t, "ouro", { luz: [540, 420, 1000], semCidade: 1 }) + clarao(540, 760, 900, 0.95) + raios(540, 760, 1000, t, 24, 0.3) + jesus2(540, 1490, lerp(2.9, 3.15, ease(t / d)), t, { pose: "noPeito", cara: "triste", olhar: 0, cima: [[0, 0.5], [1.2, 0]], roupa: SEM_MANTO }), { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "E nós, a que estamos apegados?", (t, d) => {
    const c = zoom(t, d, 1.04, 1.18, 560, 860), PANOS = [["#5f8fb0", "#4a7190"], ["#c98a3c", "#a86f2c"], ["#7f9f5f", "#678448"], ["#b06a94", "#8f5277"]];
    return casaDentro(c, t) + cam(c, clarao(540, 900, 560, 0.6) + PANOS.map(([a, b], i) => `<rect x="${660 - i * 6}" y="${1168 - i * 62}" width="${280 + i * 12}" height="60" rx="18" fill="${a}"/><path d="M${668 - i * 6} ${1198 - i * 62} h${262 + i * 12}" stroke="${b}" stroke-width="7"/>`).join("") + P("mulher2", 370, 1240, 2.35, t, { pose: "queixo", cara: "triste", olhar: [[0, 0.7], [1.2, 0.1]], cima: -0.2, k: 4 }));
  }, { tr: "funde" }),
  Q(5, "Reparta com quem precisa.", (t, d) => {
    const u = ease((t - 0.2) / 0.8), c = zoom(t, d, 1.02, 1.12);
    return aldeia(c, t, "ouro") + cam(c, clarao(560, 900, 640, 0.85) + P("mulher2", 320, 1240, 2.3, t, { pose: "oferece", cara: "feliz", olhar: 0.7, k: 4 }) + P("idoso", 790, 1240, 2.2, t, { dir: -1, pose: "oferece", cara: [[0, "triste"], [0.8, "feliz"]], olhar: 0.7, k: 8 }) + g(lerp(470, 590, u), 930, 1, `<rect x="-80" y="-30" width="160" height="58" rx="18" fill="#c98a3c"/><path d="M-74 0 H74" stroke="#a86f2c" stroke-width="7"/>`));
  }, { tr: "funde", som: [[0.1, "passaros"]] }),
  Q(6, "Senhor Jesus, despojado de tudo,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 820);
    return calvario(c, t, "ouro", { luz: [540, 500, 1100], semCidade: 1 }) + cam(c, clarao(540, 820, 820, 1) + raios(540, 800, 900, t, 24, 0.35) + jesus2(540, 1235, 2.4, t, { pose: "amarrado", cara: "sereno", olhar: 0, cima: 0, roupa: SEM_MANTO }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(6, "livrai-nos do apego às coisas e da vaidade.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return naIgreja(c, t) + cam(c, rezando("mulher2", "homem", t));
  }, { tr: "funde" }),
  ...resposta(A, B),
];
