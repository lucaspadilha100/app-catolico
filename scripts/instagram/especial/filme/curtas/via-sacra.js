// inclui: pecas-confissao.js
const TITULO = "O que é a Via-Sacra?";
const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV"];
const FRADE = { tunica: "#7a5638", manto: "#7a5638", faixa: "#f3ead6", cabelo: "#a89a8a", calvo: 1, barba: 1, aureola: 1, pele: 0 };
const dentroDaVia = (n, t) => {
  const ceuzinho = `<rect x="-130" y="-160" width="260" height="320" fill="#f7d9a0"/><path d="M-130 96 Q0 70 130 96 V160 H-130Z" fill="#b98f66"/>`;
  if (n === 1) return ceuzinho + `<rect x="-120" y="-150" width="36" height="250" fill="#e9dcc0"/><rect x="84" y="-150" width="36" height="250" fill="#e9dcc0"/>` + P("jesus", 0, 126, 0.86, 0, { pose: "atado", cara: "serio" });
  if (n === 4) return ceuzinho + P("maria", 66, 126, 0.72, 0, { dir: -1, pose: "ora", cara: "triste" }) + comACruz(-34, 128, 0.62, 0, { anda: 0 });
  if (n === 12) return ceuzinho + g(0, 130, 0.42, cristoNaCruz(1, 0));
  if (n === 14) return ceuzinho + sepulcro(0, 128, 0.27, 0, 0);
  return ceuzinho + comACruz(30, 128, 0.72, 0, { anda: 0 });
};
const quadro = (n, x, y, s, t) => g(x, y, s, `<path d="M0 -196 v-62 M-24 -234 H24" stroke="${OURO}" stroke-width="13" stroke-linecap="round"/><rect x="-156" y="-190" width="312" height="376" rx="12" fill="#000" opacity=".14" transform="translate(8 12)"/><rect x="-156" y="-190" width="312" height="376" rx="12" fill="#8a5a34"/><clipPath id="via${n}"><rect x="-130" y="-160" width="260" height="316"/></clipPath><g clip-path="url(#via${n})">${dentroDaVia(n, t)}</g><rect x="-58" y="166" width="116" height="60" rx="10" fill="#fff6e0" stroke="#8a5a34" stroke-width="7"/>` + txt(0, 196, 40, ROMANOS[n - 1], "#5a3a22"));
const parede = (c, t, y, s, passo, ns) => ret("#e9d3a8") + cam(c, `<rect x="-900" y="-500" width="4900" height="1660" fill="#ecd9b2"/><rect x="-900" y="940" width="4900" height="220" fill="#dcc090"/><rect x="-900" y="1150" width="4900" height="1300" fill="#c79b68"/>`) + multiplica(LILAS, 0.3) + cam(c, ns.map((n, i) => quadro(n, 140 + i * passo, y, s, t)).join(""));
const estradaDaCruz = (c, t, n = "tarde") => colinas(c, t, n) + multiplica("#d9a27a", 0.25) + cam(c, `<path d="M-900 1150 Q540 1090 2200 1150 V2400 H-900Z" fill="#d9b384"/>${vezes(10, (i) => `<ellipse cx="${-500 + i * 230}" cy="${1210 + (i % 3) * 50}" rx="46" ry="11" fill="#000" opacity=".08"/>`)}`);
const jerusalem = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, `<path d="M-900 1000 Q300 860 1000 850 Q1500 860 2000 980 V2400 H-900Z" fill="#c9a878"/>` + vezes(12, (i) => g(420 + i * 62, 880 - (i % 3) * 16, 0.5, casa(150, 190 + ((i * 53) % 4) * 50, ["#f1dcb8", "#e8cfa6", "#fbeccb"][i % 3]))) + `<path d="M380 890 ${vezes(14, () => "v-46 h28 v-20 h28 v20 v46 ").replace(/v-46 h28/g, "V844 h28").replace(/v46 /g, "")} V910 H380Z" fill="#e0c79a"/>`, 0.6) + cam(c, `<path d="M-900 1140 Q540 1080 2000 1140 V2400 H-900Z" fill="#d9b384"/><path d="M500 1106 H640 L900 2300 H100Z" fill="#efd9a8"/>`);

