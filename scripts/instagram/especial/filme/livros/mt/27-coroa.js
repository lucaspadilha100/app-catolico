// inclui: 27-pecas.js
const planos = [
  M27("27a", 27, "Os soldados do governador levaram Jesus", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.05], x = lerp(760, 480, u);
    return pretorio([640, 780, 1.1], t, "tarde", { semCortina: 1 }) + cam(c, clarao(x, 850, 480, 0.75) + sold(1, x - 270, 1200, 2, t, { dir: -1, anda: "anda", olhar: 0.4 }) + preso(x, 1215, 2.2, t, { dir: -1, anda: "anda" }) + sold(3, x + 280, 1200, 2, t, { dir: -1, anda: "anda", olhar: 0.4 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  M27("27a", 27, "para dentro do Pretório", 0, { usa: ["15-coroa", "do pátio, isto é, do Pretório,", { v: 1, z: 1.05 }] }),
  M27("27b", 27, "e reuniram em volta dele toda a tropa.", (t, d) => {
    const c = z27(t, d, 1.12, 1), u = sai(t / (d * 0.8));
    return patio(c, t, "tarde") + multiplica("#7a6a90", 0.2) + cam(c, vezes(8, (i) => sold(i, -300 + i * 240, 1080, 1.4, t, { dir: i < 4 ? 1 : -1, pose: "guarda27", mao: g(0, 6, 1, lanca27) })) + clarao(540, 880, 460, 0.95) + preso(540, 1180, 2, t, { olhar: 0, cima: 0 }) + vezes(4, (i) => { const l = i % 2 ? 1 : -1, k = Math.floor(i / 2), x = 540 + l * lerp(1100, 330 + k * 270, u); return sold(i + 1, x, 1255 + k * 14, 2.05, t, { dir: -l, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "cruzados" }); }));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  // só a túnica e o manto, dobrados: o corpo não se mostra
  M27(28, 28, "Tiraram a roupa dele", (t, d) => {
    const c = z27(t, d, 1, 1.12, 540, 900), u = cl((t - 0.1) / 0.9);
    return patio([540, 880, 1.35], t, "tarde") + multiplica("#7a6a90", 0.35) + cam(c, clarao(540, 960, 520, 0.8) + g(540, 1100, 1.7, `<rect x="-190" y="0" width="380" height="42" rx="10" fill="#b58a5c"/><path d="M-160 42 H-124 V150 H-160Z M124 42 H160 V150 H124Z" fill="#8a6240"/>`) + (u < 1 ? g(540 + S(t * 4) * 40, lerp(480, 1010, u * u), lerp(1.7, 1, u), capa27("#b5332f", "#8f2624", 1, t)) : g(540, 1100, 1.8, dobradas(1))));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M27(28, 28, "e o vestiram com um manto vermelho.", (t, d) => {
    const u = ease((t - 0.3) / 0.9), c = z27(t, d, 1.02, 1.1);
    return patio(c, t, "tarde") + multiplica("#8a7a9a", 0.35) + cam(c, clarao(540, 780, 560, 0.85) + sold(2, 175, 1215, 2.05, t, { pose: "leva", olhar: 0.7 }) + sold(0, 905, 1215, 2.05, t, { dir: -1, pose: "leva", olhar: 0.7 }) + (u < 0.99 ? J(540, 1220, 2.4, t, { pose: "maos", cara: "reza", roupa: { manto: "#f7f1e6" } }) + g(540, lerp(520, 960, u), lerp(1.5, 1.9, u), capa27(ESCARLATE.manto, ESCARLATE.faixa, 1, t)) : J(540, 1220, 2.4, t, { pose: "maos", cara: "sereno", olhar: 0, roupa: ESCARLATE })));
  }, { som: [[0.4, "vento"]] }),
  M27("29a", 29, "Teceram uma coroa de espinhos", 0, { usa: ["15-coroa", "teceram uma coroa de espinhos", { v: 1, z: 1.08 }], tr: "funde" }),
  M27("29a", 29, "e a puseram na sua cabeça,", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.6)), c = z27(t, d, 1, 1.08);
    return muro27(t) + multiplica("#7a6a80", 0.3) + cam(c, clarao(540, 720, 900, 0.9) + (u < 0.99 ? J(540, 1420, 3, t, { pose: "maos", cara: "reza", roupa: ESCARLATE }) + g(540, lerp(420, 688, u), 1.65, espinhos()) : rei27(540, 1420, 3, t, { cara: "reza" })));
  }, { som: [[0.9, "sombra"]] }),
  M27("29a", 29, "e puseram um caniço na sua mão direita.", (t, d) => {
    const c = z27(t, d, 1.02, 1.1), u = ease((t - 0.2) / 0.8);
    return muro27(t) + multiplica("#7a6a80", 0.25) + cam(c, clarao(540, 760, 820, 0.9) + rei27(560, 1330, 2.75, t, { dir: -1, pose: "cana27", mao: g(4, 10, lerp(1.1, 0.8, u), cana27(1, lerp(16, 4, u))), olhar: 0.1 }) + `<path d="M-900 ${n1(lerp(900, 1500, u))} Q-300 ${n1(lerp(960, 1400, u))} ${n1(lerp(300, -260, u))} ${n1(lerp(1010, 1250, u))}" stroke="#a8352c" stroke-width="150" stroke-linecap="round" fill="none"/>`);
  }, {}),
  M27("29b", 29, "Ajoelhavam-se diante dele e zombavam,", (t, d) => {
    const u = ease((t - 0.4) / 0.9), c = z27(t, d, 1.08, 1);
    return patio(c, t, "tarde") + multiplica("#7a6a90", 0.35) + cam(c, clarao(540, 740, 600, 0.95) + raios(540, 700, 760, t, 24, 0.3) + g(540, 1130, 1.5, bloco15()) + sentado(rei27(540, 1010, 2.1, t, { dir: -1, ajoelha: 1, pose: "cana27", mao: g(4, 10, 0.75, cana27(1, 4)), olhar: 0 }), 540, 1010, 2.1, ESCARLATE.tunica, ESCARLATE.faixa) + [-150, 110, 970, 1230].map((x, i) => sold(i + 1, x, 1245, 1.95, t, { dir: x < 540 ? 1 : -1, ajoelha: [[0.3 + i * 0.1, 0], [1.1 + i * 0.1, 1]], pose: "noPeito", tomba: 11 * u, cima: -0.5 })).join(""));
  }, { tr: "funde", som: [[0.8, "batida"]] }),
  M27("29b", 29, "dizendo:", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return muro27(t) + multiplica("#5a4a78", 0.35) + cam(c, clarao(540, 760, 660, 0.9) + [[60, 1], [250, 1], [830, -1], [1020, -1]].map(([x, l], i) => sold(i + 1, x, i % 3 ? 1190 : 1235, i % 3 ? 1.9 : 2.15, t, { dir: l, pose: ["leva", "cochicha", "queixo", "leva"][i], fala: i % 3 ? 0 : [[0, 0], [0.3 + i * 0.2, 1]], olhar: 0.6, inclina: 5 })).join("") + rei27(540, 1215, 2.2, t, { dir: -1, pose: "cana27", mao: g(4, 10, 0.75, cana27(1, 4)), cara: "reza", olhar: 0 }));
  }, { som: [[0.3, "sombra"]] }),
  M27("29c", 29, "“Salve, rei dos judeus!”", (t, d) => {
    const u = ease(t / d);
    return muro27(t) + multiplica("#7a5a78", 0.3 * (1 - u)) + clarao(540, 660, 1150, 0.95) + op(0.3 + 0.5 * u, raios(540, 660, 1400, t, 32, 0.8)) + rei27(540, 1490, lerp(3.2, 3.4, u), t, { dir: -1, pose: "cana27", mao: g(4, 10, 0.75, cana27(1, 4)), cara: [[0, "reza"], [0.9, "sereno"]], olhar: 0, cima: [[0, -0.3], [1.3, 0.2]] });
  }, { tr: "luz", pausa: 1, som: [[0.3, "coro"]] }),
  M27(30, 30, "Cuspiam nele,", (t, d) => {
    const c = z27(t, d, 1, 1.06);
    return muro27(t) + multiplica("#5a4a78", 0.4) + clarao(540, 760, 700, 0.9) + cam(c, rei27(540, 1440, 3, t, { cara: "reza", inclina: 7, cima: -0.4, olhar: -0.3 }) + vulto(P("soldado", 1060, 1520, 3.3, t, { dir: -1, pose: "cruzados", olhar: 0.7 }), "#3a2438"));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  M27(30, 30, "pegavam o caniço", (t, d) => {
    const c = z27(t, d, 1.02, 1.1), u = ease((t - 0.1) / 0.7);
    return patio([700, 820, 1.3], t, "tarde") + multiplica("#6a5a88", 0.45) + cam(c, clarao(270, 860, 460, 0.8) + rei27(280, 1260, 2.3, t, { pose: "maos", cara: "reza", cima: -0.2 }) + sold(2, 760, 1265, 2.35, t, { dir: -1, pose: "guarda27", mao: g(0, lerp(40, 0, u), 0.8, cana27(1, lerp(-20, 0, u))), olhar: 0.6 }));
  }, {}),
  // a pancada não se vê: só a sombra na parede e a cana que cai
  M27(30, 30, "e batiam na cabeça dele.", (t, d) => {
    const c = z27(t, d, 1, 1.09), u = cl((t - 0.6) / 0.6);
    return muro27(t) + multiplica("#5a4a78", 0.3) + clarao(620, 640, 760, 0.8) + cam(c, op(0.5, vulto(P("jesus", 330, 1120, 2.7, t, { pose: "maos", inclina: 8, tomba: 4, roupa: { aureola: 0 } }), "#2a1c33")) + `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#8a5a48"/><path d="M-1200 1130 H2300 V1158 H-1200Z" fill="#c78c69"/>` + g(lerp(840, 700, u), lerp(700, 1200, u * u) - 50 * Math.abs(S(u * 9)) * (1 - u), 1.4, cana27(1, lerp(-10, -88, u))) + clarao(380, 1210, 320, 0.5) + g(380, 1236, 1.25, `<path d="M-90 10 Q-70 -26 -20 -20 Q30 -40 90 6 Q40 26 -90 10Z" fill="${ESCARLATE.manto}"/>`));
  }, { pausa: 0.6, som: [[0.9, "batida"]] }),
  M27(31, 31, "Depois de zombarem dele,", (t, d) => {
    const c = z27(t, d, 1.09, 1), v = t * 110;
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#6a5a88", 0.45) + cam(c, vulto(P("soldado", 200 - v, 1130, 1.6, t, { dir: -1, anda: "anda" }) + P("soldado", 40 - v, 1130, 1.6, t, { dir: -1, anda: "anda", k: 4 }) + P("soldado", 900 + v, 1130, 1.6, t, { anda: "anda", k: 3 }), "#4a3040") + clarao(540, 900, 560, 0.95) + rei27(540, 1235, 2.3, t, { cara: "reza", olhar: 0, cima: -0.2 })) + poeira(t, 22);
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  M27(31, 31, "tiraram o manto", (t, d) => {
    const c = z27(t, d, 1, 1.08), u = cl((t - 0.2) / 0.9);
    return patio([540, 860, 1.25], t, "tarde") + multiplica("#7a6a90", 0.3) + cam(c, clarao(700, 860, 560, 0.85) + jesus2(720, 1235, 2.4, t, { pose: "maos", cara: "reza", roupa: { manto: "#f7f1e6" } }) + sold(1, 240, 1235, 2.2, t, { dir: 1, pose: "oferece", olhar: [[0, 0.6], [1, 0]], cima: [[0, 0], [1, -0.6]], cara: "triste" }) + g(lerp(640, 330, ease(u)), lerp(900, 1060, u), lerp(1.4, 0.8, u), capa27(ESCARLATE.manto, ESCARLATE.faixa, 1, t)));
  }, { som: [[0.3, "vento"]] }),
  M27(31, 31, "e vestiram Jesus com as roupas dele.", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return patio(c, t, "tarde") + cam(c, clarao(540, 820, 700, 0.95) + roupas0(930, 1130) + jesus2(500, 1225, 2.5, t, { pose: [[0, "maos"], [0.6, "peito"]], olhar: [[0, 0], [1, 0.2]], cima: [[0, -0.3], [1, 0.5]] }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  M27(31, 31, "Então o levaram para crucificá-lo.", 0, { usa: ["15-coroa", "Então o levaram para fora, para crucificá-lo.", { v: 1, z: 1.05 }], pausa: 1, som: [[0.1, "porta"], [0.8, "passos"]] }),
];
const roupas0 = (x, y) => g(x, y, 1.1, `<rect x="-150" y="0" width="300" height="38" rx="10" fill="#b58a5c"/><path d="M-124 38 H-92 V110 H-124Z M92 38 H124 V110 H92Z" fill="#8a6240"/><path d="M-110 0 Q-90 -46 -20 -40 Q50 -54 104 -20 L96 30 Q40 14 -20 34 Q-80 20 -110 0Z" fill="${ESCARLATE.manto}"/>`);
