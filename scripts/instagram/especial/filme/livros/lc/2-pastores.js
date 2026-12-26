// inclui: 2-pecas.js
const anjo2 = (x, y, s, t, o = {}) => P("anjo", x, y, s, t, { voa: 1, cara: "riso", ...o });
const coroDeAnjos = (t, u = 1) => [[540, 420, 1.35], [250, 480, 1.2], [830, 480, 1.2], [-20, 430, 1.15], [1100, 430, 1.15], [390, 690, 1.45], [700, 690, 1.45], [90, 700, 1.35], [990, 700, 1.35], [-240, 640, 1.3], [1320, 640, 1.3]].map(([x, y, s], i) => { const p = pop(t, 0.1 + i * 0.09, 0.5) * u; return p > 0 ? anjo2(x + S(t * 1.6 + i) * 14, y + S(t * 2.2 + i * 1.7) * 16, s * p, t, { dir: x > 540 ? -1 : 1, pose: ["ergue", "ora", "abre", "alegria"][i % 4], fala: i % 2 ? 1 : 0, cima: 0.3, k: i * 2 }) : ""; }).join("");
const grupo = (t, y, s, a = {}, b = {}, z = {}) => P("pastor", 200, y, s, t, { olhar: 0.5, cima: 0.8, ...a }) + pastorB(890, y, s, t, { dir: -1, olhar: 0.5, cima: 0.8, ...b }) + zagal(540, y + 24, s, t, { cima: 0.9, ...z });

