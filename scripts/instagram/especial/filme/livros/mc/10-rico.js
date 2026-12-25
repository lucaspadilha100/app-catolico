// inclui: 10-pecas.js
const mercador = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 4.4, ...o, roupa: { tunica: "#d98a4a", manto: "#5f7f4a", turbante: "#f0dcb0", faixa: "#7a3a2c", barba: 1, pele: 1, cabelo: "#2e1d10" } });
const POBRES = [["idosa", { tunica: "#b7a78f", manto: "#8d8070", veu: "#cdbfa6", faixa: "#6f6352" }], ["menino", { tunica: "#b98f68", manto: "#b98f68", faixa: "#7d5230" }], ["homem2", { tunica: "#a3a08c", manto: "#7f8a78", faixa: "#5c5a4a" }]];
const pobre = (i, x, y, s, t, o = {}) => P(POBRES[i][0], x, y, s, t, { k: i * 2.4 + 2, cara: "feliz", ...o, roupa: POBRES[i][1] });
const tapete = (s = 1) => g(0, 0, s, `<rect x="-130" y="-34" width="260" height="68" rx="34" fill="#a8323f"/><path d="M-70 -34 V34 M70 -34 V34" stroke="${OURO}" stroke-width="15"/><ellipse cx="130" rx="20" ry="34" fill="#7d211b"/><ellipse cx="130" rx="10" ry="18" fill="${OURO}"/>`);
const vaso = (cor, s = 1) => g(0, 0, s, `<path d="M-24 0 Q-66 -60 -26 -118 H26 Q66 -60 24 0Z" fill="${cor}"/><rect x="-34" y="-138" width="68" height="24" rx="10" fill="${cor}"/><path d="M-46 -66 Q0 -52 46 -66" stroke="${OURO}" stroke-width="10" fill="none"/><path d="M-26 -92 Q-42 -60 -30 -30" stroke="#fff" stroke-opacity=".5" stroke-width="8" fill="none" stroke-linecap="round"/>`);
const saco = (s = 1) => g(0, 0, s, `<path d="M-60 0 Q-84 -80 -22 -112 H22 Q84 -80 60 0Z" fill="#b98a5a"/><path d="M-26 -112 L-40 -140 M26 -112 L40 -140 M0 -112 V-142" stroke="#8a5f38" stroke-width="15" stroke-linecap="round"/><path d="M-30 -110 H30" stroke="#6b4426" stroke-width="12" stroke-linecap="round"/>${g(0, -52, 0.9, moeda())}`);
const riquezas = (s = 1) => g(0, 0, s, g(-92, 0, 0.72, bau(0, 1)) + g(98, 0, 0.66, bau(1, 0)) + g(6, -92, 0.7, bau(2, 1)) + g(-190, 0, 0.6, vaso("#5f9fb0")) + g(196, 0, 0.68, saco()) + g(92, -76, 0.5, vaso("#d98a4a")));
const balanca = (x, y, s, r) => { const a = r * PI / 180, L = 170, p = (l) => { const px = l * L * C(a), py = l * L * S(a); return `<path d="M${n1(px)} ${n1(py)} L${n1(px - 66)} ${n1(py + 120)} M${n1(px)} ${n1(py)} L${n1(px + 66)} ${n1(py + 120)}" stroke="#8a6a3a" stroke-width="6"/><path d="M${n1(px - 82)} ${n1(py + 118)} H${n1(px + 82)} Q${n1(px + 60)} ${n1(py + 164)} ${n1(px)} ${n1(py + 166)} Q${n1(px - 60)} ${n1(py + 164)} ${n1(px - 82)} ${n1(py + 118)}Z" fill="${OURO}"/>` + g(px, py + 112, 1, l < 0 ? vezes(5, (i) => `<circle cx="${-44 + i * 22}" cy="${-12 - (i % 2) * 16}" r="16" fill="#7fb04a"/>`) : `<path d="M-32 0 L-24 -46 H24 L32 0Z" fill="#7d7885"/><circle cy="-52" r="10" fill="none" stroke="#7d7885" stroke-width="8"/>`); }; return g(x, y, s, `<path d="M0 0 V300" stroke="#9a6538" stroke-width="22"/><path d="M-90 304 H90" stroke="#9a6538" stroke-width="30" stroke-linecap="round"/><path d="M${n1(-L * C(a))} ${n1(-L * S(a))} L${n1(L * C(a))} ${n1(L * S(a))}" stroke="#c9903a" stroke-width="18" stroke-linecap="round"/>${p(-1)}${p(1)}<circle r="17" fill="${OURO}"/>`); };
const portaDeLuz = (x, y, s, t, c = "") => clarao(x, y - 170 * s, 420 * s, 1) + raios(x, y - 170 * s, 560 * s, t, 20, 0.55) + g(x, y, s, `<path d="M-96 6 V-210 Q-96 -330 0 -334 Q96 -330 96 -210 V6Z" fill="#fffdf0"/>${c}<path d="M-96 6 V-210 Q-96 -330 0 -334 Q96 -330 96 -210 V6" fill="none" stroke="${OURO}" stroke-width="24"/>`);
const montanhaDeOuro = (t, n, bal = 0) => vezes(n, (i) => { const f = Math.floor(i / 3); return g((i % 3 - 1) * 62 + S(t * 6 + f * 0.7) * f * bal, -14 - f * 26, 1, `<ellipse rx="42" ry="17" fill="#b5822a"/><ellipse cy="-9" rx="42" ry="17" fill="${OURO}"/><ellipse cy="-9" rx="24" ry="9" fill="none" stroke="#b5822a" stroke-width="4"/>`); });
const trigo = (t, x0, x1, y, h = 150) => vezes(Math.floor((x1 - x0) / 34), (i) => { const x = x0 + i * 34, b = S(t * 2 + i * 0.5) * 14; return `<path d="M${x} ${y + (i % 3) * 12} Q${n1(x + b * 0.4)} ${n1(y - h * 0.5)} ${n1(x + b)} ${n1(y - h + (i % 2) * 16)}" stroke="#d9a83a" stroke-width="7" fill="none"/><ellipse cx="${n1(x + b)}" cy="${n1(y - h - 12 + (i % 2) * 16)}" rx="11" ry="28" fill="${i % 2 ? "#f0c45a" : "#e3b040"}"/>`; });
const PELE_CAMELO = "#a8323f";