const planos = [
  { f: 0, t: "Por que há catorze quadros na parede da igreja?", limpo: 1, som: [[0.3, "passos"]], d: abertura("Catorze quadros", "na parede?", (t, d) => {
    const c = [lerp(560, 760, t / d), 860, 1];
    return parede(c, t, 880, 1, 380, [1, 2, 4, 6, 12]) + cam(c, P("menina", lerp(400, 590, t / d), 1590, 2.5, t, { anda: "anda", pose: [[0, "maos"], [0.9, "apontaAlto"]], cara: "surpresa", olhar: 0.5, cima: 0.8, k: 2 }) + P("homem2", lerp(700, 910, t / d), 1590, 1.8, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: 0.3, cima: 0.6, k: 5 }));
  }, "Você sabia? Em desenho") },
  Q(1, "São as estações da Via-Sacra,", (t, d) => {
    const c = [lerp(480, 1180, ease(t / d)), 800, 1];
    return parede(c, t, 640, 1.15, 450, [2, 3, 4, 5]) + cam(c, P("idosa", lerp(330, 960, ease(t / d)), 1290, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.4, cima: 0.7, k: 3 }) + P("menino", lerp(560, 1230, ease(t / d)), 1300, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.4, cima: 0.8, k: 1 }));
  }, { som: [[0, "passos"]] }),
  Q(1, "o caminho da cruz.", (t, d) => {
    const x = lerp(560, 660, t / d), c = [x - 60, 800, lerp(1, 1.08, t / d)];
    return estradaDaCruz(c, t) + cam(c, clarao(x, 780, 560, 0.7) + comACruz(x, 1210, 2, t));
  }, { tr: "funde", som: [[0, "passos"], [0.3, "vento"]] }),
  Q(2, "Elas seguem Jesus, da casa de Pilatos", (t, d) => {
    const c = zoom(t, d, 1.14, 1, 540, 800);
    return ret("#d9c2a0") + cam(c, `<rect x="-600" y="-400" width="2300" height="1550" fill="#e6d3b0"/>${[-60, 260, 830, 1150].map((x) => `<rect x="${x - 48}" y="60" width="96" height="1100" fill="#f6ead0"/><rect x="${x + 12}" y="60" width="36" height="1100" fill="#000" opacity=".07"/><rect x="${x - 66}" y="40" width="132" height="40" fill="#c9a878"/><rect x="${x - 66}" y="1110" width="132" height="44" fill="#c9a878"/>`).join("")}<rect x="-600" y="1150" width="2300" height="1300" fill="#c9a982"/>` + clarao(540, 820, 620, 0.8) + P("soldado", 150, 1210, 2, t, { olhar: 0.6, cara: "serio", k: 4, mao: `<path d="M0 150 V-330" stroke="#6b4426" stroke-width="13" stroke-linecap="round"/><path d="M0 -400 L20 -330 H-20Z" fill="#c2bcb4"/>` }) + P("jesus", 540, 1230, 2.5, t, { pose: "atado", cara: "serio", olhar: [[0, 0], [d, 0.4]] }) + P("soldado", 930, 1210, 2, t, { dir: -1, olhar: 0.6, cara: "serio", k: 7 }));
  }, { tr: "funde" }),
  Q(2, "até o sepulcro.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 560, 860);
    return colinas(c, t, "tarde") + multiplica("#7a5f9a", 0.3) + cam(c, sepulcro(650, 1150, 1.15, 0, t) + ajoelhado("mulher", 210, 1250, 2, t, { cara: "reza", roupa: { aureola: 1 } }) + ajoelhado("idosa", 960, 1250, 1.9, t, { dir: -1, cara: "triste", olhar: 0.5, k: 4 }));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(3, "Há muitos séculos, peregrinos vão a Jerusalém", (t, d) => {
    const c = [lerp(470, 600, t / d), 800, 1.04];
    return jerusalem(c, t) + cam(c, [["idoso", 60, 1.9], ["mulher", 290, 1.9], ["homem2", 540, 1.95]].map(([p, x, s], i) => P(p, x + t * 90, 1240 + (i % 2) * 24, s, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.3, k: i * 1.7 + 1, pose: i === 1 ? undefined : "lampada", mao: i === 1 ? "" : `<path d="M0 150 L6 -130" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><circle cx="6" cy="-140" r="13" fill="#a56d3f"/>` })).join(""));
  }, { tr: "desliza", som: [[0, "passos"], [0.8, "passaros"]] }),
  Q(3, "para rezar onde Jesus passou.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 860);
    return jerusalem(c, t) + cam(c, clarao(560, 820, 560, 0.9) + g(560, 1140, 1.5, `<path d="M-90 0 L-60 -50 H60 L90 0Z" fill="#b9aca0"/><path d="M0 -44 V-330 M-84 -230 H84" stroke="#cfc3b6" stroke-width="40" stroke-linecap="round"/>`) + ajoelhado("idoso", 230, 1270, 2, t, { k: 3 }) + ajoelhado("mulher", 890, 1270, 2, t, { dir: -1, k: 6 }));
  }, { som: [[0.2, "coro"]] }),
  Q(4, "Esse caminho chegou às igrejas do mundo inteiro.", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 780);
    return cam(c, ceu("dia"), 0.08) + cam(c, raios(540, 800, 1100, t, 26, 0.35) + g(540, 800, 2.1, mundo(1, S(t) * 4)) + [[-60, 0], [-30, 1], [0, 2], [30, 3], [60, 4], [-95, 5], [95, 6]].map(([r, i]) => { const a = (r - 90) * PI / 180; return g(540 + C(a) * 312, 800 + S(a) * 312, 0.27 * pop(t, 0.2 + i * 0.22, 0.4), igrejinha(t, 1), r); }).join(""));
  }, { tr: "funde", som: [[0.3, "estouro"], [0.7, "estouro"], [1.2, "estouro"]] }),
  Q(5, "São Leonardo de Porto Maurício ajudou a espalhar", (t, d) => {
    const c = [lerp(480, 600, t / d), 810, 1.02], x = lerp(500, 640, t / d);
    return adro(c, t, "ouro", 900, 0.8) + cam(c, [["menina2", 40, 2.1], ["mulher", 235, 1.75]].map(([p, dx, s], i) => P(p, x - 500 + dx, 1230, s, t, { anda: "anda", cara: "feliz", olhar: 0.6, k: i + 2 })).join("") + clarao(x, 780, 460, 0.7) + P("homem", x, 1240, 2.4, t, { anda: "anda", pose: "lampada", fala: 1, olhar: 0.3, k: 4, roupa: FRADE, mao: g(0, 90, 0.66, `<rect x="-14" y="-420" width="28" height="560" rx="5" fill="#8a5a34"/><rect x="-110" y="-330" width="220" height="26" rx="5" fill="#8a5a34"/>`) }));
  }, { tr: "desliza", som: [[0, "passos"]] }),
  Q(5, "a Via-Sacra com catorze estações.", (t, d) => {
    const c = zoom(t, d, 1.04, 1, 540, 760);
    return nave(c, t, 0.4) + cam(c, clarao(540, 700, 700, 0.7) + ROMANOS.map((r, i) => { const col = i < 12 ? i % 4 : 1 + (i - 12), lin = Math.floor(i / 4); return g(165 + col * 250, 350 + lin * 215, pop(t, 0.1 + i * 0.09, 0.3), `<rect x="-84" y="-60" width="168" height="124" rx="14" fill="#fff6e0" stroke="#8a5a34" stroke-width="10"/><path d="M0 -66 v-44 M-17 -94 H17" stroke="${OURO}" stroke-width="10" stroke-linecap="round"/>` + txt(0, 2, 60, r, "#5a3a22")); }).join(""));
  }, { som: [[0.2, "estouro"], [0.7, "estouro"], [1.2, "estouro"]] }),
  Q(6, "Em cada estação, a gente para,", (t, d) => {
    const c = [540, 800, lerp(1, 1.08, t / d)], u = sai(t / (d * 0.55));
    return parede(c, t, 560, 1.35, 760, [4, 5]) + cam(c, P("homem2", lerp(40, 560, u), 1270, 2.2, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "peito", olhar: -0.4, cima: 0.8, cara: "feliz" }) + P("menina", lerp(-220, 330, u), 1280, 2.3, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "ora", olhar: -0.2, cima: 0.8, k: 4 }));
  }, { tr: "desliza", som: [[0, "passos"]] }),
  Q(6, "lembra o que Jesus sofreu por nós", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 620, 800), x = lerp(420, 480, t / d);
    return estradaDaCruz(c, t) + multiplica("#7a5f9a", 0.2) + cam(c, clarao(560, 780, 560, 0.75) + comACruz(x, 1230, 1.8, t, { olhar: 0.7, cima: 0.1 }) + P("maria", 945, 1240, 1.8, t, { dir: -1, cara: "triste", pose: "peito", olhar: 0.7 }));
  }, { tr: "funde", som: [[0, "passos"], [0.2, "vento"]] }),
  Q(6, "e reza com ele.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 820);
    return nave(c, t) + cam(c, raios(545, 700, 900, t, 22, 0.35) + g(545, 1050, 1.05, cristoNaCruz(1, t)) + ajoelhado("mulher2", 220, 1290, 2.1, t, { k: 2 }) + ajoelhado("menino", 880, 1290, 2.6, t, { dir: -1, k: 5 }));
  }, { som: [[0, "coro"]] }),
  Q(7, "E o caminho não termina na dor:", (t, d) => {
    const c = zoom(t, d, 1.15, 1, 540, 760);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 900, 700 * ease(t / d), 0.9) + calvario(540, 1060, 1.35) + `<rect x="-900" y="1120" width="2900" height="1300" fill="#4a2f38"/>`);
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(7, "Jesus ressuscitou!", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, sepulcro(830, 1130, 0.9, 1, t) + ressuscitado(440, 1230, 2.5, t) + faiscas(440, 720, t, 0.2, 22, 520));
  }, { tr: "luz", som: [[0, "coro"], [0.3, "passaros"]] }),
  Q(8, "Reze a Via-Sacra na sua paróquia,", (t, d) => {
    const x = lerp(-40, 260, t / d), c = [x + 340, 820, 1.02];
    return adro(c, t, "tarde", 860, 1) + cam(c, clarao(860, 1040, 420, 0.8) + [["mulher2", 0, 2], ["idoso", 230, 2], ["menino2", 440, 2.4]].map(([p, dx, s], i) => P(p, x + dx, 1230 + (i % 2) * 18, s, t, { anda: "anda", cara: "feliz", olhar: 0.4, k: i * 1.7 + 1 })).join(""));
  }, { tr: "funde", som: [[0, "passos"], [0.8, "passaros"]] }),
  Q(8, "ou em casa, com a família.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 560, 460, 0.85) + cruzNaParede(540, 560, 1.5) + P("mulher", 220, 1230, 2.2, t, { cara: "reza", pose: "ora", k: 2 }) + P("menina", 480, 1260, 2.5, t, { cara: "reza", pose: "ora", k: 4 }) + P("homem2", 800, 1230, 2.2, t, { dir: -1, fala: 1, pose: "segura", olhar: 0.4, cima: -0.3, k: 6, mao: g(-10, -6, 0.6, biblia()) }));
  }, { som: [[0.1, "coro"]] }),
  { f: 9, ...fecho((t, d) => nave([540, 820, 1.06], t) + clarao(540, 800, 700, 0.8) + P("menina", 540, 1450, 4.4, t, { cara: "reza", pose: "ora" }), "A Via-Sacra completa está no app."), t: "Jesus, quero caminhar convosco!" },
];
