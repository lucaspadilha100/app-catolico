// inclui: ../ss/segunda-ceia.js
// João 12,1-11: a ceia em Betânia, o perfume, a multidão que vem ver Lázaro
const Q12 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 12,${v}`, t, d, ...o });
// a mesma cena vista do outro lado e de outra distância
const outra = (d0, o = {}) => (t, d) => { const [a, b] = Array.isArray(o.z) ? o.z : [o.z ?? 1.15, (o.z ?? 1.15) + 0.06], z = lerp(a, b, ease(t / d)), [x, y] = o.em ?? [540, 800], [X, Y] = o.vai ?? [540, y], l = o.igual ? 1 : -1; return `<g transform="translate(${X} ${Y}) scale(${n1(l * z * 1000) / 1000} ${n1(z * 1000) / 1000}) translate(${-x} ${-y})">${d0(t, d)}</g>`; };
const de = (f, v, t, nome, i, como, o = {}) => ({ f, ref: `Jo 12,${v}`, t, de: [nome, i], como, d: () => ret("#444"), ...o });
const CEIA = planosBase;
POSES.junto = (t) => ({ d: [40, -112 + S(t * 2) * 2], e: [-40, -112 + S(t * 2) * 2], frente: 1 });
POSES.serve12 = (t) => ({ d: [104, -160 + S(t * 3) * 4], e: [44, -120], frente: 1 });
POSES.passa = (t) => ({ d: [126, -118 + S(t * 3) * 3], e: [-58, -80] });
POSES.sente = (t) => ({ d: [30, -140 + S(t * 2) * 2], e: [-58, -80], frente: 1 });
const GENTE = [["homem", {}], ["mulher2", {}], ["idoso", {}], ["mulher", {}], ["homem2", {}], ["idosa", {}]];
const estrada12 = (c, t, n = "ouro") => colinas(c, t, n) + cam(c, `<path d="M-1200 1150 Q300 1110 2300 1150 V1330 Q800 1290 -1200 1340Z" fill="${n === "tarde" ? "#e0bd8a" : "#efd9a0"}"/>`);
const porta12 = (c, t, n, dentro = "") => { const T = n === "tarde"; return colinas(c, t, n) + cam(c, `<rect x="-60" y="300" width="1200" height="830" fill="${T ? "#d9a878" : "#ecca94"}"/><rect x="-100" y="270" width="1280" height="56" rx="10" fill="#a57b52"/>${vezes(12, (i) => `<rect x="${-10 + (i % 4) * 300 + (i % 2) * 40}" y="${400 + Math.floor(i / 4) * 200}" width="120" height="42" rx="10" fill="#000" opacity=".06"/>`)}<path d="M330 1130 V700 Q540 470 750 700 V1130Z" fill="#7a4a2a"/><path d="M366 1130 V716 Q540 520 714 716 V1130Z" fill="#5a3a34"/>${dentro}<path d="M-1200 1128 Q540 1110 2300 1128 V1340 Q800 1300 -1200 1340Z" fill="${T ? "#e0bd8a" : "#efd9a0"}"/>` + [-190, 1270].map((x, i) => g(x, 1140, 1.35, oliveira(t, i))).join("")); };
const cordeiro = (t, x, y, s, k = 0) => g(x, y, s, ovelha(t * 2 + k, k));
const interior = (c, t, o = {}) => casa1(c, t) + multiplica(o.cor ?? "#6a6a94", o.f ?? 0.2);

