// inclui: quinta-pecas.js
const FESTA = (n, i) => ({ fala: 1, cara: i % 3 ? "feliz" : "reza", pose: ["ora", "maos", "peito"][i % 3], cima: 0.6, olhar: 0.3 });
const dormindo = (n, x, y, s, t, o = {}) => apDeJoelhos(n, x, y, s, t * 0.6, { cara: "dorme", pose: "maos", inclina: 15, ...o });
const ZACARIAS = (x, y, s, t, o = {}) => P("moises", x, y, s, t, { k: 6.1, ...o, roupa: PROFETA });
const caliceDoCeu = (t, x, y, s = 1.9) => { const v = y + S(t * 1.8) * 12; return feixe(x, -200, x, v + 120, 80, 230, 0.55) + clarao(x, v - 60, 420, 1) + raios(x, v - 60, 560, t, 26, 0.5) + g(x, v + 40, s, calice()); };
const chaoDoHorto = (t, c) => cam(c, `<rect x="-900" y="-900" width="2900" height="3400" fill="#33456a"/><path d="M-900 520 Q300 430 2100 540 V2400 H-900Z" fill="#3f5377"/><path d="M-900 860 Q500 760 2100 880 V2400 H-900Z" fill="#4a6086"/>${vezes(16, (i) => { const x = -480 + i * 135 + sem(i) * 60, y = 620 + sem(i + 5) * 560; return i % 4 === 1 ? g(x, y, 0.5 + sem(i) * 0.3, `<path d="M-150 14 Q-160 -70 -90 -96 Q0 -124 90 -98 Q166 -70 150 14Z" fill="#5f6a8c"/><path d="M-90 -96 Q0 -124 90 -98 Q40 -78 -90 -96Z" fill="#98a4c6"/>`) : `<path d="M${n1(x)} ${n1(y)} q-10 -44 -30 -64 M${n1(x + 8)} ${n1(y)} q4 -50 8 -78 M${n1(x + 16)} ${n1(y)} q14 -38 38 -54" stroke="#6b8aa6" stroke-width="10" fill="none" stroke-linecap="round"/>`; })}`);

