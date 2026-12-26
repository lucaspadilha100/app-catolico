// inclui: 11-pecas.js
const quarto = (c, t, dentro, noite = 1) => casaDentro(c, t, { noite }) + cam(c, dentro);
const planos = [
  Q11(1, "1", "Havia um homem doente,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 500, 860);
    return quarto(c, t, clarao(500, 900, 620, 0.6) + marta(790, 1160, 2, t, { dir: -1, pose: "cuida", cara: "triste", olhar: 0.7, cima: -0.4, mao: g(-10, 8, 1, `<path d="M-26 -8 Q0 -24 28 -8 L22 22 Q0 30 -20 20Z" fill="#dcecf5"/>`) }) + leito(430, 1170, 1.25, t, { eu: { cara: "triste" } }) + ela(-40, 1230, 1.95, t, { pose: "ora", cara: "triste", olhar: 0.7, cima: -0.3 }) + g(980, 1190, 1.2, vela(t)));
  }, { tr: "luz", musica: "sereno" }),
  Q11(1, "1", "chamado Lázaro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 900);
    return quarto([540, 700, 1.3], t, "") + clarao(480, 880, 720, 0.7) + cam(c, leito(640, 1130, 2.1, t, { eu: { cara: "triste" } })) + nome("Lázaro", 540, 400, t);
  }),
  Q11(1, "1", "da aldeia de Betânia,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d, 620, 780, 1]]);
    return aldeia(c, t, "tarde") + cam(c, P("mulher2", 200, 1190, 1.35, t, { anda: "anda", pose: "leva", olhar: 0.6 }) + g(320, 1220, 0.75, ovelha(t)) + g(410, 1235, 0.7, ovelha(t, 2))) + bando(700 - t * 60, 330, t, 5, "#7a4a3a") + nome("Betânia", 540, 420, t);
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  Q11(1, "1", "onde moravam Maria e Marta, suas irmãs.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return frente11(c, t, "tarde") + cam(c, marta(400, 1240, 2.15, t, { pose: "leva", cara: "triste", olhar: 0.6, mao: g(20, 30, 0.9, jarro("#5f9fb0", 1)) }) + ela(800, 1240, 2.15, t, { dir: -1, pose: [[0, "maos"], [1.2, "poeOmbro"]], cara: "triste", olhar: 0.6 }));
  }),
  Q11(2, "2", "(Esta Maria era aquela que ungiu o Senhor com o bálsamo", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 560, LARGO ? 800 : 860);
    return lembranca(casa1(c, t) + cam(c, clarao(620, 900, 760, 0.95) + jesusSentado(760, 1240, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6, cima: -0.6 }) + ajoelhada(290, 1245, 2.05, 1, P("mulher", 0, 0, 1, t, { k: 2.7, ajoelha: 1, tomba: 10, pose: "derrama", cara: "feliz", olhar: 0.6, cima: -0.6, roupa: MULHER })) + g(550, 1050, 1.35, `<g transform="rotate(100 0 -48)">${frasco(1, 1)}</g>`) + gotas(654, 1100, t, 6, 110) + aroma(690, 1130, t, 5, 200)));
  }, { tr: "funde" }),
  Q11(2, "2", "e lhe enxugou os pés com os seus cabelos;", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 800 : 920);
    return lembranca(casa1(c, t) + cam(c, clarao(620, 940, 760, 0.95) + jesusSentado(760, 1230, 2.3, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: -0.6 }) + ajoelhada(360, 1240, 2.05, 1, P("mulher", 0, 0, 1, t, { k: 2.7, ajoelha: 1, tomba: 14 + S(t * 2) * 2, pose: "ampara", cara: "reza", olhar: 0.6, roupa: { ...MULHER, veu: 0, longo: 1 } })) + `<path d="M470 960 Q600 ${n1(1080 + S(t * 3) * 10)} 690 1190 Q600 1180 520 1130 Q450 1060 440 980Z" fill="${MULHER.cabelo}"/><path d="M480 990 Q590 1100 670 1180 M465 1020 Q560 1120 640 1176" stroke="#5a3a22" stroke-width="6" fill="none"/>`));
  }),
  Q11(2, "2", "era o irmão dela, Lázaro, que estava doente.)", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 480, 880);
    return quarto(c, t, clarao(440, 900, 620, 0.6) + leito(520, 1200, 1.45, t, { eu: { cara: "triste" } }) + ela(890, 1290, 2.2, t, { dir: -1, pose: "ampara", cara: "triste", lagrima: 1, olhar: 0.7, cima: -0.4, inclina: 6 }));
  }, { tr: "funde" }),
  Q11(3, "3", "As irmãs mandaram dizer a Jesus:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), x = lerp(260, -40, ease((t - d * 0.5) / (d * 0.5)));
    return frente11(c, t, "ouro") + cam(c, marta(650, 1220, 2.05, t, { dir: -1, pose: "estende", fala: [[0, 1], [d * 0.5, 0]], cara: "triste", olhar: 0.7 }) + ela(910, 1235, 2.05, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7 }) + mensageiro(x, 1250, 2.05, t, { dir: t < d * 0.5 ? 1 : -1, anda: t < d * 0.5 ? 0 : "corre", pose: t < d * 0.5 ? "peito" : undefined, cara: "serio", olhar: 0.6 }));
  }, { som: [[1.2, "passos"]] }),
  Q11(3, "3", "“Senhor, aquele que tu amas", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 0.8);
    return rio11(c, t, "ouro") + cam(c, clarao(350, 860, 520, 0.7) + ap("joao", 90, 1200, 1.85, t, { olhar: 0.7, cara: "surpresa", pose: "peito" }) + J(350, 1250, 2.35, t, { pose: "abre11", olhar: 0.7 }) + mensageiro(lerp(1080, 760, u), 1270, 2.15, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "peito", fala: 1, cara: "triste", olhar: 0.7, cima: 0.4, inclina: 6 }) + ap("pedro", 1130, 1200, 1.85, t, { dir: -1, olhar: 0.7, pose: "queixo" }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "agua"]] }),
  Q11(3, "3", "está doente.”", (t, d) => rio11([540, 780, 1.4], t, "ouro") + clarao(540, 800, 800, 0.75) + J(540, lerp(1470, 1500, ease(t / d)), 3.1, t, { pose: [[0, "maos"], [0.6, "peito"]], cara: "triste", olhar: [[0, 0.6], [1, 0]], cima: [[0, 0], [1, 0.3]] }) + ap("andre", 40, 1420, 2.2, t, { cara: "serio", olhar: 0.7 }) + ap("tiago", 1060, 1420, 2.2, t, { dir: -1, cara: "serio", olhar: 0.7 })),
  Q11(4, "4", "Ao ouvir isso, Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return rio11(c, t, "ouro") + cam(c, clarao(540, 860, 560, 0.75) + ap("joao", 130, 1230, 2.05, t, { pose: "peito", olhar: 0.7 }) + ap("filipe", -120, 1220, 1.95, t, { olhar: 0.7 }) + mensageiro(930, 1240, 2.05, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7 }) + ap("andre", 1180, 1220, 1.95, t, { dir: -1, olhar: 0.7 }) + J(540, 1260, 2.45, t, { pose: [[0, "maos"], [0.7, "abre11"]], fala: [[0, 0], [0.7, 1]], olhar: [[0, -0.5], [1, 0.6]] }));
  }),
  Q11(4, "4", "“Esta doença não é para a morte,", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return rio11([560, 780, 1.25], t, "ouro") + clarao(380, 820, 640, 0.8) + cam(c, J(370, 1310, 2.7, t, { pose: [[0, "maos"], [0.6, "estende"]], fala: 1, olhar: 0.7 }) + mensageiro(830, 1290, 2.3, t, { dir: -1, pose: "peito", cara: [[0, "triste"], [1.4, "feliz"]], olhar: 0.7, cima: 0.2 }) + ap("tome", 1110, 1270, 2.1, t, { dir: -1, pose: "queixo", olhar: 0.7 }));
  }),
  Q11(4, "4", "mas para a glória de Deus,", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.2], [d, 540, 760, 1]]), u = ease(t / 1);
    return aldeia(c, t, "madrugada", { meio: clarao(540, 420, 900, u) + feixe(540, -300, 640, 1100, 160, 560, 0.6 * u) + raios(540, 380, 1200, t, 28, 0.4 * u) }) + poeira(t, 30, "#fff3c8");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q11(4, "4", "para que o Filho de Deus seja glorificado por ela.”", (t, d) => colinas([540, 760, 1.2], t, "ouro") + clarao(540, 780, 1100, 1) + raios(540, 760, 1400, t, 30, 0.45) + J(540, lerp(1430, 1460, ease(t / d)), 3, t, { pose: [[0, "peito"], [1.3, "abre11"]], fala: [[0, 1], [d - 0.6, 0]], olhar: [[0, 0.4], [1.3, 0]], cima: 0.2 }) + folhasDeLuz(t), { som: [[0.4, "coro"]] }),
  Q11(5, "5", "Jesus amava Marta, sua irmã Maria e Lázaro.", (t, d) => {
    const c = LARGO ? zum(t, d, 1.02, 1.1) : zum(t, d, 0.86, 0.9, 610, 800);
    return lembranca(casaDentro(c, t) + cam(c, clarao(540, 860, 760, 0.8) + marta(170, 1200, 2, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(6, -4, 0.8, g(0, 0, 1, pao())) }) + lazaro(840, 1200, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.8, "poeOmbro"]], cara: "riso", olhar: 0.7 }) + J(530, 1210, 2.3, t, { pose: "abre11", cara: "riso", olhar: [[0, -0.7], [1, 0.7]] }) + ela(1090, 1215, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + tabua(1110, comida(t, 1110))));
  }, { tr: "luz", som: [[0.8, "risada"]] }),
  Q11(6, "6", "Quando soube que Lázaro estava doente,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 500, 820);
    return rio11(c, t, "tarde") + clarao(400, 840, 560, 0.75) + cam(c, J(400, 1260, 2.45, t, { pose: "peito", cara: "triste", olhar: 0.8, cima: 0.3 }) + g(860, 1262, 1.6, pedra(0.8)) + ap("joao", 860, 1150, 2, t, { dir: -1, ajoelha: 1, cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  Q11(6, "6", "ficou ainda dois dias no mesmo lugar.", (t, d) => {
    const c = zum(t, d, 1.08, 1), a = (t / d) * 4 * PI - 0.6, e = cl(0.5 + 0.9 * C(a)), x = (f) => 540 + (LARGO ? 620 : 400) * S(a + f), y = (f) => 900 - 560 * C(a + f);
    return cam(c, ceu("dia"), 0.08) + op(1 - e, cam(c, ceu("noite"), 0.08) + estrelas(t, 70, 800)) + clarao(x(0), y(0), 420, 0.9 * e) + `<circle cx="${n1(x(0))}" cy="${n1(y(0))}" r="78" fill="#ffe08a"/>` + lua(x(PI), y(PI), 62, 0.4) + jordao(c, t, "dia").replace(/^<g[\s\S]*?<\/g>/, "") + cam(c, `<path d="M-900 1200 Q200 1165 900 1200 T2300 1190 V1290 Q900 1270 -900 1300Z" fill="#e6cf98"/>` + J(540, 1235, 2.15, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + ap("joao", 240, 1250, 1.9, t, { ajoelha: 1, cara: "reza", pose: "ora" }) + ap("pedro", 850, 1255, 1.95, t, { dir: -1, ajoelha: 1, cara: "reza", pose: "ora" }) + ap("andre", 1110, 1240, 1.9, t, { dir: -1, ajoelha: 1 }) + ap("tiago", -30, 1240, 1.9, t, { ajoelha: 1 })) + multiplica("#3f4a96", 0.6 * (1 - e));
  }, { som: [[0.3, "vento"]] }),
  Q11(7, "7", "Depois disso, disse aos seus discípulos:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rio11(c, t, "dia") + cam(c, ap("pedro", 130, 1235, 2, t, { olhar: 0.7 }) + ap("tome", 880, 1230, 2, t, { dir: -1, olhar: 0.7 }) + ap("andre", -110, 1225, 1.9, t, { olhar: 0.7 }) + ap("filipe", 1130, 1225, 1.9, t, { dir: -1, olhar: 0.7 }) + clarao(510, 860, 480, 0.6) + J(510, lerp(1300, 1255, ease(t / 0.6)), 2.35, t, { ajoelha: [[0, 1], [0.5, 0]], pose: [[0, "maos"], [0.9, "abre11"]], fala: [[0, 0], [1, 1]], olhar: [[0, -0.5], [1.2, 0.5]] }));
  }, { tr: "luz", musica: "caminho", som: [[0.4, "passaros"]] }),
  Q11(7, "7", "“Voltemos outra vez para a Judeia.”", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d, 600, 780, 1.02]]);
    return colinas(c, t, "dia") + cam(c, g(960, 940, 0.5, `${vezes(5, (i) => g(-300 + i * 150, 0, 0.8, casa(200, 220 + (i % 2) * 60, TONS.dia[i % 4])))}`) + `<path d="M330 1330 Q700 1200 640 1100 Q640 1030 900 950 L960 950 Q760 1050 800 1110 Q860 1220 620 1400Z" fill="#efd9a0"/>` + clarao(330, 880, 480, 0.6) + J(330, 1250, 2.4, t, { pose: [[0, "maos"], [0.4, "estica"]], fala: 1, olhar: 0.8, cima: 0.2 }) + ap("joao", 60, 1225, 1.95, t, { olhar: 0.8, cara: "surpresa" }) + ap("pedro", -190, 1235, 1.95, t, { olhar: 0.8, cara: "surpresa" }));
  }, { som: [[0.5, "vento"]] }),
  Q11(8, "8", "Os discípulos lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return rio11([540, 780, 1.25], t, "dia") + cam(c, ap("tiago", -170, 1310, 2.2, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + ap("andre", 160, 1320, 2.35, t, { pose: "ombros", cara: "surpresa", olhar: 0.7 }) + ap("filipe", 880, 1320, 2.35, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }) + ap("simao", 1200, 1310, 2.2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 520, 1350, 2.6, t, { pose: [[0, "maos"], [0.4, "abre11"]], fala: [[0, 0], [0.5, 1]], cara: "surpresa", olhar: 0.5 }));
  }),
  Q11(8, "8", "“Mestre, ainda há pouco os judeus queriam apedrejar-te,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), pedrinha = g(4, -10, 0.62, `<path d="M-60 10 Q-66 -44 -22 -56 Q34 -66 58 -20 Q66 14 40 16Z" fill="#9a8f86"/><path d="M-22 -56 Q34 -66 58 -20 Q20 -36 -22 -56Z" fill="#c2b8ad"/>`);
    return lembranca(galeria(c, t, "dia", { semLuz: 1 }) + multiplica("#b9c4dc", 0.35) + cam(c, clarao(540, 860, 460, 0.7) + J(540, 1200, 2.1, t, { pose: "maos", cara: "serio", olhar: S(t * 2) * 0.6 }) + cchefe(1, 130, 1280, 2.15, t, { pose: "junto", mao: pedrinha, cara: "bravo", olhar: 0.7 }) + cchefe(3, 950, 1280, 2.15, t, { dir: -1, pose: "junto", mao: pedrinha, cara: "bravo", olhar: 0.7 }) + cchefe(4, -140, 1260, 2.05, t, { pose: "junto", mao: pedrinha, olhar: 0.7 }) + cchefe(2, 1220, 1260, 2.05, t, { dir: -1, pose: "queixo", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  Q11(8, "8", "e tu vais outra vez para lá?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return rio11([540, 780, 1.2], t, "dia") + clarao(790, 820, 560, 0.7) + cam(c, J(800, 1290, 2.55, t, { dir: -1, pose: "maos", olhar: 0.6 }) + ap("pedro", 280, 1300, 2.45, t, { pose: [[0, "estende"], [1, "ombros"]], fala: 1, cara: "surpresa", olhar: 0.7 }) + ap("tiago", 1130, 1270, 2.1, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }) + ap("andre", 0, 1270, 2.1, t, { cara: "serio", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q11(9, "9", "Jesus lhes respondeu:", (t, d) => colinas([540, 780, 1.2], t, "dia") + clarao(540, 780, 800, 0.8) + J(540, lerp(1420, 1450, ease(t / d)), 2.95, t, { pose: [[0, "maos"], [0.5, "estende"]], fala: [[0, 0], [0.5, 1]], olhar: [[0, -0.5], [0.8, 0.5]] }), { tr: "luz" }),
  Q11(9, "9", "“Não são doze as horas do dia?", (t, d) => {
    const u = cl(t / (d * 0.85)), c = [540, 780, 1], a = PI * (1 - u), px = 540 - 440 * C(PI - a), py = 860 - 430 * S(a);
    return colinas(c, t, "dia") + clarao(px, py, 460, 0.95) + vezes(12, (i) => { const b = PI * (1 - i / 11), x = 540 + 440 * C(b), y = 860 - 430 * S(b); return u * 11 >= i - 0.1 ? g(x, y, 1.1 * pop(t, (i / 11) * d * 0.85, 0.2), `<circle r="26" fill="#fff" /><circle r="18" fill="${OURO}"/>`) : `<circle cx="${n1(x)}" cy="${n1(y)}" r="15" fill="#fff" opacity=".55"/>`; }) + `<circle cx="${n1(px)}" cy="${n1(py)}" r="86" fill="#ffe08a"/>` + raios(px, py, 260, t, 14, 0.5) + cam(c, P("menino", 540, 1220, 1.9, t, { pose: "aponta", cara: "riso", cima: 1, olhar: S(u * PI - PI / 2) * 0.9 }) + g(360, 1210, 1, ovelha(t)) + g(740, 1215, 1, vira(ovelha(t, 2))));
  }, { som: [[0.3, "passaros"]] }),
  Q11(9, "9", "Quem caminha de dia não tropeça,", (t, d) => {
    const x = lerp(120, 900, t / d), c = [540, LARGO ? 900 : 790, 1.04], p = 560, y = 1235 - (x > p - 150 && x < p + 150 ? 110 * S(((x - p + 150) / 300) * PI) : 0);
    return estrada11(c, t, "dia") + cam(c, g(p, 1262, 0.85, pedra(0.7)) + P("homem", x, y, 2.1, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: -0.3 }) + g(960, 1200, 1.1, vira(ovelha(t))) + g(180, 1160, 1, flor(t, 1, "#fff")) + g(780, 1165, 1, flor(t, 3, "#ffd35c")));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q11(9, "9", "porque vê a luz deste mundo.", (t, d) => estrada11([540, 790, 1.25], t, "dia") + clarao(860, 420, 900, 1) + raios(860, 420, 1100, t, 26, 0.45) + `<circle cx="860" cy="420" r="96" fill="#fff0b0"/>` + P("homem", 440, lerp(1390, 1420, ease(t / d)), 2.8, t, { pose: [[0, "maos"], [0.5, "abre11"]], cara: "riso", olhar: 0.8, cima: 0.7 }) + bando(200 + t * 120, 480, t, 4, "#fff"), { som: [[0.3, "coro"]] }),
  Q11(10, "10", "Mas quem anda de noite tropeça,", (t, d) => {
    const h = d * 0.5, x = lerp(150, 520, cl(t / h)) + 90 * ease((t - h) / 0.5), c = [540, LARGO ? 900 : 790, 1.04], w = t > h ? Math.exp(-(t - h) * 1.6) : 0;
    return estrada11(c, t, "noite") + cam(c, g(560, 1262, 0.85, pedra(0.7)) + P("homem", x, 1235, 2.1, t, { anda: t < h ? "anda" : 0, pose: t < h ? "estende" : "abre", cara: [[0, "serio"], [h, "surpresa"]], olhar: 0.6, tomba: t > h ? 22 * w + S(t * 9) * 4 * w : 0 })) + multiplica("#4a4a86", 0.35);
  }, { tr: "funde", som: [[0.3, "passos"], [1.1, "batida"]] }),
  Q11(10, "10", "porque lhe falta a luz.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.18, 540, LARGO ? 920 : 860), u = 0.6 + 0.3 * S(t * 3);
    return estrada11(c, t, "noite") + multiplica("#38386e", 0.6) + cam(c, op(0.9, P("homem", 540, 1240, 2.35, t, { ajoelha: 1, pose: "maos", cara: "triste", olhar: S(t * 2.2) * 0.8, cima: 0.2 })) + g(800, 1262, 1.7, lamparina(t, 0)));
  }, { som: [[0.3, "vento"]] }),
  Q11(11, "11", "Depois de dizer isso, acrescentou:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rio11(c, t, "tarde") + cam(c, clarao(540, 860, 520, 0.7) + ap("joao", 210, 1240, 2.05, t, { pose: "peito", olhar: 0.7 }) + ap("tome", 880, 1240, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("pedro", -60, 1230, 1.95, t, { olhar: 0.7 }) + ap("filipe", 1140, 1230, 1.95, t, { dir: -1, olhar: 0.7 }) + J(540, 1260, 2.4, t, { pose: "peito", cara: "triste", fala: [[0, 0], [1.1, 1]], olhar: [[0, 0], [1, -0.6]], cima: [[0, -0.4], [1, 0]] }));
  }, { tr: "funde" }),
  Q11(11, "11", "“O nosso amigo Lázaro dorme,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 520, 880);
    return quarto(c, t, clarao(480, 900, 560, 0.55) + leito(520, 1180, 1.55, t, { eu: { cara: "dorme" } }) + g(950, 1180, 1.3, vela(t)) + feixe(800, 560, 420, 1180, 60, 300, 0.25));
  }, { som: [[0.3, "vento"]] }),
  Q11(11, "11", "mas eu vou despertá-lo do sono.”", (t, d) => colinas([540, 770, 1.2], t, "madrugada") + clarao(850, lerp(980, 780, ease(t / d)), 900, 0.95) + raios(850, 860, 1100, t, 26, 0.35) + J(470, lerp(1430, 1460, ease(t / d)), 3, t, { pose: [[0, "peito"], [0.8, "estende"]], fala: [[0, 1], [d - 0.5, 0]], olhar: 0.6, cima: 0.2 }) + bando(200 + t * 120, 400, t, 4, "#fff"), { tr: "luz", som: [[0.4, "passaros"]] }),
  Q11(12, "12", "Os discípulos lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rio11([540, 780, 1.15], t, "tarde") + cam(c, J(860, 1230, 2.1, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("joao", 380, 1300, 2.4, t, { pose: "peito", fala: [[0, 0], [0.5, 1]], cara: "surpresa", olhar: 0.7 }) + ap("andre", 100, 1290, 2.25, t, { pose: "queixo", olhar: 0.7 }) + ap("menor", -170, 1270, 2.1, t, { olhar: 0.7 }) + ap("tiago", 1140, 1260, 2.05, t, { dir: -1, olhar: 0.7 }));
  }),
  Q11(12, "12", "“Senhor, se ele dorme, há de ficar curado.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return rio11([540, 780, 1.2], t, "tarde") + cam(c, ap("filipe", 850, 1300, 2.1, t, { dir: -1, pose: "ora", olhar: 0.5, cima: 0.5 }) + ap("joao", 400, 1320, 2.25, t, { pose: "abre11", fala: 1, cara: "riso", olhar: 0.5, cima: 0.3 }) + ap("andre", 80, 1290, 2.2, t, { cara: "feliz", olhar: 0.7, cima: 0.5 })) + pensa11(700, 385, 0.86 * pop(t, 0.3, 0.4), "s11a", `<rect x="-300" y="-220" width="600" height="460" fill="#ffe7b0"/>${clarao(0, -40, 260, 0.9)}${lazaro(0, 250, 1.45, t, { pose: "abre", cara: "riso" })}<path d="M-300 150 H300 V240 H-300Z" fill="#7f9ec0"/>`);
  }, { som: [[0.4, "estouro"]] }),
  Q11(13, "13", "Jesus, porém, tinha falado da morte dele,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 560, 860);
    return horto(c, t, "tarde", 0, 0, 560, 1.3) + cam(c, g(300, 1230, 1.3, lamparina(t)) + clarao(300, 1190, 240, 0.7) + vezes(4, (i) => g(700 + i * 60, 1240 + (i % 2) * 16, 0.8, flor(t, i, "#fff"))));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  Q11(13, "13", "e eles pensaram que falava do repouso do sono.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rio11([540, 780, 1.2], t, "tarde") + cam(c, ap("pedro", 200, 1300, 2.1, t, { pose: "queixo", olhar: 0.6, cima: 0.6 }) + ap("tome", 540, 1310, 2.1, t, { pose: "maos", olhar: 0.2, cima: 0.7 }) + ap("tiago", 880, 1300, 2.1, t, { dir: -1, pose: "queixo", olhar: 0.6, cima: 0.6 }) + ap("simao", -110, 1280, 2.1, t, { olhar: 0.6, cima: 0.6 }) + ap("andre", 1180, 1280, 2.1, t, { dir: -1, olhar: 0.6, cima: 0.6 })) + pensa11(560, 385, 0.86 * pop(t, 0.2, 0.4), "s11b", `<rect x="-300" y="-220" width="600" height="460" fill="#24305e"/>${estrelas(t, 12, 200).slice(0, 0)}<circle cx="150" cy="-110" r="44" fill="#fdf3cf"/>${vezes(9, (i) => `<circle cx="${-240 + i * 58}" cy="${-150 + sem(i) * 110}" r="4" fill="#fff5d6"/>`)}${leito(20, 130, 0.72, t)}`);
  }, { tr: "funde", som: [[0.3, "estouro"]] }),
  Q11(14, "14", "Então Jesus lhes disse abertamente:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return rio11(c, t, "tarde") + cam(c, clarao(540, 860, 520, 0.65) + J(540, 1270, 2.5, t, { pose: [[0, "maos"], [1, "peito"]], cara: "triste", fala: [[0, 0], [1, 1]], olhar: [[0, -0.6], [0.8, 0.5]] }) + ap("pedro", 160, 1250, 2.1, t, { cara: "serio", olhar: 0.7 }) + ap("joao", 910, 1250, 2.1, t, { dir: -1, cara: "serio", pose: "peito", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q11(14, "14", "“Lázaro morreu.", (t, d) => rio11([540, 780, 1.4], t, "tarde") + multiplica("#8f86b0", 0.35) + clarao(540, 800, 700, 0.6) + J(540, lerp(1500, 1520, ease(t / d)), 3.25, t, { pose: "peito", cara: "triste", fala: [[0, 1], [0.9, 0]], olhar: 0, cima: [[0, 0], [1, -0.4]] }), { pausa: 0.9 }),
  Q11(15, "15", "E, por vossa causa, alegro-me de não ter estado lá,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rio11([540, 780, 1.15], t, "tarde") + cam(c, clarao(380, 860, 560, 0.75) + J(380, 1280, 2.5, t, { pose: "estende", fala: 1, cara: "feliz", olhar: 0.7 }) + ap("pedro", 790, 1270, 2.2, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7, cima: -0.3 }) + ap("joao", 1060, 1260, 2.1, t, { dir: -1, pose: "choro", cara: "triste" }) + ap("andre", 60, 1250, 2, t, { cara: "serio", olhar: 0.7 }));
  }),
  Q11(15, "15", "para que creiais.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease(t / 0.9);
    return colinas([540, 780, 1.2], t, "ouro") + clarao(180, 640, 1000 * u, 0.9) + cam(c, ap("pedro", 300, 1360, 2.7, t, { pose: "peito", cara: [[0, "serio"], [0.4, "feliz"]], olhar: -0.5, cima: 0.4 }) + ap("joao", 780, 1360, 2.65, t, { pose: "ora", cara: [[0, "triste"], [0.4, "feliz"]], olhar: -0.6, cima: 0.4 }) + ap("andre", 1130, 1320, 2.3, t, { cara: "feliz", olhar: -0.6 }) + ap("filipe", -60, 1320, 2.3, t, { cara: "feliz", olhar: 0.3 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q11(15, "15", "Mas vamos até ele.”", (t, d) => {
    const x = lerp(300, 620, t / d), c = [lerp(480, 570, t / d), 780, 1.03];
    return estrada11(c, t, "ouro") + cam(c, clarao(x, 860, 480, 0.7) + J(x, 1245, 2.35, t, { anda: "anda", fala: [[0, 1], [0.9, 0]], cara: "serio", olhar: 0.7 }) + ap("joao", x - 300, 1220, 1.95, t, { anda: "anda", olhar: 0.7 }) + ap("pedro", x - 540, 1240, 1.95, t, { anda: "anda", olhar: 0.7 }));
  }, { som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q11(16, "16", "Tomé, chamado Dídimo,", (t, d) => colinas([540, 780, 1.25], t, "ouro") + clarao(540, 820, 700, 0.6) + ap("tome", 540, lerp(1480, 1510, ease(t / d)), 3.05, t, { pose: [[0, "queixo"], [0.9, "peito"]], cara: "serio", olhar: [[0, -0.5], [0.9, 0.4]] }) + nome("Tomé", 540, 420, t, 0.2, 130), { tr: "funde" }),
  Q11(16, "16", "disse então aos outros discípulos:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return estrada11(c, t, "ouro") + cam(c, ap("andre", 130, 1240, 2.05, t, { pose: "maos", cara: "serio", olhar: 0.7 }) + ap("bartolomeu", -120, 1225, 1.95, t, { olhar: 0.7, cara: "serio" }) + ap("mateus", 930, 1240, 2.05, t, { dir: -1, pose: "queixo", olhar: 0.7, cara: "serio" }) + ap("tadeu", 1190, 1225, 1.95, t, { dir: -1, olhar: 0.7, cara: "serio" }) + ap("tome", 530, 1265, 2.35, t, { pose: [[0, "peito"], [0.5, "abre11"]], fala: [[0, 0], [0.5, 1]], cara: "serio", olhar: [[0, -0.6], [1, 0.6]] }));
  }),
  Q11(16, "16", "“Vamos nós também, para morrermos com ele.”", (t, d) => {
    const x = 640 + t * 40, c = [x - 100, 780, 1.03];
    return estrada11(c, t, "tarde") + cam(c, clarao(x + 230, 860, 420, 0.7) + J(x + 240, 1225, 2.05, t, { anda: "anda", olhar: 0.6 }) + fila11(t, x - 20, 1240, 1.95, ["tome", "pedro", "joao", "andre", "tiago", "filipe"], 175, { cara: "serio" }));
  }, { som: [[0.2, "passos"], [0.9, "passos"], [1.6, "vento"]] }),
];
