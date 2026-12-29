// inclui: 20-pecas.js
const canto20 = (c, t, n = "ouro", o = {}) => horto(c, t, n, { tumulo: [-60, 1145, 1.2, 1, 0.35], semCruz: 1, ...o });
const doisAnjos = (t, o = {}) => anjo(620, 985, 1.75, t, { pose: "maos", olhar: -0.6, k: 1, ...(o[0] ?? {}) }) + anjo(1290, 985, 1.75, t, { dir: -1, pose: "maos", olhar: 0.7, k: 4, ...(o[1] ?? {}) });

const planos = [
  N20("a", 11, "Enquanto chorava,", (t, d) => {
    const u = ease((t - 0.3) / 0.8), c = zum(t, d, 1.05, 1.14, 460, 820);
    return canto20(c, t, "ouro", { tumulo: [780, 1150, 1.6, 1, 0.3] }) + multiplica("#9a8ac0", 0.2) + cam(c, dama(0, 370, 1245, 2.35, t, { ajoelha: [[0.3, 0], [1, 1]], pose: [[0, "nosOlhos"], [0.9, "joelhos"]], tomba: 7 * u, inclina: 9 * u, cara: "triste", lagrima: 1, olhar: 0.7, cima: -0.3 }));
  }, { som: [[0.4, "vento"]] }),
  N20("a", 11, "abaixou-se para olhar dentro do sepulcro.", (t, d) => {
    const u = ease(t / d), c = [lerp(-40, 90, u), 810, 1.12];
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + clarao(1000, 760, 900 * u, 0.8) + cam(c, dama(0, -120, 1240, 2.15, t, { ajoelha: 1, pose: "peito", tomba: 5, cara: [[0, "triste"], [1, "surpresa"]], lagrima: 1, olhar: 0.8, cima: 0.1 }));
  }, { tr: "funde" }),
  N20("a", 12, "E viu dois anjos vestidos de branco,", (t, d) => {
    const u = sai((t - 0.15) / 0.8), c = zum(t, d, 1.08, 1, 955, 800);
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + clarao(955, 760, 1100 * u, 0.9) + cam(c, op(cl(u * 1.5), doisAnjos(t)));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  N20("a", 12, "sentados no lugar onde tinha sido posto o corpo de Jesus,", (t, d) => {
    const c = chaves(t, [[0, 700, 790, 1.02], [d, 955, 790, 1]]);
    return dentro(c, t, { luz: 0.8, semPanos: 1 }) + clarao(955, 800, 900, 0.7) + cam(c, clarao(955, 960, 330, 1) + `<path d="M800 992 Q820 962 900 968 Q960 948 1030 966 Q1100 962 1112 992Z" fill="#fffdf4"/><path d="M840 984 Q930 968 1070 984" stroke="#dccfb0" stroke-width="6" fill="none"/>` + doisAnjos(t, [{ pose: "leva", cima: -0.4 }, { cima: -0.4 }]) + dama(0, 130, 1300, 2, t, { ajoelha: 1, pose: "ora", cara: "surpresa", lagrima: 1, olhar: 0.8, cima: 0.4 }));
  }),
  N20("a", 12, "um à cabeceira e outro aos pés.", (t, d) => {
    const c = chaves(t, [[0, 640, 740, 1.4], [d * 0.4, 640, 740, 1.4], [d * 0.75, 1270, 740, 1.4], [d, 1270, 740, 1.4]]);
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + cam(c, doisAnjos(t, [{ pose: "noPeito", cara: "feliz" }, { pose: "noPeito", cara: "riso" }]));
  }),
  N20("a", 13, "Eles lhe disseram: “Mulher, por que choras?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 560, 780);
    return dentro([760, 780, 1.1], t, { semPanos: 1, luz: 0.8 }) + cam(c, clarao(700, 760, 700, 0.6) + anjo(1240, 1070, 1.9, t, { dir: -1, pose: "maos", olhar: 0.7, cima: -0.2, k: 4 }) + anjo(660, 1090, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.7, "oferece"]], fala: [[0, 0], [0.8, 1]], olhar: 0.7, cima: -0.2 }) + dama(0, 200, 1310, 2.25, t, { ajoelha: 1, pose: "ora", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde", musica: "sereno" }),
  N20("a", 13, "Ela respondeu: “Porque levaram o meu Senhor,", (t, d) => dentro([-60, 740, 1.4], t, { semPanos: 1, luz: 0.7 }) + clarao(900, 700, 800, 0.6) + dama(0, 540, 1490, lerp(3.15, 3.35, ease(t / d)), t, { pose: [[0, "ora"], [1.1, "noPeito"]], cara: "triste", lagrima: 1, fala: [[0, 0], [0.7, 1]], olhar: [[0, 0.5], [1.4, 0.1]], cima: 0.2 })),
  N20("a", 13, "e não sei onde o puseram.”", (t, d) => {
    const c = zum(t, d, 1.1, 1.02, 560, 790);
    return dentro([620, 780, 1.05], t, { semPanos: 1, luz: 0.8 }) + cam(c, dama(0, 240, 1290, 2.4, t, { ajoelha: 1, pose: [[0, "ombros"], [1, "nosOlhos"]], cara: "triste", lagrima: 1, fala: [[0, 1], [d - 0.6, 0]], olhar: 0.6, cima: [[0, 0.4], [1, -0.4]] }) + anjo(1290, 1065, 1.85, t, { dir: -1, pose: "maos", olhar: 0.7, cima: 0.4, k: 4 }) + anjo(780, 1080, 2, t, { dir: -1, pose: "noPeito", olhar: 0.7, cima: [[0, 0], [1, 0.5]] }) + clarao(-160, 800, 420 * ease(t / d), 0.9));
  }),
  N20("a", 17, "Jesus lhe disse: “Não me retenhas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return canto20([700, 760, 1.15], t) + cam(c, jesus(720, 1300, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.7, "para"]], cara: "feliz", fala: [[0, 0], [0.6, 1]], olhar: 0.7, cima: -0.3, luz: 0.8 }) + dama(0, 225, 1330, 2.25, t, { ajoelha: 1, pose: [[0, "oferece"], [1.1, "noPeito"]], cara: "riso", lagrima: 1, olhar: 0.7, cima: 0.6 }));
  }, { tr: "funde" }),
  N20("a", 17, "porque ainda não subi para meu Pai.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return canto20([640, 700, 1.3], t) + doAlto(t, 540, 1, 1.5) + jesus(540, 1490, lerp(3.1, 3.25, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.6, "noPeito"]], cara: "feliz", fala: 1, olhar: [[0, 0.4], [0.8, 0]], cima: [[0, 0], [0.8, 0.8]], luz: 0.8 });
  }),
];
