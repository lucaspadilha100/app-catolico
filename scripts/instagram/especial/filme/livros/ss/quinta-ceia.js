// inclui: quinta-pecas.js
const adoram = (n, i) => ({ cara: i % 4 === 1 ? "reza" : "feliz", pose: i % 2 ? "ora" : "peito", olhar: 0.8, cima: 0.5 });
const penumbra = (t, c, o = 0.55) => cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#3a2c4a", o);
const maosDele = (x, y, s, abre = 0) => maozona(x - (150 + abre) * s, y + 46 * s, -12, 1.3 * s, "#b5332f", PELE[0]) + maozona(x + (150 + abre) * s, y + 46 * s, 192, 1.3 * s, TM, PM);
const igreja = (c, t) => ret("#e3cfae") + cam(c, `<rect x="-900" y="-600" width="2900" height="1800" fill="#eddcbf"/>${[-330, -60, 1140, 1410].map((x, i) => `<path d="M${x - 78} 960 V470 Q${x} 350 ${x + 78} 470 V960Z" fill="${["#7fb3d8", "#e8a25a", "#c86a72", "#7fb88a"][i]}"/><path d="M${x} 400 V960 M${x - 78} 620 H${x + 78} M${x - 78} 790 H${x + 78}" stroke="#fff3d6" stroke-width="9"/><path d="M${x - 78} 960 V470 Q${x} 350 ${x + 78} 470 V960Z" fill="none" stroke="#b08a58" stroke-width="16"/>`).join("")}<path d="M170 1150 V430 Q540 40 910 430 V1150Z" fill="#a9764a"/><path d="M170 1150 V430 Q540 40 910 430 V1150Z" fill="url(#dentro)" opacity=".5"/><path d="M170 1150 V430 Q540 40 910 430 V1150" fill="none" stroke="${OURO}" stroke-width="20"/>`, 0.8) + cam(c, g(540, 560, 0.52, cristoNaCruz(1, 0, { mad: "#f0d9a0", halo: 0 })), 0.85) + cam(c, `<rect x="-900" y="1120" width="2900" height="1300" fill="#c9a478"/><path d="M-900 1120 H2000" stroke="#a5814f" stroke-width="12"/>`);
const altar = (y) => `<rect x="230" y="${y}" width="620" height="210" fill="#fffaf0"/><path d="M230 ${y + 176} H850" stroke="${OURO}" stroke-width="12"/><rect x="210" y="${y - 24}" width="660" height="34" rx="8" fill="#fff"/><path d="M540 ${y + 40} V${y + 140} M500 ${y + 76} H580" stroke="${OURO}" stroke-width="12"/>`;
const missa = (t, c, eleva, o = {}) => igreja(c, t) + cam(c, eleva[0] + P("padre", 540, 1180, 1.95, t, { pose: "eleva", cara: "feliz", olhar: 0, cima: 0.4 }) + altar(1060) + [300, 780].map((x, i) => g(x, 1040, 0.9, vela(t + i, 1, 1))).join("") + eleva[1] + [["mulher", 60, 1], ["idoso", -130, 1], ["menina2", 210, 1], ["homem2", 1020, -1], ["idosa", 1210, -1], ["menino", 870, -1]].map(([n, x, l], i) => P(n, x, 1260 + (i % 3) * 14, 1.85, t, { dir: l, ajoelha: 1, pose: "ora", cara: i % 2 ? "reza" : "feliz", olhar: 0.7, cima: 0.6, k: i * 1.6 + 1 })).join(""));
const PAULO = { tunica: "#b5653f", manto: "#3f6a5a", pele: 0, cabelo: "#54361d", calvo: 1, barba: 2, faixa: "#6b3a22" };

const planos = [
  L(1, "Lc 22,7", "Chegou o dia dos pães ázimos,", (t, d) => {
    const c = zum(t, d, 1, 1.08), k = S(t * 6);
    return cam(c, `<rect x="-900" y="-900" width="2900" height="3400" fill="#dcb27e"/>${vezes(24, (i) => `<rect x="${-860 + (i % 6) * 420 + (Math.floor(i / 6) % 2) * 200}" y="${60 + Math.floor(i / 6) * 200}" width="280" height="96" rx="16" fill="#000" opacity=".045"/>`)}` + clarao(540, 700, 760, 0.6) + P("mulher", 540, 1230, 2.5, t, { pose: "amassa", cara: "feliz", olhar: [[0, 0], [1, 0.6]], cima: -0.4 }) + P("menina", 950, 1260, 2.3, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.2 }) + P("idosa", 110, 1230, 2.1, t, { pose: "leva", cara: "feliz", olhar: 0.7 }) + `<rect x="-900" y="1035" width="2900" height="60" fill="#a56d3f"/><rect x="-900" y="1090" width="2900" height="700" fill="#8a5530"/>` + g(540 + k * 6, 1030, [1.5 + k * 0.08, 1.2 - k * 0.08], chato(1.3)) + [-330, -120, 130, 330, 760, 930, 1150, 1330].map((x, i) => g(x, 1026, 1.25 * pop(t, 0.1 + i * 0.12, 0.4), chato())).join(""));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L(1, "Lc 22,7", "em que se devia imolar o cordeiro da Páscoa.", (t, d) => {
    const u = t / d, c = [lerp(500, 580, u), lerp(800, 760, u), 1.04];
    return templo(c, t) + multiplica("#ffcf8a", 0.4) + clarao(540, 560, 900, 0.6) + cam(c, comOCordeiro(lerp(150, 330, u), 1210, 2, t) + P("idoso", lerp(-120, 40, u), 1200, 1.8, t, { anda: "anda", pose: "ora", cara: "feliz", olhar: 0.6 }) + P("menino", lerp(400, 560, u), 1235, 1.9, t, { anda: "anda", cara: "feliz", olhar: -0.7, cima: 0.2 }) + P("mulher2", 860, 1205, 1.8, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6 }) + P("homem", 1060, 1210, 1.85, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }) + P("mulher", -330, 1210, 1.8, t, { pose: "ora", cara: "feliz", olhar: 0.6 }) + P("homem2", 1290, 1210, 1.8, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  L(2, "Lc 22,8", "Jesus enviou Pedro e João, dizendo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return jerusalem(c, t, "dia") + cam(c, clarao(540, 880, 520, 0.6) + J(700, 1225, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.5, "ombro"]], fala: [[0, 0], [1.4, 1]], cara: "feliz", olhar: 0.7 }) + ap("joao", 180, 1230, 2.05, t, { anda: t < 0.6 ? "anda" : 0, pose: t < 0.6 ? undefined : "maos", cara: "feliz", olhar: 0.7, cima: 0.2 }) + ap("pedro", 390, 1235, 2.15, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.2 }) + ap("tiago", 960, 1205, 1.8, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + ap("andre", 1130, 1205, 1.8, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }));
  }, { tr: "funde" }),
  L(3, "Lc 22,8", "“Ide preparar a Páscoa para nós,", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return jerusalem([540, 740, 1.2], t, "dia", { semArvore: 1 }) + clarao(330, 760, 640, 0.6) + cam(c, J(330, 1440, 2.95, t, { pose: [[0, "peito"], [0.4, "aponta"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.1 }) + ap("pedro", 900, 1470, 2.6, t, { dir: 1, pose: "maos", cara: "feliz", olhar: [[0, -0.7], [0.8, 0.4]], cima: 0.2 }));
  }),
  L(3, "Lc 22,8", "para que a comamos.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860), its = [[60, () => chato(1.1)], [220, () => copo(1)], [370, () => prato(1.05, vezes(5, (i) => `<path d="M${-44 + i * 20} -4 q-8 -26 4 -40 q12 16 4 40Z" fill="${i % 2 ? "#5f9f4f" : "#7fb85f"}"/>`))], [540, () => calice(0.95)], [710, () => chato(1.15)], [860, () => copo(1)], [1010, () => vela(t, 1, 1)], [-120, () => vela(t + 1, 1, 1)], [-290, () => chato()], [1180, () => chato()], [1350, () => copo()]];
    return cenaculo(c, t, { janela: "tarde" }) + cam(c, ap("pedro", 300, 1190, 2.05, t, { pose: "oferece", cara: "feliz", olhar: 0.4, cima: -0.4 }) + ap("joao", 800, 1190, 2, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.4, cima: -0.4 }) + toalha(1060, its.map(([x, f], i) => { const q = pop(t, 0.05 + i * 0.09, 0.3); return g(x, 1054 - 70 * (1 - q), q, f()); }).join("")));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  L(4, "Lc 22,14", "Quando chegou a hora, Jesus se pôs à mesa,", (t, d) => {
    const u = ease((t - 0.2) / 1.2), c = zum(t, d, 1, 1.12, 540, 830), m = t < 1.4;
    return ceia(t, c, {}, (n, i) => ({ cara: n === "judas" ? "serio" : "feliz", olhar: n === "judas" ? -0.3 : 0.7, cima: [[0, 0.5], [1.4, 0.1]], pose: i % 2 ? "maos" : "peito" }), { semJesus: 1, antes: J(lerp(540, 540, u), lerp(1080, 1180, u), lerp(1.75, 2.05, u), t, { pose: m ? "maos" : "acolhe", anda: m && u < 0.97 ? "anda" : 0, cara: "feliz", olhar: [[0, 0], [1.5, -0.6], [2.2, 0.6]] }) });
  }, { tr: "luz", som: [[0.3, "passos"], [0.9, "coro"]] }),
  L(4, "Lc 22,14", "e com ele os doze apóstolos.", (t, d) => {
    const x = lerp(100, 980, ease(t / d)), c = [x, 800, 1.22], k = [540 + (x - 540) * 1, 800, 1.22];
    return cenaculo(c, t) + cam(k, NOMES.map((n, i) => ap(n, -330 + i * 158, 1190 + (i % 2) * 22, 1.7, t, { cara: n === "judas" ? "serio" : i % 3 ? "feliz" : "riso", pose: ["maos", "peito", "ora"][i % 3], olhar: i < 6 ? 0.5 : -0.5, cima: 0.1 })).join("") + toalha(1080, servida(t, 1080)));
  }),
  L(5, "Lc 22,15", "E lhes disse: “Desejei ansiosamente", (t, d) => salaPerto(t) + clarao(540, 800, 820, 0.75) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: [[0, "maos"], [0.9, "peito"]], fala: [[0, 0], [0.9, 1]], cara: "feliz", olhar: [[0, -0.6], [0.9, 0.5], [1.6, 0]] }), { tr: "funde" }),
  L(5, "Lc 22,15", "comer convosco esta Páscoa,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return cenaculo(c, t) + cam(c, clarao(420, 900, 560, 0.6) + ap("tome", 1240, 1190, 1.8, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("andre", 1040, 1200, 1.9, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("bartolomeu", -120, 1190, 1.8, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("pedro", 820, 1215, 2.05, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + J(480, 1225, 2.4, t, { pose: [[0, "maos"], [0.5, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.9, 0.6]] }) + ap("joao", 190, 1225, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2 }) + toalha(1100, servida(t, 1100)));
  }),
  L(5, "Lc 22,15", "antes da minha Paixão.”", (t, d) => {
    const u = ease((t - 0.1) / 1);
    return salaPerto(t, { luz: 0.3 }) + multiplica("#5a4a70", 0.35 * u) + clarao(540, 820, 760, 0.6) + sombraDaCruz(770, 720, 0.95, 0.5 * u) + J(470, 1450, lerp(3, 3.12, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: [[0, "feliz"], [0.7, "triste"]], olhar: [[0, 0.3], [0.8, 0.5]], cima: [[0, 0], [0.9, 0.5]] });
  }, { silencio: 1, som: [[0.3, "vento"]] }),
  L(6, "Lc 22,19", "Depois tomou o pão,", (t, d) => {
    const u = ease((t - 0.25) / 0.7), c = zum(t, d, 1.06, 1.24, 540, 860);
    return ceia(t, c, { pose: [[0, "maos"], [0.4, "mostra"]], cara: "feliz", cima: -0.4 }, (n, i) => ({ ...devotos(n, i), cara: "feliz" }), { sobre: clarao(540, 920, 230 * u, 0.8) + g(540, lerp(1020, 915, u), 0.8, u < 0.15 ? chato(1.2) : azimo(1)) });
  }, { tr: "luz", musica: "gloria" }),
  L(6, "Lc 22,19", "deu graças,", (t, d) => penumbra(t, [540, 700, 1.35], 0.4) + feixe(540, -200, 540, 1300, 120, 560, 0.8 * ease(t / 0.6)) + clarao(540, 160, 760, 0.8 * ease(t / 0.6)) + clarao(540, 800, 760, 0.6) + J(540, 1420, 3, t, { pose: "mostra", cara: "feliz", olhar: 0, cima: [[0, 0], [0.5, 1]] }) + paoSanto(t, 540, 1052, 1.35), { tr: "funde", som: [[0.1, "coro"]] }),
  L(6, "Lc 22,19", "partiu-o", (t, d) => { const u = ease((t - 0.25) / 0.6); return penumbra(t, [540, 760, 1.6], 0.35) + santo(t, 540, 820, 640, 0.95) + maosDele(540, 830, 1.05, 120 * u) + g(540 - 12 - 120 * u, 820, 3.1, meio(-1), -9 * u) + g(540 + 12 + 120 * u, 820, 3.1, meio(1), 9 * u) + (u > 0.05 ? vezes(9, (i) => { const v = cl((t - 0.4) / 0.9); return `<circle cx="${n1(540 + (i - 4) * 26)}" cy="${n1(860 + (150 + sem(i) * 60) * v * v)}" r="${4 + (i % 3) * 2}" fill="#f8e6bd" opacity="${(1 - v * 0.7).toFixed(2)}"/>`; }) : ""); }, { silencio: 1, som: [[0.35, "coro"]] }),
  L(7, "Lc 22,19", "e lhes deu, dizendo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.15) / 0.8);
    return cenaculo(c, t, { luz: 0.5 }) + cam(c, ap("tadeu", 1240, 1180, 1.8, t, { dir: -1, ...adoram("", 1) }) + ap("tome", 1070, 1190, 1.85, t, { dir: -1, ...adoram("", 0) }) + ap("andre", -100, 1185, 1.8, t, adoram("", 0)) + ap("filipe", 90, 1190, 1.85, t, adoram("", 1)) + ap("tiago", 940, 1230, 1.95, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + J(370, 1225, 2.4, t, { pose: [[0, "maos"], [0.15, "oferece"]], fala: [[0, 0], [0.9, 1]], cara: "feliz", olhar: 0.7 }) + ap("joao", 780, 1215, 2.05, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: 0.1 }) + toalha(1100, servida(t, 1100)) + clarao(lerp(600, 640, u), 930, 230, 0.8) + g(lerp(610, 650, u), 925, 0.85, meio(1)));
  }, { tr: "funde" }),
  L(8, "Lc 22,19", "“Este é o meu corpo,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.1, 540, 820);
    return penumbra(t, c, 0.55) + cam(c, clarao(540, 560, 1100 * (0.7 + 0.3 * u), 1) + raios(540, 540, 1500 * u, t, 36, 0.6) + doze(t, (n, i) => ({ ...adoram(n, i), cara: n === "judas" ? "triste" : adoram(n, i).cara, cima: n === "judas" ? -0.6 : 0.6 })) + santo(t, 540, 470, 320, 1) + J(540, 1200, 2.15, t, { pose: "eleva", cara: "feliz", fala: 1, olhar: 0 }) + toalha(1050, servida(t, 1050)) + g(540, 474, 1.3, azimo()));
  }, { tr: "luz", som: [[0, "coro"]] }),
  L(8, "Lc 22,19", "que é dado por vós.", (t, d) => {
    const u = ease(t / d);
    return penumbra(t, [540, 740, 1.6], 0.5) + clarao(540, 720, 1100, 1) + raios(540, 720, 1500, t, 36, 0.5) + op(0.55 * u, g(540, 1010, 2.5, cruz(1, "#fff3cf", "#ffe9b0"))) + clarao(540, 720, 520, 0.8) + g(540, 720, lerp(3, 3.3, u), azimo()) + maosDele(540, 830, 1.12, 40);
  }, { tr: "funde", silencio: 1.2 }),
  L(9, "Lc 22,19", "Fazei isto em memória de mim.”", (t, d) => salaPerto(t, { luz: 0.35 }) + multiplica("#5a4460", 0.25) + clarao(540, 780, 900, 0.9) + J(540, 1440, lerp(3, 3.15, ease(t / d)), t, { pose: "mostra", fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: [[0, -0.4], [0.9, 0.4], [1.6, 0]], cima: 0.1 }) + paoSanto(t, 540, 1062, 1.2), { silencio: 0.8, tr: "funde" }),
  calado(3.8, (t, d) => {
    const l = ["mateus", "andre", "joao", "pedro", "tiago", "tome"], c = chaves(t, [[0, 420, 820, 1.12], [d, 660, 820, 1.12]]);
    return penumbra(t, c, 0.35) + cam(c, clarao(540, 900, 760, 0.7) + l.map((n, i) => { const q = 0.5 + i * 0.4; return ap(n, -30 + i * 228, 1220 + (i % 2) * 22, 2.05, t, { cara: [[0, "feliz"], [q, "reza"]], pose: [[0, "mostra"], [q, "recebe"], [q + 1.1, "peito"]], olhar: 0, cima: [[0, 0.1], [q, 0.1], [q + 1, -0.6]], inclina: [[0, 0], [q + 0.8, 0], [q + 1.4, 6]] }) + (t < q + 0.25 ? clarao(-30 + i * 228, 960, 130, 0.8) + g(-30 + i * 228, 962 + (i % 2) * 22 - 62 * ease((t - q) / 0.3), 0.6, meio(i % 2 ? 1 : -1)) : clarao(-30 + i * 228, 960, 260, 0.55 * ease((t - q - 0.3) / 0.6))); }).join("") + toalha(1110, servida(t, 1110)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L(10, "Lc 22,20", "Do mesmo modo, depois de cear,", (t, d) => {
    const c = chaves(t, [[0, 700, 890, 1.32], [d, 520, 900, 1.42]]);
    return cenaculo(c, t, { semLampada: 1 }) + cam(c, clarao(540, 960, 520, 0.7) + toalha(1060, [[540, () => calice(1.3)], [300, () => vela(t, 1, 0.75)], [790, () => vela(t + 2, 1, 0.6)], [410, () => prato(0.85)], [690, () => copo(1)], [160, () => copo(1)], [930, () => chato(0.9)], [30, () => meio(-1, 0.6)], [-150, () => copo()], [1090, () => prato()], [1260, () => copo()]].map(([x, f]) => g(x, 1056, 1, f())).join("")) + clarao(540, 960, 240, 0.4 + 0.2 * S(t * 2)));
  }, { tr: "funde" }),
  L(10, "Lc 22,20", "tomou também o cálice, dizendo:", (t, d) => {
    const u = ease((t - 0.3) / 0.7), c = zum(t, d, 1.06, 1.24, 540, 860);
    return ceia(t, c, { pose: [[0, "maos"], [0.4, "calice"]], cara: "feliz", olhar: 0, cima: [[0, -0.4], [1, 0.8]], fala: [[0, 0], [d - 0.6, 1]] }, devotos, { sobre: clarao(540, 940, 240 * u, 0.6) + g(540, lerp(1016, 965, u), 1.05, calice()) });
  }),
  L(11, "Lc 22,20", "“Este cálice é a nova aliança no meu sangue,", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zum(t, d, 1, 1.12, 540, 820);
    return penumbra(t, c, 0.55) + cam(c, clarao(540, 560, 1100 * (0.7 + 0.3 * u), 1) + raios(540, 520, 1500 * u, t, 36, 0.6) + doze(t, (n, i) => ({ ...adoram(n, i + 1), cara: n === "judas" ? "triste" : adoram(n, i + 1).cara, cima: n === "judas" ? -0.6 : 0.6 })) + santo(t, 540, 440, 320, 1) + J(540, 1200, 2.15, t, { pose: "eleva", cara: "feliz", fala: 1, olhar: 0 }) + toalha(1050, servida(t, 1050)) + g(540, 522, 1.4, calice()));
  }, { tr: "luz", som: [[0, "coro"]] }),
  L(11, "Lc 22,20", "que será derramado por vós.”", (t, d) => {
    const u = ease(t / d);
    return penumbra(t, [540, 740, 1.6], 0.5) + clarao(540, 700, 1100, 1) + raios(540, 680, 1500, t, 36, 0.5) + op(0.55 * u, g(540, 1010, 2.5, cruz(1, "#fff3cf", "#ffe9b0"))) + clarao(540, 700, 520, 0.8) + g(540, 850, lerp(3.2, 3.5, u), calice()) + maosDele(540, 850, 1.12, 20);
  }, { tr: "funde", silencio: 1.2 }),
  calado(3.8, (t, d) => {
    const l = ["bartolomeu", "filipe", "joao", "pedro", "tadeu", "simao"], c = [540, 820, 1.08], q = lerp(0.6, 4.3, ease(t / d)), px = -30 + q * 228, perto = (i) => Math.abs(i - q) < 0.5;
    return penumbra(t, c, 0.35) + cam(c, clarao(540, 900, 760, 0.7) + l.map((n, i) => ap(n, -30 + i * 228, 1220 + (i % 2) * 22, 2.05, t, { cara: perto(i) || i < q ? "reza" : "feliz", pose: perto(i) ? "calice" : i < q ? "peito" : "ora", olhar: i < q ? 0 : -0.7, inclina: i < q - 0.5 ? 6 : 0 })).join("") + calizSanto(t, px, 1010, 1.15) + toalha(1110, servida(t, 1110)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L(12, "1Cor 11,26", "Pois todas as vezes", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 640, 0.8) + P("homem", 470, 1240, 2.6, t, { pose: "escreve", cara: "feliz", olhar: [[0, 0.2], [0.6, 0.5]], cima: [[0, -0.7], [0.7, 0.4]], roupa: PAULO, mao: `<path d="M0 0 Q26 -40 64 -62 Q46 -20 6 6Z" fill="#fff"/>` }) + `<rect x="-900" y="1060" width="2900" height="52" fill="#8a5530"/><rect x="-900" y="1106" width="2900" height="700" fill="#6b4128"/>` + g(510, 1052, 1.2, `<path d="M-190 -14 H190 L214 16 H-214Z" fill="#f8ecc9"/><path d="M-150 -4 H${n1(-150 + 240 * cl(t / d))} M-156 6 H110" stroke="#7d5a38" stroke-width="5"/><rect x="-226" y="-22" width="34" height="44" rx="14" fill="#c9a062"/><rect x="192" y="-22" width="34" height="44" rx="14" fill="#c9a062"/>`) + g(870, 1050, 1.3, lamparina(t))) + feixe(540, -200, 540, 1200, 70, 330, 0.4 * ease(t / 0.8));
  }, { tr: "funde" }),
  L(12, "1Cor 11,26", "que comerdes este pão", (t, d) => missa(t, zum(t, d, 1.02, 1.1, 540, 800), [santo(t, 540, 575, 480), clarao(540, 575, 130, 0.9) + `<circle cx="540" cy="575" r="56" fill="#fffdf4" stroke="#e8c988" stroke-width="5"/><path d="M540 545 V605 M510 575 H570" stroke="#e8d3a0" stroke-width="7" stroke-linecap="round"/>`]), { tr: "luz", som: [[0.1, "coro"]] }),
  L(12, "1Cor 11,26", "e beberdes este cálice,", (t, d) => missa(t, zum(t, d, 1.14, 1.24, 540, 780), [santo(t, 540, 560, 480), g(540, 612, 1.05, calice())])),
  L(13, "1Cor 11,26", "anunciareis a morte do Senhor,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.1, 540, 820), xs = [-330, -150, 60, 230, 850, 1020, 1230, 1410];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 700, 1100, 1) + raios(540, 700, 1500, t, 30, 0.45 * u), 0.4) + cam(c, `<path d="M-900 1130 Q300 1090 540 960 Q780 1090 2100 1130 V2400 H-900Z" fill="#5a4a72"/>` + g(540, 990, 1.75, cruz(1, "#5a3b3a", "#4a2c30")) + clarao(540, 690, 440, 0.6) + multidao(t, xs, 1230, 1.75, ["homem2", "mulher", "menina", "idoso", "mulher2", "menino", "idosa", "homem"], (i) => ({ dir: xs[i] < 540 ? 1 : -1, pose: i % 2 ? "ora" : "peito", cara: i % 3 ? "feliz" : "reza", olhar: 0.6, cima: 0.8 })));
  }, { tr: "luz" }),
  L(13, "1Cor 11,26", "até que ele venha.", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [540, lerp(700, 760, u), 1.03], y = lerp(820, 960, u);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, y - 240, 1300, 1) + raios(540, y - 240, 1800, t, 38, 0.7) + cam(c, J(540, y, lerp(1.7, 2.1, u), t, { voa: 1, pose: "abre", cara: "feliz", olhar: 0, roupa: VESTE }) + nuvens(t, y + 40, 9, "#ffeab8") + nuvens(t + 2, y + 190, 9)) + faiscas(540, y - 260, t, 0.2, 26, 700);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
];
const comOCordeiro = (x, y, s, t) => P("homem", x, y, s, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6 }) + g(x + 8 * s, y - 84 * s, 0.6 * s, ovelha(t * 0.5, 1));
