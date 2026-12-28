// inclui: 27-pecas.js
const PEDRA_ESCURA = "#5a4c66";
const planos = [
  M27(57, 57, "Ao cair da tarde,", (t, d) => {
    const u = t / d, c = [540, lerp(760, 800, ease(u)), 1.04];
    return calvario(c, t, "tarde", { luz: [860, lerp(700, 860, u), 760], semCidade: 1 }) + cam(c, cruz2(330, 960, 0.8, 0, { quieto: 1, cabeca: 16 })) + multiplica("#8a7ab8", 0.35 * u) + bando(620 + 240 * u, 400, t, 5, "#5a3c50");
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M27(57, 57, "chegou um homem rico de Arimateia,", (t, d) => {
    const x = 300 + t * 70, c = [540, 785, 1.03];
    return saida2(c, t, "tarde") + TARDE27(0.25) + cam(c, clarao(x, 880, 460, 0.6) + g(x - 200, 1240, 1.25, jumento(t)) + P("homem2", x - 390, 1235, 1.75, t, { anda: "anda", k: 4, cara: "triste", olhar: 0.5 }) + arimateia(x + 90, 1230, 2.1, t, { anda: "anda", cara: "triste", olhar: 0.5 }));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  M27(57, 57, "chamado José,", (t, d) => viela([460, 740, 1.4], t, "tarde") + TARDE27(0.25) + clarao(540, 760, 640, 0.7) + arimateia(540, 1480, lerp(3.1, 3.25, ease(t / d)), t, { cara: "sereno", pose: "noPeito", olhar: -0.2, cima: 0.2 }) + letreiro("José de Arimateia", 540, 400, 92, t, 0, "#fff0d0")),
  M27(57, 57, "que também era discípulo de Jesus.", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return memoria(colinas(c, t, "ouro") + cam(c, clarao(340, 820, 560, 0.8) + g(340, 1215, 1.3, bloco15()) + J(340, 1090, 2.1, t, { pose: "prega27", cara: "feliz", fala: 1, olhar: 0.5, cima: 0 }) + arimateia(720, 1235, 2.05, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.4 }) + P("mulher", 940, 1230, 1.85, t, { dir: -1, k: 2, cara: "feliz", olhar: 0.6, cima: 0.4 }) + P("menino", 60, 1240, 1.9, t, { k: 5, cara: "feliz", olhar: 0.5, cima: 0.6 })));
  }, { tr: "luz", pausa: 0.6, som: [[0.3, "passaros"]] }),
  M27(58, 58, "Ele foi até Pilatos", 0, { usa: ["15-sepultura", "Ele foi com toda a coragem até Pilatos", { v: 1, z: 1.05 }], tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  M27(58, 58, "e pediu o corpo de Jesus.", 0, { usa: ["15-sepultura", "e lhe pediu o corpo de Jesus.", { v: 1, z: 1.05 }] }),
  M27(58, 58, "Então Pilatos mandou", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return sala([660, 780, 1.2], t, "tarde", { vista: "tarde" }) + cam(c, pilatosSentado(330, 1090, 2.25, t, { pose: [[0, "queixo"], [0.6, "leva"]], cara: "triste", fala: [[0, 0], [0.7, 1]], olhar: 0.7 }) + centuriao(810, 1230, 2.2, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.6, inclina: [[0.9, 0], [1.4, 8]] }));
  }),
  M27(58, 58, "que lhe entregassem o corpo.", (t, d) => {
    const u = ease(t / d), c = [540, 785, 1.05];
    return pretorio([380, 780, 1.15], t, "tarde") + TARDE27(0.2) + cam(c, clarao(600, 860, 460, 0.6) + centuriao(lerp(230, 330, u), 1225, 2.1, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + arimateia(lerp(560, 680, u), 1235, 2.15, t, { anda: "anda", pose: "noPeito", cara: "triste", olhar: 0.5, cima: 0.2 }));
  }, { pausa: 0.5, som: [[0.3, "passos"]] }),
  M27(59, 59, "José tomou o corpo", 0, { usa: ["15-sepultura", "tirou Jesus da cruz,", { v: 1, z: 1.06 }], tr: "funde", som: [[0.3, "vento"]] }),
  M27(59, 59, "e o envolveu num lençol limpo.", 0, { usa: ["15-sepultura", "envolveu-o no lençol", { v: 1, z: 1.08 }], som: [[0.4, "coro"]], pausa: 0.8 }),
  M27("60a", 60, "Depositou-o no seu sepulcro,", 0, { usa: ["15-sepultura", "e o colocou num sepulcro", { v: 1, z: 1.05 }], tr: "funde", som: [[0.3, "passos"]] }),
  M27("60a", 60, "ainda não usado,", (t, d) => {
    const c = z27(t, d, 1.08, 1);
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + multiplica("#7a6aa0", 0.35) + cam(c, clarao(900, 920, 420, 0.6)) + poeira(t, 24, "#ffe9ae");
  }),
  M27("60a", 60, "que ele tinha mandado abrir na rocha.", (t, d) => {
    const c = z27(t, d, 1, 1.07), b = Math.max(0, S(t * 7));
    return memoria(horto27(c, t, "dia", { semCruz: 1 }) + cam(c, `<path d="M280 1190 Q270 700 620 600 Q1040 560 1260 760 Q1420 940 1420 1190Z" fill="#b3a0a6"/><path d="M280 1190 Q270 700 620 600 Q700 590 760 588 Q460 740 430 1190Z" fill="#fff" opacity=".16"/><path d="M620 1180 V960 Q630 800 790 800 Q950 800 960 960 V1180Z" fill="#5a4c66"/><path d="M620 1180 V960 Q630 800 790 800 Q950 800 960 960 V1180" fill="none" stroke="#85727c" stroke-width="18"/>` + P("homem", 500, 1225, 1.95, t, { k: 3, pose: "guarda27", mao: g(0, 0, 0.8, enxada2(1, 20 + 26 * b)), cara: "sereno", olhar: 0.6, roupa: OLEIRO }) + vezes(4, (i) => { const q = (t * 0.9 + i / 4) % 1; return `<circle cx="${n1(650 - q * 70 - i * 9)}" cy="${n1(960 + q * 200)}" r="${n1(9 - 4 * q)}" fill="#d8c8c8"/>`; }) + [[300, 1236, 0.3], [640, 1246, 0.34], [700, 1236, 0.24]].map(([x, y, s]) => g(x, y, s, pedra())).join("") + arimateia(170, 1235, 2, t, { pose: "leva", cara: "sereno", olhar: 0.6 })));
  }, { tr: "luz", som: [[0.3, "batida"], [1.1, "batida"]] }),
  M27("60b", 60, "Depois rolou uma grande pedra", 0, { usa: ["sabado-sepultura", "Depois rolou uma grande pedra", { v: 1, z: 1.05 }], tr: "funde", som: [[0.2, "batida"]] }),
  M27("60b", 60, "até a entrada do sepulcro e retirou-se.", 0, { usa: ["sabado-sepultura", "até a entrada do sepulcro e retirou-se.", { v: 1, z: 1.05 }], pausa: 0.8, som: [[0.5, "batida"]] }),
  M27(61, 61, "Maria Madalena e a outra Maria estavam ali,", (t, d) => {
    const c = z27(t, d, 1.02, 1.09);
    return horto27([300, 790, 1.2], t, "tarde") + TARDE27(0.45) + cam(c, clarao(540, 900, 600, 0.65) + dama(0, 350, 1235, 2.4, t, { cara: "triste", pose: "noPeito", olhar: 0.6, cima: 0.1 }) + dama(1, 710, 1240, 2.35, t, { dir: -1, cara: "triste", pose: "ora", olhar: -0.4, cima: -0.2 }));
  }, { musica: "sereno", tr: "funde", som: [[0.3, "vento"]] }),
  M27(61, 61, "sentadas diante do sepulcro.", (t, d) => {
    const c = z27(t, d, 1, 1.05), base = (x) => g(x, 1246, 1, `<path d="M-96 0 Q-104 -60 -30 -70 H60 Q108 -54 98 0Z" fill="${PEDRA_ESCURA}"/>`), s = 1.65, q = (i, x) => { const m = MULHERES[i]; return base(x) + sentado(dama(i, x, 1150, s, t, { ajoelha: 1, cara: i ? "reza" : "triste", pose: i ? "ora" : "maos", olhar: 0.6, cima: i ? -0.3 : 0.1 }), x, 1150, s, m.tunica, m.faixa); };
    return horto27(c, t, "tarde", { tumulo: [770, 1165, 1.3, 0, 0], flor: 0.8 }) + TARDE27(0.55) + cam(c, clarao(250, 960, 480, 0.5) + q(0, 140) + q(1, 370)) + poeira(t, 16);
  }, { pausa: 1.2, som: [[0.4, "coro"]] }),
  M27(62, 62, "No dia seguinte, o que vem depois do dia da preparação,", 0, { usa: ["sabado-guarda", "No dia seguinte, o que vem depois do dia da preparação,", { v: 1, z: 1.05 }], tr: "luz", musica: "caminho" }),
  M27(62, 62, "os chefes dos sacerdotes e os fariseus", (t, d) => {
    const x = t * 66, c = [540, 785, 1.04];
    return viela(c, t, "ouro") + cam(c, [[3, -70], [2, 150], [0, 370], [1, 590]].map(([i, k], j) => chefe(i, k + x, 1225 + (j % 2) * 12, 2, t, { anda: "anda", olhar: 0.4, cara: "sereno" })).join(""));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  M27(62, 62, "foram juntos à casa de Pilatos", 0, { usa: ["sabado-guarda", "foram juntos à casa de Pilatos", { v: 1, z: 1.05 }] }),
  M27("63a", 63, "e disseram: “Senhor, lembramo-nos", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return sala(c, t, "dia", { vista: "dia" }) + cam(c, pilatosSentado(800, 1070, 2.1, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(0, 380, 1225, 2.25, t, { pose: "oferece", fala: 1, olhar: 0.7 }) + chefe(1, 130, 1215, 2.05, t, { pose: "maos", olhar: 0.7 }) + chefe(4, -90, 1210, 2, t, { pose: "queixo", olhar: 0.7 }));
  }, { tr: "funde" }),
  M27("63a", 63, "de que aquele impostor, quando ainda vivia, disse:", (t, d) => sala([420, 740, 1.45], t, "dia", { vista: "dia" }) + multiplica("#8a7a9a", 0.25) + chefe(0, 330, 1430, 2.75, t, { pose: [[0, "maos"], [0.8, "cochicha"]], fala: 1, olhar: 0.5 }) + chefe(3, 830, 1420, 2.6, t, { dir: -1, pose: "cruzados", olhar: [[0, 0.6], [1.2, -0.2]], cima: -0.2 })),
  M27("63b", 63, "‘Depois de três dias ressuscitarei.’", 0, { usa: ["sabado-guarda", "‘Depois de três dias ressuscitarei.’", { v: 1, z: 1.04 }], tr: "luz", pausa: 0.6, som: [[0.3, "coro"]] }),
  M27("64a", 64, "Manda, pois, guardar o sepulcro até o terceiro dia,", 0, { usa: ["sabado-guarda", "Manda, pois, guardar o sepulcro até o terceiro dia,", { v: 1, z: 1.05 }], tr: "funde" }),
  M27("64a", 64, "para que os seus discípulos não venham roubá-lo", 0, { usa: ["sabado-guarda", "para que os seus discípulos não venham roubá-lo", { v: 1, z: 1.05 }] }),
  M27("64a", 64, "e digam ao povo: ‘Ressuscitou dos mortos.’", 0, { usa: ["sabado-guarda", "e digam ao povo: ‘Ressuscitou dos mortos.’”", { v: 1, z: 1.05 }] }),
  M27("64b", 64, "E assim esta última mentira", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return sala([680, 780, 1.25], t, "dia", { vista: "dia" }) + cam(c, chefe(1, 330, 1330, 2.6, t, { pose: [[0, "maos"], [0.4, "abre"]], fala: 1, olhar: 0.6 }) + pilatos(850, 1330, 2.45, t, { dir: -1, pose: "queixo", olhar: 0.7, cima: 0 }));
  }, { tr: "funde" }),
  M27("64b", 64, "seria pior do que a primeira.”", (t, d) => {
    const c = z27(t, d, 1.08, 1);
    return sala(c, t, "dia", { vista: "dia" }) + multiplica("#7a7a98", 0.3) + cam(c, [[4, 60, 2], [2, 290, 2.1], [0, 540, 2.2], [3, 800, 2.1], [1, 1030, 2]].map(([i, x, s], k) => chefe(i, x, 1215 + (k === 2 ? 20 : 0), s, t, { dir: x > 540 ? -1 : 1, pose: ["cruzados", "queixo", "maos", "cochicha", "cruzados"][k], fala: k === 3 ? 1 : 0, olhar: k === 2 ? 0 : 0.5, cara: k === 2 ? "triste" : "serio" })).join(""));
  }, { pausa: 0.6 }),
  M27(65, 65, "Pilatos lhes respondeu: “Tendes aí guardas;", 0, { usa: ["sabado-guarda", "Pilatos lhes respondeu: “Tendes aí guardas;", { v: 1, z: 1.05 }], tr: "funde" }),
  M27(65, 65, "ide e guardai-o como achardes melhor.”", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return pretorio(c, t, "ouro") + cam(c, pilatos(610, 1062, 2.05, t, { pose: [[0, "maos"], [0.4, "aponta"]], fala: 1, olhar: 0.6 }) + vigia27(1, 20, 1235, 1.9, t, { olhar: 0.4 }) + vigia27(3, 235, 1245, 1.9, t, { olhar: 0.4 }) + chefe(0, 880, 1240, 2.1, t, { dir: -1, pose: "maos", olhar: 0.6, cima: 0.3 }));
  }, { pausa: 0.5 }),
  M27(66, 66, "Eles foram e trataram de deixar o sepulcro seguro,", 0, { usa: ["sabado-guarda", "Eles foram e trataram de deixar o sepulcro seguro,", { v: 1, z: 1.05 }], tr: "funde", musica: "noite", som: [[0.3, "passos"]] }),
  M27(66, 66, "selando a pedra", (t, d) => {
    const c = z27(t, d, 1, 1.12, 560, 860), u = ease((t - 0.05) / 0.45), s = lerp(1.7, 1, u);
    return horto27([540, 800, 1.1], t, "tarde") + TARDE27(0.4) + cam(c, g(540, 860, 2.6, rochedo(1, 0)) + clarao(540, 840, 420, 0.5) + `<path d="M60 760 Q300 830 540 850 Q800 830 1040 760" stroke="#a87f4a" stroke-width="20" fill="none" stroke-linecap="round"/>` + op(u * 1.4, g(540, 850, 2.3 * s, `<circle r="34" fill="#a5303a"/><circle r="34" fill="none" stroke="#7d1f2a" stroke-width="7"/><circle r="17" fill="none" stroke="#e08a84" stroke-width="5"/><path d="M-24 22 l-14 26 l20 -8 M22 24 l14 26 l-20 -8" stroke="#a5303a" stroke-width="9" fill="none" stroke-linecap="round"/>`)) + (u < 1 ? `<path d="M1700 900 Q1200 760 ${n1(lerp(900, 640, u))} ${n1(lerp(640, 800, u))}" stroke="#a8352c" stroke-width="150" stroke-linecap="round" fill="none"/><circle cx="${n1(lerp(860, 600, u))}" cy="${n1(lerp(640, 810, u))}" r="62" fill="${PELE[1]}"/>` : ""));
  }, { som: [[0.5, "batida"]] }),
  M27(66, 66, "e colocando guardas.", (t, d) => {
    const u = t / d, c = z27(t, d, 1.12, 1);
    return horto27(c, t, "madrugada", { tumulo: [540, 1165, 1.45, 0, 0] }) + multiplica("#4a4f96", 0.5) + cam(c, clarao(520, 960, 460 + 260 * ease(u), 0.35 + 0.35 * ease(u)) + g(512, 990, 0.9, `<circle r="34" fill="#a5303a"/><circle r="17" fill="none" stroke="#e08a84" stroke-width="5"/>`) + vigia27(1, 130, 1240, 1.95, t, { olhar: S(t) * 0.5 }) + vigia27(0, 930, 1240, 1.95, t, { dir: -1, olhar: S(t + 1) * 0.5 }) + vigia27(2, -130, 1230, 1.8, t, {}) + vigia27(3, 1210, 1230, 1.8, t, { dir: -1 }) + g(330, 1262, 1.5, lanterna27(t)));
  }, { tr: "funde", pausa: 1.2, som: [[0.3, "vento"], [1, "coro"]] }),
];
const lanterna27 = (t) => `<path d="M-22 -44 Q0 -70 22 -44" stroke="#5a4632" stroke-width="7" fill="none"/><path d="M-30 -40 H30 L24 34 H-24Z" fill="#ffdf94" stroke="#5a4632" stroke-width="8"/>${g(0, 26, 0.55, chama(t))}`;
POSES.prega27 = (t) => ({ d: [112, -200 + S(t * 2.4) * 12], e: [-70, -118 + S(t * 2) * 6] });