const planos = [
  L(1, "Mt 26,30", "Depois de cantarem o hino,", (t, d) => {
    const c = chaves(t, [[0, 700, 830, 1.24], [d, 480, 830, 1.12]]);
    return ceia11(t, c, { pose: [[0, "maos"], [0.9, "acolhe"]], fala: 1, cara: "feliz", cima: 0.7 }, FESTA, { sobre: vezes(10, (i) => { const u = (t * 0.35 + i / 10) % 1; return nota(-60 + sem(i) * 1200 + S(t * 2 + i) * 30, 700 - 400 * u, 1.1, S(u * PI)); }) });
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L(1, "Mt 26,30", "saíram para o monte das Oliveiras.", (t, d) => {
    const u = t / d, c = [lerp(460, 620, u), 780, 1.02], x = lerp(760, 980, u);
    return jerusalem([540, 780, 1], t, "noite", { semTrilha: 1, semArvore: 1, lua: [300, 380, 74] }) + luar(0.12) + cam(c, clarao(x, 960, 420, 0.5) + ["menor", "tadeu", "simao", "filipe", "bartolomeu", "tome", "mateus", "andre", "tiago", "joao", "pedro"].map((n, i) => ap(n, x - 1200 + i * 104, 1175 + (i % 3) * 26, 1.4, t, { anda: "anda", cara: "feliz", olhar: 0.5, ...(i % 4 === 2 ? { pose: "lampada", mao: g(0, -12, 0.7, lamparina(t + i)) } : {}) })).join("") + J(x, 1215, 1.75, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + g(1330, 1170, 2, oliveira(t, 2, 1)) + g(-330, 1180, 1.8, oliveira(t, 4, 1)));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L(2, "Mt 26,31", "Então Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noJardim(c, t) + cam(c, halo(540, 1225, 2.3) + ap("tome", -120, 1190, 1.75, t, { pose: "maos", olhar: 0.7 }) + ap("filipe", 1210, 1190, 1.75, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("andre", 80, 1205, 1.85, t, { pose: "maos", olhar: 0.7 }) + ap("tiago", 1010, 1205, 1.85, t, { dir: -1, pose: "maos", olhar: 0.7 }) + J(540, 1225, 2.3, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: [[0, 0], [0.5, 1]], cara: "serio", olhar: [[0, 0.6], [0.7, -0.6]] }) + ap("pedro", 270, 1235, 2, t, { pose: "maos", olhar: 0.7, cima: 0.2 }) + ap("joao", 815, 1235, 2, t, { dir: -1, pose: "peito", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  L(3, "Mt 26,31", "“Esta noite todos vós", (t, d) => jardimPerto(t, 640) + luar(0.28) + clarao(540, 780, 780, 0.6) + J(540, 1450, lerp(3, 3.15, ease(t / d)), t, { pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "triste", olhar: [[0, -0.5], [0.8, 0.5]] })),
  L(3, "Mt 26,31", "ficareis abalados na fé por minha causa.", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.08], [d, 580, 790, 1.08]]);
    return noJardim(c, t) + cam(c, ["simao", "joao", "pedro", "tiago", "mateus", "tadeu"].map((n, i) => ap(n, -120 + i * 265, 1300 + (i % 2) * 24, 2.25, t, { cara: [[0, "feliz"], [0.15 + i * 0.18, "surpresa"], [1.3 + i * 0.1, "triste"]], pose: [[0, "maos"], [0.2 + i * 0.18, i % 2 ? "peito" : "queixo"]], olhar: i < 3 ? 0.6 : -0.6 })).join("")) + folhas(t, 10, "#6f8a90");
  }, { som: [[0.4, "vento"]] }),
  L(4, "Mt 26,31", "Pois está escrito:", (t, d) => escritura(t, d, "rolo98", `<rect x="-300" y="-250" width="600" height="500" fill="url(#ceu-noite)"/>${vezes(16, (i) => `<circle cx="${n1(-230 + sem(i) * 460)}" cy="${n1(-180 + sem(i + 7) * 180)}" r="${n1(2 + sem(i + 3) * 3)}" fill="#fff5d6"/>`)}<path d="M-300 130 Q0 90 300 130 V260 H-300Z" fill="#2e3d66"/>` + clarao(-40, 20, 220, 0.7) + ZACARIAS(-30, 180, 1.05, t, { pose: "escreve", cara: "serio", olhar: 0.4, cima: [[0, -0.6], [0.6, 0.6]] }) + `<rect x="-20" y="96" width="150" height="16" rx="6" fill="#f8ecc9"/>`), { tr: "luz" }),
  L(4, "Mt 26,31", "‘Ferirei o pastor,", (t, d) => {
    const u = ease((t - 0.45) / 0.5), c = zum(t, d, 1.02, 1.1);
    return cam(c, ceu("tempestade"), 0.08) + cam(c, clarao(540, 740, 640, 0.75), 0.3) + cam(c, monte(1000, 50, 1, "#3a4260"), 0.4) + cam(c, `<path d="M-900 1130 Q540 1080 2300 1130 V2400 H-900Z" fill="#2f3654"/>` + recorte(P("pastor", 520, 1190, 2.2, t, { pose: [[0, "abre"], [0.5, "peito"]], tomba: 13 * u, ajoelha: [[0, 0], [0.5, 0], [1.1, 0.5]], inclina: 12 * u }), "#1f2644") + g(lerp(730, 830, u), lerp(1180, 1195, u), 2.1, `<path d="M0 0 V-190 q0 -44 34 -44 q32 0 30 34" stroke="#1f2644" stroke-width="13" fill="none" stroke-linecap="round"/>`, 82 * u) + [-160, 90, 260, 900, 1040, 1260].map((x, i) => g(x, 1200 + (i % 2) * 24, [x < 540 ? 1.2 : -1.2, 1.2], ovelha(t, i))).join("")) + multiplica("#7a80a8", 0.35) + rajada(t, 5);
  }, { tr: "funde", som: [[0.3, "trovao"]] }),
  L(4, "Mt 26,31", "e as ovelhas do rebanho se dispersarão.’", (t, d) => {
    const c = zum(t, d, 1.12, 1), v = 40 + t * 150;
    return cam(c, ceu("tempestade"), 0.08) + cam(c, monte(980, 50, 1, "#3a4260"), 0.4) + cam(c, `<path d="M-900 1000 Q540 940 2300 1000 V2400 H-900Z" fill="#454d70"/><path d="M430 1020 q0 -44 34 -44 q32 0 30 34" stroke="#2a3050" stroke-width="0" fill="none"/>` + g(560, 1100, 1.5, `<path d="M-90 0 H70 q44 0 44 -34 q0 -32 -34 -30" stroke="#6b4a34" stroke-width="13" fill="none" stroke-linecap="round"/>`) + [[-1, 480, 1000, 1], [1, 600, 1010, 1.05], [-1, 420, 1080, 1.45], [1, 690, 1070, 1.4], [-1, 520, 1190, 1.9], [1, 580, 1200, 1.85], [1, 640, 985, 0.85]].map(([l, x, y, s], i) => { const px = x + l * v * (0.8 + sem(i) * 0.5); return vezes(3, (j) => op(0.35, `<circle cx="${n1(px - l * (80 + j * 46))}" cy="${n1(y - 6 - j * 8)}" r="${16 + j * 7}" fill="#aab0cc"/>`)) + g(px, y - Math.abs(S(t * 13 + i)) * 34, [l * s, s], ovelha(t * 4, i)); }).join("")) + multiplica("#8f94b8", 0.3) + rajada(t, 6);
  }, { silencio: 0.6, som: [[0.1, "passos"], [0.6, "vento"]] }),
  L(5, "Mt 26,32", "Mas, depois que eu ressuscitar,", (t, d) => {
    const u = sai(t / 1), c = zum(t, d, 1.08, 1);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, monte(1000, 50, 1, "#c9a68c"), 0.35) + cam(c, `<path d="M-900 1130 Q540 1090 2300 1130 V2400 H-900Z" fill="#84b862"/>` + sepulcro(540, 1140, 1.4, u, t, u) + vezes(11, (i) => g(-440 + i * 200, 1240 + (i % 2) * 60, 1.4 * pop(t, 0.3 + i * 0.08, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0", "#b9a2ff"][i % 4])))) + bando(160 + t * 220, 330, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"], [1.2, "passaros"]] }),
  L(5, "Mt 26,32", "irei adiante de vós para a Galileia.”", (t, d) => {
    const c = zum(t, d, 1, 1.07), x = lerp(620, 760, t / d);
    return praia(c, t, "ouro") + cam(c, g(140 + t * 14, 1010, 0.55, barco(t)) + g(1180 - t * 10, 985, 0.42, barco(t + 1)), 0.6) + cam(c, clarao(x, 900, 620, 0.9) + J(x, 1215, 2.15, t, { anda: "anda", pose: "acolhe", cara: "riso", olhar: -0.6, roupa: VESTE }) + ap("pedro", x - 400, 1225, 1.8, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.2 }) + ap("joao", x - 590, 1235, 1.8, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.2 }) + ap("tiago", x - 780, 1220, 1.75, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + ap("andre", x - 960, 1230, 1.75, t, { anda: "anda", cara: "riso", olhar: 0.6 })) + nome("Galileia", 540, 330, t, 0.3);
  }, { tr: "luz", silencio: 0.5, som: [[0.3, "agua"]] }),
  L(6, "Lc 22,33", "Pedro lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease(t / 0.5);
    return noJardim(c, t) + cam(c, halo(760, 1220, 2.3) + J(770, 1220, 2.3, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + ap("joao", 1070, 1205, 1.85, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6 }) + ap("tiago", 20, 1200, 1.85, t, { pose: "maos", cara: "triste", olhar: 0.6 }) + ap("andre", -170, 1200, 1.8, t, { pose: "peito", cara: "triste", olhar: 0.6 }) + ap("pedro", lerp(260, 400, u), 1240, 2.25, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "peito", fala: [[0, 0], [0.6, 1]], cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  L(6, "Lc 22,33", "“Senhor, estou pronto a ir contigo", (t, d) => jardimPerto(t, 640) + luar(0.25) + clarao(900, 760, 700, 0.6) + J(1000, 1420, 2.6, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("pedro", 430, 1450, lerp(2.9, 3.05, ease(t / d)), t, { pose: [[0, "peito"], [0.9, "oferece"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.2 })),
  L(6, "Lc 22,33", "tanto para a prisão como para a morte.”", (t, d) => {
    const u = ease((t - 0.3) / 0.6);
    return cam([540, 740, 1], `<rect x="-900" y="-900" width="2900" height="3400" fill="#3a3f63"/>${vezes(24, (i) => `<rect x="${-860 + (i % 6) * 420 + (Math.floor(i / 6) % 2) * 200}" y="${100 + Math.floor(i / 6) * 250}" width="290" height="120" rx="14" fill="#2c3052"/>`)}`) + clarao(800, 330, 620, 0.55) + `<path d="M690 420 V280 Q800 190 910 280 V420Z" fill="#8fa0d8"/><path d="M690 420 V280 Q800 190 910 280 V420Z" fill="none" stroke="#23274a" stroke-width="18"/>` + ap("pedro", 540, 1460, 3, t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: [[0, -0.4], [1.2, 0.5]], cima: [[0, 0.2], [1.2, 0.7]] }) + g(0, lerp(-1700, 0, u), 1, vezes(9, (i) => `<path d="M${-420 + i * 240} -400 V2100" stroke="#14172e" stroke-width="30"/><path d="M${-426 + i * 240} -400 V2100" stroke="#4a5078" stroke-width="7"/>`) + `<path d="M-900 1160 H2000" stroke="#14172e" stroke-width="34"/>`);
  }, { tr: "funde", som: [[0.6, "porta"]] }),
  L(7, "Lc 22,34", "Mas Jesus lhe disse: “Eu te digo, Pedro:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return jardimPerto(t) + luar(0.25) + cam(c, halo(730, 1340, 2.7, 0.85) + J(750, 1340, 2.7, t, { dir: -1, pose: [[0, "maos"], [0.9, "ombro"]], fala: [[0, 0], [0.9, 1]], cara: "feliz", olhar: 0.7 }) + ap("pedro", 270, 1350, 2.45, t, { pose: "peito", cara: [[0, "feliz"], [1.4, "surpresa"]], olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  L(7, "Lc 22,34", "o galo não cantará hoje", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 90, 1000) + lua(300, 430, 100, 0.6) + cam(c, `<path d="M-900 1010 H2000 V2400 H-900Z" fill="#4c4f7c"/><rect x="-900" y="986" width="2900" height="40" fill="#63659a"/>${vezes(18, (i) => `<rect x="${-860 + (i % 9) * 320 + (i > 8 ? 150 : 0)}" y="${i > 8 ? 1190 : 1070}" width="190" height="64" rx="10" fill="#000" opacity=".09"/>`)}` + g(540, 986, [-2.9, 2.9], galo(t, 0, 0)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L(7, "Lc 22,34", "sem que três vezes tenhas negado que me conheces.”", (t, d) => jardimPerto(t) + luar(0.3) + clarao(800, 780, 640, 0.6) + ap("pedro", 370, 1450, 2.85, t, { pose: [[0, "peito"], [1.2, "tapa"], [2.1, "maos"]], cara: [[0, "surpresa"], [1.3, "triste"]], olhar: [[0, 0.7], [1.4, 0.2]], cima: [[0, 0.2], [1.5, -0.7]] }) + J(900, 1400, 2.7, t, { dir: -1, pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: 0.7 }), { silencio: 0.7, som: [[1, "sombra"]] }),
  L(8, "Mt 26,36", "Então Jesus foi com eles", (t, d) => {
    const x = lerp(520, 720, t / d), c = [lerp(480, 580, t / d), 780, 1.04];
    return getsemani(c, t, { lua: [860, 420, 72] }) + luar(0.26) + cam(c, halo(x, 1220, 2, 0.7) + ap("andre", x - 760, 1215, 1.7, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + ap("mateus", x - 590, 1205, 1.7, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + ap("tiago", x - 440, 1225, 1.75, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + ap("joao", x - 290, 1210, 1.8, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + ap("pedro", x - 140, 1230, 1.85, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + J(x + 50, 1220, 2.05, t, { anda: "anda", cara: "serio", olhar: 0.4 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  L(8, "Mt 26,36", "a uma propriedade chamada Getsêmani", (t, d) => {
    const u = ease(t / d), c = [540, lerp(700, 780, u), lerp(1.1, 1, u)];
    return getsemani(c, t, { lua: [230, 520, 80] }) + luar(0.25) + cam(c, `<path d="M-900 1190 Q540 1140 2300 1190 V1260 Q540 1210 -900 1260Z" fill="#7a82a6"/>${vezes(16, (i) => `<rect x="${-700 + i * 160}" y="${1140 + (i % 2) * 8}" width="140" height="62" rx="20" fill="${i % 2 ? "#6a7296" : "#8790b4"}"/>`)}`) + folhas(t, 12, "#6f8a90") + nome("Getsêmani", 540, 340, t, 0.5);
  }, { som: [[0.3, "vento"]] }),
  L(8, "Mt 26,36", "e disse aos discípulos:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return getsemani(c, t) + luar(0.28) + cam(c, halo(560, 1220, 2.2) + [["filipe", -170], ["mateus", 50], ["andre", 260]].map(([n, x], i) => ap(n, x, 1200 + i * 10, 1.8, t, { pose: "maos", cara: "triste", olhar: 0.7 })).join("") + [["tome", 880], ["bartolomeu", 1070], ["simao", 1270]].map(([n, x], i) => ap(n, x, 1210 - i * 8, 1.8, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 })).join("") + J(570, 1230, 2.25, t, { pose: [[0, "maos"], [0.3, "acolhe"]], fala: [[0, 0], [0.5, 1]], cara: "serio", olhar: [[0, -0.6], [0.8, 0.6]] }));
  }),
  L(9, "Mt 26,36", "“Sentai-vos aqui, enquanto eu vou ali orar.”", (t, d) => {
    const c = chao(t, d, 1.05, 1.02), q = (i) => 0.4 + i * 0.2, l = [["tadeu", -170], ["mateus", 30], ["andre", 220], ["simao", 410]];
    return getsemani(c, t) + luar(0.28) + cam(c, halo(810, 1215, 2.1) + l.map(([n, x], i) => (t < q(i) ? ap(n, x, 1215 + (i % 2) * 18, 1.7, t, { pose: "maos", cara: "triste", olhar: 0.7 }) : apDeJoelhos(n, x, 1215 + (i % 2) * 18, 1.7, t, { pose: "maos", cara: "triste", olhar: 0.7, cima: 0.4 }))).join("") + J(820, 1215, 2.1, t, { dir: t < d * 0.6 ? -1 : 1, pose: [[0, "acolhe"], [d * 0.45, "aponta"]], fala: [[0, 1], [d - 0.5, 0]], cara: "serio", olhar: 0.7 }));
  }),
  L(10, "Mt 26,37", "Levou consigo Pedro e os dois filhos de Zebedeu,", (t, d) => {
    const x = 420 + t * 80, c = [540, 780, 1.04];
    return getsemani([lerp(460, 640, t / d), 780, 1.04], t, { lua: [240, 420, 70] }) + luar(0.3) + cam(c, halo(x + 190, 1220, 2.1, 0.7) + ap("joao", x - 420, 1220, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.6 }) + ap("tiago", x - 220, 1235, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.6 }) + ap("pedro", x - 20, 1220, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.6 }) + J(x + 210, 1220, 2.15, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.3 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"], [1.8, "passos"]] }),
  L(10, "Mt 26,37", "e começou a entristecer-se e a angustiar-se.", (t, d) => jardimPerto(t, 640) + luar(0.45) + op(0.8, nuvem(-420 + t * 80, 330, 1.7, 0.7, "#2a3560") + nuvem(640 + t * 70, 260, 1.5, 0.7, "#2a3560")) + halo(540, 1450, 3.1, 0.6) + J(540, 1450, lerp(3.05, 3.25, ease(t / d)), t, { pose: [[0, "maos"], [0.9, "peito"]], cara: "triste", olhar: [[0, 0.3], [1.2, -0.3]], cima: [[0, 0.5], [1.4, -0.6]], inclina: [[0, 0], [1.8, 8]], balanca: 0.6 }) + folhas(t, 14, "#6f8a90"), { silencio: 0.6, som: [[0.3, "vento"], [1.5, "vento"]] }),
  L(11, "Mt 26,38", "Então lhes disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return noJardim(c, t, { luar: 0.35 }) + cam(c, halo(330, 1230, 2.3, 0.7) + J(320, 1230, 2.35, t, { pose: "peito", fala: [[0, 0], [0.4, 1]], cara: "triste", olhar: 0.7 }) + ap("pedro", 660, 1235, 2.05, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("joao", 870, 1225, 2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }) + ap("tiago", 1070, 1235, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }));
  }),
  L(11, "Mt 26,38", "“A minha alma está numa tristeza mortal.", (t, d) => jardimPerto(t, 640) + luar(0.4) + clarao(540, 760, 760, 0.55) + J(540, 1470, lerp(3.4, 3.6, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", lagrima: 1, olhar: [[0, -0.4], [1.5, 0]], cima: [[0, 0.1], [1.6, -0.5]] }) + folhas(t, 10, "#6f8a90")),
  L(11, "Mt 26,38", "Ficai aqui e vigiai comigo.”", (t, d) => {
    const c = chao(t, d, 1.04, 1.1);
    return noJardim(c, t, { luar: 0.33 }) + cam(c, halo(360, 1230, 2.2, 0.7) + J(330, 1225, 2.2, t, { pose: [[0, "peito"], [0.3, "ombro"]], fala: 1, cara: "triste", olhar: 0.7 }) + ap("pedro", 650, 1225, 1.95, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }) + ap("tiago", 850, 1215, 1.85, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("joao", 1040, 1225, 1.85, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7 }) + g(1000, 1262, 1.4, lamparina(t)));
  }, { silencio: 0.6 }),
  L(12, "Mt 26,39", "Adiantou-se alguns passos,", (t, d) => {
    const u = t / d, x = lerp(500, 780, u), c = chao(t, d, 1.03, 1.03, 540, 620);
    return getsemani(c, t, { lua: [780, 380, 74] }) + luar(0.35) + cam(c, g(1130, 1230, 1.2, rocha()) + halo(x, 1220, 2, 0.65) + ["tiago", "pedro", "joao"].map((n, i) => apDeJoelhos(n, -30 + i * 170, 1200 + (i % 2) * 14, 1.5, t, { pose: "maos", cara: "triste", olhar: 0.7 })).join("") + J(x, 1220, 2, t, { anda: "anda", cara: "triste", olhar: 0.4, cima: -0.4 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  L(12, "Mt 26,39", "prostrou-se com o rosto em terra e orava, dizendo:", (t, d) => {
    const c = chao(t, d, 1.04, 1.18, 540), v = t < 0.95;
    return noJardim(c, t, { luar: 0.35, lua: [860, 380, 70] }) + cam(c, doCeu(560, 1230, t, 0.5 * ease(t / 1.2)) + g(1010, 1220, 1.3, rocha()) + clarao(520, 1080, 520, 0.6) + (v ? rezando(400, 1235, 2.2, t, { pose: [[0, "ora"], [0.4, "maos"]], cara: "triste", tomba: 16 * ease((t - 0.3) / 0.6), cima: -0.5 }) : op(1, curvado(400, 1235, 2.2, t, { fala: t > d * 0.75 }))));
  }, { som: [[0.8, "vento"]] }),
  L(13, "Mt 26,39", "“Meu Pai, se é possível,", (t, d) => jardimPerto(t, 640) + luar(0.3) + feixe(540, -200, 540, 1400, 130, 620, 0.75 * ease(t / 0.7)) + clarao(540, 200, 900, 0.85 * ease(t / 0.7)) + clarao(540, 800, 700, 0.5) + J(540, 1440, lerp(3, 3.12, t / d), t, { pose: "ora", fala: 1, cara: "triste", olhar: 0, cima: [[0, 0], [0.4, 1]] }), { tr: "luz", som: [[0.2, "coro"]] }),
  L(13, "Mt 26,39", "afaste-se de mim este cálice.", (t, d) => {
    const c = chao(t, d, 1, 1.07);
    return noJardim(c, t, { semLua: 1, luar: 0.38 }) + cam(c, caliceDoCeu(t, 760, 640) + clarao(360, 1040, 460, 0.5) + g(90, 1230, 1.1, rocha()) + rezando(370, 1235, 2.4, t, { fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: 0.7, cima: 0.9 }));
  }, { tr: "luz", silencio: 0.6, som: [[0.3, "vento"]] }),
  L(14, "Mt 26,39", "Contudo, não se faça nisto a minha vontade,", (t, d) => jardimPerto(t, 640) + luar(0.3) + feixe(540, -200, 540, 1400, 130, 620, 0.5) + clarao(540, 780, 700, 0.5) + J(540, 1450, lerp(3.1, 3.25, t / d), t, { pose: [[0, "ora"], [1, "peito"]], fala: 1, cara: "triste", lagrima: 1, olhar: 0, cima: [[0, 0.6], [1.2, -0.5]], inclina: [[0, 0], [1.3, 6]] }), { tr: "funde" }),
  L(14, "Mt 26,39", "mas a tua.”", (t, d) => {
    const u = ease(t / (d * 0.8)), c = chao(t, d, 1.1, 1);
    return noJardim(c, t, { semLua: 1, semArvore: 0, luar: 0.2 }) + clarao(540, 60, 1300, 1) + raios(540, 60, 1700 * u, t, 32, 0.45) + feixe(540, -200, 540, 1100, 140, 480, 0.8) + cam(c, clarao(540, 1000, 620, 0.8) + rezando(540, 1235, 2.3, t, { pose: [[0, "peito"], [0.2, "abre"]], fala: [[0, 1], [0.8, 0]], cara: "feliz", cima: 1 }));
  }, { tr: "luz", silencio: 1.1, som: [[0.1, "coro"]] }),
  L(15, "Mt 26,40", "Depois voltou aos discípulos,", (t, d) => {
    const x = lerp(1060, 800, t / d), c = chao(t, d, 1, 1.05);
    return getsemani(c, t, { lua: [240, 400, 70] }) + luar(0.34) + cam(c, dormindo("tiago", 20, 1215, 1.85, t, { inclina: 14 }) + dormindo("joao", 215, 1235, 1.9, t, { inclina: 18 }) + dormindo("pedro", 420, 1220, 1.95, t, { inclina: -16 }) + g(560, 1262, 1.3, lamparina(t, 0.45)) + halo(x, 1220, 2.1, 0.75) + J(x, 1220, 2.15, t, { dir: -1, anda: "anda", cara: "triste", olhar: 0.7, cima: -0.2 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L(15, "Mt 26,40", "encontrou-os dormindo e disse a Pedro:", (t, d) => {
    const c = chao(t, d, 1.1, 1.2, 500);
    return noJardim(c, t, { luar: 0.32 }) + cam(c, dormindo("tiago", -40, 1215, 1.9, t, { inclina: 14 }) + dormindo("joao", 170, 1235, 1.95, t, { inclina: 18 }) + halo(720, 1220, 2.2, 0.8) + apDeJoelhos("pedro", 420, 1235, 2.05, t, { pose: "maos", cara: [[0, "dorme"], [1.7, "surpresa"]], inclina: [[0, -14], [1.6, -14], [1.9, 0]], olhar: [[0, 0], [1.7, 0.7]], cima: [[0, 0], [1.7, 0.6]] }) + J(740, 1225, 2.25, t, { dir: -1, pose: [[0, "maos"], [0.9, "acorda"]], fala: [[0, 0], [1.6, 1]], cara: "triste", olhar: 0.7, cima: -0.4, tomba: 5 }));
  }, { silencio: 0.35 }),
  L(16, "Mt 26,40", "“Então não pudestes vigiar uma hora comigo?", (t, d) => jardimPerto(t, 640) + luar(0.3) + clarao(540, 780, 760, 0.55) + J(540, 1450, lerp(3.1, 3.25, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [1.2, "peito"]], fala: 1, cara: "triste", olhar: [[0, 0.6], [1.6, 0.2]], cima: -0.3 })),
  L(17, "Mt 26,41", "Vigiai e orai, para que não entreis em tentação.", (t, d) => {
    const c = chao(t, d, 1.03, 1.12), a = pop(t, 0.3, 0.5);
    return noJardim(c, t, { semLua: 1, luar: 0.4 }) + cam(c, clarao(540, 1080, 640 * a, 0.9) + apDeJoelhos("tiago", 40, 1225, 1.9, t, { pose: "ora", cara: [[0, "dorme"], [0.4, "triste"], [1.8, "reza"]], olhar: 0.7, cima: 0.3 }) + apDeJoelhos("pedro", 250, 1240, 1.95, t, { pose: "ora", cara: [[0, "surpresa"], [0.7, "triste"], [2, "reza"]], olhar: 0.7, cima: 0.3 }) + apDeJoelhos("joao", 1000, 1230, 1.95, t, { dir: -1, pose: "ora", cara: [[0, "dorme"], [0.5, "triste"], [2.2, "reza"]], olhar: 0.7, cima: 0.3 }) + J(640, 1220, 2.2, t, { pose: [[0, "maos"], [0.3, "ora"], [1.3, "acolhe"]], fala: 1, cara: "serio", olhar: [[0, -0.6], [1.5, 0.6]] }) + g(480, 1264, 1.5, lamparina(t, a)));
  }, { tr: "funde" }),
  L(18, "Mt 26,41", "O espírito, na verdade, está pronto,", (t, d) => jardimPerto(t, 640) + luar(0.25) + clarao(400, 760, 760, 0.6) + ap("pedro", 430, 1430, 2.9, t, { pose: "lampada", cara: [[0, "triste"], [0.5, "feliz"]], olhar: [[0, 0.2], [0.6, 0.6]], cima: 0.4, mao: g(0, -14, 0.75, lamparina(t, lerp(0.9, 1.25, ease(t / d)))) }), { tr: "luz" }),
  L(18, "Mt 26,41", "mas a carne é fraca.”", (t, d) => {
    const u = ease((t - 0.3) / 0.9);
    return jardimPerto(t, 640) + luar(0.25 + 0.2 * u) + clarao(400, 860, 520 * (1 - 0.5 * u), 0.5) + ap("pedro", 430, 1430, 2.9, t * 0.7, { pose: "lampada", ajoelha: 0.7 * u, cara: [[0, "feliz"], [0.35, "triste"], [0.75, "dorme"]], inclina: 16 * u, cima: -0.5 * u, tomba: 4 * u, mao: g(0, -14, 0.75, lamparina(t, 1.25 - u)) });
  }, { silencio: 0.6, som: [[0.5, "sombra"]] }),
  L(19, "Mt 26,42", "Retirou-se de novo, pela segunda vez,", (t, d) => {
    const x = lerp(330, 620, t / d), c = chao(t, d, 1.02, 1.06, 540, 580);
    return getsemani(c, t, { lua: [800, 400, 74], semArvore: 1 }) + luar(0.36) + cam(c, g(980, 1225, 1.3, rocha()) + dormindo("joao", -150, 1200, 1.5, t, { inclina: 14 }) + dormindo("pedro", 30, 1210, 1.5, t, { inclina: -12 }) + halo(x, 1220, 2.1, 0.65) + J(x, 1225, 2.1, t, { anda: "anda", cara: "triste", olhar: 0.4, cima: -0.4 })) + folhas(t, 9, "#6f8a90");
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  L(19, "Mt 26,42", "e orou, dizendo:", (t, d) => {
    const c = chao(t, d, 1.08, 1.16, 540, 580);
    return noJardim(c, t, { luar: 0.36, lua: [820, 380, 70] }) + cam(c, doCeu(560, 1230, t, 0.7 * ease(t / 0.8)) + g(960, 1225, 1.3, rocha()) + clarao(520, 1040, 460, 0.5) + rezando(520, 1235, 2.3, t, { cara: "triste", olhar: 0.5, cima: [[0, -0.5], [0.4, 0.8]], fala: [[0, 0], [0.7, 1]] }));
  }),
  L(20, "Mt 26,42", "“Meu Pai, se este cálice não pode passar", (t, d) => {
    const c = chao(t, d, 1.12, 1.02);
    return noJardim(c, t, { semLua: 1, luar: 0.36 }) + cam(c, caliceDoCeu(t, 330, lerp(600, 680, ease(t / d)), 1.8) + clarao(720, 1040, 460, 0.5) + rezando(730, 1235, 2.4, t, { dir: -1, fala: 1, cara: "triste", olhar: 0.7, cima: 0.9 }));
  }, { tr: "luz" }),
  L(20, "Mt 26,42", "sem que eu o beba, faça-se a tua vontade.”", (t, d) => {
    const u = ease(t / (d * 0.7));
    return jardimPerto(t, 640) + luar(0.25) + feixe(540, -200, 540, 1400, 140, 660, 0.8 * u) + clarao(540, 100, 1100, 0.95 * u) + raios(540, 60, 1300 * u, t, 30, 0.3) + clarao(540, 820, 760, 0.6) + J(540, 1440, lerp(3, 3.15, t / d), t, { pose: [[0, "ora"], [1.2, "acolhe"]], fala: [[0, 1], [d - 0.4, 0]], cara: [[0, "triste"], [1.3, "feliz"]], olhar: 0, cima: 1 });
  }, { tr: "funde", silencio: 1, som: [[0.6, "coro"]] }),
  L(21, "Lc 22,43", "Então lhe apareceu um anjo do céu, que o confortava.", (t, d) => {
    const u = sai(t / 1.3), c = chao(t, d, 1, 1.1);
    return noJardim(c, t, { semLua: 1, luar: 0.3 }) + cam(c, doCeu(760, 1230, t, 1, 1.1) + clarao(760, lerp(300, 960, u), 620, 0.9) + g(60, 1230, 1.1, rocha()) + clarao(420, 1040, 460, 0.5) + P("anjo", 830, lerp(560, 1185, u), 2.05, t, { voa: t < 1.2 ? 1 : 0, dir: -1, pose: [[0, "abre"], [1.3, "ombro"]], cara: "feliz", olhar: 0.7, cima: -0.4 }) + rezando(400, 1240, 2.3, t, { pose: [[0, "ora"], [1.7, "peito"]], cara: [[0, "triste"], [2, "feliz"]], olhar: 0.6, cima: [[0, -0.4], [1, 0.8]] }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  L(22, "Lc 22,43", "E, estando em agonia,", (t, d) => {
    const c = chao(t, d, 1.16, 1.26, 540);
    return noJardim(c, t, { semLua: 1, luar: 0.45 }) + cam(c, clarao(560, 1060, 520, 0.55) + g(1040, 1220, 1.3, rocha()) + curvado(430, 1240, 2.4, t)) + folhas(t, 14, "#6f8a90") + rajada(t * 0.5, 3);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L(22, "Lc 22,43", "Jesus orava com mais insistência.", (t, d) => jardimPerto(t, 640) + luar(0.42) + doCeu(540, 1400, t, 0.7, 1.4) + clarao(540, 800, 640, 0.5) + J(540, 1450, lerp(3.2, 3.4, ease(t / d)), t, { pose: "ora", fala: 1, cara: "reza", inclina: [[0, 0], [1, 5]], cima: [[0, 0.3], [1.2, -0.2]] })),
  L(23, "Lc 22,44", "Veio-lhe um suor como de gotas de sangue,", (t, d) => {
    const c = chao(t, d, 1.1, 1, 540), l = getsemani(c, t, { lua: [540, 640, 170] });
    return l + luar(0.35) + cam(c, clarao(540, 860, 700, 0.55) + `<path d="M-900 1235 Q540 1190 2300 1235 V2400 H-900Z" fill="#141b3a"/>` + recorte(rezando(540, 1225, 2.2, t, { roupa: { aureola: 0 }, inclina: 14, cima: -0.6 }), "#141b3a") + `<circle cx="${n1(540)}" cy="${n1(1225 - 156 * 2.2)}" r="180" fill="none" stroke="${OURO}" stroke-width="10" opacity=".9"/>` + vezes(6, (i) => { const u = (t * 0.55 + i / 6) % 1; return `<ellipse cx="${n1(600 + (i % 3) * 34)}" cy="${n1(960 + 250 * u * u)}" rx="6" ry="10" fill="#d99a8a" opacity="${(0.9 * S(u * PI)).toFixed(2)}"/>`; }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L(23, "Lc 22,44", "que escorria até a terra.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 860);
    return chaoDoHorto(t, c) + luar(0.3) + clarao(540, 760, 620, 0.55) + cam(c, vezes(5, (i) => { const x = 360 + i * 92, y = 930 + (i % 2) * 50, q = i * 0.28, u = cl((t - q) / 0.45), w = ease((t - q - 0.42) / 0.5); return (u < 1 && t > q ? `<ellipse cx="${x}" cy="${n1(lerp(180, y, u * u))}" rx="9" ry="16" fill="#9a4a48"/>` : "") + (w > 0 ? `<ellipse cx="${x}" cy="${y + 6}" rx="${n1(40 * w)}" ry="${n1(11 * w)}" fill="#5f2f42" opacity=".75"/>` : ""); }) + g(760, 1010, 2, flor(t, 3, "#f3ecff")));
  }, { silencio: 1.1 }),
  L(24, "Hb 5,8", "E, embora fosse Filho de Deus,", (t, d) => escritura(t, d, "rolo137", `<rect x="-300" y="-250" width="600" height="500" fill="url(#ceu-ouro)"/>` + clarao(0, -120, 420, 1) + raios(0, -160, 460, t, 26, 0.6) + J(0, 200, 1.35, t, { pose: "acolhe", cara: "feliz", olhar: 0, cima: 0.5, roupa: VESTE }) + nuvens(t, 210, 7)), { tr: "luz", som: [[0.2, "coro"]] }),
  L(24, "Hb 5,8", "aprendeu a obediência", (t, d) => escritura(t + 1, d, "rolo138", `<rect x="-300" y="-250" width="600" height="500" fill="url(#ceu-noite)"/><path d="M-300 130 Q0 90 300 130 V260 H-300Z" fill="#374a6a"/>` + feixe(20, -260, 20, 200, 40, 150, 0.8) + clarao(20, -180, 300, 0.8) + rezando(0, 185, 1.45, t, { cara: "reza", cima: 0.4 }))),
  L(24, "Hb 5,8", "por meio das coisas que padeceu.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.07, u)];
    return cam(c, ceu("madrugada"), 0.08) + clarao(700, 560, 800, 0.95) + cam(c, monte(1000, 40, 1, "#6a5a8a"), 0.35) + cam(c, `<path d="M-900 1080 Q300 1040 680 830 Q960 1040 2100 1080 V2400 H-900Z" fill="#5a4a72"/><path d="M664 838 Q760 940 560 1030 Q320 1130 430 1290 Q500 1500 440 2400 H1000 Q900 1500 710 1300 Q580 1140 720 1050 Q830 950 698 838Z" fill="#f0d59a" opacity=".85"/>` + g(680, 850, 1, cruz(1, "#4a3450", "#3a2842")) + clarao(400, 1040, 340, 0.8) + J(lerp(330, 430, u), lerp(1260, 1190, u), lerp(2, 1.75, u), t, { anda: "anda", cara: "serio", olhar: 0.4, cima: 0.3 }));
  }, { tr: "luz", silencio: 0.8 }),
];