const planos = [
  V10(1, 17, "Quando Jesus saiu", (t, d) => {
    const x = lerp(430, 620, t / d), c = [540, 780, 1.03];
    return estrada(c, t, "madrugada") + clarao(1000, 780, 560, 0.7) + cam(c, g(210, 1130, 1.9, casa(380, 380, "#f1dcb8", { luz: 1 })) + P("mulher", 130, 1190, 1.9, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + P("jesus", x, 1200, 2.35, t, { anda: "anda", cara: "riso", olhar: [[0, 0.5], [0.4, -0.7]], cima: -0.3 }) + P("menino2", x - 215, 1255, 2.05, t, { anda: "corre", pose: "estende", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("menina", x - 390, 1260, 2, t, { anda: "corre", pose: "acena", cara: "riso", olhar: 0.7, cima: 0.4, k: 4 }));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "porta"], [0.8, "risada"]] }),
  V10(1, 17, "para pôr-se a caminho,", (t, d) => {
    const x = 420 + 130 * t, c = [x + 100, 790, 1.02];
    return estrada(c, t) + cam(c, juntos(t, x, 1200, 1.85, [["tadeu", -480, -10], ["simao", -330, 20], ["andre", -170, -10], ["pedro", 0, 20], ["jesus", 230, 0]]) + g(x + 440, 1240 - Math.abs(S(t * 8)) * 24, 1.05, ovelha(t * 3))) + bando(700 - 80 * t, 400, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V10(1, 17, "veio um homem correndo,", (t, d) => {
    const x = 160 + 330 * t, c = [x + 130, 790, 1.06];
    return estrada(c, t) + cam(c, vezes(5, (i) => g(-300 + i * 420, 1125, 1.5, arvore(t, i))) + passada(x - 70, 1205, t) + rico(x, 1210, 2.4, t, { anda: "corre", pose: [[0, "corre"], [0.5, "procura"], [1.1, "corre"]], cara: [[0, "serio"], [0.6, "surpresa"], [1.1, "riso"]], olhar: 0.7 }) + g(x + 330 + 40 * t, 1270, 1.2, galinha(t, 0, { corre: 1, susto: 1 })) + g(x - 380 + 20 * t, 1255, 1.05, cabra(t, 2, { anda: 1, susto: 1 })));
  }, { som: [[0, "passos"], [0.5, "passos"], [1, "passos"]] }),
  V10(1, 17, "ajoelhou-se diante dele e lhe perguntou:", (t, d) => {
    const u = sai(t / 0.7), h = 0.45, c = chaves(t, [[0, 540, 780, 1], [d, 520, 800, 1.15]]);
    return estrada(c, t) + cam(c, ap("pedro", 1070, 1175, 1.95, t, { dir: -1, pose: "abre", cara: "surpresa", olhar: 0.7 }) + clarao(790, 830, 460, 0.55) + P("jesus", 800, 1200, 2.4, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: [[0, 0.1], [0.7, -0.5]] }) + (t < 0.9 ? passada(lerp(-300, 330, u), 1220, t) : "") + rico(lerp(-300, 400, u), 1225, 2.35, t, { ajoelha: [[0, 0], [h, 0], [h + 0.3, 1]], pose: [[0, "corre"], [h, "ora"]], cara: [[0, "surpresa"], [1, "feliz"]], fala: [[0, 0], [1.5, 1]], olhar: 0.7, cima: 0.6 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "batida"]] }),
  V10(2, 17, "“Bom Mestre, que devo fazer", (t, d) => estrada([540, 750, 1.35], t) + clarao(1000, 700, 620, 0.6) + P("jesus", 960, 1360, 2.9, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.4 }) + rico(390, 1520, 3.2, t, { pose: [[0, "peito"], [0.6, "oferece"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.5, inclina: S(t * 3) * 4 }), { tr: "funde" }),
  V10(2, 17, "para alcançar a vida eterna?”", (t, d) => {
    const u = t / d, c = [540, lerp(820, 740, ease(u)), 1.04];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 110, 1000) + cam(c, monte(980, 60, 1, "#26345f"), 0.4) + cam(c, `<path d="M-900 1150 Q540 1090 2000 1150 V2400 H-900Z" fill="#33405e"/>` + vezes(11, (i) => { const q = i / 11, a = pop(t, 0.1 + i * 0.09, 0.35); return a > 0 ? `<ellipse cx="${n1(400 + 330 * q + S(q * 7) * 40)}" cy="${n1(1080 - 560 * q)}" rx="${n1(46 * a * (1 - q * 0.6))}" ry="${n1(12 * a * (1 - q * 0.6))}" fill="#fff1c0" opacity=".9"/>` : ""; }) + portaDeLuz(770, 520, 0.62, t) + rico(310, 1225, 2.5, t, { pose: [[0, "maos"], [0.5, "alto"]], cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7, cima: 0.9 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V10(3, 18, "Jesus lhe disse: “Por que me chamas bom?", (t, d) => estrada([540, 740, lerp(1.35, 1.45, t / d)], t, "ouro") + clarao(600, 740, 800, 0.6) + rico(150, 1540, 2.6, t, { pose: "ora", cara: [[0, "feliz"], [1.3, "surpresa"]], olhar: 0.7, cima: 0.8 }) + P("jesus", 640, 1500, 3.4, t, { dir: -1, pose: [[0, "maos"], [1, "peito"]], fala: 1, cara: "feliz", olhar: 0.6, cima: -0.3, inclina: [[0, 0], [1.1, 6]] }), { tr: "funde" }),
  V10(4, 18, "Ninguém é bom, a não ser só Deus.", (t, d) => {
    const u = ease((t - 0.3) / 1), c = [540, 780, lerp(1.1, 1, t / d)];
    return colinas(c, t, "madrugada") + op(u, colinas(c, t, "ouro")) + cam(c, feixe(560, -300, 560, 1200, 130, 480 * u, 0.95) + clarao(560, 240, 760 * u, 1) + raios(560, 240, 1000 * u, t, 26, 0.6) + clarao(560, 800, 620 * u, 0.9) + P("jesus", 580, 1195, 2.5, t, { pose: [[0, "peito"], [0.4, "ergue"], [d * 0.7, "abre"]], fala: 1, cara: "feliz", cima: [[0, 0.1], [0.5, 0.8]] }) + rico(170, 1220, 2, t, { ajoelha: 1, pose: "ora", cara: "surpresa", olhar: 0.6, cima: 0.8 }) + g(1010, 1220, 1.15, vira(ovelha(t))));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V10(5, 19, "Conheces os mandamentos:", (t, d) => {
    const u = pop(t, 0.1, 0.6), c = [540, 760, lerp(1, 1.12, t / d)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, monte(1020, 70, 1, "#a8644a") + monte(1140, 30, 3, "#8c523c"), 0.6) + clarao(540, 740, 900 * u, 1) + raios(540, 740, 1100 * u, t, 24, 0.55) + cam(c, g(540, 800 + S(t * 2) * 8, 4.6 * u, tabuas(1), S(t * 1.6) * 2)) + faiscas(540, 740, t, 0.5, 20, 560);
  }, { tr: "luz", som: [[0.2, "trovao"]] }),
  V10(5, 19, "não cometas adultério,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)];
    return colinas(c, t, "ouro") + cam(c, g(160, 1140, 2, arvore(t, 1)) + clarao(540, 800, 520, 0.7) + g(540, 480 + S(t * 3) * 8, pop(t, 0.3, 0.5), aliancas(0, 0, 0.75, 1)) + ele(405, 1205, 2.2, t, { pose: "daMao", cara: "riso", olhar: 0.7 }) + ela(810, 1210, 2.05, t, { dir: -1, pose: "daMao", cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.4, "coro"]] }),
  V10(5, 19, "não mates,", (t, d) => {
    const h = 0.4, u = ease((t - h) / 0.3), c = [540, 790, 1.06];
    return colinas(c, t) + cam(c, P("homem", lerp(330, 400, u), 1210, 2.3, t, { pose: [[0, "ergue"], [h, "abraca"]], cara: [[0, "bravo"], [h, "feliz"]], olhar: 0.7, mao: "" }) + P("homem2", lerp(840, 720, u), 1215, 2.2, t, { dir: -1, pose: [[0, "nega"], [h + 0.1, "abraca"]], cara: [[0, "surpresa"], [h + 0.2, "riso"]], olhar: 0.7 }) + g(330 - 150 * u, 420 + 810 * u * u, 0.62, pedra(), -80 * u)) + poeirao(180, 1230, t, h + 0.3, 7, 0.9);
  }, { tr: "desliza", som: [[0.7, "batida"]] }),
  V10(5, 19, "não roubes,", (t, d) => {
    const h = 0.35, u = ease((t - h) / 0.4), c = [540, 800, 1.1], maca = `<circle r="26" fill="#e2453a"/><path d="M0 -22 q4 -18 16 -22" stroke="#6b4426" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="-34" rx="13" ry="7" fill="#5a9448"/>`;
    return aldeia(c, t) + cam(c, mercador(800, 1180, 2.1, t, { dir: -1, pose: [[0, "peito"], [h + 0.2, "abre"]], cara: [[0, "surpresa"], [h + 0.2, "riso"]], olhar: 0.7, cima: -0.2 }) + `<rect x="560" y="1110" width="460" height="150" rx="14" fill="#a56d3f"/>` + vezes(9, (i) => g(610 + i * 45, 1096 - (i % 2) * 18, 0.92, maca)) + P("menino", 300, 1255, 2.7, t, { pose: [[0, "carrega"], [h, "estende"]], cara: [[0, "triste"], [h + 0.3, "riso"]], olhar: 0.7, cima: 0.3 }) + g(lerp(300, 540, u), lerp(1060, 1040, u), 1.15, maca));
  }, { tr: "desliza", som: [[0.7, "risada"]] }),
  V10(5, 19, "não dês falso testemunho,", (t, d) => {
    const h = d * 0.42, c = chaves(t, [[0, 540, 780, 1], [d, 470, 790, 1.12]]);
    return sinagoga(c, t) + cam(c, P("simeao", 560, 1090, 1.8, t, { pose: "maos", cara: [[0, "serio"], [h + 0.3, "feliz"]], olhar: [[0, 0.6], [h, -0.6]], roupa: { turbante: "#fff6e0" } }) + `<rect x="400" y="1030" width="320" height="170" rx="12" fill="#8a5a34"/><rect x="380" y="1016" width="360" height="28" rx="10" fill="#a9713f"/>` + P("mulher2", 900, 1210, 2.05, t, { dir: -1, pose: [[0, "nega"], [h + 0.2, "peito"]], cara: [[0, "triste"], [h + 0.2, "riso"]], olhar: 0.6 }) + P("homem2", 200, 1215, 2.2, t, { pose: [[0, "aponta"], [h, "peito"]], cara: [[0, "bravo"], [h, "triste"], [h + 0.5, "feliz"]], fala: [[0, 1], [h, 0], [h + 0.3, 1]], olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.7, "batida"]] }),
  V10(5, 19, "não cometas fraudes,", (t, d) => {
    const h = d * 0.45, r = t < h ? 13 + S(t * 9) : 13 * (1 - ease((t - h) / 0.3)) + 5 * S((t - h) * 14) * Math.max(0, 1 - (t - h) / 0.6), c = [540, 800, 1.12];
    return aldeia(c, t, "ouro") + cam(c, mercador(705, 1190, 2.35, t, { dir: -1, pose: [[0, "apertaPrato"], [h, "cobre"]], cara: [[0, "feliz"], [h, "surpresa"]], olhar: [[0, 0.3], [h, 0.8]] }) + `<rect x="240" y="1150" width="640" height="150" rx="14" fill="#a56d3f"/>` + balanca(400, 850, 0.98, r) + g(110, 1255, 1.9, ovelha(t * (t < h ? 0.3 : 2))) + (t < h ? "" : g(130, 1060, 0.9 * pop(t, h, 0.3), `<path d="M0 -60 L16 -110 M40 -44 L82 -78 M-40 -44 L-70 -84" stroke="#fff3c0" stroke-width="12" stroke-linecap="round"/>`)));
  }, { tr: "desliza", som: [[0.3, "sombra"], [0.9, "risada"]] }),
  V10(5, 19, "honra teu pai e tua mãe.”", (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return casaDentro(c, t) + cam(c, clarao(640, 860, 560, 0.6) + `<rect x="560" y="1090" width="470" height="150" rx="20" fill="#8a5a34"/>` + P("idoso", 790, 1165, 2.05, t, { ajoelha: 1, pose: "maos", cara: "riso", olhar: -0.7 }) + P("idosa", 990, 1165, 2, t, { ajoelha: 1, dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + P("homem", lerp(-120, 330, u), 1225, 2.3, t, { anda: u < 0.95 ? "anda" : 0, pose: "oferece", cara: "riso", olhar: 0.7, cima: 0.1, mao: g(-6, -26, 0.8, tigela("#a8643a", "#e0a03a") + vezes(2, (i) => `<path d="M${-14 + i * 26} -34 q${n1(S(t * 5 + i) * 12)} -22 0 -44" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`)) }) + P("menina", 170, 1265, 2, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-6, -20, 0.8, pao()) }));
  }, { tr: "desliza", som: [[0.7, "risada"]] }),
  V10(6, 20, "Ele respondeu: “Mestre, tudo isso eu tenho observado", (t, d) => estrada([540, 760, 1.3], t) + ap("andre", 930, 1400, 2.4, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + ap("joao", 110, 1400, 2.4, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + rico(530, 1470, 3, t, { pose: [[0, "maos"], [0.8, "peito"]], fala: 1, cara: "riso", olhar: [[0, 0.6], [1.4, -0.4], [d, 0.5]], cima: 0.2 }) + vezes(5, (i) => { const a = pop(t, 0.9 + i * 0.32, 0.35); return a <= 0 ? "" : g(230 + i * 155, 470 - S((i / 4) * PI) * 50, a * 0.8, `<circle r="62" fill="#fff6e0"/><path d="M-26 0 L-6 22 L30 -24" stroke="#5a9448" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); }), { tr: "funde", som: [[1, "batida"], [1.6, "batida"], [2.2, "batida"]] }),
  V10(6, 20, "desde a minha juventude.”", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return casaDentro(c, t) + multiplica("#ffd9a0", 0.35) + cam(c, clarao(540, 900, 600, 0.6) + P("idoso", 760, 1200, 2.3, t, { dir: -1, pose: "estende", fala: 1, cara: "riso", olhar: 0.6, cima: -0.4 }) + P("menino", 330, 1235, 3, t, { pose: "parte1", cara: [[0, "serio"], [0.6, "riso"]], fala: [[0, 0], [0.6, 1]], olhar: 0.2, cima: -0.4, roupa: { tunica: RICO.tunica, manto: RICO.tunica, faixa: OURO, pele: 0, cabelo: "#4a2c16", turbante: RICO.turbante } }) + g(330, 1055, 0.72, rolo(t * 1.5, 1, 1, 5)) + g(560, 1290, 1.1, `<g transform="scale(-1 1)">${ovelha(t)}</g>`));
  }, { tr: "luz", som: [[0.8, "risada"]] }),
  V10(7, 21, "Jesus olhou para ele com afeto e lhe disse:", (t, d) => {
    const u = ease(t / d);
    return estrada([540, 730, 1.5], t, "ouro") + clarao(600, 700, 1000, 0.9) + raios(600, 700, 1100, t, 22, 0.3) + P("jesus", 620, lerp(1530, 1570, u), lerp(3.6, 3.95, u), t, { dir: -1, pose: [[0, "parado"], [0.6, "peito"]], cara: "feliz", fala: [[0, 0], [d * 0.72, 1]], olhar: [[0, 0.1], [0.5, 0.65]], cima: [[0, 0.1], [0.6, -0.4]], inclina: [[0, 0], [0.9, 8]] }) + rico(90, 1560, 2.3, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.8 });
  }, { tr: "funde", musica: "sereno", som: [[0.4, "coro"]] }),
  V10(7, 21, "“Só te falta uma coisa:", (t, d) => estrada([540, 750, 1.35], t, "ouro") + clarao(640, 760, 700, 0.6) + rico(230, 1450, 2.7, t, { pose: "maos", cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.7, cima: 0.3 }) + P("jesus", 760, 1450, 3, t, { dir: -1, pose: [[0, "maos"], [0.3, "alto"]], fala: 1, cara: "feliz", olhar: 0.6, cima: -0.1 }) + luzViva(448, 645 + S(t * 4) * 6, 40 * pop(t, 0.5, 0.4) + 0.1, t)),
  V10(8, 21, "vai, vende tudo o que tens,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.08], [d, 540, 780, 0.98]]), v = (k) => (t * 0.55 + k) % 1;
    return estrada(c, t, "dia") + cam(c, g(540, 1120, 1.12, mansao(0)) + [["homem", 0, tapete(1)], ["mulher2", 0.36, vaso("#5f9fb0", 1)], ["homem2", 0.7, saco(1)]].map(([n, k, q], i) => { const u = v(k), l = i % 2 ? -1 : 1, x = 540 + l * (80 + 720 * u); return op(cl(u * 8) * cl((1 - u) * 8), P(n, x, 1215 + i * 14, 1.75, t, { dir: l, anda: "anda", pose: "ergue", cara: "riso", olhar: 0.6, k: i * 2 }) + g(x, [742, 744, 752][i] - Math.abs(S(t * 8.5)) * 10, 0.95, q, S(t * 7) * 4)); }).join("") + rico(540, 1250, 2, t, { pose: "abre", cara: "surpresa", olhar: S(t * 4) * 0.9 }));
  }, { tr: "desliza", som: [[0.2, "batida"], [0.8, "passos"], [1.3, "batida"]] }),
  V10(8, 21, "dá aos pobres,", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.12, t / d)], u = ease((t - 0.25) / 0.6);
    return aldeia(c, t, "ouro", 0.5) + cam(c, clarao(560, 900, 480, 0.7) + rico(300, 1205, 2.35, t, { pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.2 }) + pobre(0, 800, 1215, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.7 }) + pobre(1, 630, 1262, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.8, "alegria"]], cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7, cima: 0.5 }) + pobre(2, 1000, 1205, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + g(lerp(545, 720, u), lerp(900, 940, u) - 90 * S(u * PI), 1.05, bolsa) + vezes(3, (i) => { const w = cl((t - 0.5 - i * 0.12) / 0.5); return w > 0 && w < 1 ? g(720 + i * 14, 930 + 90 * w, 0.7, moeda()) : ""; }));
  }, { tr: "desliza", som: [[0.6, "risada"]] }),
  V10(8, 21, "e terás um tesouro no céu.", (t, d) => {
    const u = ease((t - 0.3) / 0.6), c = [540, 780, lerp(1, 1.12, t / d)];
    return nuvemDoCeu(c, t) + cam(c, nuvem(230, 1110, 2.4, 1, "#fff") + nuvem(560, 1130, 1.9, 1, "#fff8e4") + g(540, 1060, 2, bau(t, u)) + luzViva(540, lerp(860, 660, u), 70 * u + 1, t) + (u > 0.3 ? g(540, lerp(860, 660, u), 1.5 * u, coracao(0, 0, 1, t)) : "")) + faiscas(540, 700, t, 0.6, 26, 560) + g(lerp(-100, 300, t / d), 420, 1, ave(t));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V10(8, 21, "Depois vem e segue-me.”", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.12], [d, 560, 780, 1]]);
    return colinas(c, t, "ouro") + clarao(760, 640, 820, 0.9) + cam(c, `<path d="M380 1400 Q520 1240 640 1120 Q720 1030 800 960 H840 Q800 1060 760 1140 Q720 1240 860 1420Z" fill="#f6e2b4"/>` + P("jesus", 660, 1185, 2.5, t, { pose: [[0, "acena"], [0.7, "puxa"]], fala: 1, cara: "riso", olhar: -0.7 }) + rico(180, 1235, 2.25, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.2 })) + bando(60 + 160 * t, 380, t, 5, "#fff");
  }, { tr: "funde", som: [[0.4, "vento"]] }),

  V10(9, 22, "Ao ouvir essas palavras, o homem ficou desgostoso", (t, d) => {
    const h = d * 0.45, u = ease((t - h) / 0.8);
    return estrada([540, 740, 1.45], t, "tarde") + multiplica("#7a6a9a", 0.4 * u) + clarao(960, 700, 600, 0.6 * (1 - 0.4 * u)) + rico(500, 1530, 3.6, t, { pose: [[0, "maos"], [h, "peito"]], cara: [[0, "surpresa"], [h, "triste"]], olhar: [[0, 0.6], [h, 0.6], [h + 0.8, -0.4]], cima: [[0, 0.4], [h, 0.2], [h + 0.8, -0.8]], inclina: [[0, 0], [h, 0], [h + 0.8, 9]] });
  }, { tr: "funde", som: [[1.5, "sombra"]] }),
  V10(9, 22, "e foi embora muito triste,", (t, d) => {
    const x = lerp(560, 330, t / d), c = [540, 780, lerp(1.08, 1, t / d)];
    return estrada(c, t, "tarde", "#dcae84") + multiplica("#7a6a9a", 0.35) + cam(c, `<path d="M${n1(x + 30)} 1214 L${n1(x + 420)} 1240 L${n1(x + 400)} 1262 L${n1(x - 20)} 1236Z" fill="#000" opacity=".16"/>` + clarao(890, 860, 420, 0.7) + P("jesus", 910, 1185, 1.95, t, { dir: -1, pose: "estende", cara: "triste", olhar: 0.7 }) + rico(x, 1220, 2.3, t * 0.75, { dir: -1, anda: "anda", pose: "desaba", cara: "triste", olhar: 0.2, cima: -0.8, inclina: 8, tomba: 4 })) + folhasAoVento(t, 9);
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "vento"]] }),
  V10(9, 22, "porque tinha muitos bens.", (t, d) => {
    const c = chaves(t, [[0, 500, 900, 1.7], [d, 540, 780, 1]]);
    return estrada(c, t, "tarde", "#dcae84") + multiplica("#8a7aa0", 0.25) + cam(c, g(210, 1115, 0.95, mansao(1)) + g(930, 1125, 0.9, camelo(t, 0, 1)) + g(1250, 1125, 0.9, camelo(t, 0, 4, "#2f8078")) + g(-160, 1125, 1.1, vaca(t)) + g(780, 1230, 1.15, riquezas()) + g(230, 1235, 1, riquezas()) + rico(500, 1240, 2.2, t, { pose: "carrega", cara: "triste", olhar: S(t * 2) * 0.7, cima: -0.4 }) + g(505, 1040, 0.62, bau(t, 0)));
  }, { tr: "funde", som: [[0.4, "batida"], [1, "sombra"]] }),
  V10(10, 23, "Jesus olhou ao redor e disse aos seus discípulos:", (t, d) => {
    const c = chaves(t, [[0, 400, 790, 1.12], [d * 0.6, 660, 790, 1.12], [d, 540, 780, 1.02]]);
    return estrada(c, t, "ouro") + cam(c, clarao(540, 850, 560, 0.6) + [["mateus", -90, 1], ["andre", 95, 1], ["pedro", 285, 1], ["tiago", 795, -1], ["joao", 980, -1], ["simao", 1160, -1]].map(([n, x, e], i) => ap(n, x, 1195 + (i % 2) * 28, 1.95, t, { dir: e, pose: ["maos", "queixo", "peito"][i % 3], cara: i % 2 ? "surpresa" : "serio", olhar: 0.7 })).join("") + P("jesus", 540, 1225, 2.45, t, { pose: [[0, "maos"], [d * 0.6, "oferece"]], fala: [[0, 0], [d * 0.55, 1]], cara: "serio", olhar: [[0, -0.8], [d * 0.5, 0.8], [d, 0]] }));
  }, { tr: "funde" }),
  V10(11, 23, "“Como é difícil para os que têm riquezas", (t, d) => {
    const x = lerp(430, 520, t / d) + S(t * 5) * 10, p = S(t * 5) * 5, c = [540, 780, 1.02], y = (a) => 1300 - a * 0.28;
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(60 + t * 14, 300, 1), 0.2) + cam(c, monte(1000, 50, 1, "#a7d58c"), 0.4) + cam(c, `<path d="M-900 1552 L2000 740 V2400 H-900Z" fill="#7fb878"/><path d="M-900 1552 L2000 740 V800 L-900 1612Z" fill="#efd9a0"/>` + g(x - 260, y(x - 260) + 10, 1.15, riquezas(), -15.6) + `<path d="M${n1(x - 130)} ${n1(y(x) - 60)} Q${n1(x)} ${n1(y(x) - 110)} ${n1(x + 170)} ${n1(y(x) - 240)}" stroke="#8a6a3a" stroke-width="14" fill="none"/>` + P("rei", x + 210, y(x + 210) + 8, 2.05, t, { pose: "puxa", cara: "bravo", olhar: 0.7, tomba: 16 + p, roupa: { coroa: 0, turbante: "#f1e2c0" } }) + vezes(3, (i) => { const u = (t * 1.4 + i / 3) % 1; return `<path transform="translate(${n1(x + 250 + i * 34 + u * 40)} ${n1(y(x) - 520 - 60 * S(u * PI))})" d="M0 -14 Q11 2 0 10 Q-11 2 0 -14Z" fill="#8fd4f5" opacity="${(1 - u).toFixed(2)}"/>`; }));
  }, { tr: "desliza", som: [[0.3, "batida"], [1.1, "batida"], [2, "batida"]] }),
  V10(11, 23, "entrar no Reino de Deus!”", (t, d) => {
    const h = 0.6, em = sai(t / h), k = t > h ? S((t - h) * 9) * 6 : 0, c = [540, 790, 1.06];
    return nuvemDoCeu(c, t) + cam(c, portaDeLuz(800, 1190, 1.5, t) + P("rei", lerp(-60, 520, em) + k, 1225, 2, t, { anda: t < h ? "corre" : 0, pose: t < h ? "corre" : [[0, "empurra"], [h + 0.9, "coca"]], cara: t < h ? "riso" : "surpresa", olhar: 0.7, tomba: 6, roupa: { coroa: 0, turbante: "#f1e2c0" } }) + g(lerp(-90, 490, em) + k, 1100, 1.05, `<path d="M-160 0 H160" stroke="#6b4426" stroke-width="26" stroke-linecap="round"/>` + g(-90, -14, 0.75, bau(t, 0)) + g(86, -14, 0.75, bau(t, 0)) + g(0, -96, 0.7, saco()) + g(-130, -100, 0.5, vaso("#5f9fb0")) + g(120, -100, 0.55, saco()), k)) + estouro(690, 860, t, h, 200);
  }, { tr: "luz", som: [[0.6, "batida"], [1.2, "risada"]] }),
  V10(12, 24, "Os discípulos ficaram assombrados com essas palavras.", (t, d) => {
    const c = chaves(t, [[0, 140, 800, 1.35], [d * 0.7, 940, 800, 1.35], [d, 540, 780, 1]]);
    return estrada(c, t) + cam(c, [["tome", -60], ["pedro", 140], ["andre", 345], ["mateus", 550], ["tiago", 750], ["joao", 950], ["simao", 1140]].map(([n, x], i) => ap(n, x, 1200 + (i % 2) * 30, 2.1, t, { dir: i > 3 ? -1 : 1, pose: [[0, "parado"], [0.2 + i * 0.3, ["cobre", "grita", "coca", "peito", "maos", "cobre", "peito"][i]]], cara: "surpresa", olhar: S(t * 4 + i) * 0.7, cima: 0.2 })).join(""));
  }, { tr: "funde", som: [[0.4, "estouro"], [1.5, "estouro"]] }),
  V10(13, 24, "Mas Jesus continuou:", (t, d) => estrada([540, 740, 1.45], t, "ouro") + clarao(540, 740, 820, 0.7) + ap("pedro", 1010, 1430, 2.3, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + P("jesus", 500, 1500, 3.5, t, { pose: [[0, "peito"], [0.4, "maos"]], fala: [[0, 0], [0.3, 1]], cara: "feliz", olhar: [[0, -0.6], [0.6, 0.6]], cima: -0.1 })),
  V10(13, 24, "“Filhinhos, como é difícil entrar no Reino de Deus", (t, d) => {
    const u = ease((t - 0.2) / d), pt = (q) => [250 + 480 * q + S(q * 9) * 150 * (1 - q), 1200 - 640 * q], c = [540, lerp(820, 740, t / d), lerp(1.12, 1, t / d)];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(745, 460, 620, 1), 0.6) + cam(c, `<path d="M-700 1230 Q260 1040 560 700 Q700 520 770 520 Q850 540 960 780 Q1200 1100 1900 1230 V2400 H-700Z" fill="#7a6a94"/><path d="M770 520 Q850 540 960 780 Q1200 1100 1900 1230 V1500 H900 Q960 900 770 520Z" fill="#000" opacity=".12"/>` + vezes(46, (i) => { const [x, y] = pt(i / 46); return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(40 - 30 * i / 46)}" ry="${n1(13 - 9 * i / 46)}" fill="#f0d9b0"/>`; }) + portaDeLuz(740, 540, 0.34, t) + [0, 0.13, 0.25].map((a, i) => { const q = Math.max(0.02, 0.72 * u + 0.18 - a), [x, y] = pt(q); return P(["mulher", "homem2", "idoso"][i], x, y + 6, 1.35 - 0.9 * q, t, { anda: "anda", cara: "feliz", olhar: 0.5, cima: 0.7, k: i * 2 }); }).reverse().join("") + `<path d="M-900 1230 Q540 1190 2000 1230 V2400 H-900Z" fill="#544a70"/>`);
  }, { tr: "funde", som: [[0.5, "passos"], [1.6, "passos"]] }),
  V10(13, 24, "para os que confiam nas riquezas!", (t, d) => {
    const h = d * 0.62, u = cl((t - h) / 0.7), c = [540, 780, 1.03], b = S(t * 4) * lerp(2, 9, cl(t / h));
    return palacio(c, t) + cam(c, (u <= 0 ? g(540, 1225, 1.25, montanhaDeOuro(t, 39, 1.6)) : vezes(26, (i) => g(540 + (sem(i) - 0.5) * (300 + 900 * u), lerp(860 + sem(i + 3) * 300, 1250, u * u) - 260 * S(u * PI) * sem(i + 6), 1.2, moeda(30), t * 400 + i * 30))) + P("rei", 540 + b * 5 + 60 * u, lerp(815, 1225, u * u), 1.75, t, { pose: [[0, "peito"], [h * 0.6, "abre"], [h, "alegria"]], cara: [[0, "feliz"], [h * 0.6, "surpresa"]], tomba: b + 14 * S(u * PI), olhar: S(t * 5) * 0.7, voa: u < 1 ? 1 : 0 }) + g(180, 1245, 1.1, galinha(t, 1, { susto: 1, corre: u > 0 ? 1 : 0 }))) + poeirao(540, 1230, t, h + 0.6, 11, 1.5);
  }, { tr: "sobe", som: [[0.4, "batida"], [1.7, "estouro"]] }),
  V10(14, 25, "É mais fácil um camelo", (t, d) => {
    const x = lerp(-60, 520, t / d), c = [540, 780, 1.05];
    return ermo(c, t, "ouro") + cam(c, g(x, 1200, 2, camelo(t, 1, 0, PELE_CAMELO, { cabeca: -6 })) + g(x + 330, 480 + S(t * 5) * 14, 0.95, borboleta(t, "#e2583e")) + g(x - 420, 1235, 1.05, galinha(t, 0, { corre: 1 })) + g(x - 540, 1245, 0.8, galinha(t, 2, { corre: 1 })));
  }, { tr: "desliza", musica: "caminho", som: [[0.1, "passos"], [0.8, "passos"], [1.2, "risada"]] }),
  V10(14, 25, "passar pelo buraco de uma agulha", (t, d) => {
    const h = 0.5, x = lerp(120, 330, sai(t / h)) + (t > h ? Math.max(0, S((t - h) * 5)) * 26 : 0), q = t > h ? S((t - h) * 24) * 2 : 0, c = [540, 780, 1.05];
    return ermo(c, t, "ouro") + cam(c, g(x, 1195, 1.75, camelo(t, 1, 0, PELE_CAMELO, { cabeca: 8 })) + g(840, 650, 1.4, agulha(1), q) + `<path d="M-1200 1290 Q300 1260 2300 1290 V2400 H-1200Z" fill="#eebf78"/><ellipse cx="840" cy="1296" rx="80" ry="14" fill="#c99650"/>` + P("menino2", 1010, 1275, 2, t, { dir: -1, pose: "cobre", cara: "riso", olhar: 0.7, cima: 0.7 }) + vezes(4, (i) => { const u = (t * 1.6 + i / 4) % 1; return t > h ? `<circle cx="${n1(120 - u * 140 + i * 40)}" cy="${n1(1205 - 50 * u)}" r="${n1(14 + 30 * u)}" fill="#fff" opacity="${(0.6 * (1 - u)).toFixed(2)}"/>` : ""; })) + (t > h ? estouro(770, 620, (t - h) % 1.26, 0.1, 130) : "");
  }, { som: [[0.6, "batida"], [1.4, "risada"], [1.9, "batida"]] }),
  V10(14, 25, "do que um rico", (t, d) => {
    const c = [540, 790, 1.08], x = lerp(200, 420, t / d);
    return ermo(c, t, "ouro") + cam(c, P("rei", x, 1220, 2.3, t, { anda: "anda", pose: "carrega", cara: "serio", olhar: 0.7, tomba: S(t * 8) * 4, roupa: { coroa: 0, turbante: "#f1e2c0" } }) + g(x + 6, 1010, 0.95, bau(t, 0)) + g(x - 150, 1100, 0.9, saco(), -14) + g(x + 160, 1110, 0.9, saco(), 14) + g(970, 1210, [-1.2, 1.2], camelo(t, 0, 2, PELE_CAMELO, { cabeca: 6 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"]] }),
  V10(14, 25, "entrar no Reino de Deus.”", (t, d) => {
    const h = 0.45, u = sai(t / h), k = t > h ? S((t - h) * 11) * 5 : 0, c = [540, 790, 1.05];
    return nuvemDoCeu(c, t) + cam(c, portaDeLuz(680, 1190, 1.55, t) + P("rei", lerp(120, 455, u) + k, 1225, 2.05, t, { pose: "empurra", cara: "surpresa", olhar: 0.7, tomba: 9, roupa: { coroa: 0, turbante: "#f1e2c0" } }) + g(lerp(270, 610, u) + k, 1170, 1.5, bau(t, 0)) + g(lerp(270, 610, u) + k, 1006, 1.05, saco()) + g(150, 1200, 1.15, camelo(t, 0, 0, PELE_CAMELO, { cabeca: S(t * 3) * 8 }))) + estouro(600, 960, t, h, 220);
  }, { tr: "luz", som: [[0.45, "batida"], [1.1, "risada"]] }),
  V10(15, 26, "Eles ficaram ainda mais espantados", (t, d) => {
    const c = [540, 780, lerp(1, 1.14, t / d)], q = S(t * 28) * 3;
    return estrada(c, t) + cam(c, [["filipe", 90, 1180], ["tadeu", 990, 1180], ["andre", 300, 1205], ["tiago", 780, 1205], ["pedro", 540, 1235]].map(([n, x, y], i) => ap(n, x + q * (i % 2 ? 1 : -1), y + salto(t, 0.15 + i * 0.06, 90, 0.4), 2.2, t, { dir: x > 540 ? -1 : 1, pose: ["abre", "cobre", "cobre", "grita", "ergue"][i], cara: "surpresa", olhar: i === 4 ? 0 : 0.6, cima: 0.3 })).join("")) + estouro(540, 760, t, 0.15, 640);
  }, { tr: "funde", som: [[0.15, "estouro"], [0.9, "risada"]] }),
  V10(15, 26, "e diziam uns aos outros:", (t, d) => {
    const i = Math.floor((t / d) * 4) % 4, l = [["mateus", 70, 1], ["pedro", 330, 1], ["joao", 750, -1], ["filipe", 1010, -1]];
    return estrada([540, 750, 1.3], t) + l.map(([n, x, e], j) => ap(n, x, 1440 + (j % 2) * 30, 2.55, t, { dir: j === i ? -e : e, pose: j === i ? "boca" : ["queixo", "ouvido", "ouvido", "coca"][j], fala: j === i ? 1 : 0, cara: j === i ? "serio" : "surpresa", olhar: 0.8, inclina: j === i ? 9 : 0 })).join("");
  }, { som: [[0.3, "sombra"]] }),
  V10(15, 26, "“Então quem pode se salvar?”", (t, d) => {
    const c = [540, lerp(860, 760, t / d), lerp(1.2, 1, t / d)];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 120, 1000) + cam(c, monte(1030, 50, 1, "#26345f"), 0.4) + cam(c, `<path d="M-900 1150 Q540 1080 2000 1150 V2400 H-900Z" fill="#33405e"/>` + [["mateus", -250], ["tome", -60], ["andre", 130], ["pedro", 330], ["joao", 540], ["tiago", 750], ["filipe", 950], ["simao", 1140], ["tadeu", 1340]].map(([n, x], i) => ap(n, x, 1190 + (i % 2) * 24, 1.6, t, { dir: x > 540 ? -1 : 1, pose: ["maos", "peito", "ora"][i % 3], cara: i % 2 ? "surpresa" : "triste", olhar: 0.3, cima: 0.9 })).join("")) + pergunta(540, 500, 330, t, 0.4);
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  V10(16, 27, "Jesus olhou para eles e disse:", (t, d) => estrada([540, 730, lerp(1.4, 1.55, t / d)], t, "ouro") + clarao(540, 700, 900, 0.8) + P("jesus", 540, 1540, 3.8, t, { pose: [[0, "parado"], [0.6, "maos"]], fala: [[0, 0], [d * 0.7, 1]], cara: [[0, "serio"], [0.7, "feliz"]], olhar: [[0, -0.7], [0.8, 0.7], [d, 0]], cima: [[0, 0], [1, -0.1]] }), { tr: "funde" }),
  V10(16, 27, "“Para os homens isso é impossível,", (t, d) => {
    const h = d * 0.62, k = t < h ? S(t * 9) * 8 : 0, c = [540, 780, 1.03];
    return ermo(c, t) + cam(c, g(610 + k, 1195, 1.7, camelo(t, 0, 0, PELE_CAMELO, { cabeca: t < h ? 10 : -4 })) + g(1010, 690, 1.25, agulha(1), k * 0.2) + `<path d="M-1200 1290 Q300 1260 2300 1290 V2400 H-1200Z" fill="#eccb94"/><ellipse cx="1010" cy="1290" rx="70" ry="13" fill="#cfa668"/>` + ap("pedro", 345 + k, 1225, 2, t, { pose: t < h ? "empurra" : "desaba", cara: t < h ? "bravo" : "triste", olhar: 0.7, tomba: t < h ? 14 : 0, ajoelha: ease((t - h) / 0.3) }) + ap("andre", 150 + k, 1255, 2, t, { pose: t < h ? "empurra" : "desaba", cara: t < h ? "serio" : "surpresa", olhar: 0.7, tomba: t < h ? 14 : -4, ajoelha: ease((t - h - 0.1) / 0.3) }) + ap("tiago", -50 + k, 1235, 2, t, { pose: t < h ? "empurra" : "coca", cara: t < h ? "bravo" : "triste", olhar: 0.7, tomba: t < h ? 14 : 0 }));
  }, { tr: "desliza", som: [[0.3, "batida"], [0.9, "batida"], [1.6, "risada"]] }),
  V10(16, 27, "mas não para Deus,", (t, d) => {
    const u = ease((t - 0.3) / (d - 0.4)), c = [540, 780, 1.03];
    return ermo(c, t, "ouro") + cam(c, feixe(720, -300, 720, 1250, 120, 420 * u, 1) + clarao(720, 760, 900 * u, 1) + raios(720, 760, 1200 * u, t, 28, 0.7 * u) + g(720, lerp(690, 990, u), [lerp(1.25, 5.2, u), lerp(1.25, 3.3, u)], agulha(1)) + `<path d="M-1200 1290 Q300 1230 2300 1290 V2400 H-1200Z" fill="#eebf78"/>` + g(170, 1200, 1.4, camelo(t, 0, 0, PELE_CAMELO, { cabeca: -10 * u })) + ap("pedro", -110, 1235, 1.9, t, { pose: "abre", cara: "surpresa", olhar: 0.7, cima: 0.6 })) + faiscas(720, 760, t, 0.5, 28, 560);
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  V10(16, 27, "porque para Deus tudo é possível.”", (t, d) => {
    const x = lerp(200, 800, t / d), c = chaves(t, [[0, 440, 790, 1.08], [d, 600, 780, 1]]), arco = (f) => `<path d="${f ? "M640 1290 V700 Q640 420 720 400 V480 Q700 520 700 700 V1290Z" : "M720 400 Q860 420 860 700 V1290 H800 V700 Q800 520 720 480Z"}" fill="${f ? "#d5dce4" : "#a9b4c2"}"/>`;
    return ermo(c, t, "ouro") + cam(c, clarao(720, 820, 860, 1) + raios(720, 820, 1100, t, 26, 0.55) + arco(0) + g(x, 1200, 1.55, camelo(t, 1, 0, PELE_CAMELO, { cabeca: -8 })) + P("menino2", x - 310, 1250, 2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.7 }) + P("idosa", x - 480, 1225, 1.8, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.7 }) + P("rei", x - 680, 1225, 1.95, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.7, roupa: { coroa: 0, turbante: "#f1e2c0" } }) + arco(1)) + faiscas(720, 640, t, 0.4, 26, 600) + bando(200 + 200 * t, 400, t, 4, "#fff");
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "risada"], [1.4, "coro"]] }),

  V10(17, 28, "Pedro começou a dizer-lhe:", (t, d) => estrada([540, 750, 1.35], t) + clarao(890, 720, 520, 0.5) + P("jesus", 850, 1440, 2.9, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("pedro", lerp(100, 330, sai(t / 0.6)), 1460, 2.9, t, { pose: [[0, "peito"], [0.6, "estende"]], fala: [[0, 0], [0.5, 1]], cara: "surpresa", olhar: 0.7, cima: 0.2, tomba: 4 }), { tr: "funde" }),
  V10(17, 28, "“Aqui estamos nós, que deixamos tudo", (t, d) => {
    const h = d * 0.42, c = chaves(t, [[0, 420, 790, 1.12], [d, 640, 780, 1]]), v = ease((t - h) / (d - h));
    return praia(c, t, "ouro") + cam(c, g(40, 1130 + S(t * 2) * 5, 1.25, barco(t), S(t * 1.6) * 2) + [["pedro", 330, 0], ["andre", 580, 1], ["tiago", 85, 2]].map(([n, x, i]) => ap(n, x + 480 * v, 1210 + i * 18, 2, t, { anda: t > h ? "anda" : 0, pose: t < h ? "carrega" : i ? "acena" : undefined, cara: t < h ? "surpresa" : "riso", olhar: 0.7 })).join("") + g(330, lerp(1010, 1240, ease((t - h + 0.1) / 0.3)), 1.15, `<path d="M-130 -30 Q0 -70 130 -30 Q150 40 60 60 Q0 40 -60 60 Q-150 40 -130 -30Z" fill="#c9b48a" opacity=".85"/>${vezes(6, (i) => `<path d="M${-110 + i * 44} -44 Q${-90 + i * 36} 10 ${-70 + i * 28} 54" stroke="#8a7448" stroke-width="5" fill="none"/>`)}<path d="M-120 -8 Q0 -40 124 -8 M-110 24 Q0 -4 110 24" stroke="#8a7448" stroke-width="5" fill="none"/>`));
  }, { tr: "luz", som: [[0.1, "agua"], [1.2, "batida"], [1.7, "passos"]] }),
  V10(17, 28, "e te seguimos.”", (t, d) => {
    const x = 430 + 120 * t, c = [x + 60, 790, 1.02];
    return estrada(c, t, "ouro") + cam(c, vezes(9, (i) => `<ellipse cx="${n1(x + 180 - i * 90)}" cy="${1240 + (i % 2) * 18}" rx="19" ry="8" fill="#b98f56" opacity=".5"/>`) + juntos(t, x, 1195, 1.75, [["simao", -560, 0], ["filipe", -430, 25], ["joao", -300, 0], ["tiago", -170, 25], ["andre", -40, 0], ["pedro", 100, 25], ["jesus", 330, 5, { olhar: [[0, 0.5], [0.4, -0.7]], cara: "riso" }]]));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "passos"]] }),
  V10(18, 29, "Jesus respondeu: “Em verdade vos digo:", (t, d) => estrada([540, 750, 1.35], t, "ouro") + clarao(560, 740, 820, 0.7) + ap("pedro", 170, 1440, 2.6, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.3 }) + ap("joao", 960, 1430, 2.4, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.3 }) + P("jesus", 590, 1480, 3.2, t, { dir: -1, pose: [[0, "peito"], [0.9, "maos"], [1.8, "peito"]], fala: 1, cara: "feliz", olhar: [[0, 0.6], [1.6, -0.6]] }), { tr: "funde" }),
  V10(18, 29, "não há ninguém que tenha deixado casa,", (t, d) => {
    const x = lerp(430, 760, t / d), c = [lerp(440, 620, t / d), 780, 1.03];
    return estrada(c, t, "madrugada") + clarao(1100, 800, 700, 0.8) + cam(c, g(130, 1130, 1.75, casa(360, 360, "#f1dcb8", { luz: 1 })) + g(-150, 1140, 1.7, arvore(t, 2)) + P("homem2", x, 1215, 2.3, t, { anda: "anda", pose: "lampada", cara: "feliz", olhar: [[0, -0.7], [0.9, 0.6]], mao: g(0, 40, 0.8, BASTAO) }) + g(x - 190, 1250, 1.1, ovelha(t * 3)));
  }, { tr: "funde", som: [[0.3, "porta"], [0.9, "passos"]] }),
  V10(18, 29, "irmãos, irmãs, pai, mãe, filhos ou terras", (t, d) => {
    const l = [["homem", 110, 0], ["mulher2", 280, 0.45], ["idoso", 455, 0.95], ["idosa", 635, 1.35], ["menino2", 800, 1.75], ["menina2", 940, 1.95]], c = [540, 780, lerp(1.08, 0.98, t / d)];
    return colinas(c, t, "ouro") + cam(c, trigo(t, -860, 1960, 1120, 190) + chao() + l.map(([n, x, h], i) => { const a = pop(t, h, 0.4); return a <= 0 ? "" : P(n, x, 1210 + (i % 2) * 24, (TIPOS[n].crianca ? 2.1 : 1.85) * Math.min(1.1, a), t, { pose: "acena", cara: i % 2 ? "riso" : "feliz", olhar: 0.3, k: i * 2 }); }).join(""));
  }, { tr: "desliza", som: [[0.2, "batida"], [1, "batida"], [1.8, "risada"]] }),
  V10(18, 29, "por amor de mim", (t, d) => {
    const c = [540, 800, lerp(1.05, 1.16, t / d)];
    return estrada(c, t, "ouro") + cam(c, clarao(540, 800, 720, 0.95) + raios(540, 760, 950, t, 24, 0.4) + P("jesus", 700, 1200, 2.5, t, { dir: -1, pose: "abraca", cara: "riso", olhar: 0.6, cima: -0.2 }) + P("homem2", lerp(120, 350, ease(t / 0.6)), 1215, 2.25, t, { pose: "abraca", cara: "riso", olhar: 0.7, cima: 0.3 }) + g(530, 540 - 20 * t, 0.9 * pop(t, 0.5, 0.4), coracao(0, 0, 1, t)));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V10(18, 29, "e por amor do Evangelho", (t, d) => {
    const x = 420 + 90 * t, c = [x + 120, 790, 1.03];
    return mercado(c, t) + cam(c, clarao(x + 80, 860, 480, 0.8) + P("homem2", x, 1225, 2.3, t, { anda: "anda", pose: "parte1", fala: 1, cara: "riso", olhar: 0.5 }) + g(x, 955, 0.72, rolo(t * 1.6, 1, 1, 6)) + P("menina", x + 370, 1260, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + P("idoso", x - 300, 1215, 1.95, t, { anda: "anda", pose: "maos", cara: "riso", olhar: 0.7 }) + P("mulher2", x + 550, 1215, 1.9, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.6, "passaros"]] }),
  V10(19, 30, "que não receba cem vezes mais,", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.9], [d * 0.3, 540, 900, 1.8], [d, 540, 760, 0.94]]);
    return colinas(c, t, "ouro") + cam(c, `<path d="M-1200 1010 Q500 930 2300 1010 V2400 H-1200Z" fill="#84c072"/>` + vezes(58, (i) => { const r = Math.floor(i / 12), q = i % 12, x = -520 + q * 190 + (r % 2) * 95, y = 990 + r * 62, a = i === 41 ? 1 : pop(t, d * 0.25 + (Math.abs(x - 540) / 1500 + sem(i) * 0.2) * 0.9, 0.35); return a <= 0 ? "" : g(x, y, (0.42 + r * 0.09) * a, casa(200, 190 + (i % 3) * 40, ["#f1dcb8", "#e8cfa6", "#f7e6c6", "#eed6ae"][i % 4], { luz: 0.7 })); }) + P("homem2", 540, 1262, 1.6, t, { pose: [[0, "maos"], [d * 0.35, "abre"], [d * 0.6, "alegria"]], cara: [[0, "feliz"], [d * 0.3, "surpresa"], [d * 0.6, "riso"]], olhar: S(t * 4) * 0.7 }));
  }, { tr: "luz", som: [[0.6, "estouro"], [1, "estouro"], [1.4, "coro"]] }),
  V10(19, 30, "já agora, neste tempo:", (t, d) => {
    const u = t / d, c = [540, 790, 1.03];
    return cam(c, ceu("madrugada"), 0.08) + op(cl(u * 1.6), cam(c, ceu("dia"), 0.08)) + clarao(lerp(80, 900, u), 760 - 360 * S(u * PI * 0.6), 420, 1) + `<circle cx="${n1(lerp(80, 900, u))}" cy="${n1(760 - 360 * S(u * PI * 0.6))}" r="78" fill="#fff1b0"/>` + cam(c, monte(1000, 50, 1, "#a7d58c"), 0.4) + cam(c, `<path d="M-900 1120 Q540 1080 2000 1120 V2400 H-900Z" fill="#8a5f3c"/>` + vezes(11, (i) => { const a = ease((t - 0.15 - (i % 5) * 0.08) / (d * 0.7)); return g(-420 + i * 192, 1160 + (i % 2) * 70, 0.3 + 1.6 * a, i % 2 ? flor(t, i, ["#ff8fa6", "#fff1a0", "#ffb06a"][i % 3]) : `<path d="M0 0 Q${n1(S(t * 2 + i) * 6)} -40 0 -84 M0 -30 q26 -20 34 -4 M0 -50 q-26 -20 -34 -4" stroke="#5a9448" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cy="-96" rx="11" ry="26" fill="#f0c45a"/>`); }) + P("homem2", 540, 1190, 2, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.6, cima: 0.5 }));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  V10(19, 30, "casas, irmãos, irmãs,", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, t / d)], q = (i) => pop(t, 0.1 + i * 0.16, 0.4);
    return aldeia(c, t, "ouro", 1) + cam(c, [["homem", 60, 1], ["mulher", 250, 1], ["pastor", 830, -1], ["mulher2", 1020, -1], ["idoso", -170, 1], ["tiago", 1250, -1]].map(([n, x, e], i) => P(n, x, 1185 + (i % 2) * 26, 1.95 * Math.min(1.08, q(i)) + 0.01, t, { dir: e, pose: i % 2 ? "alegria" : "maos", cara: "riso", olhar: 0.6, k: i * 2 })).join("") + clarao(540, 900, 380, 0.7) + P("homem2", 540, 1230, 2.2, t, { pose: "maos", cara: "riso", olhar: S(t * 3.4) * 0.8 }));
  }, { tr: "desliza", som: [[0.3, "porta"], [0.7, "risada"]] }),
  V10(19, 30, "mães, filhos e terras,", (t, d) => {
    const x = lerp(-60, 60, t / d), c = [540, 790, 1.04];
    return colinas(c, t, "ouro") + cam(c, trigo(t, -860, 1960, 1130, 200) + g(980, 1050, 1.1, casa(230, 230, "#f1dcb8", { luz: 1 })) + chao() + P("idosa", 300 + x, 1205, 2.05, t, { pose: "abraca", cara: "riso", olhar: 0.7 }) + P("homem2", 500 + x, 1215, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + [["menino", 700, 0], ["menina", 850, 1], ["menino2", 990, 2], ["menina2", 110, 3]].map(([n, q, i]) => P(n, q + x, 1255 - Math.abs(S(t * 6 + i)) * 36, 1.95, t, { dir: q > 500 ? -1 : 1, pose: "alegria", cara: "riso", olhar: 0.6, k: i * 2 })).join("") + trigo(t, -860, 1960, 1390, 90));
  }, { som: [[0.2, "risada"]] }),
  V10(20, 30, "com perseguições;", (t, d) => {
    const c = [540, 790, lerp(1, 1.1, t / d)];
    return ermo(c, t, "tempestade") + multiplica("#5a5a8a", 0.3) + cam(c, vezes(7, (i) => { const x = i < 3 ? -330 + i * 130 : 1010 + (i - 3) * 130; return op(0.75, `<path d="M${x - 50} 1130 V960 Q${x - 50} 900 ${x} 896 Q${x + 50} 900 ${x + 50} 960 V1130Z" fill="#1b1a30"/><circle cx="${x}" cy="860" r="42" fill="#1b1a30"/><path d="M${x + 60} 1130 V${n1(760 + S(t * 4 + i) * 10)}" stroke="#1b1a30" stroke-width="12"/>`); }) + clarao(540, 940, 520, 0.95) + P("mulher", 350, 1205, 2, t, { pose: "abraca", cara: "triste", olhar: 0.6 }) + P("idoso", 740, 1205, 2, t, { dir: -1, pose: "abraca", cara: "serio", olhar: 0.6 }) + P("homem2", 540, 1225, 2.25, t, { pose: "ora", cara: [[0, "serio"], [d * 0.5, "reza"]], cima: 0.4, balanca: 0.5 }) + P("menina2", 420, 1265, 1.9, t, { pose: "ora", cara: "reza" })) + chuva(t, 60, 0.45) + rajada(t, 8);
  }, { tr: "funde", som: [[0.1, "vento"], [0.7, "trovao"]] }),
  V10(21, 30, "e, no mundo que há de vir, a vida eterna.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.1, u)], l = [["idosa", 180], ["menino2", 330], ["homem2", 480], ["mulher", 640], ["idoso", 800], ["menina", 930], ["pastor", -40], ["mulher2", 1130]];
    return nuvemDoCeu(c, t) + cam(c, portaDeLuz(540, 1080, 2, t) + l.map(([n, x], i) => P(n, lerp(x + (x - 540) * 0.7, x, u), lerp(1330, 1220, u) + (i % 2) * 26, (TIPOS[n].crianca ? 1.95 : 1.75) * lerp(1.1, 1, u), t, { dir: x < 540 ? 1 : -1, pose: ["alegria", "maos", "ora", "peito"][i % 4], cara: "riso", olhar: 0.5, cima: 0.8, k: i * 2, roupa: PALMA10 })).join("")) + faiscas(540, 640, t, 0.6, 30, 620) + bando(lerp(-100, 250, t / d), 420, t, 4, "#fff");
  }, { tr: "luz", som: [[0.1, "coro"], [1.4, "coro"]] }),
  V10(22, 31, "Muitos que são os primeiros serão os últimos,", (t, d) => {
    const h = d * 0.5, u = ease((t - h) / 0.7), c = [540, 790, 1.03], l = [["rei", 850, {}], ["fariseu", 650, {}], ["mago3", 455, { coroa: 0, turbante: "#f1e2c0" }]];
    return estrada(c, t, "ouro") + cam(c, portaDeLuz(1130, 1150, 1.15, t) + l.map(([n, x, r], i) => P(n, lerp(x, 330 - i * 190 - 60, u), 1200 + (i % 2) * 30, 2.05, t, { dir: 1, anda: u > 0.02 && u < 0.98 ? "anda" : 0, pose: u > 0.02 && u < 0.98 ? undefined : t < h ? "cruza" : "abre", cara: t < h ? "feliz" : "surpresa", olhar: t < h ? 0.4 : 0.8, cima: t < h ? 0.4 : 0, roupa: r })).join("") + pobre(1, lerp(-220, 620, u), 1262, 2, t, { anda: u > 0.02 ? "corre" : 0, cara: "riso", olhar: 0.7 }) + pobre(0, lerp(-380, 830, u), 1225, 1.8, t, { anda: "anda", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[1.5, "passos"], [2, "risada"]] }),
  V10(22, 31, "e muitos que são os últimos serão os primeiros.”", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.7)), x = lerp(120, 520, u), c = [lerp(440, 600, u), 790, 1.05];
    return estrada(c, t, "ouro") + cam(c, portaDeLuz(1010, 1140, 1.45, t) + P("jesus", x + 280, 1205, 2.4, t, { anda: u < 0.98 ? "anda" : 0, pose: "puxa", cara: "riso", olhar: -0.7, cima: -0.2 }) + pobre(0, x, 1220, 2.05, t, { anda: u < 0.98 ? "anda" : 0, pose: "segue", cara: "riso", olhar: 0.7 }) + pobre(1, x - 190, 1262, 2.05, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.7 }) + pobre(2, x - 390, 1215, 1.95, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.7 }) + g(x - 540, 1250, 1.05, ovelha(t * 3))) + faiscas(900, 640, t, 1, 24, 480);
  }, { tr: "funde", som: [[0.3, "passos"], [1.4, "risada"], [2, "coro"]] }),
];
