// inclui: 8-pecas.js
const estrelaDoCeu = (r, cor = "#fff6d0") => `<path d="${vezes(10, (i) => { const a = -PI / 2 + (i * PI) / 5, q = i % 2 ? r * 0.44 : r; return `${i ? "L" : "M"}${n1(C(a) * q)} ${n1(S(a) * q)} `; })}Z" fill="${cor}"/>`;
const memorial = (cor = "#d8cdb8", s = 1) => g(0, 0, s, `<ellipse rx="130" ry="16" fill="#000" opacity=".16"/><path d="M-110 4 V-150 Q-110 -260 0 -260 Q110 -260 110 -150 V4Z" fill="${cor}"/><path d="M44 4 V-250 Q110 -226 110 -150 V4Z" fill="#000" opacity=".1"/><path d="M-56 4 V-120 Q-56 -176 0 -176 Q56 -176 56 -120 V4Z" fill="#000" opacity=".3"/><path d="M-128 4 H128 V22 H-128Z" fill="#b9ac94"/>`);
const coroa = (s = 1) => g(0, 0, s, `<path d="M-60 0 L-72 -76 L-34 -40 L0 -92 L34 -40 L72 -76 L60 0Z" fill="${OURO}"/><rect x="-62" y="-8" width="124" height="22" rx="8" fill="#d9a03a"/><circle cx="0" cy="-92" r="10" fill="#d9483c"/><circle cx="-72" cy="-76" r="8" fill="#6fa3d6"/><circle cx="72" cy="-76" r="8" fill="#6fa3d6"/>`);