const planos = [
  Q12(1, 1, "Seis dias antes da Páscoa,", (t, d) => {
    const c = chaves(t, [[0, 420, 830, 1.14], [d, 620, 790, 1.02]]), x = t * 60;
    return jerusalem(c, t, "ouro", { semArvore: 1 }) + cam(c, vezes(5, (i) => cordeiro(t, 190 + x + i * 150, 1235 + (i % 2) * 34, 1.2, i)) + P("pastor", 60 + x, 1215, 2, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + P("menino", 960 + x, 1255, 2.2, t, { anda: "anda", cara: "riso", olhar: -0.5 }) + P("idoso", 1180 + x, 1205, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.5, k: 4 }) + P("idosa", 1360 + x, 1220, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.5, k: 6 }) + P("homem2", -290 + x, 1210, 1.9, t, { anda: "anda", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"], [1, "passaros"]] }),
  Q12(1, 1, "Jesus foi a Betânia,", (t, d) => {
    const u = sai(t / (d * 0.8)), c = zum(t, d, 1.04, 1.12);
    return estrada12(c, t, "tarde") + cam(c, [[-420, 1], [-150, 0.85], [790, 0.9], [1060, 1.05], [1350, 0.95]].map(([x, s], i) => g(x, 1080, s, casa(230, 230 + (i % 2) * 70, TONS.dia[i % 4], { luz: i % 2 ? 0.7 : 0.3 }))).join("") + g(560, 1085, 1.1, oliveira(t, 2)) + `<path d="M-1200 1140 Q300 1105 2300 1140 V1330 Q800 1290 -1200 1340Z" fill="#e0bd8a"/>` + clarao(lerp(-60, 330, u), 880, 420, 0.7) + ["tiago", "andre", "pedro"].map((n, i) => ap(n, lerp(-620, -230, u) + i * 135, 1190 + (i % 2) * 20, 1.75, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "maos", olhar: 0.7, cara: "riso" })).join("") + J(lerp(-60, 330, u), 1230, 2.25, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "passa", cara: "riso", olhar: 0.7 }) + marta(930, 1235, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + lazaro(lerp(900, 660, u), 1240, 2.2, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "passa", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.9, "risada"]] }),
  de(1, 1, "onde morava Lázaro, que tinha morrido", "segunda-lazaro", 1, { z: 1.12, em: [520, 850] }, { som: [[0.3, "vento"]] }),
  Q12(1, 1, "e que Jesus ressuscitou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return porta12(c, t, "tarde") + cam(c, clarao(540, 860, 620, 0.9) + ela(60, 1230, 1.95, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + marta(1040, 1235, 1.95, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + lazaro(745, 1255, 2.3, t, { dir: -1, pose: "junto", cara: [[0, "feliz"], [0.8, "riso"]], olhar: 0.7 }) + J(380, 1265, 2.4, t, { pose: [[0, "passa"], [0.5, "poeOmbro"]], cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),

  Q12(2, 2, "Ali lhe ofereceram uma ceia.", (t, d) => {
    const c = chaves(t, [[0, 300, 860, 1.2], [d, 640, 800, 1.04]]), u = sai(t / 1.2);
    return casa1(c, t) + cam(c, clarao(600, 860, 620, 0.8) + ap("mateus", 960, 1165, 1.75, t, { dir: -1, cara: "riso", olhar: 0.7 }) + ap("andre", 1160, 1165, 1.75, t, { dir: -1, pose: "come", cara: "feliz", olhar: 0.7, ...(POSES.come ? {} : { pose: "peito" }) }) + J(600, 1180, 2.1, t, { pose: "acolhe", cara: "riso", olhar: -0.6 }) + ap("joao", 390, 1165, 1.75, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + tabua(1060, comida(t, 1060)) + ela(lerp(-260, 60, u), 1290, 2.3, t, { anda: u < 0.95 ? "anda" : 0, pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-20, -20, 0.95, prato(1, g(-22, -14, 0.6, peixe()) + g(20, -10, 0.6, peixe()))) }));
  }, { tr: "luz", som: [[0.2, "passos"], [1, "batida"]] }),
  Q12(2, 2, "Marta servia,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = t > 0.5;
    return casa1([540, 740, 1.35], t) + cam(c, clarao(560, 860, 700, 0.85) + ap("tome", 1010, 1320, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("menina", 50, 1370, 2.6, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-10, -14, 0.8, cesto(vezes(3, (i) => g(-40 + i * 40, -34, 0.75, pao())))) }) + marta(370, 1370, 2.7, t, { pose: "serve12", cara: "riso", olhar: 0.6, cima: -0.3, mao: g(6, -10, 0.9, `<g transform="rotate(${v ? 46 : 12})">${jarro("#5f9fb0", 1)}</g>`) }) + (v ? `<path d="M722 940 Q760 950 764 1085" stroke="#7a1a2c" stroke-width="13" fill="none" stroke-linecap="round"/>` : "") + toalha(1130, g(764, 1128, 1.25, copo()) + g(560, 1130, 1.1, chato()) + g(1010, 1128, 1.1, copo()) + g(180, 1130, 1.1, prato(0.9))));
  }, { som: [[0.4, "agua"]] }),
  Q12(2, 2, "e Lázaro era um dos", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return casa1([500, 740, 1.45], t) + cam(c, clarao(540, 820, 720, 0.85) + ap("pedro", 60, 1360, 2.3, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + ap("filipe", 1040, 1360, 2.3, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + lazaro(550, 1390, 2.85, t, { pose: [[0, "maos"], [0.4, "sente"]], cara: "riso", olhar: [[0, 0], [0.7, -0.6]], mao: t > 0.4 ? g(0, -14, 0.5, pao()) : "" }) + toalha(1130, vezes(6, (i) => g(-120 + i * 270, 1126, 1.1, i % 2 ? copo() : chato()))));
  }, { som: [[0.3, "risada"]] }),
  Q12(2, 2, "que estavam à mesa com ele.", (t, d) => {
    const c = chaves(t, [[0, 700, 800, 1.24], [d, 540, 800, 1.02]]);
    return casa1(c, t) + cam(c, clarao(540, 840, 620, 0.85) + [["tiago", 60, 1], ["joao", 240, 1], ["pedro", 960, -1], ["bartolomeu", 1130, -1], ["tadeu", -130, 1], ["menor", 1310, -1]].map(([n, x, e], i) => ap(n, x, 1165 - (i % 2) * 8, 1.75, t, { dir: e, pose: i % 2 ? "peito" : "maos", cara: "riso", olhar: 0.7 })).join("") + J(430, 1180, 2.05, t, { pose: "poeOmbro", cara: "riso", olhar: 0.7 }) + lazaro(735, 1175, 1.95, t, { dir: -1, pose: "maos", cara: "riso", fala: [[0, 1], [1, 0]], olhar: 0.7 }) + tabua(1060, comida(t, 1060)));
  }, { som: [[0.4, "risada"]] }),

  Q12(3, 3, "Então Maria tomou uma medida de bálsamo", outra(CEIA[3].d, { z: [1.02, 1.14], em: [520, 830] }), { tr: "funde", som: [[0.2, "vento"]] }),
  Q12(3, 3, "de nardo puro, de grande preço,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return casa1([540, 700, 1.6], t) + multiplica("#8a6a9a", 0.35) + clarao(560, 860, 760, 0.95) + cam(c, [-300, -60, 1010, 1240].map((x, i) => g(x, 1260, 2.3, nardo(t, i))).join("") + ela(500, 1470, 3.05, t, { pose: "abraca", cara: [[0, "feliz"], [1, "reza"]], olhar: 0.5, cima: -0.4 }) + g(735, 1130, 1.65, frasco(), 8 + S(t * 2) * 3) + aroma(770, 900, t, 5, 200) + faiscas(690, 1000, t, 0.2, 14, 260));
  }, { som: [[0.3, "coro"]] }),
  Q12(3, 3, "ungiu os pés de Jesus", (t, d) => {
    const c = zum(t, d, 1, 1.12, 560, 900), n = cl((t - 0.3) / 0.5);
    return casa1([540, 720, 1.45], t) + multiplica("#c98a5a", 0.22) + clarao(620, 960, 760, 1) + cam(c, `<path d="M420 -200 H1500 V900 Q1080 980 560 890 Q430 560 420 -200Z" fill="#f7f1e6"/><path d="M940 -200 H1700 V880 Q1260 970 1010 920 Q930 500 940 -200Z" fill="#b5332f"/><path d="M700 200 Q730 560 720 880 M600 100 Q590 500 640 880" stroke="#000" stroke-opacity=".08" stroke-width="16" fill="none"/><path d="M250 1190 Q700 1130 1330 1190 L1300 1350 H280Z" fill="#c8553c"/><path d="M262 1196 Q700 1140 1320 1196" stroke="${OURO}" stroke-width="14" fill="none"/>` + g(640, 1135, 4.2, peDele(-1)) + g(850, 1140, 4.2, peDele(1)) + op(n, `<path d="M590 1130 Q640 1180 700 1140 Q690 1160 640 1168Z" fill="#f6cf6a"/>` + clarao(650, 1130, 200, 0.7)) + `<path d="M420 890 Q540 880 ${n1(604 + S(t * 6) * 4)} ${n1(lerp(930, 1100, n))}" stroke="#f3c65a" stroke-width="17" fill="none" stroke-linecap="round"/>` + g(330, 800, 2.4, frasco(), 104) + maozona(150, 800, 12, 1.25, MULHER.tunica, PELE[3]) + aroma(700, 1080, t, 5, 260));
  }, { tr: "luz", som: [[0.2, "agua"], [1, "coro"]] }),
  Q12(3, 3, "e os enxugou com os seus cabelos.", outra(CEIA[6].d, { z: [1.06, 1.14], em: [600, 900] }), { som: [[0.3, "vento"]] }),
  Q12(3, 3, "E a casa inteira", outra(CEIA[7].d, { z: [1.35, 1.12], em: [560, 860], vai: [540, 830] }), { tr: "funde", som: [[0.4, "vento"]] }),
  Q12(3, 3, "se encheu do perfume do bálsamo.", (t, d) => {
    const c = zum(t, d, 1.12, 1.02);
    return porta12(c, t, "tarde", clarao(540, 960, 380, 0.95)) + cam(c, op(0.95, aroma(540, 1000, t, 6, 320) + aroma(540, 760, t + 0.7, 7, 700) + aroma(560, 520, t + 0.3, 6, 900)) + [["menina2", 250, 1], ["menino2", 420, 1], ["menino", 850, -1]].map(([n, x, e], i) => P(n, x, 1260 + (i % 2) * 20, 2.35, t, { dir: e, pose: "maos", cara: t > 0.5 + i * 0.25 ? "reza" : "surpresa", cima: [[0, 0], [0.6 + i * 0.25, 0.6]], olhar: 0.5, k: i * 2 })).join("") + P("idosa", 1040, 1240, 1.95, t, { dir: -1, pose: "peito", cara: t > 1 ? "reza" : "surpresa", cima: 0.4, olhar: 0.6 }) + g(80, 1270, 1.2, ovelha(t))) + petalas(t, 18, "#ffe0a0");
  }, { som: [[0.2, "vento"], [0.9, "coro"]] }),

  Q12(4, 4, "Então Judas Iscariotes, um dos discípulos de Jesus,", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.04], [d, 480, 800, 1.18]]);
    return interior(c, t, { f: 0.28 }) + cam(c, clarao(960, 900, 460, 0.7) + [["joao", 790, 1.6], ["tiago", 960, 1.55], ["pedro", 1130, 1.6]].map(([n, x, s], i) => ap(n, x, 1150, s, t, { pose: "peito", cara: "reza", olhar: 0.6, dir: x < 1000 ? 1 : -1 })).join("") + ap("judas", 400, 1290, 2.6, t, { pose: [[0, "maos"], [0.7, "queixo"]], cara: "triste", olhar: [[0, 0.6], [1.4, -0.3], [2.2, 0.7]] }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "sombra"]] }),
  Q12(4, 4, "aquele que o havia de entregar, disse:", outra(CEIA[9].d, { z: [1, 1.06], em: [560, 860] })),
  Q12(5, 5, "“Por que não se vendeu este bálsamo", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return interior([540, 740, 1.3], t) + cam(c, ap("tome", -20, 1300, 2, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + ap("mateus", 170, 1310, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + clarao(860, 940, 380, 0.8) + g(860, 1180, 1.25, mesa(230)) + g(860, 1090, 1.5, frasco(1, 1)) + aroma(860, 930, t, 3, 90) + ap("judas", 530, 1340, 2.75, t, { pose: [[0, "maos"], [0.3, "passa"]], fala: 1, cara: "triste", olhar: [[0, 0.8], [1.4, -0.6]] }));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  Q12(5, 5, "por trezentos denários,", (t, d) => {
    const n = Math.floor(cl(t / (d * 0.75)) * 30);
    return interior([540, 700, 1.6], t) + clarao(560, 940, 600, 0.75) + g(540, 1160, 2, mesa(420)) + maozona(312, lerp(1000, 790, cl(t / (d * 0.75))), 14, 1.2, "#5a5a4c", PELE[0]) + vezes(n, (i) => { const col = i % 5, lin = Math.floor(i / 5); return `<g transform="translate(${360 + col * 120} ${1066 - lin * 40}) scale(1.900)"><ellipse rx="28" ry="12" fill="#8f98a4"/><ellipse cy="-8" rx="28" ry="12" fill="#dfe3e8"/></g>`; });
  }, { som: [[0.2, "batida"], [0.9, "batida"]] }),
  Q12(5, 5, "para dar o dinheiro aos pobres?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return interior([540, 760, 1.2], t) + cam(c, ap("judas", 270, 1290, 2.45, t, { pose: [[0, "abre"], [0.9, "peito"]], fala: [[0, 1], [d - 0.3, 0]], cara: "triste", olhar: 0.7 }) + ap("filipe", 1130, 1270, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 740, 1290, 2.2, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + ap("tiago", 950, 1280, 2.1, t, { dir: -1, pose: "cruzados", cara: "feliz", olhar: 0.7, ...(POSES.cruzados ? {} : { pose: "peito" }) }));
  }),
  Q12(6, 6, "Ele disse isso não porque se importasse com os pobres,", outra(CEIA[12].d, { z: [1.02, 1.1], em: [560, 860] }), { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  Q12(6, 6, "mas porque era ladrão;", outra(CEIA[13].d, { z: [1.12, 1.22], em: [560, 830] }), { som: [[0.3, "sombra"]] }),
  Q12(6, 6, "e, como era ele quem guardava a bolsa,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), x = t * 40, u = cl((t - 0.7) / 0.45);
    return estrada12(c, t, "ouro") + cam(c, ["andre", "joao", "tiago"].map((n, i) => ap(n, 1010 + x + i * 190, 1190 + (i % 2) * 20, 1.8, t, { anda: "anda", cara: "feliz", olhar: 0.6 })).join("") + P("idosa", 700 + x * 0.4, 1240, 2.2, t, { dir: -1, pose: "passa", cara: "feliz", olhar: 0.7 }) + ap("judas", 330 + x * 0.4, 1255, 2.4, t, { pose: "junto", cara: "triste", olhar: 0.6, cima: -0.2 }) + g(330 + x * 0.4, 1010, 0.98, bolsa()) + (u > 0 && u < 1 ? moeda(lerp(450, 345, u) + x * 0.4, 930 - 50 * S(u * PI) + 20 * u, 1.1, u * 200) : ""));
  }, { tr: "funde", som: [[0.3, "passos"], [1, "batida"]] }),
  Q12(6, 6, "levava o que nela se depositava.", outra(CEIA[15].d, { z: [1.1, 1.18], em: [560, 900] }), { som: [[0.6, "batida"]] }),

  Q12(7, 7, "Mas Jesus respondeu: “Deixai-a.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casa1([540, 760, 1.15], t) + cam(c, clarao(600, 880, 720, 0.95) + ap("joao", 1120, 1220, 1.9, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + jesusSentado(700, 1255, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.5, "passa"]], fala: [[0, 0], [0.9, 1]], cara: "sereno", olhar: [[0, 0.7], [0.9, -0.5]] }) + ajoelhada(260, 1255, 2.1, 1, P("mulher", 0, 0, 1, t, { k: 2.7, ajoelha: 1, pose: "ora", cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.6, cima: 0.6, roupa: { ...MULHER, veu: 0, longo: 1 } })));
  }, { tr: "luz", musica: "sereno", som: [[0.6, "coro"]] }),
  Q12(7, 7, "Que ela guarde isto", (t, d) => casa1([540, 740, 1.45], t) + clarao(540, 860, 820, 0.9) + aroma(840, 900, t, 4, 160) + mariaSolta(520, 1450, lerp(2.95, 3.1, ease(t / d)), t, { pose: "junto", cara: "feliz", olhar: [[0, 0.5], [0.8, 0]], cima: [[0, 0.3], [0.8, -0.4]] }) + g(520, 1160, 1.35, frasco(1, 1))),
  Q12(7, 7, "para o dia da minha sepultura.", outra(CEIA[17].d, { z: [1.14, 1.04], em: [500, 880] }), { tr: "funde", som: [[0.3, "vento"]] }),
  Q12(8, 8, "Porque os pobres, sempre os tendes convosco;", outra(CEIA[18].d, { z: [1.02, 1.12], em: [520, 860] }), { tr: "luz", som: [[0.5, "risada"]] }),
  Q12(8, 8, "mas a mim nem sempre me tendes.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 600, 800);
    return ret("#5a4a63") + cam(c, `<rect x="-900" y="-500" width="2900" height="2900" fill="#6b5a78"/>${vezes(20, (i) => `<rect x="${-760 + (i % 5) * 480 + (Math.floor(i / 5) % 2) * 190}" y="${230 + Math.floor(i / 5) * 240}" width="230" height="90" rx="16" fill="#000" opacity=".06"/>`)}<path d="M560 1090 V560 Q800 250 1040 560 V1090Z" fill="#8a5a34"/><clipPath id="jan12"><path d="M594 1060 V572 Q800 300 1006 572 V1060Z"/></clipPath><g clip-path="url(#jan12)"><rect x="560" y="240" width="500" height="900" fill="#1f2b66"/>${estrelas(t, 60, 1000)}${lua(900, 520, 50)}${g(800, 1010, 0.62, vezes(7, (i) => g(-330 + i * 110, 0, 0.8, casa(170, 200 + (i % 3) * 60, TONS.noite[i % 4], { luz: 0.8 }))) + g(60, -120, 1, temploLonge(1, 1)))}</g><rect x="520" y="1060" width="560" height="50" rx="12" fill="#a56d3f"/>` + clarao(330, 880, 560, 0.75) + J(400, 1330, 2.7, t, { pose: "peito", fala: [[0, 1], [d - 0.5, 0]], cara: "triste", olhar: [[0, 0.7], [1.3, -0.4]], cima: 0.2 }) + ap("joao", 60, 1340, 2.1, t, { pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3 }) + lazaro(1130, 1350, 2.2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.5, "vento"]] }),

  Q12(9, 9, "Uma grande multidão de judeus", (t, d) => {
    const x = t * 60, c = chaves(t, [[0, 420, 830, 1.16], [d, 640, 790, 1]]);
    return jerusalem(c, t, "ouro", { semArvore: 1 }) + cam(c, vezes(3, (r) => multidao(t, vezes2(9, (i) => -760 + r * 70 + i * 250 + x * (0.7 + r * 0.15)), 1090 + r * 70, 1.15 + r * 0.35, ["homem", "mulher2", "idoso", "menina", "homem2", "mulher", "menino2", "idosa"], (i) => ({ anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: 0.6, k: i * 1.7 + r * 3 }))));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"], [0.8, "passos"]] }),
  de(9, 9, "soube que Jesus estava ali,", "segunda-hora", 0, { z: [1.12, 1.06], em: [560, 850] }, {}),
  de(9, 9, "e vieram, não só por causa dele,", "segunda-hora", 1, { z: [1.02, 1.12], em: [560, 850] }, { som: [[0.2, "passos"]] }),
  Q12(9, 9, "mas também para ver Lázaro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), m = [[0, "maos"], [0.6, "passa"]];
    return porta12(c, t, "ouro") + cam(c, clarao(540, 900, 520, 0.8) + lazaro(545, 1225, 2.3, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }) + P("idoso", 170, 1255, 2.15, t, { pose: m, cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.7 }) + P("mulher", 925, 1255, 2.15, t, { dir: -1, pose: m, cara: "surpresa", olhar: 0.7 }) + P("menino2", 340, 1310, 2.35, t, { pose: "ora", cara: "riso", olhar: 0.6, cima: 0.7 }) + P("menina", 735, 1310, 2.35, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.7 }) + P("homem2", -70, 1240, 2.05, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("mulher2", 1160, 1240, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  de(9, 9, "a quem ele havia ressuscitado dos mortos.", "segunda-lazaro", 7, { z: [1.04, 1.16], em: [520, 880] }, { som: [[0.2, "coro"]] }),
  de(10, 10, "Os chefes dos sacerdotes, porém,", "segunda-hora", 4, { z: [1.02, 1.1], em: [560, 860] }, { tr: "funde", musica: "noite", som: [[0.3, "sombra"]] }),
  de(10, 10, "decidiram matar também Lázaro,", "segunda-hora", 5, { z: [1.14, 1.04], em: [540, 840] }, { som: [[0.4, "vento"]] }),
  Q12(11, 11, "porque, por causa dele,", (t, d) => {
    const c = zum(t, d, 1.04, 1.13);
    return rua(c, t, "ouro", 0) + cam(c, clarao(540, 880, 560, 0.7) + P("idosa", 150, 1250, 2.1, t, { pose: "ora", cara: "surpresa", olhar: 0.7 }) + P("homem", 900, 1250, 2.15, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("homem2", 1110, 1240, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("mulher2", -60, 1240, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + lazaro(520, 1265, 2.5, t, { pose: [[0, "peito"], [0.7, "acolhe"]], fala: 1, cara: "riso", olhar: [[0, -0.6], [0.9, 0.6]] }));
  }, { tr: "luz", musica: "caminho", som: [[0.4, "risada"]] }),
  Q12(11, 11, "muitos se afastavam dos judeus", (t, d) => {
    const c = chaves(t, [[0, 400, 800, 1.12], [d, 640, 800, 1.04]]), x = t * 95;
    return rua(c, t, "tarde", 0.3) + cam(c, [[1, 40, 1.7], [4, -120, 1.65], [0, 200, 1.75]].map(([i, X, s]) => cchefe(i, X, 1190, s, t, { pose: i ? "peito" : "queixo", cara: "triste", olhar: 0.7 })).join("") + [["mulher", 0], ["homem", 250], ["menino", 460], ["idoso", 700], ["mulher2", 950]].map(([n, X], i) => P(n, 330 + X + x, 1235 + (i % 2) * 22, n === "menino" ? 2.1 : 2, t, { anda: "anda", cara: "feliz", olhar: 0.7, k: i * 2 })).join(""));
  }, { som: [[0.2, "passos"], [1, "passos"]] }),
  Q12(11, 11, "e acreditavam em Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return porta12(c, t, "ouro", clarao(540, 900, 420, 0.8)) + clarao(540, 820, 900, 0.7) + cam(c, J(540, 1220, 2.35, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.5 }) + [["mulher", 170, 1, 1], ["homem", -40, 1, 0], ["idoso", 920, -1, 1], ["mulher2", 1130, -1, 0]].map(([n, x, e, j], i) => P(n, x, 1265, 2.1, t, { dir: e, ajoelha: j ? [[0.2, 0], [0.8, 1]] : 0, pose: i % 2 ? "peito" : "ora", cara: "riso", olhar: 0.7, cima: 0.5 })).join("") + P("menino", 335, 1300, 2.2, t, { pose: "ora", cara: "riso", olhar: 0.6, cima: 0.7 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
];
