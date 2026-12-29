// inclui: ../lc/8-tempestade.js
// a cena: fundo, câmera de a para b e o que vai dentro; [parte, frase] reaproveita uma cena já desenhada
const M8 = (v, t, d, o = {}) => (Array.isArray(d) ? { f: v, ref: `Mt 8,${v}`, t, usa: d, ...o } : { f: v, ref: `Mt 8,${v}`, t, d, ...o });
const C8 = (v, txt, fundo, a, b, dentro, o = {}, sobre) => M8(v, txt, (t, d) => { const u = ease(t / d), c = [0, 1, 2].map((i) => lerp(a[i], b[i], u)); return fundo(c, t, d) + cam(c, dentro(t, d)) + (sobre ? sobre(t, d) : ""); }, o);
// [quem, x, y, escala, pose, cara, mais]: cada um olha para o meio da cena
const gente8m = (t, ...l) => l.map((q, i) => { const [n, x, y, s, pose = "parado", cara = "feliz", o = {}] = q, p = { dir: x > 540 ? -1 : 1, olhar: 0.6, k: i * 1.9 + 1, pose, cara, ...o }; return typeof n === "function" ? n(x, y, s, t, p) : P(n, x, y, s, t, p); }).join("");
POSES.abraca8m = (t) => ({ d: [78, -128 + S(t * 2) * 3], e: [-46, -100], frente: 1 });
POSES.junto8m = (t) => ({ d: [14, -130 + S(t * 2) * 2], e: [-14, -118 + S(t * 2) * 2], frente: 1 });
POSES.baixa8m = (t) => ({ d: [96, -112 + S(t * 2) * 3], e: [-54, -84] });
POSES.mostra8m = (t) => ({ d: [108, -138 + S(t * 3) * 4], e: [-56, -82] });
const planos = [
  M8(23, "Jesus entrou num barco,", ["8-tempestade", "Jesus entrou num barco com os seus discípulos"], { tr: "desliza", som: [[0.5, "agua"], [0.9, "risada"]] }),
  C8(23, "e os seus discípulos o seguiram.", cais8("ouro"), [500, 800, 1.02], [580, 800, 1.06], (t) => { const pula = (n, i) => { const a = t - 0.15 - i * 0.55, u = cl(a / 0.5); return a < 0 ? "" : P(n, lerp(-330, [120, 10, -100][i], ease(u)), -30 - 110 * S(u * PI) * (u < 1 ? 1 : 0), 1.05, t, { dir: 1, pose: u < 1 ? "abre" : "maos", cara: "riso", olhar: 0.7, k: i * 2 }); }; return clarao(760, 840, 420, 0.8) + bote(t, 600, 1160, 1.35, pula("pedro", 0) + pula("andre", 1) + pula("tiago", 2) + mestre8(235, -30, 1.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }), { f: 1.1, semVela: 1 }) + `<path d="M-1300 1130 Q-200 1100 60 1180 Q150 1220 130 1420 L110 2600 H-1300Z" fill="#efd9a0"/>` + gente8(t, ["homem2", -250, 1240, 1.9, "maos", "feliz", { dir: 1, olhar: 0.7 }]); }, { som: [[0.3, "batida"], [0.85, "batida"], [1.4, "batida"]] }),
  M8(24, "E eis que se levantou no mar uma grande tempestade,", ["8-tempestade", "Então caiu sobre o lago uma tempestade de vento."], { musica: "tenso", som: [[0, "vento"], [0.6, "vento"], [1.5, "trovao"]] }),
  M8(24, "de modo que as ondas cobriam o barco.", ["8-tempestade", "e eles corriam perigo."], { som: [[0.1, "agua"], [0.8, "trovao"], [1.4, "agua"]] }),
  M8(24, "Ele, porém, dormia.", tempo8((t) => clarao(480, 920, 560, 0.85) + bote(t, 760, 1230, 1.75, dorme(t) + agua4(t, 3), { f: 1, vel: 1.6, semVela: 1 }), { a: 1.04, b: 1.16, escuro: 0.2, gotas: 26 }), { tr: "funde", som: [[0.3, "vento"]] }),
  M8(25, "Os discípulos se aproximaram e o acordaram, dizendo:", ["8-tempestade", "Os discípulos se aproximaram e o acordaram, dizendo:"], { tr: "funde", som: [[0.2, "batida"], [0.7, "batida"]] }),
  M8(25, "“Senhor, salva-nos!", tempo8((t) => clarao(790, 850, 520, 0.8) + bote(t, 545, 1310, 2, P("pedro", -130, -30, 1.12, t, { dir: 1, pose: "estende", fala: 2, cara: "surpresa", olhar: 0.7, cima: 0.2, tomba: 4 + S(t * 8) * 4 }) + mestre8(125, -30, 1.15, t, { dir: -1, ajoelha: 0.8, pose: "junto8", cara: "sereno", olhar: 0.7 }), { f: 1.2, vel: 2.6, semVela: 1 }), { a: 1.04, b: 1.12, vento: 5, escuro: 0.24 }), { tr: "desliza", som: [[0.2, "vento"], [0.7, "agua"]] }),
  M8(25, "Estamos morrendo!”", ["8-tempestade", "“Mestre, Mestre, estamos morrendo!”"], { som: [[0.1, "vento"], [0.9, "trovao"]] }),
  M8(26, "Jesus lhes disse:", tempo8((t) => clarao(330, 850, 600, 0.95) + bote(t, 555, 1300, 1.85, mestre8(-150, -30, 1.18, t, { dir: 1, ajoelha: 0.8, pose: "maos", cara: "sereno", olhar: 0.7 }) + P("andre", 35, -30, 1.02, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7, k: 3 }) + P("tiago", 175, -30, 1, t, { dir: -1, pose: "junto8", cara: "surpresa", olhar: 0.7, k: 5 }), { f: 1, vel: 2.2, semVela: 1 }), { a: 1.04, b: 1.1, escuro: 0.22, gotas: 34 }), { tr: "funde", som: [[0.2, "agua"]] }),
  M8(26, "“Por que tendes medo,", tempo8((t) => clarao(540, 780, 720, 1) + bote(t, 540, 1370, 2.5, mestre8(0, -30, 1.18, t, { dir: 1, pose: "maos", fala: 1, cara: "sereno", olhar: S(t * 2) * 0.5 }), { f: 0.8, vel: 1.8, semVela: 1 }), { a: 1.04, b: 1.16, escuro: 0.16, gotas: 26 }), { som: [[0.3, "coro"]] }),
  M8(26, "homens de pouca fé?”", tempo8((t) => bote(t, 540, 1330, 2, grupo8(t, [-160, 0, 160], (i) => ({ dir: i > 1 ? -1 : 1, pose: ["junto8", "maos", "cobre"][i], cara: "triste", olhar: S(t * 2 + i) * 0.5, cima: i === 1 ? -0.3 : 0.3, mao: i === 1 ? g(0, -6, 0.5, `<path d="M-50 -20 Q-44 10 0 10 Q44 10 50 -20Z" fill="#c9713f"/>` + clarao(0, -60, 150 + 30 * S(t * 11), 0.9) + g(0, -18, 0.8 + 0.25 * S(t * 9), chama(t * 1.6))) : "" })), { f: 1, vel: 2.2, semVela: 1 }), { a: 1.04, b: 1.1, escuro: 0.28, gotas: 36 }), { tr: "desliza", som: [[0.3, "vento"]] }),
  M8(26, "Então se levantou,", ["8-tempestade", "Jesus se levantou"], { tr: "luz", som: [[0.3, "coro"]] }),
  M8(26, "deu ordens ao mar e aos ventos,", ["8-tempestade", "e as ondas."], { som: [[0.2, "vento"], [0.6, "agua"]] }),
  M8(26, "e logo houve uma grande calmaria.", ["8-tempestade", "Logo tudo parou,"], { tr: "luz", musica: "gloria", som: [[0.1, "coro"], [1, "agua"]] }),
  M8(27, "Os homens ficaram admirados e diziam:", ["8-tempestade", "Cheios de temor e admirados,"], { tr: "desliza", som: [[0.3, "vento"]] }),
  M8(27, "“Quem é este,", ["8-tempestade", "“Quem é este,"], { tr: "luz", som: [[0.3, "coro"]] }),
  M8(27, "a quem até os ventos e o mar obedecem?”", ["8-tempestade", "que dá ordens até aos ventos e ao mar,"], { som: [[0.2, "vento"], [0.6, "agua"]] }),
];