const planos = [
  V(1, 48, "Os judeus lhe responderam:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return patio(c, t, "tarde") + cam(c, ch(1, 380, 1205, 2.35, t, { pose: [[0, "maos"], [0.4, "cruzados"]], cara: "bravo", fala: 1, olhar: 0.7 }) + ch(0, 130, 1190, 2.1, t, { olhar: 0.7 }) + ch(4, -120, 1200, 2.1, t, { olhar: 0.7 }) + J(820, 1195, 2.3, t, { dir: -1, pose: "maos", olhar: 0.6 }) + G(t, [["rute", 1100, 1190, 2, { cara: "surpresa" }], ["avo", 1320, 1200, 2, { cara: "triste" }]]));
  }, { tr: "desliza", musica: "tenso", som: [[0.3, "batida"]] }),
  V(1, 48, "“Não temos razão em dizer", (t, d) => portico([540, 760, 1.35], t, "tarde") + ch(1, 540, 1510, lerp(3.2, 3.4, t / d), t, { pose: "oferece", cara: "bravo", fala: 1, olhar: S(t * 4) * 0.7 }) + ch(0, -200, 1470, 2.8, t, { olhar: 0.7 }) + ch(4, 1290, 1470, 2.8, t, { dir: -1, olhar: 0.7 })),
  V(1, 48, "que és um samaritano e que estás possuído pelo demônio?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return patio(c, t, "tarde") + cam(c, ch(4, 20, 1180, 2, t, { pose: "aponta", cara: "bravo", olhar: 0.7 }) + ch(3, 1060, 1180, 2, t, { dir: -1, pose: "aponta", cara: "bravo", olhar: 0.7 }) + clarao(500, 800, 480, 0.8) + J(480, 1200, 2.4, t, { pose: "soltos", cara: "serio", olhar: 0.2 }) + cre("tia", 800, 1225, 2.1, t, { dir: 1, pose: "cobreMenino", cara: "triste", olhar: -0.4, cima: -0.4 }) + P("menino2", 870, 1268, 1.7, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + G(t, [["levita", -190, 1200, 2, { cara: "triste" }], ["avozinha", 1290, 1200, 2, { cara: "triste" }]]));
  }, { som: [[0.4, "batida"], [1.2, "sombra"]], pausa: 0.6 }),
  V(2, 49, "Jesus respondeu: “Eu não estou possuído pelo demônio;", (t, d) => patio([540, 750, 1.35], t, "ouro") + clarao(540, 740, 760, 0.8) + J(540, 1490, lerp(3.3, 3.45, t / d), t, { pose: "calmo", fala: [[0, 0], [0.8, 1]], cara: "feliz", olhar: [[0, 0.4], [d * 0.5, 0]] }), { tr: "funde", musica: "sereno" }),
  V(2, 49, "mas honro a meu Pai,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return patio(c, t, "ouro") + doAlto(t, 540, 0.95, 320, 380) + cam(c, baixo("jesus", 540, 1220, 2.5, t, { pose: "ora", cara: "reza", cima: 0.6 }) + G(t, [["avozinha", 110, 1210, 1.9, { pose: "ora", cara: "reza" }], ["levita", 970, 1210, 1.9, { pose: "ora", cara: "reza" }], ["menina", -100, 1250, 1.9, { pose: "ora", cara: "reza" }], ["ze", 1200, 1210, 1.9, { pose: "ora", cara: "reza" }]]));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(2, 49, "e vós me desonrastes.", (t, d) => {
    const c = zum(t, d, 1.05, 1.1);
    return portico(c, t, "tarde") + cam(c, J(290, 1200, 2.4, t, { pose: "maos", cara: "triste", fala: 1, olhar: 0.7 }) + ch(1, 680, 1200, 2.2, t, { dir: 1, pose: "cruzados", olhar: 0.4, cima: 0.4 }) + ch(3, 930, 1200, 2.2, t, { dir: -1, cara: "triste", pose: "queixo", cima: -0.6 }) + ch(4, 1190, 1200, 2.1, t, { dir: 1, pose: "nega" }) + G(t, [["rute", 20, 1200, 2, { cara: "triste" }]]));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V(3, 50, "Eu não busco a minha glória;", (t, d) => {
    const c = zum(t, d, 1.04, 1.14), u = ease((t - 0.2) / 0.6);
    return vila(c, t, "ouro") + cam(c, baixo("jesus", 430, 1225, 2.5, t, { pose: "estende", cara: "riso", olhar: 0.7, cima: -0.6, tomba: 6 }) + P("menina", 730, 1240, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.1 }) + `<path d="M690 1236 q14 -26 34 0 q16 -24 34 2" stroke="#a5642f" stroke-width="8" fill="none" stroke-linecap="round"/>` + G(t, [["idosa", 970, 1200, 2, { cara: "riso", pose: "aplaude" }], ["*pedro", 130, 1190, 2, { cara: "feliz" }], ["*tiago", -90, 1200, 2, {}], ["moco", 1200, 1200, 2, {}]]) + g(lerp(1100, 1180, u), 1290, 1.2, galinha(t, 1, { anda: 1 })));
  }, { tr: "funde", som: [[0.6, "risada"]] }),
  V(3, 50, "outro é que a buscará e fará justiça.", (t, d) => {
    const u = ease(t / (d * 0.7)), b = 12 * (1 - u) * C(t * 5);
    return ceu("madrugada") + op(u, ceu("ouro")) + doAlto(t, 540, 0.5 + 0.5 * u, 330, 420) + monte(1130, 40, 1, "#a98a6a") + `<path d="M-1300 1200 Q540 1150 2400 1200 V2400 H-1300Z" fill="#c9a85e"/>` + g(540, 1190, 1.65, balanca(b, `<circle cy="-34" r="30" fill="#fff6d0"/>`, `<circle cy="-34" r="30" fill="#fff6d0"/>`)) + vezes(9, (i) => g(-440 + i * 250, 1290, 1.3 * pop(t, 0.3 + i * 0.1, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V(4, 51, "Em verdade, em verdade vos digo:", (t, d) => {
    const c = chaves(t, [[0, 460, 790, 1.12], [d, 600, 790, 1.12]]);
    return patio(c, t, "ouro") + cam(c, plateia(t, 1040, 1075) + clarao(540, 820, 460, 0.7) + J(540, 1200, 2.5, t, { pose: [[0, "um"], [d * 0.55, "calmo"]], fala: 1, cara: "feliz", olhar: S(t * 2.4) * 0.5 }) + G(t, [["avozinha", 130, 1200, 2, {}], ["moco", 950, 1200, 2, {}], [1, 1190, 1210, 2, {}], ["rute", -90, 1210, 2, {}]]));
  }, { tr: "funde" }),
  V(4, 51, "se alguém guardar a minha palavra,", (t, d) => {
    const c = zum(t, d, 1.06, 1.2, 540, 850), u = 1 + 0.12 * S(t * 4);
    return casaDentro(c, t, { noite: true }) + multiplica("#4a4a86", 0.25) + cam(c, clarao(540, 940, 560 * u, 1) + P("menina", 540, 1230, 2.9, t, { pose: "abraco", cara: [[0, "feliz"], [0.8, "reza"]], cima: -0.4, olhar: 0.1 }) + clarao(560, 985, 170 * u, 1) + g(562, 985, 0.42, pergaminho(1, 0.3)) + g(860, 1230, 1.3, gato(t, 0, { dorme: 1 })) + g(220, 1240, 1.7, lamparina(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(4, 51, "jamais verá a morte.”", (t, d) => {
    const u = ease(t / (d * 0.7)), x = lerp(420, 620, t / d), c = [540, 790, 1.02];
    return vale(c, t) + op(u, colinas(c, t, "ouro")) + clarao(780, 460, 1100 * u, 0.95) + raios(780, 460, 1300 * u, t, 26, 0.4) + cam(c, vezes(9, (i) => g(-400 + i * 240, 1310 - (i % 2) * 60, 1.4 * pop(t, 0.2 + i * 0.1, 0.5), flor(t, i, ["#fff", "#ff9bb0", "#ffd35c"][i % 3]))) + J(x + 230, 1195, 2.2, t, { anda: "anda", olhar: -0.5, cara: "riso", pose: "leva2" }) + P("menina", x, 1235, 2.1, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.4 }) + cre("avozinha", x - 230, 1200, 1.95, t, { anda: "anda", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"], [0.8, "passaros"]], pausa: 0.8 }),
  V(5, 52, "Os judeus lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return portico(c, t, "ouro") + cam(c, ch(0, 330, 1205, 2.35, t, { pose: [[0, "maos"], [0.4, "um"]], fala: 1, cara: "bravo", olhar: 0.7 }) + ch(3, 90, 1190, 2.1, t, { olhar: 0.7 }) + ch(2, -150, 1200, 2.1, t, { olhar: 0.7 }) + J(810, 1195, 2.3, t, { dir: -1, pose: "maos", olhar: 0.6 }) + G(t, [["levita", 1100, 1195, 2, {}], ["menina2", 1300, 1250, 2, {}]]));
  }, { tr: "desliza", musica: "caminho", som: [[0.3, "batida"]] }),
  V(5, 52, "“Agora sabemos que estás possuído pelo demônio.", (t, d) => patio([540, 760, 1.35], t, "ouro") + ch(0, 420, 1510, lerp(3.2, 3.35, t / d), t, { pose: "ombros", cara: "bravo", fala: 1, olhar: 0.6 }) + G(t, [["avo", 900, 1470, 2.7, { pose: "nega", cara: "triste" }]]) + ch(4, -180, 1470, 2.8, t, { olhar: 0.7 }) + G(t, [["rute", 1330, 1470, 2.7, { cara: "triste" }]]), { som: [[0.4, "sombra"]] }),
  V(5, 52, "Abraão morreu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 860);
    return campo(c, t, "tarde") + cam(c, g(790, 1180, 2.6, arvore(t, 1)) + g(430, 1190, 1.7, memorial("#e0cfae")) + g(240, 1215, 1.2, flor(t, 1, "#fff")) + g(640, 1225, 1.3, flor(t, 2, "#ffd35c")) + g(-140, 1200, 2, arvore(t, 3)) + ch(4, 40, 1220, 1.9, t, { pose: "ora", cara: "reza" })) + folhas8(t);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(5, 52, "e os profetas também morreram,", (t, d) => {
    const c = [lerp(300, 820, t / d), 800, 1.05];
    return deserto12(c, t, "tarde") + cam(c, vezes(5, (i) => g(-120 + i * 330, 1170 + (i % 2) * 26, 1.25 + (i % 2) * 0.2, memorial(["#d8cdb8", "#cdbfa6", "#e0d2b2"][i % 3])) + g(20 + i * 330, 1230, 1.2, flor(t, i, i % 2 ? "#fff" : "#ff9bb0"))) + G(t, [["idoso", 540, 1240, 1.8, { pose: "ora", cara: "reza", dir: 1 }]]) + g(-120 + 990, 830, 1.4, pomba(t)));
  }, { som: [[0.3, "vento"]] }),
  V(5, 52, "e tu dizes: ‘Se alguém guardar a minha palavra,", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return patio(c, t, "ouro") + cam(c, ch(0, 300, 1205, 2.35, t, { pose: [[0, "aponta"], [d * 0.4, "abraco"]], fala: 1, cara: "serio", olhar: 0.7, tomba: S(t * 5) * 3 }) + J(760, 1200, 2.35, t, { dir: -1, pose: "maos", olhar: 0.6 }) + ch(3, 40, 1200, 2.1, t, { pose: "queixo", olhar: 0.7 }) + ch(1, -190, 1200, 2.1, t, { olhar: 0.7 }) + G(t, [["tia", 1040, 1200, 2, {}], ["menino2", 1230, 1250, 2, {}]]));
  }, { tr: "funde" }),
  V(5, 52, "jamais provará a morte.’", (t, d) => portico([540, 760, 1.35], t, "ouro") + ch(3, 330, 1500, 3.1, t, { pose: "coca", cara: "surpresa", olhar: 0.7 }) + ch(4, 790, 1500, 3.1, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", fala: 1, olhar: 0.7 }) + G(t, [["levita", -230, 1470, 2.8, {}], ["avozinha", 1320, 1470, 2.8, { cara: "feliz" }]]) + pergunta(560, 420, 170, t, 0.3), { som: [[0.3, "sombra"]] }),
  V(6, 53, "Por acaso és maior do que nosso pai Abraão,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.8);
    return patio(c, t, "tarde") + cam(c, ch(1, 190, 1205, 2.2, t, { pose: [[0, "maos"], [0.5, "um"]], fala: 1, cara: "serio", olhar: 0.7, cima: 0.3 }) + J(510, 1205, 2.1, t, { dir: -1, pose: "maos", olhar: 0.5 }) + op(0.85 * u, clarao(860, 760, 420, 0.8) + abraao(880, 1190, 2.7, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.4 })) + ch(3, -90, 1200, 2.1, t, { olhar: 0.7 }) + ch(0, 1220, 1210, 2, t, { dir: -1, olhar: 0.7, cima: 0.4 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V(6, 53, "que morreu?", (t, d) => patio([540, 760, 1.35], t, "tarde") + ch(1, 540, 1510, lerp(3.3, 3.45, t / d), t, { pose: "oferece", cara: "surpresa", fala: 1, olhar: 0.4, inclina: 6 * S(t * 2) }) + ch(3, -190, 1470, 2.8, t, { olhar: 0.7 }) + ch(2, 1290, 1470, 2.8, t, { dir: -1, olhar: 0.7 })),
  V(6, 53, "E do que os profetas, que também morreram?", (t, d) => {
    const c = chaves(t, [[0, 360, 790, 1.04], [d, 720, 790, 1.04]]), q = [["moises", 0, { tunica: "#e2cfa8", manto: "#7a5a8a" }], ["idoso", 280, { tunica: "#d8c29a", manto: "#8a4f3a" }], ["moises", 560, { tunica: "#efe0bc", manto: "#4f7a5a", pele: 2 }], ["idoso", 840, { tunica: "#cdbf9a", manto: "#3f5f8a", pele: 2 }], ["moises", 1120, { tunica: "#e6d3a2", manto: "#a5642f", pele: 0 }], ["idoso", -270, { tunica: "#e6d3a2", manto: "#5f6b45" }], ["idoso", 1390, { tunica: "#e6d3a2", manto: "#7a3f5a" }]];
    return deserto12(c, t, "madrugada") + clarao(540, 700, 900, 0.5) + cam(c, q.map(([n, x, r], i) => g(0, 0, 1, P(n, x, 1200 + (i % 2) * 20, 2.1, t, { pose: ["mostra", "ergue", "um", "ora", "mostra", "um", "ora"][i], mao: i % 4 === 0 ? g(0, 0, 0.8, rolinho(1, 80)) : "", cara: i % 2 ? "feliz" : "serio", cima: 0.4, k: i, roupa: r }))).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(6, 53, "Quem pretendes ser?”", (t, d) => {
    const u = ease(t / (d * 0.8));
    return patio([540, 740, 1.35], t, "tarde") + J(540, 1480, lerp(2.9, 3.4, u), t, { pose: "maos", cara: "feliz", olhar: 0 }) + [[-60, 1400, 0], [250, 1540, 4], [830, 1540, 1], [1140, 1400, 3], [-330, 1480, 2], [1420, 1480, 0]].map(([x, y, q], i) => ch(q, x, y + 130, 2.4, t, { dir: x < 540 ? 1 : -1, cara: "serio", olhar: 0.8, cima: 0.3 })).join("");
  }, { tr: "funde", som: [[0.3, "sombra"]], pausa: 0.9 }),
  V(7, 54, "Jesus respondeu: “Se eu glorifico a mim mesmo,", (t, d) => {
    const c = zum(t, d, 1.05, 1.13), u = ease((t - 1) / 0.6);
    return patio(c, t, "ouro") + cam(c, clarao(500, 800, 520, 0.7) + J(500, 1200, 2.5, t, { pose: [[0, "maos"], [1, "nega"]], fala: [[0, 0], [0.7, 1]], cara: "feliz", olhar: 0.4 }) + G(t, [["moco", 930, 1205, 2.1, { dir: -1, pose: "oferece", mao: g(4, 0, 0.62, coroa()), cara: "riso" }], ["ze", 1170, 1205, 2, {}], ["rute", 130, 1200, 2, {}], [3, -100, 1205, 2, {}]]));
  }, { tr: "funde", musica: "sereno" }),
  V(7, 54, "a minha glória não é nada.", (t, d) => {
    const u = t / d;
    return colinas([540, 790, 1.05], t, "dia") + vezes(7, (i) => { const q = 0.5 + i * 0.25, x = 540 + (i % 2 ? 1 : -1) * (90 + i * 85) + S(t * 2 + i) * 24, y = 1000 - i * 60 - t * 110; return t < q ? g(x, y, 0.8 + (i % 3) * 0.4, `<circle r="90" fill="#bfe3ff" opacity=".35"/><circle r="90" fill="none" stroke="#fff" stroke-width="7"/><path d="M-54 -40 Q-28 -70 10 -72" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`) : t < q + 0.25 ? estouro(x, y, t, q, 110) : ""; }) + P("menino", 270, 1240, 2.2, t, { pose: "ergue", cara: [[0, "riso"], [d * 0.7, "surpresa"]], cima: 0.8, olhar: 0.4 }) + P("menina2", 830, 1245, 2.2, t, { dir: -1, pose: [[0, "ergue"], [d * 0.6, "ombros"]], cara: [[0, "riso"], [d * 0.6, "surpresa"]], cima: 0.7 }) + g(-150, 1230, 1.5, ovelha(t)) + g(1260, 1230, 1.5, ovelha(t, 1));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  V(7, 54, "Quem me glorifica é meu Pai,", (t, d) => {
    const c = zum(t, d, 1.05, 1.13), u = ease(t / 0.9);
    return colinas(c, t, "ouro") + doAlto(t, 540, u, 340, 460) + cam(c, clarao(540, 850, 620 * u, 0.9) + J(540, 1205, 2.5, t, { pose: "abre", cara: "feliz", cima: 0.7 })) + bando(180 + t * 60, 520, t, 4, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  V(7, 54, "de quem vós dizeis que é o vosso Deus.", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.06], [d, 660, 790, 1.06]]);
    return sinagoga(c, t) + cam(c, [[0, 60], [1, 330], [3, 610], [4, 880], [2, 1150], [0, -190], [3, 1390]].map(([q, x], i) => ch(q, x, 1200 + (i % 2) * 22, 2.15, t, { dir: 1, pose: i % 2 ? "ora" : "peito", cara: "reza", inclina: S(t * 3 + i) * 5, k: i * 2 })).join(""));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V(8, 55, "E, no entanto, vós não o conheceis;", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return patio(c, t, "ouro") + cam(c, clarao(800, 780, 560, 0.7) + J(800, 1200, 2.4, t, { dir: -1, pose: "calmo", fala: 1, cara: "triste", olhar: 0.6 }) + `<rect x="150" y="330" width="230" height="880" fill="#d9cfe6" opacity=".55"/>${vezes(5, (i) => `<path d="M${180 + i * 44} 330 Q${n1(180 + i * 44 + S(t * 2 + i) * 14)} 760 ${180 + i * 44} 1210" stroke="#fff" stroke-width="7" fill="none" opacity=".7"/>`)}` + ch(1, 20, 1200, 2.2, t, { pose: "procura", olhar: 0.7 }) + ch(4, -200, 1200, 2.1, t, { pose: "queixo", olhar: 0.7 }) + G(t, [["levita", 1110, 1200, 2, {}], ["rute", 1320, 1200, 2, {}]]));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  V(8, 55, "mas eu o conheço.", (t, d) => ceu("ouro") + doAlto(t, 540, 1, 330, 420) + monte(1130, 24, 1, "#c9b86a") + J(540, 1490, lerp(3.2, 3.35, t / d), t, { pose: "peito", fala: [[0, 1], [d * 0.7, 0]], cara: "feliz", cima: [[0, 0], [d * 0.4, 0.8]], olhar: 0.1 }), { tr: "luz", som: [[0.2, "coro"]] }),
  V(8, 55, "Se eu dissesse que não o conheço,", (t, d) => patio([540, 750, 1.35], t, "ouro") + clarao(540, 740, 700, 0.6) + J(480, 1490, lerp(3.1, 3.2, t / d), t, { pose: "nega", fala: 1, cara: "serio", olhar: 0.5 }) + ch(3, 1010, 1470, 2.8, t, { dir: -1, olhar: 0.7 }) + ch(0, -260, 1470, 2.7, t, { olhar: 0.7 }) + ch(1, 1400, 1470, 2.7, t, { dir: -1, olhar: 0.7 }), { tr: "funde" }),
  V(8, 55, "seria mentiroso como vós.", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 660, 790, 1.08]]);
    return portico(c, t, "ouro") + cam(c, [[4, 60], [1, 340], [3, 620], [0, 900], [2, 1170], [1, -190]].map(([q, x], i) => ch(q, x, 1200 + (i % 2) * 20, 2.2, t, { dir: i % 2 ? -1 : 1, cara: i === 2 ? "triste" : "surpresa", pose: ["peito", "boca", "queixo", "maos", "peito", "maos"][i], olhar: t > 0.7 ? 0 : 0.6, cima: t > 0.5 + i * 0.14 ? -0.7 : 0 })).join(""));
  }, { som: [[0.4, "batida"]] }),
  V(8, 55, "Mas eu o conheço e guardo a sua palavra.", (t, d) => {
    const c = zum(t, d, 1.03, 1.14);
    return campo(c, t, "madrugada", { cidade: [860, 880, 0.45] }) + doAlto(t, 540, 0.8, 330, 340) + cam(c, clarao(540, 960, 380, 0.8) + J(540, 1205, 2.5, t, { pose: "abraco", cara: [[0, "feliz"], [d * 0.5, "reza"]], cima: 0.4 }) + clarao(566, 965, 150 + 20 * S(t * 4), 1) + g(566, 965, 0.4, pergaminho(1, 0.3)) + g(80, 1165, 1.7, oliveira(t, 1, OLIVA.madrugada)) + g(1070, 1165, 1.7, oliveira(t, 2, OLIVA.madrugada)));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "vento"], [1, "coro"]] }),
  V(9, 56, "Abraão, vosso pai, desejou ardentemente", (t, d) => {
    const c = [540, lerp(830, 760, ease(t / d)), 1.05];
    return acampamento(c, t, "noite", { x: 930, s: 1.2 }) + cam(c, clarao(420, 900, 460, 0.7) + g(150, 1250, 1.5, lamparina(t)) + abraao(420, 1205, 2.4, t, { pose: [[0, "peito"], [d * 0.45, "ergue"]], cara: "feliz", cima: 0.9, olhar: 0.3 })) + vezes(18, (i) => g(540 + (sem(i) - 0.5) * 1950, 210 + sem(i + 9) * 420, (0.8 + sem(i + 2)) * (1 + 0.25 * S(t * 4 + i)), estrelaDoCeu(17)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(9, 56, "ver o meu dia;", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.05];
    return acampamento(c, t, "noite", { x: 930, s: 1.2 }) + op(u, acampamento(c, t, "madrugada", { x: 930, s: 1.2 })) + sol(640, lerp(1080, 780, u), 90, t) + cam(c, `<path d="M-1300 1060 Q400 1000 2400 1070 V2400 H-1300Z" fill="#c99a86" opacity="${n1(u)}"/>` + abraao(330, 1210, 2.4, t, { pose: "cobre2", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + P("idosa", 90, 1210, 2, t, { cara: "surpresa", olhar: 0.7 }) + g(930, 1130, 1.2, tenda(t, "#a8553a")));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V(9, 56, "viu-o e ficou cheio de alegria.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), p = Math.abs(S(t * 6)) * 80;
    return acampamento(c, t, "ouro", { x: 1010, s: 1.1 }) + clarao(540, 480, 1000, 0.9) + raios(540, 480, 1200, t, 26, 0.45) + cam(c, abraao(540, 1210 - p, 2.5, t, { dir: S(t * 3) > 0 ? 1 : -1, pose: "alegria", cara: "riso", cima: 0.4 }) + P("idosa", 230, 1210 - Math.abs(S(t * 6 + 1)) * 30, 2, t, { pose: "aplaude", cara: "riso", olhar: 0.6 }) + P("menino", 830, 1245 - Math.abs(S(t * 7)) * 70, 2, t, { dir: -1, pose: "alegria", cara: "riso", roupa: { tunica: "#e2b04a", manto: "#b8552f", pele: 1 } }) + g(0, 1230 - Math.abs(S(t * 7 + 2)) * 50, 1.5, ovelha(t * 2)) + g(1130, 1240 - Math.abs(S(t * 8)) * 60, 1.4, vira(cabra(t, 0, {})))) + petalas(t, 16);
  }, { som: [[0.2, "risada"], [0.9, "risada"]], pausa: 0.7 }),
  V(10, 57, "Os judeus lhe disseram então:", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return portico(c, t) + cam(c, ch(2, 310, 1205, 2.35, t, { pose: [[0, "queixo"], [0.5, "oferece"]], cara: "surpresa", fala: 1, olhar: 0.7 }) + ch(3, 60, 1190, 2.1, t, { olhar: 0.7, pose: "conta" }) + ch(1, -180, 1200, 2.1, t, { olhar: 0.7 }) + J(800, 1195, 2.3, t, { dir: -1, pose: "maos", olhar: 0.6 }) + G(t, [["ze", 1090, 1195, 2, {}], ["avozinha", 1300, 1200, 2, {}]]));
  }, { tr: "desliza", musica: "caminho", som: [[0.3, "passos"]] }),
  V(10, 57, "“Ainda não tens cinquenta anos,", (t, d) => patio([540, 760, 1.35], t) + ch(3, 320, 1505, 3.1, t, { pose: "conta", cara: "surpresa", fala: 1, olhar: S(t * 5) * 0.6, cima: -0.5 }) + ch(2, 850, 1480, 2.8, t, { dir: 1, pose: "mostra5", cara: "serio", olhar: 0.7 }) + ch(4, -190, 1470, 2.7, t, { pose: "conta", cima: -0.4 }) + P("menino2", 1330, 1500, 2.7, t, { dir: -1, pose: "conta", cara: "surpresa", cima: -0.4 }), { som: [[0.3, "batida"], [0.8, "batida"], [1.3, "batida"]] }),
  V(10, 57, "e viste Abraão?”", (t, d) => {
    const c = zum(t, d, 1.06, 1.16);
    return patio(c, t) + cam(c, [[2, 150, "ombros"], [1, 900, "ombros"], [0, -100, "coca"], [4, 1150, "coca"]].map(([q, x, p], i) => ch(q, x, 1200, 2.2, t, { dir: x < 540 ? 1 : -1, pose: p, cara: "surpresa", fala: i === 0 ? 1 : 0, olhar: 0.7, tomba: 6 * S(cl(t / 0.8) * PI) })).join("") + J(540, 1205, 2.4, t, { pose: "maos", cara: "feliz", olhar: [[0, -0.5], [d * 0.6, 0]] }) + pergunta(240, 440, 150, t, 0.3) + pergunta(850, 440, 150, t, 0.6));
  }, { som: [[0.3, "sombra"]], pausa: 0.7 }),
  V(11, 58, "Jesus lhes respondeu:", (t, d) => patio([540, 740, 1.35], t, "ouro") + clarao(540, 740, 800, 0.8) + J(540, 1480, lerp(3, 3.2, t / d), t, { pose: "maos", cara: "feliz", olhar: [[0, 0.4], [0.7, 0]], fala: [[0, 0], [0.7, 1]] }), { tr: "funde", musica: "sereno" }),
  V(11, 58, "“Em verdade, em verdade vos digo:", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.02, 1.14, u)];
    return patio(c, t, "ouro") + op(0.5 * u, ret("#241a3a")) + cam(c, clarao(540, 780, 560, 1) + J(540, 1200, 2.5, t, { pose: [[0, "um"], [d * 0.5, "peito"]], fala: 1, cara: "feliz", olhar: 0 }) + G(t, [["levita", 130, 1200, 2, { cara: "surpresa" }], [3, 950, 1200, 2, { cara: "surpresa" }], ["rute", -100, 1210, 2, { cara: "surpresa" }], [2, 1190, 1210, 2, { cara: "surpresa" }]]));
  }),
  V(11, 58, "antes que Abraão nascesse,", (t, d) => {
    const u = cl(t / d), z = 1 + u * 1.6;
    return ret("#0b0d26") + `<g transform="translate(540 760) scale(${n1(z * 100) / 100}) translate(-540 -760)">${estrelas(t, 150, 1900)}</g>` + vezes(5, (i) => { const v = (u * 1.5 - i * 0.24) / 0.62; if (v <= 0 || v >= 1) return ""; const s = 0.15 + v * v * 2.4, o = S(v * PI); return op(o, g(540 + (i % 2 ? 1 : -1) * 520 * v * v, 760 + 300 * v, s, clarao(0, -60, 260, 0.7) + [memorial("#c9bfae", 0.7), tenda(t, "#a8553a"), abraao(0, 20, 1.3, t, { cara: "feliz" }), tenda(t, "#7a6a4a"), mundo(120, t)][i])); }) + clarao(540, 760, 300 + 700 * u, 0.95) + raios(540, 760, 500 + 900 * u, t, 24, 0.4) + op(ease((t - 1.1) / 0.5), `<circle cx="540" cy="760" r="${n1(30 + 60 * u)}" fill="#fffbe8"/>`);
  }, { tr: "luz", som: [[0.2, "vento"], [0.9, "sombra"]], pausa: 0.5 }),
  V(12, 58, "eu sou.”", (t, d) => {
    const u = ease(t / 0.8);
    return ceu("ouro") + clarao(540, 700, 1700, 1) + raios(540, 700, 1900, t, 36, 0.65) + g(200, 1220, 1.25 * u, sarca(t)) + g(-240, 1220, 1.1 * u, sarca(t + 1)) + g(880, 1220, 1.25 * u, sarca(t + 2)) + g(1320, 1220, 1.1 * u, sarca(t + 3)) + clarao(540, 760, 760, 1) + J(540, 1250, lerp(2.9, 3.05, t / d), t, { pose: "abre", cara: "feliz", olhar: 0 }) + vezes(10, (i) => { const v = (t * 0.5 + i / 10) % 1; return `<circle cx="540" cy="700" r="${n1(120 + 1100 * v)}" fill="none" stroke="#fff" stroke-width="6" opacity="${n1(0.25 * (1 - v) * (i % 3 ? 0 : 1))}"/>`; });
  }, { tr: "luz", musica: "gloria", som: [[0.1, "trovao"], [0.4, "coro"]], pausa: 1.3 }),
  V(13, 59, "Então os judeus pegaram em pedras para lhe atirar.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), q = (i) => ease((t - 0.3 - i * 0.25) / 0.45);
    return patio(c, t, "tarde") + multiplica("#7a5a7a", 0.2) + cam(c, pedrasNoChao([[430, 1260, 1, 0], [660, 1275, 0.9, 30], [-40, 1270, 1, 10], [1130, 1270, 0.9, 0]]) + [[4, 210], [1, 520], [3, 830], [0, -100], [2, 1140]].map(([k, x], i) => ch(k, x, 1200 - (i % 2) * 16, 2.2, t, { dir: 1, pose: q(i) > 0.5 ? "segura" : "estende", tomba: 26 * S(q(i) * PI), mao: q(i) > 0.5 ? pedrinha(0.85) : "", cara: i === 2 ? "surpresa" : "bravo", olhar: 0.7, cima: q(i) < 0.6 ? -0.8 : 0 })).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "batida"], [1, "batida"]] }),
  V(13, 59, "Mas Jesus se escondeu", (t, d) => {
    const x = lerp(260, 1000, ease(t / d)), c = [540, 790, 1.05];
    return portico(c, t, "tarde") + cam(c, clarao(x, 860, 360, 0.7) + J(x, 1180, 2, t, { anda: "anda", cara: "serio", olhar: 0.6 }) + coluna(640, 1210, 1010, 170, PAL.tarde) + coluna(1090, 1210, 1010, 170, PAL.tarde) + coluna(160, 1210, 1010, 170, PAL.tarde) + ch(1, 380, 1290, 2.1, t, { dir: S(t * 4) > 0 ? 1 : -1, pose: "procura", cara: "surpresa", olhar: 0.7 }) + ch(4, -120, 1280, 2.1, t, { dir: S(t * 3 + 1) > 0 ? 1 : -1, pose: "procura", cara: "surpresa", olhar: 0.7 }) + cre("avozinha", 830, 1370, 1.6, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.4 }) + ch(3, 1290, 1290, 2.1, t, { dir: -1, pose: "coca", cara: "surpresa" }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(13, 59, "e saiu do Templo.", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.08, 1, u)], x = lerp(520, 640, u);
    return porta(c, t, "ouro", { dentro: "#fff3cf" }) + clarao(860, 420, 700, 0.8) + cam(c, pedrasNoChao([[180, 1270, 1, 0], [310, 1300, 0.8, 30], [60, 1310, 0.9, 10]]) + g(180, 1250, 1.2, pomba(t, 1)) + clarao(x, 900, 420, 0.8) + J(x, lerp(1160, 1240, u), lerp(1.5, 2.1, u), t, { anda: "anda", cara: "feliz", olhar: 0.4 }) + ap("pedro", x - 260, 1200, 1.7, t, { anda: "anda", olhar: 0.6 }) + ap("joao", x + 240, 1190, 1.65, t, { anda: "anda", olhar: -0.3 })) + bando(200 + 300 * u, 400, t, 5, "#fff");
  }, { tr: "funde", musica: "sereno", som: [[0.3, "passos"], [0.8, "passaros"]], pausa: 1 }),
];
POSES.cobre2 = (t) => ({ d: [70, -238 + S(t * 3) * 3], e: [-50, -90], frente: 1 });
POSES.cobreMenino = (t) => ({ d: [66, -108 + S(t * 3) * 2], e: [10, -100 + S(t * 3) * 2], frente: 1 });
POSES.leva2 = (t) => ({ d: [66, -96 + S(t * 4) * 4], e: [-104, -96 + S(t * 4) * 4] });
POSES.mostra5 = (t) => ({ d: [100, -230 + S(t * 6) * 6], e: [-60, -84], frente: 1 });
function folhas8(t) { return vezes(9, (i) => { const x = ((sem(i) * 2200 + t * 160) % 2200) - 560, y = 420 + ((sem(i + 4) * 900 + t * 130) % 900); return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="16" ry="8" fill="${i % 2 ? "#c98a3f" : "#a3a04a"}" transform="rotate(${n1(t * 120 + i * 50)} ${n1(x)} ${n1(y)})"/>`; }); }
