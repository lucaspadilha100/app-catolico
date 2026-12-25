// inclui: pascoa-pecas.js
const lancaP = `<path d="M0 -230 V150" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/><path d="M-14 -226 L0 -286 L14 -226Z" fill="#c2bcb4"/>`;
const vigiaP = (i, x, y, s, t, o = {}) => sold(i, x, y, s, t, { pose: "lampada", mao: g(0, 6, 1, lancaP), ...o });
const tremor = (t, a, c) => { const [x, y] = treme(t, a); return `<g transform="translate(${n1(x)} ${n1(y)})">${c}</g>`; };
const noiteP = (k) => multiplica("#4a4f96", k);
const deitadoP = (i, x, y, s, t, l, u) => g(x, y, 1, sold(i, 0, 0, s, t * 0.4, { dir: -l, pose: "parado", cara: u > 0.6 ? "reza" : "surpresa" }), l * 84 * u);
const TUM = [430, 1165, 1.3];
const pedraX = TUM[0] + 290 * TUM[2], pedraTopo = TUM[1] - 272 * TUM[2] + 26;

const planos = [
  Q(0, "Mt 28,2", "E eis que houve um grande terremoto,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return ret("#1b1d49") + tremor(t, 11, horto(c, t, "madrugada", { tumulo: [540, 1165, 1.5, 0, 0], semCruz: 0, flor: 0.8 }) + noiteP(0.4) + cam(c, vezes(4, (i) => `<path d="M${-300 + i * 480} 1330 l40 -46 l-26 -30 l50 -52 l-14 -36" stroke="#2f3a5c" stroke-width="11" fill="none" stroke-linejoin="round" opacity="${cl((t - 0.2 - i * 0.12) * 4)}"/>`) + vigiaP(1, 120, 1240, 1.95, t, { cara: "surpresa", olhar: S(t * 7), tomba: S(t * 9) * 7 }) + vigiaP(3, 960, 1240, 1.95, t, { dir: -1, cara: "surpresa", olhar: S(t * 6), tomba: S(t * 8 + 1) * 7 }) + vezes(10, (i) => { const v = (t * 0.9 + i / 10) % 1; return `<circle cx="${n1(80 + i * 105)}" cy="${n1(1180 - 90 * S(v * PI))}" r="${7 + (i % 3) * 5}" fill="#8f7d92"/>`; })));
  }, { tr: "funde", som: [[0.1, "trovao"], [1, "batida"]] }),
  Q(0, "Mt 28,2", "porque um anjo do Senhor desceu do céu,", (t, d) => {
    const u = ease(t / (d * 0.95)), c = [540, 780, 1.02], x = lerp(980, 620, u), y = lerp(260, 900, u);
    return horto(c, t, "madrugada", { tumulo: [TUM[0], TUM[1], TUM[2], 0, 0], semCruz: 0, flor: 0.7 }) + noiteP(0.35 * (1 - u)) + cam(c, feixe(x + 200, -260, x, y + 60, 40, 330, 0.7) + clarao(x, y - 200, 620, 0.95) + raios(x, y - 200, 760, t, 26, 0.5) + P("anjo", x, y, 1.75, t, { dir: -1, voa: 1, pose: "abre", cara: "sereno", olhar: 0.4, cima: -0.4 })) + poeira(t, 24);
  }, { tr: "luz", som: [[0.2, "vento"], [0.8, "coro"]] }),
  Q(0, "Mt 28,2", "aproximou-se, removeu a pedra e sentou-se sobre ela.", (t, d) => {
    const k = d * 0.5, u = ease((t - 0.35) / (k - 0.35)), v = cl((t - k) / 0.32), c = [540, 790, 1.03], px = TUM[0] + (-20 + 310 * u) * TUM[2];
    return horto(c, t, "madrugada", { tumulo: [TUM[0], TUM[1], TUM[2], u, 0.95 * u], semCruz: 0, flor: 0.8 }) + cam(c, v <= 0 ? clarao(px - 230, 900, 460, 0.9) + P("anjo", px - 235, 1215, 1.75, t, { pose: u > 0 ? "empurra" : "maos", anda: u > 0.02 && u < 0.98 ? "anda" : 0, cara: "sereno", olhar: 0.7 }) : anjo(lerp(px - 235, pedraX, sai(v)), lerp(1215, pedraTopo, sai(v)) - 130 * S(v * PI), 1.6, t, { pose: "maos", cara: "feliz", olhar: -0.2 }));
  }, { som: [[0.4, "batida"], [2, "coro"]] }),
  Q(3, "Mt 28,3", "O seu aspecto era como um relâmpago,", (t, d) => {
    const f = Math.max(0, 1 - Math.abs(t - 0.25) * 6) + Math.max(0, 1 - Math.abs(t - 0.7) * 7) * 0.7;
    return horto([700, 640, 1.5], t, "madrugada", { flor: 0 }) + clarao(540, 760, 1000, 1) + raios(540, 760, 1500, t * 1.6, 34, 0.7) + [[-60, 1], [1010, -1]].map(([x, l]) => `<path d="M${x} 170 l${l * 90} 190 l${l * -50} 14 l${l * 110} 210 l${l * -56} 10 l${l * 80} 190" stroke="#fff6cf" stroke-width="16" fill="none" stroke-linejoin="round" opacity="${cl(f + 0.15).toFixed(2)}"/>`).join("") + P("anjo", 540, 1480, lerp(3.1, 3.3, ease(t / d)), t, { pose: "maos", cara: "sereno", olhar: [[0, 0], [1.2, 0.3]] }) + op(0.5 * f, `<rect ${QUADRO} fill="#fffbe8"/>`);
  }, { tr: "luz", som: [[0.2, "trovao"]] }),
  Q(3, "Mt 28,3", "e a sua veste, como a neve.", (t, d) => {
    const c = zum(t, d, 1, 1.07, 640, 760);
    return horto(c, t, "madrugada", { tumulo: [TUM[0], TUM[1], TUM[2], 1, 0.9], semCruz: 0, flor: 0.8 }) + cam(c, anjo(pedraX, pedraTopo, 1.75, t, { dir: -1, pose: [[0, "maos"], [0.5, "abre"]], cara: "feliz", olhar: 0.2 })) + vezes(34, (i) => { const v = (t * (0.12 + sem(i) * 0.1) + sem(i + 40)) % 1; return `<circle cx="${n1(-480 + sem(i + 7) * 2040 + S(t + i) * 24)}" cy="${n1(170 + v * 980)}" r="${n1(4 + sem(i + 3) * 7)}" fill="#fff" opacity="${(0.85 * S(v * PI)).toFixed(2)}"/>`; });
  }, { tr: "funde" }),
  Q(5, "Mt 28,4", "De medo dele, os guardas ficaram aterrorizados", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), q = S(t * 34) * 3;
    return horto([420, 760, 1.15], t, "madrugada", { flor: 0.5 }) + feixe(1500, 160, 260, 1300, 80, 620, 0.5) + clarao(1250, 520, 760, 0.8) + cam(c, vigiaP(0, -180, 1225, 2, t, { pose: "abraca", mao: "", cara: "surpresa", olhar: 0.8, cima: 0.5 }) + sold(1, 200 + q, 1250, 2.35, t, { pose: "tapa", cara: "surpresa", olhar: 0.8, cima: 0.5 }) + sold(2, 560 - q, 1265, 2.4, t, { pose: "abraca", cara: "surpresa", olhar: 0.8, cima: 0.5, tomba: -4 }) + g(850, 1150, 1.6, lancaP, 60 + 26 * cl(t * 2)));
  }, { som: [[0.3, "batida"]] }),
  Q(5, "Mt 28,4", "e como mortos.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.06, 1, 560, 800);
    return horto(c, t, "madrugada", { tumulo: [TUM[0], TUM[1], TUM[2], 1, 0.9], semCruz: 0, flor: 0.8 }) + cam(c, anjo(pedraX, pedraTopo, 1.55, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.5, cima: -0.4 }) + deitadoP(1, 330, 1215, 1.5, t, -1, u) + deitadoP(3, 560, 1228, 1.5, t, 1, u) + deitadoP(0, -60, 1205, 1.4, t, -1, u));
  }, { som: [[0.5, "batida"]] }),
];