const planos = [
  L2("a", 8, "Naquela mesma região havia uns pastores", (t, d) => {
    const c = [540, 780, lerp(1, 1.09, ease(t / d))];
    return campoL(c, t) + cam(c, g(540, 1240, 0.95, fogueira2(t)) + P("pastor", 250, 1235, 2, t, { pose: "leva7", cara: "feliz", olhar: 0.6 }) + pastorB(790, 1235, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + zagal(965, 1245, 1.9, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }) + [[60, 0], [-120, 3], [-300, 5], [1210, 2], [1390, 4]].map(([x, k]) => g(x, 1230 + (k % 3) * 12, 1.3, ovelha(t, k))).join(""));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L2("a", 8, "que vigiavam e se revezavam nas vigílias da noite", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.7) / 0.6), r = Math.floor(t * 1.3) % 3;
    return campoL(c, t, "noite", { bx: 250 }) + cam(c, pastorB(330, 1245, 2.25, t, { pose: [[0, "ergue7"], [0.8, "estende"]], mao: u < 0.5 ? g(0, 20, 0.8, lanterna(t)) : "", cara: [[0, "reza"], [0.5, "feliz"]], olhar: 0.7, inclina: S(t * 1.6) * 5 }) + P("pastor", 720, 1245, 2.3, t, { dir: -1, pose: [[0, "abre"], [0.9, "ergue7"]], mao: u >= 0.5 ? g(0, 20, 0.8, lanterna(t)) : "", cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7 }) + g(60, 1240, 1.35, ovelha(t)) + g(1010, 1240, 1.35, ovelha(t, 3)) + vezes(3, (i) => op(i <= r && t < 1 ? 1 : 0, `<text x="${390 + i * 46}" y="${660 - i * 52}" font-family="Literata" font-weight="700" font-size="${50 + i * 14}" fill="#fff">z</text>`)));
  }, { tr: "funde", som: [[0.3, "vento"], [1, "passos"]] }),
  L2("a", 8, "para guardar o seu rebanho.", (t, d) => {
    const c = vai(t, d, 480, 600, 1.04);
    return campoL(c, t) + cam(c, vezes(9, (i) => g(-260 + i * 190, 1140 + (i % 3) * 46, 1.15 + (i % 3) * 0.1, ovelha(t, i))) + zagal(560, 1270, 2.3, t, { pose: "carrega", cara: "riso", cima: -0.4 }) + g(570, 1095, 0.95, ovelha(t, 7)));
  }, { som: [[0.3, "risada"]] }),
  L2("a", 9, "Eis que um anjo do Senhor se apresentou diante deles,", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, ease(t / d))], u = sai(t / 0.9);
    return campoL(c, t) + clarao(540, 560, 800 * u, 1) + raios(540, 560, 900 * u, t, 26, 0.5) + cam(c, anjo2(540, lerp(420, 860, u), 2 * pop(t, 0.05, 0.7), t, { pose: "abre" }) + grupo(t, 1245, 1.9, { pose: [[0, "leva7"], [0.4, "abre"]], cara: "surpresa" }, { pose: [[0, "maos"], [0.5, "alegria"]], cara: "surpresa" }, { pose: [[0, "maos"], [0.4, "bocaL"]], cara: "surpresa" }) + g(-40, 1240, 1.3, ovelha(t * 3)) + g(1130, 1240, 1.3, ovelha(t * 3, 2)));
  }, { musica: "gloria", tr: "luz", som: [[0.1, "coro"], [0.3, "estouro"]] }),
  L2("a", 9, "e uma luz divina os envolveu com o seu brilho,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1.2);
    return campoL(c, t, u > 0.4 ? "luz" : "noite") + ceuDoPai(t, u) + clarao(540, 760, 1100 * u, 1) + cam(c, grupo(t, 1245, 2.15, { pose: "abre", cara: "surpresa" }, { pose: "cobre", cara: "surpresa" }, { pose: "alegria", cara: "surpresa" }) + g(-60, 1240, 1.35, ovelha(t)) + g(1150, 1240, 1.35, ovelha(t, 2))) + ret("#fff6d8", 0.5 * S(cl(t / 0.8) * PI));
  }, { som: [[0.2, "coro"]] }),
  L2("a", 9, "e eles tiveram grande temor.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), q = (k) => S(t * 34 + k) * 4;
    return campoL(c, t, "luz") + ceuDoPai(t, 0.7) + cam(c, P("pastor", 250 + q(0), 1245, 2.3, t, { ajoelha: 1, pose: "cobre", cara: "surpresa", olhar: 0.2, cima: 0.5 }) + pastorB(860 + q(2), 1245, 2.3, t, { dir: -1, ajoelha: 1, pose: "cobre", cara: "surpresa", olhar: 0.2, cima: 0.5 }) + zagal(560 + q(4), 1262, 2.2, t, { pose: "bocaL", cara: "surpresa", cima: 0.7 }) + g(-30, 1200 + 40, 1.4, ovelha(t * 4), 180 * ease((t - 0.3) / 0.3)) + g(1110, 1240, 1.35, ovelha(t * 3, 2)));
  }, { som: [[0.2, "batida"], [0.6, "batida"]] }),
  L2("a", 10, "Mas o anjo lhes disse: “Não temais,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 760);
    return ret("#5f7fc8") + ceuDoPai(t, 0.8) + clarao(540, 700, 900, 0.9) + cam(c, nuvens6(t, 1230) + P("anjo", 540, 1440, 3, t, { pose: [[0, "abre"], [0.7, "estende"]], cara: "riso", fala: 1, cima: -0.4, voa: 1 }) + nuvens6(t + 4, 1360, 9, "#fff"));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L2("a", 10, "porque eis que venho vos anunciar uma grande alegria,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return campoL(c, t, "luz", { bx: 540 }) + clarao(540, 560, 800, 1) + raios(540, 560, 800, t, 24, 0.4) + cam(c, anjo2(540, 850, 1.85, t, { pose: "alegria", fala: 1 }) + grupo(t, 1245, 1.9, { pose: [[0, "cobre"], [0.8, "maos"]], cara: [[0, "surpresa"], [1, "riso"]] }, { pose: [[0, "cobre"], [1, "peito"]], cara: [[0, "surpresa"], [1.2, "riso"]] }, { pose: [[0, "bocaL"], [0.9, "alegria"]], cara: [[0, "surpresa"], [0.9, "riso"]] }) + g(-60, 1240, 1.3, ovelha(t)) + g(1150, 1240, 1.3, ovelha(t, 2)));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  L2("a", 10, "que o será para todo o povo:", (t, d) => ret("#e8a24a") + clarao(540, 780, 1100, 1) + raios(540, 780, 1200, t, 30, 0.35) + mundo2(540, 850, 330, t, { giro: 12, pose: "alegria" }), { tr: "funde", som: [[0.3, "risada"], [0.7, "coro"]] }),
  L2("a", 11, "hoje vos nasceu, na cidade de Davi,", (t, d) => {
    const c = [540, 780, lerp(1, 1.18, ease(t / d))];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 160, 1000) + cam(c, estrelaBelem(540, 470, 1.15, t) + cidadezinha(540, 1010, 1.5, "noite", 0.9, 3) + `<path d="M-1200 1000 Q500 960 2300 1010 V2400 H-1200Z" fill="#33405f"/>` + clarao(540, 1130, 330, 0.95) + `<path d="M430 1190 V1080 L540 1010 L650 1080 V1190Z" fill="#ffe9b0"/><path d="M400 1090 L540 986 L680 1090 L664 1104 L540 1014 L416 1104Z" fill="#a9793f"/>`) + bando(150 + 300 * t / d, 640, t, 3, "#dfe6ff");
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L2("a", 11, "o Salvador, que é o Cristo Senhor.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return ret("#c98a3a") + clarao(540, 840, 1200, 1) + raios(540, 840, 1300, t, 34, 0.5) + cam(c, [-1, 1].map((l) => gabR(540 + l * 390, 1240, 1.9, t, { dir: -l, ajoelha: 1, pose: "ora", cara: "reza", k: l + 3 })).join("") + clarao(540, 960, 380, 1) + g(540, 1090, 2.3, cocho2(t)));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "risada"]] }),
  L2("a", 12, "E este é o sinal pelo qual o reconhecereis:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return campoL(c, t, "luz", { bx: 860 }) + clarao(300, 640, 700, 0.9) + cam(c, anjo2(290, 900, 2, t, { pose: "aponta7", fala: 1, olhar: 0.8 }) + pastorB(600, 1245, 2, t, { pose: "queixo", cara: "surpresa", olhar: [[0, -0.6], [0.8, 0.5]], cima: 0.4 }) + zagal(780, 1262, 2, t, { pose: [[0, "maos"], [0.8, "apontaAlto"]], cara: "riso", olhar: [[0, -0.6], [0.8, 0.5]], cima: 0.4 }) + P("pastor", 960, 1245, 2, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7, cima: 0.5 }) + g(-160, 1240, 1.3, ovelha(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L2("a", 12, "achareis um menino envolto em faixas", (t, d) => {
    const s = 1 + 0.06 * t / d;
    return ret("#3a2c5c") + estrelas(t, 70, 1900) + clarao(540, 760, 900, 1) + raios(540, 760, 900, t, 24, 0.35) + g(540, 800 + S(t * 2) * 10, 5.4 * s, nenem(t, { santo: 1, acordado: 1 }), -4);
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  L2("a", 12, "e deitado numa manjedoura.”", (t, d) => {
    const c = [540, lerp(880, 800, ease(t / d)), lerp(1.4, 1.05, ease(t / d))];
    return estabulo(c, t) + clarao(540, 960, 700, 1) + cam(c, g(230, 1200, 1.7, burrico(t)) + g(880, 1210, 1.5, ovelha(t)) + g(540, 1160, 2.1, cocho2(t)));
  }, { som: [[0.3, "vento"]] }),
  L2("a", 13, "De repente, apareceu com o anjo uma grande multidão", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))];
    return campoL(c, t, "luz") + ceuDoPai(t, 1) + clarao(540, 560, 1100, 1) + cam(c, coroDeAnjos(t) + grupo(t, 1250, 1.75, { pose: "abre", cara: "surpresa" }, { pose: "alegria", cara: "surpresa" }, { pose: "alegria", cara: "riso" }));
  }, { tr: "luz", som: [[0.1, "coro"], [0.3, "estouro"], [0.6, "estouro"]] }),
  L2("a", 13, "do exército celeste,", (t, d) => {
    const c = vai(t, d, 470, 610, 1.04);
    return ret("#5f7fc8") + ceuDoPai(t, 1) + cam(c, nuvens6(t, 1180) + [[540, 1210, 2.2, "ergue"], [190, 1190, 2, "leva7"], [890, 1190, 2, "ora"], [-160, 1210, 2.1, "alegria"], [1240, 1210, 2.1, "leva7"]].map(([x, y, s, p], i) => gabR(x, y, s, t, { dir: x > 540 ? -1 : 1, pose: p, mao: p === "leva7" ? g(-30, 30, 0.75, harpa, S(t * 3) * 4) : "", cara: "riso", fala: 1, cima: 0.7, k: i * 2 })).join("") + nuvens6(t + 4, 1310, 9, "#fff"));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  L2("b", 13, "que louvava a Deus, dizendo:", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return campoL(c, t, "luz") + ceuDoPai(t, 0.8) + cam(c, nuvem(230, 560, 1) + nuvem(700, 540, 1.1) + [[540, 700, 1.35], [210, 730, 1.2], [870, 730, 1.2], [-120, 700, 1.2], [1200, 700, 1.2]].map(([x, y, s], i) => gabR(x, y, s, t, { dir: x > 540 ? -1 : 1, pose: i % 2 ? "ora" : "ergue", cara: "riso", fala: 1, k: i * 2 })).join("") + P("pastor", 250, 1255, 2, t, { pose: "maos", cara: "riso", olhar: 0.5, cima: 0.8 }) + zagal(550, 1260, 2.1, t, { pose: "acolhe", cara: "riso", cima: 0.9 }) + pastorB(840, 1255, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.5, cima: 0.8 }) + g(-130, 1235, 1.4, ovelha(t)) + g(1190, 1235, 1.4, ovelha(t, 2)));
  }, { som: [[0.1, "coro"]] }),
  L2("a", 14, "“Glória a Deus no mais alto dos céus,", (t, d) => {
    const c = [540, lerp(900, 720, ease(t / d)), 1.05];
    return ret("#3f5fb5") + ceuDoPai(t, 1) + clarao(540, 260, 900, 1) + cam(c, vezes(14, (i) => { const a = (i / 14) * PI * 2 + t * 0.35; return gabR(540 + C(a) * 390, 900 + S(a) * 300, 1.05 + 0.2 * S(a), t, { dir: C(a) > 0 ? -1 : 1, pose: "ergue", cima: 0.9, k: i }); }) + clarao(540, 700, 300, 0.9)) + vezes(8, (i) => estrelinha(140 + i * 115, 300 + ((i * 71) % 160), 1.5, t * 60 + i * 30, 0.5 + 0.5 * S(t * 3 + i)));
  }, { tr: "luz", som: [[0.1, "coro"], [1, "coro"]] }),
  L2("a", 14, "e paz na terra aos homens de boa vontade.”", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return colinas(c, t, "ouro") + ceuDoPai(t, 0.8) + cam(c, [["dan", 330], ["P:menina", 470, 1.05], ["mara", 620], ["eli", 860], ["P:menino2", 170, 1.05], ["viz1", -20], ["noe", 1090], ["rute", -230], ["viz0", 1310]].map(([n, x, k], i) => quem(n.replace("P:", ""), x, 1245 + (i % 2) * 14, 2 * (k ?? 1), t, { dir: x < 540 ? 1 : -1, pose: ["abracaL", "alegria", "peito", "ora"][i % 4], cara: "riso", olhar: 0.5, cima: 0.3, k: i * 2 })).join("")) + vezes(3, (i) => g(260 + i * 270 + S(t + i) * 50, 430 + S(t * 2 + i * 2) * 40, 0.8, ave(t + i, "#fffdf5")));
  }, { tr: "funde", som: [[0.3, "passaros"], [0.8, "risada"]] }),
  L2("a", 15, "Depois que os anjos se retiraram deles para o céu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = ease(t / (d * 0.9));
    return campoL(c, t) + clarao(540, lerp(560, 330, u), lerp(700, 260, u), 0.95) + [[540, 620], [270, 700], [810, 700], [90, 560], [990, 560]].map(([x, y], i) => op(1 - u * 0.6, anjo2(lerp(x, 540 + (i - 2) * 105, u), lerp(y, 330 + (i % 2) * 40, u), lerp(1.4, 0.35, u), t, { pose: "acena", cima: 0.5, k: i }))).join("") + cam(c, grupo(t, 1245, 2, { pose: "acena", cara: "riso" }, { pose: "acena", cara: "riso" }, { pose: "alegria", cara: "riso" }) + g(-50, 1240, 1.3, ovelha(t)) + g(1140, 1240, 1.3, ovelha(t, 2)));
  }, { musica: "caminho", tr: "funde", som: [[0.3, "vento"]] }),
  L2("a", 15, "os pastores disseram uns aos outros:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return campoL([540, 760, 1.2], t) + cam(c, P("pastor", 240, 1440, 2.75, t, { pose: "abre", cara: "riso", fala: fala2(t), olhar: 0.7 }) + pastorB(850, 1440, 2.75, t, { dir: -1, pose: "alegria", cara: "riso", fala: fala2(t, 1), olhar: 0.7 }) + zagal(550, 1470, 2.8, t, { pose: "bocaL", cara: "riso", olhar: S(t * 5) * 0.8, cima: 0.4 }));
  }, { som: [[0.3, "risada"]] }),
  L2("a", 15, "“Vamos até Belém e vejamos o que aconteceu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return campoL(c, t, "noite", { bx: 700 }) + estrelaBelem(700, 480, 0.75, t) + cam(c, zagal(620, 1262, 2.2, t, { pose: "apontaAlto", cara: "riso", fala: 1, olhar: 0.5, cima: 0.7 }) + P("pastor", 290, 1245, 2.2, t, { pose: "cajado", mao: cajado2, cara: "riso", olhar: 0.6, cima: 0.5 }) + pastorB(60, 1245, 2.1, t, { pose: "leva7", mao: g(-20, 10, 0.75, ovelha(t, 5)), cara: "riso", olhar: 0.6, cima: 0.5 }) + g(880, 1240, 1.35, ovelha(t)) + g(1070, 1240, 1.3, ovelha(t, 3)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L2("a", 15, "o que o Senhor nos deu a conhecer.”", (t, d) => {
    const c = vai(t, d, 430, 650, 1.05), u = t / d;
    return campoL(c, t, "madrugada", { bx: 900 }) + cam(c, P("pastor", lerp(420, 700, u), 1240, 2.15, t, { anda: "corre", pose: "ergue7", mao: g(0, 20, 0.8, lanterna(t)), cara: "riso", olhar: 0.6 }) + pastorB(lerp(150, 430, u), 1240, 2.1, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.6 }) + zagal(lerp(-60, 240, u), 1250, 2.1, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.6 }) + g(lerp(-260, 20, u), 1245 + salto(t % 0.5, 0, 50, 0.45), 1.3, ovelha(t * 3)) + g(lerp(660, 960, u), 1245 + salto((t + 0.2) % 0.5, 0, 50, 0.45), 1.3, ovelha(t * 3, 2)));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "risada"]] }),
];
