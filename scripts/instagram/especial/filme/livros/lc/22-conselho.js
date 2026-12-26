// inclui: 22-pecas.js
const manha = (c, t) => conselho(c, t, { semLuz: 1 }) + multiplica("#ffd9b8", 0.25) + feixe(-200, -200, 640, 1300, 90, 420, 0.4);
const perto22 = (t) => conselho([540, 740, 1.4], t, { semLuz: 1 }) + clarao(540, 760, 840, 0.7);
const J22 = (x, y, s, t, o = {}) => halo(x, y, s, 0.9) + preso(x, y, s, t, { cara: "sereno", olhar: 0, ...o });
const paredeCalma = (t) => ret("#4a4266") + clarao(540, 760, 900, 0.95) + feixe(540, -200, 540, 1400, 130, 620, 0.4) + `<rect x="-900" y="1150" width="2900" height="1300" fill="#2f2946"/>`;
const planos = [
  L22(70, 63, "Enquanto isso, os que tinham prendido Jesus", CAS("Enquanto isso, os que tinham prendido Jesus"), { tr: "funde" }),
  L22(70, 63, "zombavam dele e o espancavam.", CAS("zombavam dele e o espancavam."), { tr: "funde", som: [[0.3, "vento"]] }),
  L22(71, 64, "Vendavam-lhe os olhos, batiam-lhe no rosto", CAS("Vendavam-lhe os olhos, batiam-lhe no rosto")),
  L22(71, 64, "e lhe perguntavam:", CAS("e lhe perguntavam:")),
  L22(71, 64, "“Adivinha quem foi que te bateu?”", CAS("“Adivinha quem foi que te bateu?”")),
  L22(72, 65, "E diziam contra ele muitos outros insultos,", (t, d) => {
    const a = 0.85 + 0.08 * S(t * 13);
    return ret("#2f2946") + `<path d="M-900 1120 H2000 V2400 H-900Z" fill="#241f38"/>` + vezes(9, (i) => `<path d="M${-840 + (i % 5) * 640} ${260 + Math.floor(i / 5) * 420} h230" stroke="#3d355a" stroke-width="16" stroke-linecap="round"/>`) + `<path d="M300 1120 V560 Q540 300 780 560 V1120Z" fill="#4a3426"/><path d="M300 1120 V560 Q540 300 780 560 V1120" fill="none" stroke="#5c5276" stroke-width="30"/><path d="M420 1120 V470 M660 1120 V470" stroke="#3a281d" stroke-width="10"/>` + clarao(540, 1120, 520, 0.9 * a) + `<path d="M540 440 V1120" stroke="#ffe2a0" stroke-width="12" opacity="${n1(a)}"/><path d="M310 1116 H770" stroke="#ffe2a0" stroke-width="16" opacity="${n1(a)}"/><path d="M310 1124 L120 1420 H960 L770 1124Z" fill="#ffe2a0" opacity="${(0.28 * a).toFixed(2)}"/>` + g(900, 700, 1.4, lamparina(t));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L22(72, 65, "blasfemando.", (t, d) => paredeCalma(t) + J22(540, 1450, lerp(3, 3.15, ease(t / d)), t, { cara: "reza", cima: 0.2 }), { tr: "luz", silencio: 0.8 }),
  L22(73, 66, "Quando amanheceu,", JUD("Quando amanheceu,"), { tr: "funde", som: [[0.2, "vento"]] }),
  L22(73, 66, "reuniram-se os anciãos do povo,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = sai(t / 1.4);
    return manha(c, t) + cam(c, chefe(1, lerp(-60, 210, u), 1235, 2.2, t, { anda: u < 0.95 ? "anda" : 0, olhar: 0.5 }) + chefe(0, 540, 1225, 2.3, t, { pose: "maos", olhar: -0.3 }) + chefe(2, lerp(1140, 870, u), 1235, 2.2, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, olhar: 0.5 }));
  }, { som: [[0.2, "passos"]] }),
  L22(73, 66, "os chefes dos sacerdotes e os escribas,", SIN("os escribas e os anciãos.")),
  L22(73, 66, "e o levaram ao seu conselho, dizendo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1.5);
    return manha(c, t) + cam(c, assembleia(t, (i) => ({ olhar: 0.5, cara: i % 3 === 1 ? "triste" : "serio" })) + halo(lerp(150, 540, u), 1240, 2.25, 0.9) + guarda(1, lerp(-160, 230, u), 1225, 1.9, t, { anda: u < 0.97 ? "anda" : 0, olhar: 0.6 }) + guarda(3, lerp(460, 850, u), 1225, 1.9, t, { anda: u < 0.97 ? "anda" : 0, olhar: 0.2 }) + preso(lerp(150, 540, u), 1240, 2.25, t, { cara: "sereno", olhar: 0, anda: u < 0.97 ? "anda" : 0 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L22(73, 66, "“Se tu és o Cristo, dize-nos.”", (t, d) => perto22(t) + cam(zum(t, d, 1, 1.07), chefe(0, 260, 1430, 2.7, t, { pose: [[0, "maos"], [0.4, "oferece"]], fala: 1, olhar: 0.7 }) + J22(810, 1430, 2.8, t, { dir: -1, olhar: 0.5 }))),
  L22(74, 67, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return manha(c, t) + cam(c, assembleia(t, (i) => ({ olhar: 0.4, cara: i % 3 === 1 ? "surpresa" : "serio" })) + J22(540, 1240, 2.35, t, { fala: [[0, 0], [0.6, 1]], cima: 0.1 }));
  }, { tr: "funde" }),
  L22(74, 67, "“Se eu vos disser, não acreditareis em mim.", (t, d) => perto22(t) + J22(540, 1460, lerp(3, 3.2, ease(t / d)), t, { fala: [[0, 1], [d - 0.3, 0]], olhar: [[0, -0.4], [1.2, 0.4]] })),
  L22(75, 68, "E se eu vos fizer alguma pergunta,", (t, d) => {
    const c = [lerp(420, 620, ease(t / d)), 800, 1.14];
    return conselho(c, t, { semLuz: 1 }) + cam(c, clarao(540, 840, 700, 0.45) + [1, 4, 2, 5, 3].map((k, i) => chefe(k, -70 + i * 300, 1230 + (i % 2) * 16, 2.25, t, { dir: i < 3 ? 1 : -1, pose: ["maos", "queixo", "peito", "maos", "queixo"][i], cara: i === 1 ? "triste" : i === 3 ? "surpresa" : "serio", olhar: [[0, 0.5], [1 + i * 0.2, -0.5]], cima: i === 1 ? -0.5 : 0 })).join(""));
  }, { tr: "funde" }),
  L22(75, 68, "não me respondereis nem me deixareis ir.", (t, d) => perto22(t) + J22(540, 1470, lerp(3.1, 3.25, ease(t / d)), t, { fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: 0.2 })),
  L22(76, 69, "Mas, depois disto, o Filho do Homem", SIN("E vereis o Filho do Homem"), { tr: "luz", som: [[0.2, "coro"]] }),
  L22(76, 69, "estará sentado à direita do poder de Deus.”", SIN("sentado à direita do poder de Deus,"), { tr: "funde", silencio: 0.5 }),
  L22(77, 70, "Então todos disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return manha(c, t) + cam(c, assembleia(t, (i) => ({ olhar: 0.4, pose: i % 2 ? "maos" : "peito", cara: i % 3 === 1 ? "triste" : "surpresa", fala: i % 3 === 1 ? 0 : [[0, 0], [0.5 + i * 0.1, 1]] })) + J22(540, 1240, 2.2, t));
  }, { tr: "funde" }),
  L22(77, 70, "“Tu és, então, o Filho de Deus?”", (t, d) => perto22(t) + cam(zum(t, d, 1, 1.07), chefe(0, 260, 1430, 2.7, t, { pose: [[0, "oferece"], [1, "maos"]], fala: [[0, 1], [d - 0.4, 0]], cara: "surpresa", olhar: 0.7 }) + J22(810, 1430, 2.8, t, { dir: -1, olhar: 0.5, cima: 0.1 }))),
  L22(77, 70, "Ele respondeu: “Vós dizeis que eu o sou.”", (t, d) => { const u = ease((t - 0.6) / 0.9); return conselho([540, 740, 1.4], t, { semLuz: 1 }) + clarao(540, 740, 1000 * (0.7 + 0.5 * u), 1) + raios(540, 740, 1500 * u, t, 34, 0.55) + feixe(540, -200, 540, 1400, 130, 620, 0.5 * u) + preso(540, 1500, lerp(3.2, 3.4, ease(t / d)), t, { cara: "feliz", fala: [[0, 0], [0.8, 1], [d - 0.3, 0]], olhar: 0, cima: 0.2 }); }, { tr: "luz", musica: "gloria", silencio: 0.6, som: [[0.5, "coro"]] }),
  L22(78, 71, "Eles disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return manha(c, t) + cam(c, assembleia(t, (i) => ({ olhar: [[0, 0.6], [0.7, -0.6]], pose: i % 2 ? "maos" : "queixo", cara: i % 3 === 1 ? "triste" : "surpresa", fala: i % 3 === 1 ? 0 : 1 })) + chefe(0, 540, 1235, 2.2, t, { pose: [[0, "queixo"], [0.8, "maos"]], olhar: [[0, 0.5], [0.8, -0.5]] }));
  }, { tr: "funde" }),
  L22(78, 71, "“Que necessidade temos ainda de testemunho?", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return manha(c, t) + cam(c, clarao(540, 880, 640, 0.4) + chefe(3, -120, 1200, 1.95, t, { pose: "maos", olhar: 0.6 }) + chefe(5, 1230, 1200, 1.95, t, { dir: -1, pose: "maos", olhar: 0.6 }) + chefe(1, 150, 1225, 2.15, t, { pose: "queixo", olhar: 0.7 }) + chefe(2, 950, 1225, 2.15, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.3, cima: -0.6 }) + chefe(0, 540, 1235, 2.35, t, { pose: [[0, "maos"], [0.8, "acolhe"]], fala: [[0, 1], [d - 0.3, 0]], olhar: [[0, -0.6], [1.6, 0.6]] }));
  }),
  L22(78, 71, "Nós mesmos o ouvimos da sua boca.”", (t, d) => {
    const c = [lerp(500, 600, ease(t / d)), 800, 1.08];
    return manha(c, t) + cam(c, op(0.75, assembleia(t, (i) => ({ olhar: 0.4 }))) + feixe(480, -200, 480, 1240, 90, 380, 0.55) + chefe(2, 960, 1240, 2.15, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.6, cima: -0.3 }) + J22(480, 1240, 2.35, t, { cima: 0.3 }));
  }, { silencio: 1 }),
];
