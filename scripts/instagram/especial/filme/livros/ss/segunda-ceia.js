// inclui: segunda-pecas.js
const pobres = (t, x, y, s, o = {}) => P("idosa", x, y, s, t, { pose: "oferece", cara: "triste", olhar: 0.7, roupa: { tunica: "#a99a86", manto: "#8d8679", veu: "#c9bda6" }, ...o }) + P("menino", x + 105 * s, y + 14, s, t, { pose: "maos", cara: "triste", olhar: 0.7, roupa: { tunica: "#b59a7a", manto: "#b59a7a" }, ...o });
const convidados = (t, f = () => ({})) => [["pedro", 190, 0], ["joao", 890, 0], ["tiago", -40, 1], ["andre", 1120, 1], ["mateus", -260, 0], ["tome", 1340, 0]].map(([n, x], i) => ap(n, x, 1165 - (i % 2) * 6, 1.75, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "maos" : "peito", cara: i % 3 ? "feliz" : "riso", olhar: 0.7, ...f(n, i) })).join("");
const mesa1 = (t, c, j, o = {}) => casa1(c, t) + cam(c, (o.atras ?? "") + clarao(540, 820, 520, 0.7) + convidados(t, o.f) + J(540, 1180, 2.1, t, { cara: "feliz", ...j }) + (o.gente ?? "") + tabua(1060, comida(t, 1060) + g(540, 1036, 0.95, vela(t))) + (o.frente ?? ""));
const planos = [
  cena("Jo 12,2", "jo2", "Ali lhe ofereceram uma ceia.", (t, d) => {
    const c = zum(t, d, 1.16, 1);
    return mesa1(t, c, { pose: "bencao", cara: "riso", olhar: [[0, 0.7], [1.2, -0.5]] });
  }, { tr: "luz", som: [[0.3, "risada"], [1, "batida"]] }),
  cena("Jo 12,2", "jo2", "Marta servia,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = sai(t / 0.9);
    return casa1(c, t) + cam(c, clarao(520, 880, 620, 0.8) + ap("pedro", 960, 1230, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("tiago", 1210, 1230, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7 }) + marta(lerp(130, 450, u), 1250, 2.5, t, { anda: u < 0.95 ? "anda" : 0, pose: "oferece", cara: "riso", olhar: 0.6, mao: g(-20, -20, 0.95, prato(1, vezes(3, (i) => g(-36 + i * 36, -12, 0.55, pao())))) }) + g(850, 1240, 1.3, mesa(210, g(-40, -22, 0.9, jarro("#5f9fb0", 1)) + g(50, 0, 1, copo())))) + nome("Marta", 540, 340, t, 0.2, 110);
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "batida"]] }),
  cena("Jo 12,2", "jo2", "e Lázaro era um dos que estavam à mesa com ele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casa1([540, 740, 1.3], t) + cam(c, clarao(540, 820, 760, 0.85) + ap("andre", 1090, 1330, 2.1, t, { dir: -1, pose: "maos", olhar: 0.7, cara: "riso" }) + ap("joao", -40, 1330, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + lazaro(780, 1360, 2.5, t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"]], cara: "riso", olhar: [[0, 0.7], [1.6, 0.2]] }) + J(330, 1370, 2.6, t, { pose: [[0, "maos"], [0.5, "poeOmbro"]], cara: "riso", olhar: 0.7 }) + toalha(1130, vezes(6, (i) => g(-200 + i * 290, 1126, 1.1, i % 2 ? copo() : chato())))) + nome("Lázaro", 540, 330, t, 0.3, 110);
  }, { som: [[0.6, "risada"]] }),
  cena("Jo 12,3", "jo3", "Então Maria tomou uma medida de bálsamo", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), a = ease(t / 0.9);
    return casa1([540, 760, 1.15], t) + cam(c, clarao(520, 900, 700, 0.95) + g(900, 1250, 1.5, `<path d="M-120 0 V-110 H120 V0Z" fill="#9a6538"/><path d="M-120 -110 L-96 -200 H144 L120 -110Z" fill="#b5763f"/><path d="M-120 -56 H120" stroke="#7d4f2a" stroke-width="9"/>`) + ela(440, 1260, 2.55, t, { pose: [[0, "oferece"], [0.8, "jarro"]], cara: [[0, "feliz"], [1, "riso"]], olhar: [[0, 0.8], [1, 0.1]], cima: [[0, 0], [1, -0.3]], mao: t < 0.95 ? "" : g(-40, 58, 0.62, frasco()) }) + (t < 0.95 ? g(lerp(890, 440, a), lerp(1060, 1100, a) - 60 * S(a * PI), 1.8, frasco()) : ""));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  cena("Jo 12,3", "jo3", "de nardo puro, de grande preço,", (t, d) => casa1([540, 700, 1.6], t) + multiplica("#8a6a9a", 0.4) + clarao(540, 900, 760, 0.95) + raios(540, 900, 900, t, 22, 0.4) + [-340, -80, 170, 900, 1150, 1400].map((x, i) => g(x, 1230, 2.6, nardo(t, i))).join("") + aroma(540, 700, t, 7, 420) + maozona(330, 1010, -4, 1.35, MULHER.manto, PELE[3]) + g(560, 1130, lerp(2.7, 3, t / d), frasco(), S(t * 2) * 3) + maozona(800, 1060, 184, 1.35, MULHER.tunica, PELE[3], { polegarBaixo: 1 }) + faiscas(560, 820, t, 0.2, 18, 380)),
  cena("Jo 12,3", "jo3", "ungiu os pés de Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 880);
    return casa1(c, t) + cam(c, clarao(640, 900, 720, 0.95) + ap("pedro", -120, 1140, 1.75, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("joao", 1200, 1140, 1.75, t, { dir: -1, pose: "peito", olhar: 0.7 }) + jesusSentado(760, 1240, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6, cima: -0.6 }) + ajoelhada(300, 1245, 2.05, 1, P("mulher", 0, 0, 1, t, { k: 2.7, ajoelha: 1, tomba: 10, pose: "derrama", cara: "feliz", olhar: 0.6, cima: -0.6, roupa: MULHER })) + g(560, 1050, 1.35, `<g transform="rotate(100 0 -48)">${frasco(1, 1)}</g>`) + gotas(664, 1100, t, 6, 110) + clarao(700, 1210, 190, 0.7) + aroma(690, 1130, t, 5, 200));
  }, { tr: "luz", som: [[0.3, "agua"], [1, "coro"]] }),
  cena("Jo 12,3", "jo3", "e os enxugou com os seus cabelos.", (t, d) => {
    const c = zum(t, d, 1, 1.08, 560, 820), on = S(t * 2.2) * 22;
    return casa1([540, 720, 1.4], t) + multiplica("#c98a5a", 0.25) + clarao(640, 940, 820, 1) + cam(c, `<path d="M560 -200 H1500 V880 Q1120 960 760 860 Q640 700 560 -200Z" fill="#f7f1e6"/><path d="M1010 -200 H1700 V860 Q1300 950 1090 900 Q1000 500 1010 -200Z" fill="#b5332f"/><path d="M800 200 Q830 560 820 850" stroke="#000" stroke-opacity=".08" stroke-width="16" fill="none"/>` + `<path d="M380 1190 Q820 1130 1330 1190 L1300 1330 H400Z" fill="#c8553c"/><path d="M390 1196 Q820 1140 1320 1196" stroke="${OURO}" stroke-width="14" fill="none"/>` + g(780, 1130, 4, peDele(-1)) + g(960, 1135, 4, peDele(1)) + `<path d="M250 760 C360 640 560 660 640 800 C700 900 ${n1(860 + on)} 940 ${n1(990 + on)} 1050 Q${n1(960 + on)} 1130 ${n1(880 + on)} 1180 C740 1170 560 1130 430 1000Z" fill="#3a2413"/>` + g(330, 1010, 1, P("mulher", 0, 390, 2.5, t, { k: 2.7, tomba: 12, pose: "derrama", cara: "reza", olhar: 0.4, cima: -0.5, lagrima: 0, roupa: { ...MULHER, veu: 0, longo: 1 } })) + `<path d="M600 850 C680 910 ${n1(780 + on)} 980 ${n1(962 + on)} 1074 M590 930 C680 990 ${n1(760 + on)} 1050 ${n1(930 + on)} 1116 M590 1020 C680 1070 ${n1(740 + on)} 1110 ${n1(890 + on)} 1150" stroke="#6b4426" stroke-width="9" fill="none" stroke-linecap="round"/>` + maozona(610, 1080, -6, 0.95, MULHER.tunica, PELE[3])) + faiscas(800, 1050, t, 0.4, 12, 260);
  }, { som: [[0.3, "coro"]] }),
  cena("Jo 12,3", "jo3b", "E a casa inteira se encheu do perfume do bálsamo.", (t, d) => {
    const c = zum(t, d, 1.14, 1), cheira = (i) => ({ pose: "peito", cara: t > 0.5 + i * 0.25 ? "reza" : "surpresa", cima: t > 0.5 + i * 0.25 ? 0.6 : 0, olhar: 0.3 });
    return casa1(c, t) + multiplica("#ffcf8a", 0.25) + cam(c, clarao(540, 940, 900, 0.95) + convidados(t, (n, i) => cheira(i)) + lazaro(420, 1175, 1.9, t, cheira(2)) + marta(690, 1175, 1.85, t, { dir: -1, ...cheira(3) }) + tabua(1060, comida(t, 1060)) + aroma(540, 1010, t, 13, 1900) + aroma(540, 820, t + 1, 9, 1500)) + petalas(t, 22, "#ffe0a0");
  }, { tr: "funde", som: [[0.4, "vento"], [1.2, "coro"]] }),

  // Judas e a bolsa
  cena("Jo 12,4", "jo4", "Então Judas Iscariotes, um dos discípulos de Jesus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return casa1([540, 740, 1.25], t) + multiplica("#6a6a94", 0.3) + cam(c, ap("andre", 160, 1290, 2.1, t, { pose: "peito", cara: "reza", cima: 0.3 }) + ap("joao", 930, 1290, 2.1, t, { dir: -1, pose: "peito", cara: "reza", cima: 0.3 }) + ap("judas", 540, 1330, 2.75, t, { pose: [[0, "peito"], [1, "queixo"]], cara: "triste", olhar: [[0, -0.6], [1.2, 0.7]] })) + nome("Judas", 540, 320, t, 0.2, 110);
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  cena("Jo 12,4", "jo4", "aquele que o havia de entregar, disse:", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return casa1(c, t) + cam(c, clarao(330, 900, 620, 0.95) + jesusSentado(300, 1190, 1.75, t, { pose: "maos", cara: "feliz", olhar: 0.3, cima: -0.4 }) + ajoelhada(30, 1190, 1.5, 1, P("mulher", 0, 0, 1, t, { k: 2.7, ajoelha: 1, tomba: 10, pose: "ampara", cara: "reza", olhar: 0.6, roupa: { ...MULHER, veu: 0, longo: 1 } }))) + `<linearGradient id="lado-j"><stop offset=".45" stop-color="#141433" stop-opacity="0"/><stop offset="1" stop-color="#141433" stop-opacity=".62"/></linearGradient><rect ${QUADRO} fill="url(#lado-j)"/>` + ap("judas", 830, 1480, 3, t, { dir: -1, pose: "peito", cara: "triste", olhar: [[0, 0.7], [1.2, 0.4]], cima: -0.2, fala: [[0, 0], [d - 0.6, 1]] });
  }, { som: [[0.6, "sombra"]] }),
  cena("Jo 12,5", "jo5", "“Por que não se vendeu este bálsamo por trezentos denários,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), n = Math.floor(cl(t / (d * 0.8)) * 30);
    return casa1([540, 760, 1.15], t) + multiplica("#6a6a94", 0.2) + cam(c, ap("pedro", 1130, 1260, 2, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + ap("judas", 270, 1300, 2.6, t, { pose: [[0, "maos"], [0.4, "leva"]], fala: 1, cara: "serio", olhar: 0.7 }) + clarao(740, 900, 420, 0.7) + g(740, 1130, 1.35, mesa(330)) + g(585, 1085, 1.35, frasco(1, 1)) + vezes(n, (i) => { const col = i % 5, lin = Math.floor(i / 5); return `<g transform="translate(${690 + col * 58} ${1074 - lin * 22})"><ellipse rx="28" ry="12" fill="#8f98a4"/><ellipse cy="-7" rx="28" ry="12" fill="#dfe3e8"/></g>`; }));
  }, { tr: "funde", som: [[0.4, "batida"], [1.6, "batida"]] }),
  cena("Jo 12,5", "jo5", "para dar o dinheiro aos pobres?”", (t, d) => casa1([540, 740, 1.35], t) + multiplica("#6a6a94", 0.2) + ap("judas", 400, 1470, lerp(3, 3.1, t / d), t, { pose: [[0, "leva"], [0.7, "peito"]], fala: 1, cara: "triste", olhar: [[0, 0.6], [1.3, -0.4]] }) + sonho(780, 520, 0.8 * pop(t, 0.2, 0.45), "pob", `<rect x="-300" y="-220" width="600" height="440" fill="#f3d3a0"/><rect x="-300" y="120" width="600" height="120" fill="#d9b07a"/>${g(-190, 140, 0.55, casa(190, 260, "#f1dcb8"))}${pobres(t, -60, 205, 1.25)}`)),
  cena("Jo 12,6", "jo6", "Ele disse isso não porque se importasse com os pobres,", (t, d) => {
    const c = [540, 780, 1.04], x = lerp(470, 850, ease(t / d));
    return rua(c, t, "tarde", 0.4) + cam(c, pobres(t, 170, 1225, 2, { olhar: 0.8 }) + ap("judas", x, 1290, 2.4, t, { anda: "anda", cara: "serio", olhar: 0.8, cima: 0.3 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  cena("Jo 12,6", "jo6", "mas porque era ladrão;", (t, d) => {
    const c = zum(t, d, 1.03, 1.15);
    return casa1([540, 760, 1.2], t) + multiplica("#3f4470", 0.6) + cam(c, clarao(70, 1090, 420, 0.55) + g(60, 1240, 1.3, mesa(170, g(0, -22, 1.2, vela(t)))) + `<g opacity=".32" transform="translate(70 -60)">${recorte(ap("judas", 700, 1300, 2.9, t, { pose: "esconde" }), "#15132e")}</g>` + ap("judas", 560, 1290, 2.55, t, { pose: "esconde", cara: "triste", olhar: [[0, -0.7], [0.7, 0.7], [1.3, -0.5]], mao: g(-14, 14, 0.75, bolsa()) }));
  }, { som: [[0.3, "sombra"]] }),
  cena("Jo 12,6", "jo6b", "e, como era ele quem guardava a bolsa,", (t, d) => casa1([540, 700, 1.6], t) + multiplica("#3f4470", 0.55) + clarao(540, 940, 620, 0.8) + maozona(290, 1010, -6, 1.45, "#5a5a4c", PELE[0]) + g(560, 1060, lerp(3, 3.25, ease(t / d)), bolsa(), S(t * 2.5) * 4) + maozona(860, 1080, 186, 1.45, "#8f8a6a", PELE[0], { polegarBaixo: 1 }), { tr: "funde", som: [[0.4, "batida"]] }),
  cena("Jo 12,6", "jo6b", "levava o que nela se depositava.", (t, d) => {
    const u = ease((t - 0.5) / 0.9), x = lerp(620, 1010, u), y = lerp(760, 700, u) - 60 * S(u * PI);
    return casa1([540, 700, 1.6], t) + multiplica("#3f4470", 0.6) + clarao(420, 940, 560, 0.7) + g(380, 1090, 3.1, bolsa(), S(t * 2) * 2) + vezes(4, (i) => moeda(300 + i * 52, 846 - (i % 2) * 18, 1.25, i * 30)) + moeda(x - 130, y + 40, 1.7, u * 80) + moeda(x - 150, y - 18, 1.7, 40 + u * 60) + maozona(x + 60, y + 10, 178, 1.45, "#5a5a4c", PELE[0], { polegarBaixo: 1 });
  }, { som: [[0.6, "batida"]] }),

  // a resposta de Jesus
  cena("Jo 12,7", "jo7", "Mas Jesus respondeu: “Deixai-a.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return casa1(c, t) + cam(c, clarao(420, 880, 700, 0.95) + ap("judas", 915, 1235, 1.95, t, { dir: -1, pose: [[0, "leva"], [0.9, "peito"]], cara: "triste", olhar: 0.7 }) + mariaSolta(165, 1260, 1.95, t, { pose: "abraca", cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.7, cima: 0.4 }) + J(490, 1255, 2.4, t, { pose: [[0, "maos"], [0.6, "aponta"]], fala: [[0, 0], [1, 1]], cara: "serio", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.6, "coro"]] }),
  cena("Jo 12,7", "jo7", "Que ela guarde isto para o dia da minha sepultura.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return jardimDoTumulo(c, t, "tarde") + clarao(540, 760, 700, 0.6) + cam(c, sepulcro(620, 1140, 1.2, 1, t) + g(-130, 1150, 1.6, oliveira(t, 1)) + g(1360, 1150, 1.7, oliveira(t, 3)) + vezes(8, (i) => g(-300 + i * 240, 1230 + (i % 2) * 60, 1.1, flor(t, i, ["#fff", "#e9b9e6", "#ffe9a8"][i % 3]))) + clarao(270, 1000, 260, 0.9) + g(270, 1140, 1.9, `<path d="M-74 4 H74 L62 34 H-62Z" fill="#8a7a6a"/>${frasco()}`) + aroma(270, 850, t, 4, 90)) + petalas(t, 12, "#fff");
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  cena("Jo 12,8", "jo8", "Porque os pobres, sempre os tendes convosco;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.7);
    return rua(c, t, "ouro", 0) + cam(c, clarao(560, 900, 620, 0.7) + pobres(t, 560, 1240, 2.05, { dir: -1, cara: t > 1 ? "riso" : "triste" }) + ap("pedro", 300, 1235, 2.25, t, { pose: [[0, "maos"], [0.3, "oferece"]], cara: "riso", olhar: 0.7 }) + g(lerp(380, 430, u), 1010, 1, cesto(vezes(4, (i) => g(-56 + i * 38, -34, 0.8, pao())), 0.8)) + ap("joao", 40, 1240, 2.1, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(0, 0, 0.8, jarro()) }) + ap("andre", 1130, 1235, 2.1, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.5, "risada"]] }),
  cena("Jo 12,8", "jo8", "mas a mim nem sempre me tendes.”", (t, d) => casa1([540, 740, 1.35], t) + clarao(540, 780, 980, 0.95) + raios(540, 760, 1000, t, 24, 0.22) + ap("joao", 130, 1440, 2.3, t, { pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3 }) + mariaSolta(980, 1450, 2.3, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3 }) + J(550, 1470, lerp(3.05, 3.25, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.5, 0]], cara: "triste", olhar: [[0, -0.5], [1.1, 0.5]] }), { som: [[0.5, "vento"]] }),
];
