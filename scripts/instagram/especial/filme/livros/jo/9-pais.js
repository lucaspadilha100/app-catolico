// inclui: 9-pecas.js
const bercinho = (t) => `<g transform="rotate(${n1(S(t * 2) * 5)})"><path d="M-130 -90 H130 L104 0 H-104Z" fill="#a56d3f"/><path d="M-130 -90 H130" stroke="#7d5230" stroke-width="14" stroke-linecap="round"/><path d="M-110 4 Q0 46 110 4" stroke="#7d5230" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;

const planos = [
  V9(1, 18, "Mas os judeus não acreditaram", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return conselho(c, t) + cam(c, fila(t, [[2, 540, 1210, 2.4, { pose: "nega", dir: 1, fala: 1 }], [1, 260, 1195, 2.3, { pose: "cruzados" }], [0, 0, 1205, 2.2, { pose: "nega" }], [4, 830, 1195, 2.3, { pose: "cruzados" }], [3, 1090, 1205, 2.2, { pose: "queixo", cara: "triste" }]]) + cre("levita", 1330, 1205, 2.1, t, { dir: -1, pose: "maos", cara: "triste" }) + cre("ze", -250, 1210, 2, t, { cara: "surpresa" }));
  }, { tr: "funde", musica: "caminho" }),
  V9(1, 18, "que ele tinha sido cego e agora via,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), x = lerp(320, 900, t / d), y = 420 + S(t * 4) * 40;
    return conselho(c, t) + cam(c, fila(t, [[2, 130, 1190, 2.2, { cara: "surpresa", cima: 0.5 }], [1, -110, 1200, 2.15, { cara: "surpresa", cima: 0.5 }], [3, 960, 1190, 2.2, { cara: "surpresa", cima: 0.5 }], [0, 1200, 1200, 2.15, { cara: "surpresa", cima: 0.5 }]]) + ele(540, 1220, 2.3, t, { pose: "apontaAlto", dir: x < 540 ? -1 : 1, cara: "riso", olhar: 0.8, cima: 0.9 }) + g(x, y, 1.2, ave(t, "#fff", 1)));
  }, { som: [[0.3, "passaros"]] }),
  V9(1, 18, "enquanto não chamaram os pais", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.5) / 0.35);
    return rua9(c, t) + cam(c, g(660, 1180, 1, `<rect x="-420" y="-900" width="840" height="900" fill="#e8cfa6"/><rect x="-450" y="-930" width="900" height="50" fill="#a56d3f"/><path d="M-170 0 V-560 Q0 -700 170 -560 V0Z" fill="#5a3a2a"/>`) + `<clipPath id="vaocasa"><path d="M490 1190 V620 Q660 480 830 620 V1190Z"/></clipPath><g clip-path="url(#vaocasa)">${clarao(660, 900, 400, 0.9)}${pai(785, 1150, 1.7, t, { dir: -1, cara: "surpresa", olhar: 0.6 })}${mae(640, 1190, 1.75, t, { dir: -1, pose: "boca", cara: "surpresa", olhar: 0.6 })}<rect x="490" y="440" width="${n1(340 * (1 - u) + 6)}" height="760" fill="#9a5f35"/></g>` + cre("levita", 250, 1210, 2.15, t, { pose: [[0, "bate"], [0.8, "maos"]], cara: "serio", olhar: 0.7, fala: [[0, 0], [0.8, 1]] }) + g(1010, 1250, 1.5, galinha(t)) + g(-270, 1200, 1.6, burrico(t, { mantas: ["#d9583c"] })) + g(1270, 1190, 1.6, arvore(t, 2)));
  }, { tr: "desliza", som: [[0.1, "batida"], [0.4, "batida"], [0.8, "porta"]] }),
  V9(1, 18, "do homem que passara a ver.", (t, d) => {
    const u = sai(t / 0.6), c = zum(t, d, 1.04, 1.16, 540, 810);
    return conselho([540, 760, 1.35], t, "ouro") + clarao(540, 780, 900, 1) + cam(c, mae(lerp(180, 330, u), 1440, 2.85, t, { pose: "mostra", cara: "riso", olhar: 0.7, cima: 0.2, lagrima: 1 }) + ele(730, 1450, 3, t, { dir: -1, pose: "daMao", cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.6, cima: 0, inclina: 5 }) + pai(1130, 1440, 2.75, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, lagrima: 1 }) + fila(t, [[1, -170, 1430, 2.6, { cara: "surpresa" }], [0, 1420, 1430, 2.6, {}]]));
  }, { tr: "luz", musica: "sereno", som: [[0.4, "coro"]], pausa: 0.8 }),
  V9(2, 19, "E lhes perguntaram: “É este o vosso filho,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho(c, t) + cam(c, ch(2, 200, 1210, 2.4, t, { pose: "aponta", fala: 1, olhar: 0.7 }) + fila(t, [[1, -60, 1200, 2.2, { pose: "cruzados" }], [0, -300, 1205, 2.1]]) + ele(520, 1205, 2.2, t, { pose: "acena", cara: "riso", olhar: 0 }) + mae(780, 1205, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + pai(1000, 1200, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + ch(3, 1270, 1205, 2.15, t, { dir: -1, olhar: 0.6 }));
  }, { tr: "funde", musica: "tenso" }),
  V9(2, 19, "que dizeis ter nascido cego?", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 540, 850), x = 540 + S(t * 2.4) * 150;
    return casaDentro(c, t, { noite: true }) + cam(c, clarao(x + 60, 860, 520, 0.9) + mae(300, 1195, 2.3, t, { pose: "lampada", mao: lamparina(t, 1.05), cara: "triste", olhar: 0.6, cima: -0.6 }) + pai(800, 1215, 1.95, t, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.6, cima: -0.6 }) + g(590, 1255, 1.3, bercinho(t) + g(20, -104, 1, bebe(t, 0.95))) + g(1130, 1240, 1.4, gato(t)) + g(-150, 1240, 1.3, galinha(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V9(2, 19, "Como é que agora vê?”", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 540, 790), a = S(t * 6);
    return conselho([540, 760, 1.35], t) + cam(c, ele(730, 1455, 3, t, { dir: -1, pose: "soltos", cara: Math.floor(t * 2.2) % 3 === 1 ? "reza" : "surpresa", olhar: 0.4 }) + ch(1, 260, 1455, 2.95, t, { pose: "coca", fala: 1, cara: "surpresa", olhar: 0.7, inclina: 5 + a }) + mae(1130, 1445, 2.6, t, { dir: -1, cara: "surpresa", olhar: 0.6 }) + pai(1390, 1445, 2.6, t, { dir: -1, olhar: 0.6 }) + fila(t, [[2, -180, 1440, 2.7, { cara: "surpresa" }]]));
  }, { tr: "funde" }),
  V9(3, 20, "Os pais responderam:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return conselho(c, t) + cam(c, mae(420, 1210, 2.35, t, { pose: "maos", cara: "surpresa", olhar: [[0, 0.8], [0.8, 0]] }) + pai(690, 1205, 2.35, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: [[0, 0.8], [0.8, 0]], fala: [[0, 0], [0.7, 1]] }) + fila(t, [[2, 130, 1190, 2.15], [1, -110, 1200, 2.15], [3, 980, 1190, 2.15], [0, 1220, 1200, 2.15]]));
  }, { musica: "caminho" }),
  V9(3, 20, "“Sabemos que este é o nosso filho", (t, d) => conselho([540, 750, 1.35], t) + clarao(540, 800, 900, 0.9) + cam(zum(t, d, 1.02, 1.1, 540, 800), mae(215, 1450, 2.6, t, { pose: "leva", cara: "riso", fala: 1, olhar: 0.7 }) + pai(885, 1450, 2.65, t, { dir: -1, pose: "leva", cara: "riso", olhar: 0.7 }) + ele(550, 1480, 2.75, t, { pose: "abraco", cara: "riso", olhar: S(t * 3) * 0.7 }) + fila(t, [[1, -190, 1440, 2.6], [3, 1290, 1440, 2.6, { cara: "surpresa" }]])), { som: [[0.4, "risada"]] }),
  V9(3, 20, "e que nasceu cego.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 860);
    return campo(c, t, "ouro", { cidade: [860, 880, 0.6] }) + clarao(520, 900, 700, 0.6) + cam(c, pai(310, 1215, 2.35, t, { pose: "leva", cara: "feliz", olhar: 0.6, cima: -0.5 }) + meninoCego(560, 1240, 2.1, t, { pose: "oferece", cara: "reza", olhar: 0.5, cima: 0.3 }) + g(800, 1240, 2.1, vira(ovelha(t, 1))) + mae(1120, 1200, 2, t, { dir: -1, pose: "maos", cara: "feliz" }) + g(-190, 1180, 1.8, oliveira(t, 1, OLIVA.ouro)) + vezes(7, (i) => g(-420 + i * 320, 1300, 1.2, flor(t, i, ["#fff", "#ff9bb0"][i % 2]))));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]], pausa: 0.6 }),
  V9(4, 21, "Mas não sabemos como agora vê,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), v = Math.abs(S(t * 3)) * 14;
    return conselho(c, t) + cam(c, mae(360, 1210 - v, 2.4, t, { pose: "ombros", fala: 1, cara: "surpresa", olhar: 0 }) + pai(740, 1210 - v, 2.4, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0 }) + ele(550, 1262, 1.65, t, { pose: "ombros", cara: "riso", olhar: S(t * 4) * 0.8 }) + fila(t, [[1, 50, 1200, 2.15], [2, -190, 1205, 2.15], [3, 1040, 1200, 2.15], [0, 1280, 1205, 2.15]]));
  }, { tr: "funde", musica: "caminho" }),
  V9(4, 21, "nem sabemos quem lhe abriu os olhos.", (t, d) => conselho([540, 760, 1.35], t) + cam(zum(t, d, 1.02, 1.1, 540, 800), pai(760, 1450, 3, t, { dir: -1, pose: "nega", fala: 1, cara: "surpresa", olhar: [[0, 0.7], [0.8, -0.8], [1.5, 0.5]] }) + mae(300, 1450, 2.85, t, { pose: "boca", cara: "serio", olhar: [[0, 0.8], [0.9, -0.7]] }) + fila(t, [[2, -190, 1440, 2.7, { pose: "queixo" }], [0, 1300, 1440, 2.7, { pose: "queixo" }]]))),
  V9(4, 21, "Perguntai a ele mesmo;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.2) / 0.4);
    return conselho(c, t) + cam(c, mae(250, 1200, 2.15, t, { pose: "aponta", cara: "riso", olhar: 0.7 }) + pai(830, 1200, 2.2, t, { dir: -1, pose: "aponta", fala: 1, cara: "riso", olhar: 0.7 }) + ele(540, 1225, 2.4, t, { pose: [[0, "soltos"], [0.4, "peito"]], cara: "surpresa", olhar: [[0, -0.8], [0.6, 0.8], [1.1, 0]], inclina: 6 * S(u * PI) }) + fila(t, [[1, 0, 1205, 2.1], [2, -240, 1200, 2.1], [3, 1090, 1205, 2.1], [0, 1330, 1200, 2.1]]));
  }, { som: [[0.3, "passos"]] }),
  V9(4, 21, "ele já tem idade,", (t, d) => {
    const c = [540, 780, 1.02], a = pop(t, 0, 0.3), b = pop(t, 0.22, 0.3), e = pop(t, 0.45, 0.35);
    return campo(c, t, "dia", { cidade: [540, 880, 0.55] }) + cam(c, g(170, 1230, 1.5 * a, bebe(t)) + g(410, 1230, b, meninoCego(0, 0, 1.55, t, { pose: "maos" })) + g(720, 1230, e, ele(0, 0, 2.55, t, { pose: "quadril", cara: "riso", olhar: -0.4 })) + mae(1010, 1215, 2.05, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.6, cima: 0.5 }) + pai(1260, 1210, 2.05, t, { dir: -1, pose: "aplaude", cara: "riso", olhar: 0.6 }) + g(-170, 1230, 1.6, ovelha(t, 1)));
  }, { tr: "desliza", som: [[0, "batida"], [0.25, "batida"], [0.5, "batida"]] }),
  V9(4, 21, "que fale de si mesmo.”", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.8)), c = zum(t, d, 1.02, 1.08);
    return conselho(c, t) + cam(c, fila(t, [[1, 60, 1185, 2.1, { olhar: 0.7 }], [2, 1030, 1185, 2.1, { olhar: 0.7 }]]) + ele(540, 1215, 2.4, t, { pose: "ombros", cara: "surpresa", olhar: S(t * 4) * 0.8 }) + mae(lerp(290, -90, u), 1250, 2.05, t, { dir: -1, anda: "anda", pose: "psiu9", cara: "feliz", olhar: 0.6 }) + pai(lerp(800, 1180, u), 1250, 2.1, t, { dir: 1, anda: "anda", pose: "psiu9", cara: "feliz", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.6, "passos"], [1, "passos"]] }),
  V9(5, 22, "Os pais disseram isso", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return portico(c, t, "tarde") + cam(c, pai(680, 1210, 2.4, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.5, cima: -0.2 }) + mae(420, 1210, 2.35, t, { pose: "cochicha", fala: 1, cara: "triste", olhar: 0.6 }) + g(1000, 1240, 1.6, pomba(t)) + g(-60, 1240, 1.5, gato(t)) + fila(t, [[1, 1270, 1150, 1.5], [2, 1420, 1150, 1.5]]));
  }, { musica: "tenso" }),
  V9(5, 22, "por medo dos judeus,", (t, d) => {
    const c = zum(t, d, 1.05, 1.16), u = ease(t / d);
    return portico(c, t, "tarde") + multiplica("#7a6a9a", 0.4 * u) + cam(c, [[-240, 1], [1330, -1]].map(([x, l], i) => op(0.34, g(x + l * 70 * u, 1240, 3.4, `<g transform="scale(${l} 1)">${boneco({ tipo: "fariseu", pose: "cruzados", voa: 1, k: i }, t)}</g>`).replace(/fill="(?!none)[^"]*"/g, 'fill="#2a2140"').replace(/stroke="(?!none)[^"]*"/g, 'stroke="#2a2140"'))).join("") + clarao(550, 900, 420, 0.7) + pai(660, 1220, 2.2, t, { dir: -1, pose: "leva", cara: "triste", olhar: [[0, 0.8], [0.7, -0.7]] }) + mae(430, 1225, 2.15, t, { pose: "abraco", cara: "triste", olhar: [[0, -0.8], [0.7, 0.7]] }));
  }, { som: [[0.3, "sombra"]] }),
  V9(5, 22, "pois os judeus já tinham combinado", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 830);
    return conselho(c, t, "noite") + cam(c, clarao(540, 960, 700, 0.9) + fila(t, [[2, 330, 1130, 2.1, { fala: 1, pose: "conta" }], [1, 90, 1140, 2.1, { cara: "serio" }], [0, -150, 1150, 2.1], [3, 750, 1130, 2.1, { cara: "triste", cima: -0.4 }], [4, 990, 1140, 2.1], [1, 1230, 1150, 2.1]]) + g(540, 1110, 1, mesa(620)) + g(540, 1092, 1.4, lamparina(t)) + g(260, 1078, 0.8, rolinho()) + g(850, 1078, 0.8, rolinho(1, 8)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V9(5, 22, "expulsar da sinagoga", (t, d) => {
    const u = 1 - ease((t - 0.2) / 0.7), c = zum(t, d, 1.02, 1.12, 540, 800);
    return portaDaSinagoga(c, t, u, { meio: clarao(540, 800, 500, 1) }) + cam(c, op(u, `<path d="M280 1160 L800 1160 L1000 1700 L80 1700Z" fill="#fff0c4" opacity=".6"/>`) + (t > 0.9 ? poeirao(540, 1170, t, 0.9, 12, 1) : "") + g(120, 1290, 1.5, pomba(t)) + g(-150, 1230, 1.4, jarrao9()) + g(1230, 1230, 1.4, jarrao9()));
  }, { som: [[0.3, "porta"], [0.9, "batida"]] }),
  V9(5, 22, "todo aquele que declarasse", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return portico(c, t, "ouro") + clarao(540, 760, 800, 0.9) + cam(c, cre("levita", 540, 1210, 2.5, t, { pose: "peito", fala: 1, cara: "riso", olhar: 0, cima: 0.3 }) + G(t, [["rute", 230, 1200, 2.1, { pose: "peito", cara: "feliz" }], ["avozinha", 840, 1200, 2.1, { pose: "ora", cara: "feliz" }], ["ze", 0, 1205, 2.05, { cara: "feliz" }], ["tia", 1070, 1205, 2.05, { cara: "feliz", pose: "peito" }]]) + fila(t, [[1, -240, 1190, 2], [2, 1310, 1190, 2]]));
  }, { tr: "luz", musica: "sereno" }),
  V9(5, 22, "que Jesus era o Cristo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14);
    return ceu("ouro") + clarao(540, 700, 1200, 1) + raios(540, 700, 1500, t, 30, 0.45) + cam(c, monte(1110, 40, 1, "#d6b264") + g(-260, 1130, 1.6, oliveira(t, 1, OLIVA.ouro)) + g(1330, 1130, 1.6, oliveira(t, 2, OLIVA.ouro)) + J(540, 1215, 2.75, t, { pose: "bencao", cara: "feliz", olhar: 0 }) + vezes(9, (i) => g(-420 + i * 240, 1290, 1.3, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]], pausa: 0.7 }),
  V9(6, 23, "Por isso os seus pais responderam:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), u = ease(t / 0.6);
    return conselho(c, t) + cam(c, fila(t, [[2, 190, 1200, 2.3, { pose: "oferece" }], [1, -60, 1195, 2.2, {}], [0, -290, 1205, 2.1]]) + mae(700 - 40 * (1 - u), 1210, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + pai(930, 1205, 2.25, t, { dir: -1, pose: "leva", fala: 1, cara: "serio", olhar: 0.6 }) + ch(3, 1230, 1205, 2.1, t, { dir: -1 }));
  }, { tr: "funde", musica: "caminho" }),
  V9(6, 23, "“Ele já tem idade, perguntai a ele.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.2) / 0.5);
    return portico(c, t, "dia") + cam(c, mae(lerp(280, 210, u), 1200, 2.1, t, { pose: "aponta", fala: 1, cara: "riso", olhar: 0.7 }) + pai(-40, 1200, 2.15, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + ele(740, 1215, 2.5, t, { dir: -1, pose: "acena", cara: "riso", olhar: [[0, 0.7], [0.9, -0.6]] }) + fila(t, [[1, 1040, 1200, 2.2, { cara: "surpresa" }], [2, 1280, 1205, 2.15]]) + g(-250, 1230, 1.5, gato(t)));
  }, { som: [[0.6, "risada"]] }),
];
POSES.psiu9 = (t) => ({ d: [40, -196 + S(t * 4) * 2], e: [-70, -90], frente: 1 });
POSES.abanaMao = (t) => ({ d: [110 + S(t * 9) * 34, -268], e: [-60, -84], frente: 1 });
