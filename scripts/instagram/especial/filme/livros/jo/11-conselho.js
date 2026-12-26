// inclui: 11-pecas.js
const sala = (c, t, dentro) => conselho(c, t) + cam(c, dentro);
const insignia = (t) => `<path d="M0 60 V-270" stroke="#8a5a1e" stroke-width="10" stroke-linecap="round"/><path d="M-60 -262 H60 V-140 Q0 ${n1(-118 + S(t * 4) * 8)} -60 -140Z" fill="#a83a3a"/><path d="M-60 -262 H60 V-246 H-60Z" fill="${OURO}"/><circle cy="-196" r="26" fill="none" stroke="${OURO}" stroke-width="8"/>`;
const coluna11 = (t, x, y, s, n, passo) => vezes(n, (i) => P("soldado", x + i * passo, y + (i % 2) * 14, s, t, { k: i, anda: "anda", dir: -1, cara: "serio", olhar: 0.6 }));
const planos = [
  Q11(1, "46", "Mas alguns deles foram aos fariseus", (t, d) => {
    const x = lerp(300, 40, t / d), c = zum(t, d, 1.02, 1.08, 540, LARGO ? 840 : 830);
    return atrio(c, t, "tarde") + cam(c, cchefe(1, 860, 1240, 2.1, t, { dir: -1, pose: "maos", olhar: 0.7 }) + cchefe(4, 1110, 1230, 2.05, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + vis(7, 480 - x * 0.6 + 60, 1255, 2.05, t, { dir: 1, anda: "anda", cara: "serio", olhar: 0.7 }) + vis(2, 250 - x * 0.6 + 60, 1240, 2, t, { dir: 1, anda: "anda", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q11(1, "46", "e lhes contaram o que Jesus tinha feito.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 830);
    return atrio(c, t, "tarde") + cam(c, vis(7, 230, 1290, 2.2, t, { dir: 1, pose: "estende", fala: 1, cara: "surpresa", olhar: 0.7 }) + cchefe(1, 820, 1290, 2.2, t, { dir: -1, pose: "queixo", cara: [[0, "serio"], [1, "surpresa"]], olhar: 0.7 }) + cchefe(4, 1100, 1270, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 })) + pensa11(520, 400, 0.84 * pop(t, 0.3, 0.4), "s11c", `<rect x="-300" y="-220" width="600" height="460" fill="#ffe3a0"/>${sepulcro(20, 190, 0.85, 1, t, 0.6)}${lazaro(0, 230, 1.15, t, { pose: "abre", cara: "riso" })}`);
  }, { som: [[0.4, "estouro"]] }),
  Q11(2, "47", "Por isso os chefes dos sacerdotes e os fariseus", (t, d) => {
    const c = chaves(t, [[0, 260, LARGO ? 820 : 830, 1.06], [d, 700, LARGO ? 820 : 830, 1]]);
    return sala(c, t, assembleia(t, (i) => ({ cara: "serio", pose: ["maos", "queixo", "peito"][i % 3] })));
  }, { tr: "funde", som: [[0.2, "porta"], [0.9, "passos"]] }),
  Q11(2, "47", "reuniram o conselho", (t, d) => {
    const c = zum(t, d, 0.98, 1.08, 540, LARGO ? 820 : 820), u = ease(t / 0.9);
    return sala(c, t, assembleia(t, (i) => ({ cara: "serio", pose: ["queixo", "maos", "peito"][i % 3] })) + clarao(540, 1000, 420, 0.4) + cchefe(0, lerp(-60, 190, u), 1300, 2.05, t, { anda: u < 0.97 ? "anda" : 0, olhar: 0.7 }) + cchefe(3, lerp(1140, 890, u), 1300, 2.05, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),
  Q11(2, "47", "e diziam:", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 540, LARGO ? 830 : 830);
    return sala(c, t, clarao(540, 860, 520, 0.4) + cchefe(3, 270, 1260, 2.3, t, { pose: "sussurra", fala: 1, olhar: 0.7 }) + cchefe(5, 800, 1260, 2.3, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + cchefe(1, 1090, 1240, 2.1, t, { dir: -1, olhar: 0.7 }) + cchefe(6, -30, 1240, 2.1, t, { olhar: 0.7 }));
  }),
  Q11(2, "47", "“Que faremos?", (t, d) => sala([540, 780, 1.3], t, "") + clarao(540, 820, 620, 0.5) + cchefe(4, 540, lerp(1470, 1500, ease(t / d)), 3.05, t, { pose: [[0, "maos"], [0.3, "ombros"]], fala: [[0, 1], [0.8, 0]], cara: "surpresa", olhar: [[0, -0.6], [0.7, 0.6]] })),
  Q11(2, "47", "Este homem faz muitos milagres.", (t, d) => {
    const c = [540, 780, lerp(1, 1.05, t / d)], q = LARGO ? [[130, 470], [540, 380], [950, 470]] : [[210, 620], [540, 360], [870, 620]];
    const dentro = [() => curado(0, 190, 1.3, t, { pose: "alegria" }), () => lazaro(0, 190, 1.3, t, { pose: "abre", cara: "riso" }), () => g(0, 70, 1.5, cesto(1)) + [-60, 0, 60].map((x, i) => g(x, 30 - (i % 2) * 24, 0.7, pao())).join("")];
    return colinas(c, t, "ouro") + clarao(540, 820, 900, 0.9) + cam(c, J(540, LARGO ? 1290 : 1250, LARGO ? 2 : 2.1, t, { pose: "abre11", cara: "feliz" })) + q.map(([x, y], i) => { const u = pop(t, 0.15 + i * 0.35, 0.35); return u ? g(x, y, (LARGO ? 0.78 : 0.8) * u, `<circle r="196" fill="#fff"/><clipPath id="m11${i}"><circle r="180"/></clipPath><g clip-path="url(#m11${i})"><rect x="-190" y="-190" width="380" height="380" fill="${["#cfe6f6", "#ffe3a0", "#cfeac2"][i]}"/>${dentro[i]()}</g>`) : ""; }).join("");
  }, { tr: "funde", som: [[0.2, "estouro"], [0.9, "estouro"]] }),
  Q11(3, "48", "Se o deixarmos assim, todos crerão nele,", (t, d) => {
    const c = zum(t, d, 1.1, 0.98, 540, LARGO ? 820 : 800), l = [["idoso", 250], ["mulher2", 840], ["homem", 50], ["idosa", 1040], ["homem2", -150], ["mulher", 1250], ["homem", -350], ["idoso", 1450]];
    return colinas(c, t, "dia") + cam(c, clarao(540, 820, 620, 0.8) + J(540, 1180, 2.1, t, { pose: "acolhe" }) + jovens11(t, l, 1230, 1.75, (i) => ({ pose: i % 2 ? "alegria" : "ora", cima: 0.4 })) + jovens11(t, [["menino", 380], ["menina", 700], ["menina2", 170], ["menino2", 920]], 1290, 1.5, () => ({ pose: "alegria" })));
  }, { tr: "funde" }),
  Q11(3, "48", "e virão os romanos", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 560, LARGO ? 850 : 850), x = lerp(260, 60, t / d);
    return colinas(c, t, "tarde") + multiplica("#b08a8a", 0.4) + cam(c, `<path d="M-1200 1120 Q540 1080 2300 1120 V1330 H-1200Z" fill="#c99f6e"/>` + g(x + 300, 930, 1.6, insignia(t)) + g(x + 810, 930, 1.6, insignia(t + 1)) + coluna11(t, x - 60, 1245, 1.85, 6, 255)) + poeira(t, 26, "#e8c79a");
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"]] }),
  Q11(3, "48", "e nos tirarão o nosso lugar", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 820);
    return colinas([540, 780, 1], t, "tarde") + multiplica("#8f7a9a", 0.4) + cam(c, clarao(540, 760, 700, 0.6) + g(540, 1120, 1.8, fachada(1, "tarde")) + `<path d="M-1200 1118 H2300 V2400 H-1200Z" fill="#b98a68"/>` + cchefe(1, 60, 1270, 1.9, t, { pose: "ora", cara: "triste", olhar: 0.7, cima: 0.5 }) + cchefe(3, 1020, 1270, 1.9, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: 0.5 }));
  }),
  Q11(3, "48", "e a nossa gente.”", (t, d) => {
    const x = lerp(0, 90, t / d), c = [540, LARGO ? 840 : 810, 1.02];
    return estrada11(c, t, "tarde") + multiplica("#8f7a9a", 0.35) + cam(c, P("homem", x + 640, 1230, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.7, pose: "leva", mao: g(0, 10, 1, cesto(0.9)) }) + P("mulher", x + 420, 1245, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.7 }) + P("menina", x + 250, 1260, 1.6, t, { anda: "anda", cara: "triste" }) + P("idosa", x + 60, 1235, 1.85, t, { anda: "anda", cara: "triste" }) + P("idoso", x - 160, 1245, 1.85, t, { anda: "anda", cara: "triste" }) + g(x + 870, 1240, 1.3, jumento(t, 1)));
  }, { som: [[0.3, "vento"]] }),
  Q11(4, "49", "Mas um deles, chamado Caifás,", (t, d) => sala([540, 760, 1.35], t, "") + clarao(540, 820, 680, 0.6) + cchefe(0, 540, lerp(1480, 1510, ease(t / d)), 3.1, t, { pose: [[0, "maos"], [0.8, "queixo"]], olhar: [[0, -0.5], [0.8, 0.3]] }) + nome("Caifás", 540, 370, t, 0.3, 120), { tr: "funde" }),
  Q11(4, "49", "que era o sumo sacerdote naquele ano, lhes disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 830 : 830), u = ease((t - 0.2) / 0.6);
    return sala(c, t, assembleia(t, (i) => ({ cara: "serio", pose: "maos" }), { vao: [540, 130] }) + clarao(540, 860, 460, 0.5) + cchefe(0, 540, lerp(1240, 1290, u), 2.3, t, { pose: [[0, "maos"], [1, "aponta"]], fala: [[0, 0], [1.2, 1]], olhar: [[0, -0.6], [1.4, 0.6]] }));
  }),
  Q11(4, "49", "“Vós não sabeis nada,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, LARGO ? 840 : 840);
    return sala([540, 780, 1.2], t, "") + cam(c, clarao(320, 860, 460, 0.45) + cchefe(0, 280, 1300, 2.5, t, { pose: "estende", fala: 1, olhar: 0.7 }) + cchefe(3, 800, 1300, 2.35, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.7 }) + cchefe(5, 1130, 1270, 2.15, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }),
  Q11(5, "50", "nem considerais que vos convém", (t, d) => sala([540, 780, 1.3], t, "") + clarao(540, 820, 560, 0.5) + cchefe(0, 540, lerp(1500, 1530, ease(t / d)), 3.25, t, { pose: [[0, "maos"], [0.7, "sussurra"]], fala: 1, olhar: [[0, 0.6], [1, -0.5]] })),
  Q11(5, "50", "que morra um só homem pelo povo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 840 : 840);
    return colinas(c, t, "tarde") + multiplica("#8f86b0", 0.35) + cam(c, clarao(540, 840, 620, 0.95) + jovens11(t, [["homem", 60], ["mulher", 240], ["idoso", 850], ["mulher2", 1030], ["homem2", -130], ["idosa", 1220]], 1165, 1.5, () => ({ cara: "triste", pose: "maos" })) + J(540, 1255, 2.4, t, { pose: "abre11", cara: "serio", olhar: 0 }));
  }, { tr: "funde" }),
  Q11(5, "50", "e que não pereça a nação inteira.”", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d, 640, 780, 1]]);
    return jerusalem(c, t, "tarde");
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  Q11(6, "51", "Ele não disse isso por si mesmo;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return sala(c, t, clarao(540, 420, 520, 0.75) + feixe(540, -200, 540, 1220, 60, 320, 0.45) + cchefe(1, 110, 1240, 2.05, t, { pose: "queixo", olhar: 0.7 }) + cchefe(4, 980, 1240, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }) + cchefe(0, 540, 1265, 2.35, t, { pose: "maos", olhar: 0.2 }));
  }, { tr: "luz" }),
  Q11(6, "51", "mas, sendo sumo sacerdote naquele ano, profetizou", (t, d) => sala([540, 780, 1.3], t, "") + clarao(540, 380, 700, 0.9) + feixe(540, -200, 540, 1400, 100, 460, 0.5) + cchefe(0, 540, lerp(1470, 1500, ease(t / d)), 3.1, t, { pose: "peito", olhar: 0, cima: [[0, 0], [1, -0.2]], fala: [[0, 0], [1.6, 1]] }) + folhasDeLuz(t), { som: [[0.6, "coro"]] }),
  Q11(6, "51", "que Jesus havia de morrer pela nação,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "tarde") + cam(c, `<path d="M-1200 1160 Q540 860 2300 1160 V2400 H-1200Z" fill="#8a6a6a"/>` + clarao(540, 760, 760, 1) + raios(540, 760, 1000, t, 24, 0.35) + g(540, 1030, 1.25, cruz()) + vezes(7, (i) => (i === 3 ? "" : g(90 + i * 150, 1150 - (3 - Math.abs(3 - i)) * 14, 1, flor(t, i, "#fff")))));
  }, { tr: "funde", som: [[0.3, "vento"], [0.8, "coro"]], pausa: 0.5 }),
  Q11(7, "52", "e não somente pela nação,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760), s = LARGO ? 1.7 : 1.9;
    return cam(c, ceu("noite"), 0.06) + estrelas(t, 100, 1400) + clarao(540, 700, 640, 0.9) + g(540, LARGO ? 660 : 700, s, mundo(1, S(t * 0.4) * 10)) + cam(c, vezes(9, (i) => { const u = pop(t, 0.2 + i * 0.12, 0.3), a = i * 2.4; return u ? clarao(540 + 190 * S(a) * (0.4 + (i % 3) * 0.3), 690 + 180 * C(a) * (0.4 + (i % 3) * 0.3), 46 * u, 1) : ""; }));
  }, { tr: "funde", musica: "gloria" }),
  Q11(7, "52", "mas também para reunir num só corpo", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, LARGO ? 820 : 800), u = ease(t / (d * 0.8)), l = [["homem2", 230, { tunica: "#e0a93f", manto: "#a8502f" }], ["mulher2", 850, {}], ["homem", 40, { tunica: "#cdbfa0", manto: "#4f6f8f", pele: 0, cabelo: "#c98a4a" }], ["mulher", 1040, { tunica: "#e8c9d6", manto: "#9a4f6f", veu: "#c98aa0", pele: 1 }], ["idoso", -160, {}], ["homem2", 1240, { tunica: "#6fa58f", manto: "#e8d9b0", pele: 4 }]];
    return colinas(c, t, "ouro") + clarao(540, 700, 1000, 0.95) + raios(540, 700, 1200, t, 28, 0.4) + cam(c, J(540, 1200, 2.35, t, { pose: "abre11", cara: "riso" }) + l.map(([n, x, r], i) => P(n, x + (x < 540 ? -1 : 1) * 320 * (1 - u), 1250 + (i % 2) * 20, 1.85, t, { k: i * 1.7, dir: x < 540 ? 1 : -1, anda: u < 0.97 ? "anda" : 0, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.4, roupa: r })).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q11(7, "52", "os filhos de Deus que estavam dispersos.", (t, d) => {
    const c = [540, 780, lerp(1.06, 1, t / d)], R = (i) => i * (PI / 4) + PI / 8, u = ease(t / (d * 0.85));
    return colinas(c, t, "ouro") + raios(540, 560, 1000, t, 26, 0.35) + clarao(540, 600, 700, 0.9) + cam(c, `<path d="M-1400 610 Q540 540 2500 610 V2600 H-1400Z" fill="#9bcf7c"/>` + vezes(8, (i) => { const a = R(i), x = 540 + (LARGO ? 900 : 620) * C(a), y = 830 + (S(a) < 0 ? 210 : 420) * S(a); return `<path d="M${n1(x)} ${n1(y)} L540 850" stroke="#f4e4b0" stroke-width="50" opacity=".9" stroke-linecap="round"/>`; }) + g(540, 850, 1.05, cruz()) + clarao(540, 660, 260, 0.6) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = R(i), r = lerp(1, 0.52, u), x = 540 + (LARGO ? 800 : 480) * C(a) * r, y = 760 + (S(a) < 0 ? 130 : 400) * S(a) * r; return [y, P(["homem2", "menina", "mulher", "idoso", "homem", "mulher2", "menino2", "idosa"][i], x, y + 100, 0.95, t, { k: i, dir: C(a) > 0 ? -1 : 1, anda: "anda", cara: "riso", olhar: 0.6 })]; }).sort((p, q) => p[0] - q[0]).map((v) => v[1]).join(""));
  }, { tr: "funde" }),
  Q11(8, "53", "Desde aquele dia, procuravam um modo de matá-lo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 840 : 840);
    return conselho(c, t, { semLuz: 1 }) + multiplica("#5a5a90", 0.35) + cam(c, clarao(540, 1050, 520, 0.75) + g(540, 1210, 1.7, lamparina(t)) + cchefe(0, 240, 1260, 2.2, t, { pose: "queixo", olhar: 0.7 }) + cchefe(3, 850, 1260, 2.2, t, { dir: -1, pose: "sussurra", fala: 1, olhar: 0.7 }) + cchefe(5, -20, 1240, 2.05, t, { olhar: 0.7 }) + cchefe(1, 1110, 1240, 2.05, t, { dir: -1, olhar: 0.7 }));
  }, { tr: "funde" }),
  Q11(9, "54", "Por isso Jesus já não andava em público entre os judeus,", (t, d) => {
    const x = lerp(700, 260, t / d), c = zum(t, d, 1.02, 1.06, 540, LARGO ? 830 : 810);
    return jerusalem(c, t, "tarde") + cam(c, `<path d="M-1200 1130 Q300 1100 2300 1130 V1330 H-1200Z" fill="#d9b07a"/>` + J(x, 1250, 2.2, t, { dir: -1, anda: "anda", cara: "serio", olhar: 0.6 }) + ap("joao", x + 250, 1230, 1.85, t, { dir: -1, anda: "anda", cara: "serio" }) + ap("pedro", x + 470, 1245, 1.85, t, { dir: -1, anda: "anda", cara: "serio" }));
  }, { tr: "luz", musica: "caminho", som: [[0.3, "passos"], [1, "passos"]] }),
  Q11(9, "54", "mas retirou-se para uma região perto do deserto,", (t, d) => {
    const x = lerp(200, 520, t / d), c = [lerp(480, 580, t / d), LARGO ? 840 : 800, 1.02];
    return deserto(c, t, "ouro") + cam(c, J(x + 260, 1240, 2, t, { anda: "anda", cara: "serio", olhar: 0.7 }) + fila11(t, x + 30, 1235, 1.7, ["joao", "pedro", "andre", "tome"], 185, {})) + poeira(t, 14, "#f0d9a8");
  }, { tr: "funde", som: [[0.3, "vento"], [0.6, "passos"]] }),
  Q11(9, "54", "a uma cidade chamada Efraim,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.12], [d, 580, 780, 1]]);
    return deserto(c, t, "ouro") + cam(c, [[-300, 1], [-60, 1.15], [200, 0.95], [470, 1.2], [760, 1], [1020, 1.15], [1290, 1]].map(([x, s], i) => g(x, 1130 - (i % 2) * 24, s, casa(230, 240 + (i % 3) * 50, TONS.dia[i % 4], { luz: i % 2 ? 0.7 : 0 }))).join("") + g(340, 1150, 1.15, palmeira(t, 1)) + g(900, 1160, 1, palmeira(t, 3))) + nome("Efraim", 540, LARGO ? 400 : 480, t, 0.2, 130);
  }),
  Q11(9, "54", "e ali ficou com os seus discípulos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 850 : 860);
    return deserto(c, t, "noite", ["#4a4a7a", "#5a5684", "#6a6090"]) + cam(c, clarao(540, 1080, 700, 0.95) + ap("tiago", 60, 1170, 1.75, t, { ajoelha: 1, olhar: 0.7 }) + ap("andre", 1020, 1170, 1.75, t, { dir: -1, ajoelha: 1, olhar: 0.7 }) + J(540, 1150, 2.1, t, { pose: "abre11", fala: 1, olhar: S(t * 1.6) * 0.6 }) + ap("joao", 230, 1245, 1.9, t, { ajoelha: 1, pose: "ora", olhar: 0.7 }) + ap("pedro", 850, 1245, 1.9, t, { dir: -1, ajoelha: 1, pose: "peito", olhar: 0.7 }) + g(540, 1262, 1.1, fogueira(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q11(10, "55", "Estava próxima a Páscoa dos judeus,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 800);
    return jerusalem(c, t, "noite", { lua: [540, 330, 120] }) + cam(c, clarao(540, 330, 500, 0.35));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q11(10, "55", "e muitos daquela região", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, LARGO ? 840 : 820);
    return aldeia(c, t, "dia") + cam(c, P("homem", 700, 1240, 2, t, { pose: "leva", olhar: 0.6, cara: "riso", mao: g(0, 10, 0.9, cesto(0.8)) }) + P("mulher", 420, 1250, 2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + P("menino", 560, 1285, 1.6, t, { pose: "alegria", cara: "riso" }) + P("idoso", 190, 1235, 1.9, t, { pose: "peito", olhar: 0.7 }) + P("homem2", 930, 1240, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7 }) + g(60, 1265, 0.95, ovelha(t)));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  Q11(10, "55", "subiram a Jerusalém antes da Páscoa,", (t, d) => {
    const x = lerp(-60, 160, t / d), c = [540, LARGO ? 840 : 800, 1.02];
    return colinas(c, t, "dia") + cam(c, g(960, 960, 0.85, temploLonge(1, 0)) + vezes(6, (i) => g(790 + i * 76, 985, 0.4, casa(190, 220 + (i % 3) * 50, TONS.dia[i % 4]))) + `<path d="M-1200 1190 Q500 1190 740 1090 Q820 1040 900 1000 L980 1000 Q940 1080 1000 1140 Q900 1330 -1200 1340Z" fill="#efd9a0"/>` + P("homem", x + 640, 1225, 1.8, t, { anda: "anda", olhar: 0.7, cima: 0.4, cara: "riso" }) + P("menino", x + 480, 1250, 1.45, t, { anda: "anda", cara: "riso" }) + P("mulher", x + 310, 1235, 1.8, t, { anda: "anda", olhar: 0.7 }) + g(x + 120, 1245, 0.9, ovelha(t)) + P("idoso", x - 60, 1240, 1.8, t, { anda: "anda", olhar: 0.7 }) + P("mulher2", x - 260, 1235, 1.8, t, { anda: "anda", olhar: 0.7 }) + P("homem2", x + 850, 1200, 1.65, t, { anda: "anda", olhar: 0.7 }));
  }, { som: [[0.3, "passos"], [0.9, "passos"]] }),
  Q11(10, "55", "para se purificarem.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 850 : 860);
    return atrio(c, t, "dia") + cam(c, P("homem", 260, 1245, 2.1, t, { pose: "lava", olhar: 0.6, cima: -0.4 }) + P("idosa", 830, 1245, 2, t, { dir: -1, pose: "lava", olhar: 0.6, cima: -0.4 }) + `<path d="M300 1120 H780 L740 1250 H340Z" fill="#d9c79a"/><path d="M300 1120 H780 L770 1150 H310Z" fill="#c2ae80"/><ellipse cx="540" cy="1122" rx="226" ry="26" fill="#5fb8e6"/><ellipse cx="${n1(540 + S(t * 2) * 30)}" cy="1120" rx="120" ry="10" fill="#bfe6f8"/>` + gotas(430, 1060, t, 5, 50) + gotas(660, 1060, t + 0.4, 5, 50));
  }, { som: [[0.2, "agua"], [1, "agua"]] }),
  Q11(11, "56", "Procuravam Jesus e, estando no Templo,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, LARGO ? 830 : 820);
    return atrio(c, t, "dia") + cam(c, [["homem", 120], ["mulher2", 340], ["idoso", 760], ["mulher", 960], ["homem2", -100], ["idosa", 1180]].map(([n, x], i) => P(n, x, 1230 + (i % 2) * 24, 1.85, t, { k: i, dir: i % 2 ? -1 : 1, pose: i % 2 ? "maos" : "queixo", olhar: S(t * 2 + i) * 0.9, cara: i % 2 ? "triste" : "surpresa" })).join("") + P("menino2", 555, 1285, 1.6, t, { pose: "apontaAlto", olhar: S(t * 3) * 0.9, cara: "surpresa" }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  Q11(11, "56", "diziam uns aos outros:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, LARGO ? 840 : 840);
    return galeria(c, t, "dia") + cam(c, P("idoso", 60, 1280, 2.15, t, { k: 2, pose: "queixo", olhar: 0.7 }) + P("mulher2", 360, 1295, 2.25, t, { k: 4, pose: "sussurra", fala: [[0, 1], [d * 0.5, 0]], olhar: -0.6 }) + P("homem", 740, 1295, 2.3, t, { k: 1, pose: "maos", fala: [[0, 0], [d * 0.5, 1]], olhar: 0.7 }) + P("homem2", 1060, 1280, 2.2, t, { k: 6, dir: -1, pose: "peito", olhar: 0.7 }));
  }),
  Q11(11, "56", "“Que pensais vós de ele não ter vindo para a festa?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return galeria([540, 780, 1.15], t, "dia") + cam(c, P("homem", 290, 1310, 2.15, t, { k: 1, pose: "ombros", fala: 1, cara: "surpresa", olhar: 0.6 }) + P("mulher2", 820, 1310, 2.05, t, { k: 4, dir: -1, pose: "queixo", olhar: 0.6, cima: 0.4 })) + pensa11(560, 390, 0.84 * pop(t, 0.5, 0.4), "s11d", `<rect x="-300" y="-220" width="600" height="460" fill="#cfe6f6"/><path d="M-300 120 Q0 90 300 120 V240 H-300Z" fill="#a9d884"/>${g(-170, 150, 0.7, palmeira(t, 1))}${J(40, 230, 1.35, t, { pose: "maos" })}`);
  }, { som: [[0.6, "estouro"]] }),
  Q11(12, "57", "Mas os chefes dos sacerdotes e os fariseus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 830 : 830);
    return sala(c, t, clarao(540, 860, 460, 0.4) + cchefe(5, 60, 1235, 2, t, { olhar: 0.7, pose: "maos" }) + cchefe(2, 1020, 1235, 2, t, { dir: -1, olhar: 0.7, pose: "queixo" }) + cchefe(3, 300, 1265, 2.2, t, { pose: "peito", olhar: 0.7 }) + cchefe(1, 800, 1265, 2.2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + cchefe(0, 550, 1285, 2.35, t, { pose: "maos", olhar: S(t * 1.6) * 0.6 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q11(12, "57", "tinham dado ordem", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return sala(c, t, cchefe(1, 60, 1240, 2.05, t, { olhar: 0.7 }) + cchefe(0, 330, 1265, 2.35, t, { pose: "estende", fala: 1, olhar: 0.7 }) + guarda(0, 780, 1255, 2.1, t, { dir: -1, pose: "maos", olhar: 0.7 }) + guarda(1, 1040, 1245, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }, { som: [[0.3, "passos"]] }),
  Q11(12, "57", "de que, se alguém soubesse onde Jesus estava,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, LARGO ? 840 : 830);
    return rua(c, t, "tarde") + cam(c, guarda(0, lerp(120, 300, t / d), 1255, 2.15, t, { anda: "anda", olhar: S(t * 3) * 0.9 }) + guarda(3, lerp(-120, 60, t / d), 1240, 2.05, t, { anda: "anda", olhar: S(t * 3 + 1) * 0.9 }) + P("mulher2", 780, 1250, 2.05, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.7 }) + P("menino2", 1000, 1265, 1.7, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  Q11(12, "57", "o denunciasse, para que o prendessem.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 830);
    return rua(c, t, "noite", 0.6) + cam(c, clarao(760, 900, 420, 0.5) + tropa(t, [[620, "t"], [860, 0], [1100, "t"]], 1240, 2.05, () => ({ dir: -1 })) + P("homem", 200, 1255, 2.05, t, { k: 1, pose: "peito", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
];
