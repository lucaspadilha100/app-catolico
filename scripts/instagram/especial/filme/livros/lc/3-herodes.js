// inclui: ../../roteiros/mc-6-14-29.js
const H3 = (f, v, t, d, o = {}) => ({ f, ref: `Lc 3,${v}`, t, d, ...o });
const JA = (f, v, t, usa, o = {}) => ({ f, ref: `Lc 3,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const zum = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
POSES.queixo = (t) => ({ d: [20, -172 + S(t * 3) * 2], e: [30, -112], frente: 1 });
POSES.noPeito = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
const salaH = (c, t) => palacio(c, t) + multiplica("#5a4a90", 0.3) + cam(c, [-330, 1410, 190, 890].map((x, i) => g(x, 640, 1.5, chama(t + i))).join(""));
const saco = (s = 1) => g(0, 0, s, `<path d="M-54 14 Q-74 -50 -24 -72 H24 Q74 -50 54 14 Q0 30 -54 14Z" fill="#8a5a34"/><path d="M-28 -72 H28" stroke="${OURO}" stroke-width="12"/><circle cy="-20" r="17" fill="${OURO}"/>`);
const planos = [
  JA(1, 19, "Mas o tetrarca Herodes, que era repreendido por João", ["mc-6-14-29", "João dizia a Herodes:"], { tr: "luz", som: [[0.2, "passos"]] }),
  JA(1, 19, "por causa de Herodíades,", ["mc-6-14-29", "por causa de Herodíades."]),
  JA(1, 19, "mulher de seu irmão,", ["mc-6-14-29", "Ela era mulher de Filipe, irmão de Herodes,"], { larga: [540, 840, 0.86] }),
  H3(1, 19, "e de todos os males que tinha feito,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return salaH(c, t) + cam(c, g(930, 1220, 1.9, saco()) + g(1060, 1240, 1.5, saco()) + P("homem", 300, 1270, 1.95, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.6, cima: 0.6 }) + P("idosa", 130, 1230, 1.9, t, { pose: "noPeito", cara: "triste", olhar: 0.6, cima: 0.4 }) + rei6(660, 1230, 2.5, t, { pose: [[0, "peito"], [0.9, "nega"]], cara: "bravo", olhar: [[0, -0.6], [0.9, 0.5]], cima: 0.1 }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  H3(2, 20, "acrescentou a todos os seus outros crimes", (t, d) => {
    const c = zum(t, d, 1, 1.14, 540, 740), u = ease(t / d);
    return salaH(c, t) + cam(c, g(700 + 60 * u, 1240, 2.7 + 1.1 * u, op(0.55 * u, `<path d="M-46 -262 L-54 -316 L-26 -288 L0 -326 L26 -288 L54 -316 L46 -262 Q66 -236 62 -200 Q58 -158 34 -140 Q66 -120 74 -60 L80 0 H-80 L-74 -60 Q-66 -120 -34 -140 Q-58 -158 -62 -200 Q-66 -236 -46 -262Z" fill="#0f0a24"/>`)) + rei6(440, 1240, 2.6, t, { pose: [[0, "peito"], [0.8, "queixo"]], cara: "serio", olhar: [[0, -0.5], [1, 0.4]] })) + multiplica("#7a6ab8", 0.2 * u);
  }, { tr: "funde", som: [[0.1, "sombra"]] }),
  H3(2, 20, "também este:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return salaH(c, t) + cam(c, rei6(330, 1240, 2.5, t, { pose: [[0, "peito"], [0.3, "aponta"]], cara: "bravo", fala: 0, olhar: 0.7 }) + P("soldado", 800, 1230, 2.2, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.6 }) + P("soldado", 1010, 1210, 2, t, { dir: -1, cara: "serio", olhar: 0.6, k: 3, roupa: { pele: 3 } }));
  }, { som: [[0.3, "batida"]] }),
  JA(2, 20, "mandou meter João", ["mc-6-14-29", "Pois o próprio Herodes tinha mandado prender João"], { tr: "funde", som: [[0.2, "passos"]] }),
  JA(2, 20, "na prisão.", ["mc-6-14-29", "e acorrentá-lo na prisão,"], { tr: "funde", som: [[0.2, "porta"]], pausa: 0.7 }),
];
