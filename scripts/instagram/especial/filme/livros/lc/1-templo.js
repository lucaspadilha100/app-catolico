// inclui: 1-pecas.js
// o altar do incenso no meio, o candelabro de um lado; Gabriel fica à direita do altar
const tab = (c, t, o = {}) => cam(c, (o.semMenora ? "" : g(-250, 1175, 1.15, menora(t))) + g(o.x ?? 540, 1190, o.s ?? 1.15, altarIncenso(t, 1, o)));
const presencas = (t, x, y, s, u = 1) => clarao(x, y - 180 * s, 420 * s * u, 0.95) + raios(x, y - 180 * s, 420 * s * u, t, 26, 0.4 * u);
const doisNoTemplo = (t, c, z = {}, a = {}, o = {}) => lugarSanto(c, t, { luz: o.luz ?? 0.9 }) + tab(c, t, { x: 500, s: 1.05, fumo: 0.5 }) + cam(c, presencas(t, 830, 1180, 1.6) + gabR(830, 1185, 2.35, t, { dir: -1, pose: "saudaL", olhar: 0.6, ...a }) + quem("zacT", 215, 1245, 2.3, t, { pose: "maos", olhar: 0.7, cima: 0.2, ...z }));

const planos = [
  L1("a", 5, "No tempo de Herodes, rei da Judeia,", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return palacio(c, t) + cam(c, g(540, 1130, 1.75, trono) + P("rei", 540, 1085, 1.95, t, { roupa: { barba: 1, cabelo: "#5a4a3c" }, pose: [[0, "peito"], [1, "aponta"]], cara: "serio", olhar: [[0, -0.6], [1.1, 0.7]] }) + P("soldado", 130, 1235, 2.1, t, { pose: "parado", cara: "serio", olhar: 0.4 }) + P("soldado", 950, 1235, 2.1, t, { dir: -1, pose: "parado", cara: "serio", olhar: 0.4, k: 4 }) + P("homem2", -160, 1240, 2, t, { pose: "peito", olhar: 0.7 }) + P("mulher2", 1260, 1240, 2, t, { dir: -1, pose: "maos", olhar: 0.7 })) + letreiro("Herodes", 540, 325, 150, t, 0.3);
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  L1("a", 5, "houve um sacerdote chamado Zacarias,", (t, d) => {
    const c = vai(t, d, 480, 560, 1.05), w = lerp(180, 520, sai(t / 1.3));
    return serra(c, t, "dia") + cam(c, quem("zac", w, 1245, 2.2, t, { anda: t < 1.2 ? "anda" : 0, pose: t < 1.2 ? "bastaoL" : [[0, "peito"], [1.4, "acena"]], cara: "riso", olhar: 0.4, mao: t < 1.2 ? `<path d="M0 -170 V210" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>` : "" }) + g(900, 1240, 1.4, ovelha(t)) + g(1150, 1235, 1.3, cabra(t, 1, { come: 1 })) + g(-220, 1240, 1.4, ovelha(t, 3))) + letreiro("Zacarias", 540, 400, 160, t, 0.7);
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  L1("a", 5, "da turma de Abia.", (t, d) => {
    const c = vai(t, d, 480, 600, 1.05), u = t / d;
    return atrio(c, t, "ouro") + cam(c, [["pr2", -330], ["pr0", -70], ["pr1", 180], ["zacT", 440], ["pr0", 710], ["pr2", 960]].map(([n, x], i) => quem(n, x + 90 * u, 1235 + (i % 2) * 20, n === "zacT" ? 2.3 : 2.1, t, { anda: "anda", cara: n === "zacT" ? "riso" : "feliz", olhar: 0.5, k: i * 1.7, pose: i % 2 ? "ora" : "peito" })).join(""));
  }, { som: [[0.1, "passos"]] }),
  L1("b", 5, "Sua mulher era da família de Aarão", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 560, 780), u = pop(t, 0.35, 0.6);
    return patio(c, t, "ouro") + cam(c, quem("isa", 300, 1240, 2.3, t, { pose: "leva7", cara: "feliz", olhar: 0.6, cima: 0.5, mao: g(-40, 34, 0.55, cesto(uvas(1.4))) })) + quadro(VISTA[0] ? 860 : 740, 560, u, "aaraoL", `<rect x="-300" y="-220" width="600" height="440" fill="#d9a05c"/><path d="M-300 130 H300 V230 H-300Z" fill="#b9793f"/>${tenda(-190, 140, 0.8)}${tenda(200, 140, 0.7)}` + quem("sacer", 0, 205, 1.25, t, { roupa: { cabelo: "#d8d2c4", manto: "#3f5fa0", faixa: OURO }, pose: "abre", cara: "feliz" }) + `<rect x="-26" y="30" width="52" height="52" rx="6" fill="${OURO}"/>${vezes(9, (i) => `<circle cx="${-15 + (i % 3) * 15}" cy="${41 + Math.floor(i / 3) * 15}" r="5.500" fill="${["#c8453c", "#3f9fd6", "#4c8544"][i % 3]}"/>`)}`);
  }, { tr: "funde", som: [[0.35, "estouro"]] }),
  L1("b", 5, "e se chamava Isabel.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 780);
    return patio(c, t, "dia") + cam(c, quem("isa", 420, 1245, 2.25, t, { pose: [[0, "maos"], [0.6, "acena"]], cara: "riso", olhar: 0 }) + g(860, 1240, 1.1, galinha(t)) + g(980, 1250, 0.6, galinha(t, 2)) + g(760, 1255, 0.6, galinha(t, 4))) + nomeL("Isabel", 560, 420, 170, t, 0.2);
  }, { som: [[0.3, "passaros"]] }),
  L1("a", 6, "Ambos eram justos diante de Deus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaZ(c, t, "madrugada") + ceuDoPai(t, 0.45) + cam(c, quem("zac", 340, 1240, 2.3, t, { pose: "ora", cara: [[0, "feliz"], [0.8, "reza"]], olhar: 0.3, cima: 0.7 }) + quem("isa", 740, 1240, 2.2, t, { dir: -1, pose: "ora", cara: [[0, "feliz"], [1, "reza"]], olhar: 0.3, cima: 0.7 }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 6, "e caminhavam sem repreensão", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05), u = t / d;
    return serra(c, t, "ouro") + cam(c, quem("isa", lerp(240, 420, u), 1240, 2.15, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.6 }) + quem("zac", lerp(480, 660, u), 1240, 2.3, t, { anda: "anda", pose: "peito", cara: "riso", olhar: -0.5 }) + g(lerp(-40, 150, u), 1250 - Math.abs(S(t * 8)) * 12, 1.3, ovelha(t)) + g(lerp(-300, -90, u), 1235 - Math.abs(S(t * 8 + 1)) * 12, 1.2, ovelha(t, 2)));
  }, { som: [[0.1, "passos"]] }),
  L1("a", 6, "em todos os mandamentos", (t, d) => {
    const u = pop(t, 0.1, 0.6);
    return visao(t, "#3a3f7a", "#8f9ad0") + raios(540, 660, 900, t, 26, 0.35) + g(540, 690 + S(t * 2) * 8, 4.3 * u, tabuas(1), S(t * 1.4) * 2) + vezes(8, (i) => estrelinha(180 + (i * 311) % 760, 330 + (i * 197) % 640, 0.9 + sem(i), t * 50 + i * 40, 0.4 + 0.6 * Math.abs(S(t * 2 + i))));
  }, { tr: "luz", som: [[0.2, "estouro"]] }),
  L1("a", 6, "e preceitos do Senhor.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.4) / 0.6);
    return patio(c, t, "dia", { aberta: 1 }) + cam(c, quem("zac", 250, 1240, 2.3, t, { pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.4 }) + P("menino2", 640, 1255, 2.2, t, { dir: -1, pose: [[0, "recebe"], [1, "peito"]], cara: "riso", olhar: 0.7, cima: 0.5 }) + P("mulher2", 880, 1245, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + g(lerp(470, 560, u), lerp(980, 1030, u) - 60 * S(u * PI), 1, pao()) + quem("isa", 0, 1240, 2.2, t, { pose: "leva7", cara: "riso", olhar: 0.7, mao: g(-30, 30, 0.55, cesto(pao())) })) + g(610, 600, 1.2 * pop(t, 1), coracao(0, 0, 1, t));
  }, { som: [[0.7, "risada"]] }),
  L1("a", 7, "Não tinham filhos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return salaZ(c, t, "dia") + multiplica("#5a6a9a", 0.22) + cam(c, g(540, 1210, 1.15, `<path d="M-150 0 Q0 70 150 0" stroke="#6b4426" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-140 -96 H140 L104 0 H-104Z" fill="#b07a48"/><path d="M-120 -98 Q0 -128 120 -98Z" fill="#f3e2d0"/><path d="M-156 -104 H156 L146 -76 H-146Z" fill="#8a5a34"/>`, S(t * 2.4) * 4) + quem("zac", 235, 1240, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.6, cima: -0.5 }) + quem("isa", 850, 1240, 2.1, t, { dir: -1, pose: "estende", cara: "triste", olhar: 0.6, cima: -0.5 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 7, "porque Isabel era estéril,", (t, d) => {
    const c = vai(t, d, 520, 600, 1.06), u = t / d;
    return patio(c, t, "tarde") + cam(c, quem("isa", 800, 1240, 2.4, t, { dir: -1, pose: "peito", cara: [[0, "feliz"], [0.8, "triste"]], olhar: 0.7, cima: -0.1 }) + P("menina", lerp(330, 60, u), 1235, 1.7, t, { dir: -1, anda: "corre", cara: "riso" }) + P("menino", lerp(560, 260, u), 1255, 1.7, t, { dir: -1, anda: "corre", cara: "riso", k: 4 }) + P("menina2", lerp(60, -240, u), 1245, 1.7, t, { dir: -1, anda: "corre", cara: "riso", k: 6 }));
  }, { som: [[0.2, "risada"]] }),
  L1("a", 7, "e os dois já estavam em idade avançada.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 790);
    return serra(c, t, "tarde") + clarao(540, 700, 620, 0.7) + cam(c, quem("zac", 385, 1250, 2.5, t, { pose: "bastaoL", mao: `<path d="M0 -60 V240" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "feliz", olhar: 0.7, tomba: 4 }) + quem("isa", 700, 1250, 2.35, t, { dir: -1, pose: "ombro", cara: "feliz", olhar: 0.7, tomba: -4 }) + g(1000, 1250, 1.3, ovelha(t)) + g(60, 1250, 1.2, galinha(t, 3)));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L1("a", 8, "Aconteceu que, exercendo Zacarias", (t, d) => {
    const c = zum(t, d, 1.1, 1), u = sai(t / d);
    return atrio(c, t, "madrugada") + cam(c, quem("zacT", lerp(120, 500, u), 1245, 2.3, t, { anda: "anda", pose: "ora", cara: "feliz", olhar: 0.5, cima: 0.4 }) + quem("pr1", 900, 1240, 2.1, t, { dir: -1, pose: "abre", cara: "riso", olhar: 0.6 }) + quem("pr0", 1180, 1230, 2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + quem("pr2", -230, 1235, 2, t, { pose: "peito", olhar: 0.6 })) + bando(150 + 300 * u, 400, t, 5, "#fff");
  }, { musica: "caminho", tr: "luz", som: [[0.1, "passos"]] }),
  L1("a", 8, "diante de Deus as funções de sacerdote", (t, d) => {
    const c = vai(t, d, 480, 590, 1.05);
    return lugarSanto(c, t, { luz: 0.25 }) + cam(c, g(640, 1190, 1.35, menora(t)) + quem("pr0", 240, 1240, 2.2, t, { pose: "despeja7", cara: "feliz", olhar: 0.7, cima: 0.5, mao: g(-10, -10, 0.55, jarroOuro(1, 0)) }) + quem("pr2", 1060, 1240, 2.1, t, { dir: -1, pose: "leva7", cara: "feliz", olhar: 0.6, mao: g(-40, 16, 0.6, cesto(pao())) }) + quem("zacT", -60, 1235, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "agua"]] }),
  L1("a", 8, "na vez da sua turma,", (t, d) => {
    const c = vai(t, d, 640, 440, 1.05);
    return galeria(c, t, "ouro") + cam(c, [["pr1", -300, 0], ["pr0", -30, 1], ["zacT", 250, 0], ["pr2", 540, 1], ["pr1", 830, 0], ["pr0", 1110, 1], ["pr2", 1380, 0]].map(([n, x, a], i) => quem(n, x, 1240, 2.15, t, { pose: S(t * 4 - i * 0.7) > 0.2 ? "ergue7" : "peito", cara: n === "zacT" ? "riso" : "feliz", olhar: 0.3 + 0.4 * S(t + i), k: i * 2.3 })).join(""));
  }, { som: [[0.3, "coro"]] }),
  L1("a", 9, "coube-lhe por sorte,", (t, d) => {
    const c = zum(t, d, 1.05, 1.14, 540, 900), u = ease((t - 0.35) / 0.5);
    return galeria(c, t, "dia") + cam(c, quem("pr0", 170, 1240, 2.2, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: -0.4 }) + quem("pr2", 920, 1240, 2.2, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7, cima: -0.4 }) + quem("zacT", 540, 1180, 2.3, t, { pose: "ergue7", cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.6, cima: [[0, -0.6], [0.9, 0.7]] }) + g(600, 1250, 1.25, vaso(1, "#c2703f")) + clarao(740, lerp(1080, 560, u), 200 * u, 0.9) + `<ellipse cx="${n1(lerp(600, 770, u))}" cy="${n1(lerp(1080, 560, u))}" rx="44" ry="34" fill="#fff" stroke="#b9ac98" stroke-width="6"/>`);
  }, { tr: "funde", som: [[0.3, "batida"], [0.8, "estouro"]] }),
  L1("a", 9, "segundo o costume dos sacerdotes,", (t, d) => {
    const c = vai(t, d, 620, 460, 1.06);
    return galeria(c, t, "dia") + cam(c, quem("zacT", 540, 1240, 2.35, t, { pose: [[0, "peito"], [1, "ora"]], cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0, cima: [[0, 0], [1.2, 0.7]] }) + quem("pr0", 240, 1235, 2.15, t, { pose: "ombro", cara: "riso", olhar: 0.7 }) + quem("pr1", 850, 1235, 2.15, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + quem("pr2", -60, 1225, 2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + quem("pr0", 1150, 1225, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, k: 9 }));
  }, { som: [[0.3, "risada"]] }),
  L1("a", 9, "entrar no templo do Senhor", (t, d) => {
    const u = ease((t - 0.2) / 1.2), c = [540, 780, lerp(1, 1.12, t / d)];
    return ret("#cfa35c") + cam(c, `<rect x="-900" y="-300" width="2900" height="1480" fill="#f3dba4"/>${vezes(40, (i) => `<rect x="${-880 + (i % 8) * 360 + (Math.floor(i / 8) % 2) * 180}" y="${200 + Math.floor(i / 8) * 190}" width="330" height="164" rx="8" fill="#e8c98c"/>`)}${[60, 1020, -330, 1410].map((x) => colunaT(x, 1110, 860, 1.2, "ouro")).join("")}<path d="M200 1110 V420 Q540 180 880 420 V1110Z" fill="#fff0c0"/>`, 0.8) + clarao(540, 760, 620, 0.95) + cam(c, raios(540, 760, 620, t, 20, 0.4) + [-1, 1].map((l) => `<g transform="translate(${540 + l * 340} 0) scale(${n1(10 * lerp(1, 0.22, u)) / 10} 1)"><path d="M0 1110 V420 Q${-l * 170} 300 ${-l * 340} 268 V1110Z" fill="#c9903a"/><path d="M${-l * 40} 1060 V470 H${-l * 300} V1060Z" fill="none" stroke="#8a5a2e" stroke-width="12"/></g>`).join("") + `<path d="M-1200 1100 H2300 V2400 H-1200Z" fill="#e2c78f"/><path d="M130 1100 H950 L1010 1160 H70Z M70 1160 H1010 L1080 1230 H0Z" fill="#f0dcae" stroke="#cfa35c" stroke-width="6"/>` + quem("zacT", 540, lerp(1270, 1170, u), lerp(2.3, 1.9, u), t, { anda: "anda", pose: "leva7", cara: "feliz", cima: 0.4, mao: g(-30, -10, 0.8, turibulo(t)) }));
  }, { tr: "luz", som: [[0.2, "porta"]] }),
  L1("a", 9, "para oferecer o incenso.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 800);
    return lugarSanto(c, t, { luz: 0.2 }) + tab(c, t, { x: 700, s: 1.25 }) + cam(c, quem("zacT", 330, 1245, 2.4, t, { pose: "turibulo", cara: "feliz", olhar: 0.6, cima: 0.1, mao: g(20, -10, 0.85, turibulo(t)) }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 10, "Toda a multidão do povo", (t, d) => {
    const c = vai(t, d, 440, 640, 1.03);
    return atrio(c, t, "dia") + cam(c, povo(t, 1090, 1290, 3, 1.35, 1.75, { de: () => -520, ate: 1620, cima: 0.7, cara: "feliz" }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  L1("a", 10, "estava do lado de fora, em oração,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return atrio(c, t, "dia") + cam(c, P("mulher", 230, 1245, 2.2, t, { pose: "ora", cara: "reza", cima: 0.3 }) + P("menina2", 430, 1265, 2.1, t, { pose: "ora", cara: [[0, "reza"], [1, "feliz"]], olhar: [[0, 0], [1.2, 0.6]], cima: 0.4 }) + quem("eli", 680, 1245, 2.25, t, { dir: -1, pose: "ora", cara: "reza", cima: 0.3 }) + P("idoso", 930, 1240, 2.15, t, { dir: -1, pose: "eleva7", cara: "reza", cima: 0.6 }) + alas(t, ["dan", "idosa", "rute", "noe"], 1235, 2.05, { pose: "ora", cara: "reza" }));
  }, { som: [[0.3, "coro"]] }),
  L1("a", 10, "na hora em que se oferecia o incenso.", (t, d) => {
    const c = [540, lerp(860, 700, ease(t / d)), 1.03];
    return atrio(c, t, "ouro") + cam(c, fumo(540, 560, t, 460, 1.4, 5), 0.45) + clarao(540, 460, 420, 0.5) + cam(c, povo(t, 1190, 1290, 2, 1.45, 1.7, { de: () => -520, ate: 1620, cima: 0.9, cara: "feliz" }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 11, "Então apareceu a Zacarias", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 560, 800), u = ease((t - 0.5) / 0.7);
    return lugarSanto(c, t, { luz: 0.2 + 0.7 * u }) + tab(c, t, { x: 600, s: 1.1, fumo: 0.6 }) + cam(c, clarao(900, 760, 720 * u, 1) + raios(900, 760, 800 * u, t, 26, 0.5) + quem("zacT", 260, 1245, 2.4, t, { pose: [[0, "turibulo"], [0.7, "abre"]], mao: t < 0.7 ? g(20, -10, 0.85, turibulo(t)) : "", cara: [[0, "feliz"], [0.6, "surpresa"]], olhar: [[0, 0.3], [0.7, 0.8]], cima: 0.2, tomba: -6 * u }));
  }, { musica: "gloria", tr: "funde", som: [[0.4, "coro"]] }),
  L1("a", 11, "um anjo do Senhor, de pé,", (t, d) => {
    const c = [540, lerp(880, 760, ease(t / d)), 1.08];
    return lugarSanto(c, t, { luz: 1 }) + cam(c, clarao(540, 760, 900, 1) + raios(540, 760, 1000, t, 30, 0.45) + gab(540, 1190, 2.7, t, { pose: [[0, "ora"], [0.9, "abre"]], cara: "feliz", cima: -0.1 })) + poeira(t, 26);
  }, { tr: "luz", som: [[0.1, "vento"]] }),
  L1("a", 11, "do lado direito do altar do incenso.", (t, d) => {
    const c = zum(t, d, 1.14, 1);
    return doisNoTemplo(t, c, { cara: "surpresa", pose: "abre", tomba: -5 }, { pose: "maos", olhar: 0.5 });
  }),
  L1("a", 12, "Ao vê-lo, Zacarias ficou muito perturbado,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return lugarSanto([540, 760, 1.6], t, { luz: 0.8 }) + clarao(1080, 700, 800, 0.8) + cam(c, quem("zacT", 500 + S(t * 26) * 4, 1510, 3.5, t, { pose: [[0, "abre"], [0.5, "bocaL"]], cara: "surpresa", olhar: [[0, 0.8], [1.2, -0.3], [1.8, 0.8]], cima: 0.2 }));
  }, { som: [[0.2, "sombra"]] }),
  L1("a", 12, "e um grande temor tomou conta dele.", (t, d) => {
    const c = zum(t, d, 1.12, 1), u = ease((t - 0.4) / 0.5);
    return lugarSanto(c, t, { luz: 0.8 }) + tab(c, t, { x: 560, s: 1.05, fumo: 0.5 }) + cam(c, presencas(t, 860, 1180, 1.6) + gabR(860, 1185, 2.3, t, { dir: -1, pose: "maos", olhar: 0.6, cima: -0.3 }) + `<path d="M-40 1262 Q-260 1240 -520 1262 Q-260 1300 -40 1276Z" fill="#1d1436" opacity=".5"/>` + quem("zacT", 250, 1235, 2.25, t, { ajoelha: u, pose: [[0, "bocaL"], [0.5, "cobre"]], cara: "surpresa", olhar: 0.6, cima: 0.4, tomba: -8 * u }));
  }, { som: [[0.5, "batida"]] }),
  L1("a", 13, "Mas o anjo lhe disse: “Não temas, Zacarias,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 600, 760);
    return lugarSanto([540, 760, 1.6], t, { luz: 1 }) + clarao(600, 760, 900, 0.9) + cam(c, gabR(600, 1500, 3.3, t, { dir: -1, pose: [[0, "maos"], [0.9, "saudaL"]], cara: "feliz", fala: [[0, 0], [0.8, 1]], olhar: 0.5, cima: -0.1 }));
  }, { musica: "sereno", tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 13, "porque a tua oração foi ouvida.", (t, d) => {
    const c = [540, lerp(860, 700, ease(t / d)), 1.04];
    return salaZ(c, t, "noite") + ceuDoPai(t, 0.5) + cam(c, quem("zac", 540, 1245, 2.4, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.7 }) + g(800, 1225, 1.4, lamparina(t))) + vezes(10, (i) => { const u = (t * 0.4 + i / 10) % 1; return estrelinha(540 + S(i * 2.4 + t) * 110 * (1 - u * 0.5), 760 - u * 640, 1 + sem(i), t * 90 + i * 30, S(u * PI)); });
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L1("a", 13, "Isabel, tua mulher, te dará um filho,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return visao(t, "#c9804a", "#ffe0a8", 540, 760, 1000) + raios(540, 800, 900, t, 24, 0.35) + cam(c, comBebe("isa", 540, 1270, 2.75, t, JOAOZINHO, { inclina: S(t * 1.6) * 6 }));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  L1("a", 13, "e tu lhe porás o nome de João.", (t, d) => {
    const u = pop(t, 0.1, 0.6);
    return visao(t, "#3f7480", "#cfe6d0", 540, 820, 900) + g(540, 900, 3.4 * u, nenem(t, JOAOZINHO), S(t * 2.4) * 4) + letreiro("João", 540, 480, 260, t, 0.8) + faiscas(540, 800, t, 0.8, 20, 460);
  }, { tr: "luz", som: [[0.8, "estouro"]] }),
  L1("a", 14, "Ficarás cheio de contentamento e de alegria,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), p = Math.abs(S(t * 5)) * 34;
    return patio(c, t, "dia", { aberta: 1 }) + cam(c, clarao(400, 760, 520, 0.7) + quem("zac", 400, 1240 - p, 2.4, t, { pose: "ergue", cara: "riso", cima: 0.8, tomba: S(t * 5) * 5 }) + g(400, 475 - p, 1.55, nenem(t, JOAOZINHO), S(t * 5) * 6) + quem("isa", 800, 1240 - Math.abs(S(t * 5 + 1)) * 16, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.7 }) + g(60, 1250 - Math.abs(S(t * 6)) * 22, 1.3, ovelha(t)));
  }, { tr: "desliza", som: [[0.3, "risada"], [1, "passaros"]] }),
  L1("a", 14, "e muitos se alegrarão com o seu nascimento,", (t, d) => {
    const c = vai(t, d, 440, 640, 1.04);
    return vila(c, t, "ouro") + cam(c, [["viz0", -300, 2], ["P:menino2", -90, 2], ["viz2", 130, 2.15], ["viz1", 390, 2.1], ["P:menina", 590, 2.1], ["eli", 800, 2.15], ["mara", 1060, 2.1], ["dan", 1330, 2]].map(([n, x, s], i) => quem(n.replace("P:", ""), x, 1245 - Math.abs(S(t * 5 + i)) * 30, s, t, { pose: i % 2 ? "alegria" : "acena", cara: "riso", olhar: 0.4 * S(i + t), cima: 0.4, k: i * 2 })).join("") + g(700, 1262, 1, galinha(t, 0, { anda: 1 })));
  }, { som: [[0.2, "risada"], [0.8, "batida"]] }),
  L1("a", 15, "porque ele será grande diante do Senhor.", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.05];
    return deserto(c, t, "ouro") + ceuDoPai(t, 0.8) + cam(c, clarao(540, 820, 560, 0.8) + P("joao", 540, 1245, 2.7, t, { pose: [[0, "peito"], [0.9, "abre"]], cara: "feliz", cima: 0.7 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L1("a", 15, "Não beberá vinho nem nenhuma outra", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return ermo(c, t, "tarde") + cam(c, P("joao", 340, 1240, 2.5, t, { pose: "nega", cara: "feliz", olhar: 0.7 }) + P("homem2", 830, 1240, 2.3, t, { dir: -1, pose: "oferece", cara: [[0, "riso"], [1.2, "surpresa"]], olhar: 0.7 }) + g(640, 930, 0.9, jarroOuro(1, 0)) + g(1130, 1235, 1.25, burrico(t)));
  }, { som: [[0.2, "agua"]] }),
  L1("a", 15, "bebida que embriague,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return jordao(c, t, "ouro") + cam(c, P("joao", 540, 1245, 2.6, t, { pose: "recebe", cara: [[0, "feliz"], [0.7, "riso"]], cima: -0.4, olhar: 0.1 }) + gotas(560, 930, t, 10, 90) + g(900, 1230, 1.1, `<path d="M-50 0 Q-70 -70 0 -76 Q70 -70 50 0Z" fill="#b5742f"/><path d="M-46 -30 Q0 -14 46 -30" stroke="#f0c46a" stroke-width="8" fill="none"/>`) + vezes(3, (i) => `<circle cx="${n1(900 + S(t * 6 + i * 2) * 90)}" cy="${n1(1080 + C(t * 7 + i) * 40)}" r="8" fill="#3a2a12"/>`));
  }, { som: [[0.2, "agua"]] }),
  L1("b", 15, "e já desde o ventre de sua mãe", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return salaZ(c, t, "ouro") + cam(c, clarao(330, 960, 420, 0.7) + quem("isa", 330, 1245, 2.4, t, { pose: "ventre", cara: "riso", olhar: 0.2, cima: -0.7 })) + noVentre(t, 770, 640, 1.05 * pop(t, 0.3, 0.6), { pulo: S(t * 3) * 6 }) + `<circle cx="520" cy="900" r="22" fill="#ffd9a0"/><circle cx="585" cy="830" r="32" fill="#ffd9a0"/>`;
  }, { tr: "funde", som: [[0.3, "estouro"]] }),
  L1("b", 15, "será cheio do Espírito Santo.", (t, d) => {
    const u = ease(t / 1.1);
    return visao(t, "#b5743f", "#ffe3ae", 540, 640, 1000) + raios(540, 700, 1000, t, 28, 0.4) + noVentre(t, 540, 850, 1.25, { pulo: S(t * 3) * 6 }) + pomba7(t, lerp(250, 540, u), lerp(230, 480, u) + S(t * 3) * 8, 1.7);
  }, { tr: "luz", som: [[0.2, "vento"], [0.8, "coro"]] }),
  L1("a", 16, "Ele converterá muitos dos filhos de Israel", (t, d) => {
    const c = vai(t, d, 460, 600, 1.03);
    return jordao(c, t, "dia") + cam(c, P("joao", 300, 1200, 2.4, t, { pose: "prega", cara: "riso", fala: 1, olhar: 0.7 }) + povo(t, 1230, 1290, 2, 1.6, 1.75, { de: () => 560, ate: 1640, cima: 0.4, cara: "feliz", dir: -1 }));
  }, { tr: "desliza", som: [[0.2, "agua"]] }),
  L1("a", 16, "ao Senhor, seu Deus.", (t, d) => {
    const c = [540, lerp(840, 740, ease(t / d)), 1.05];
    return jordao(c, t, "ouro") + ceuDoPai(t, 0.9) + cam(c, [["dan", 170], ["mara", 420], ["P:menino", 610], ["eli", 800], ["rute", 1050], ["noe", 1300], ["P:mulher2", -80], ["P:homem2", -330]].map(([n, x], i) => quem(n.replace("P:", ""), x, 1250, 2.1, t, { pose: i % 2 ? "ora" : "eleva7", cara: "riso", cima: 0.9, k: i * 2 })).join(""));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L1("a", 17, "Ele irá adiante dele", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05), u = t / d;
    return serra(c, t, "madrugada", { semVila: 1 }) + cam(c, clarao(lerp(210, 310, u), 820, 460, 0.95) + J(lerp(210, 310, u), 1215, 1.9, t, { anda: "anda", pose: "peito", olhar: 0.5 }) + P("joao", lerp(690, 820, u), 1250, 2.35, t, { anda: "anda", pose: "bastaoL", mao: `<path d="M0 -190 V210" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  L1("a", 17, "com o espírito e o poder de Elias,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.5) / 0.4);
    return ermo(c, t, "tarde") + ret("#3a1f4a", 0.3) + cam(c, feixe(760, -200, 760, 1040, 50 * u, 110 * u, 0.9 * u) + g(760, 1210, 0.85, altar7(1)) + (u > 0 ? vezes(5, (i) => g(660 + i * 50, 1010, (1.6 + (i % 2) * 0.8) * u, chama(t * 1.2 + i))) : "") + P("idoso", 290, 1240, 2.5, t, { roupa: { tunica: "#b58a5a", manto: "#6b4a30", faixa: "#3a2312", calvo: 0, longo: 1, cabelo: "#cfc6b6", pele: 1 }, pose: "brado", cara: "feliz", olhar: 0.4, cima: 0.9 })) + letreiro("Elias", 560, 350, 170, t, 0.2);
  }, { tr: "luz", som: [[0.5, "trovao"]] }),
  L1("a", 17, "para reunir os corações dos pais aos filhos", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = sai(t / 1);
    return vila(c, t, "tarde") + cam(c, clarao(540, 900, 520, 0.8) + quem("dan", lerp(120, 370, u), 1245, 2.4, t, { ajoelha: u, anda: u < 0.9 ? "anda" : 0, pose: "abracaL", cara: "riso", olhar: 0.7, cima: -0.3 }) + P("menino", lerp(960, 660, u), 1258, 2.4, t, { dir: -1, anda: u < 0.9 ? "corre" : 0, pose: "abracaL", cara: "riso", olhar: 0.7, cima: 0.3 }) + quem("viz0", -120, 1235, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + quem("eli", 1040, 1240, 2.2, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6 }) + P("menina", 1240, 1258, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 })) + g(530, 560, 1.7 * pop(t, 0.9), coracao(0, 0, 1, t));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  L1("a", 17, "e levar os incrédulos à prudência dos justos,", (t, d) => {
    const c = vai(t, d, 440, 620, 1.04), u = ease((t - 0.7) / 1.4);
    return salaDaCeia(c, t, 0.35) + cam(c, clarao(860, 860, 520, 0.8) + quem("moco", lerp(180, 330, u), 1245, 2.3, t, { anda: u > 0.05 && u < 0.95 ? "anda" : 0, pose: u > 0.5 ? "peito" : "cruzados", cara: [[0, "serio"], [0.8, "surpresa"], [2, "feliz"]], olhar: [[0, -0.5], [0.7, 0.7]] }) + quem("mestre", 730, 1245, 2.35, t, { dir: -1, pose: "saudaL", cara: "riso", olhar: 0.7 }) + quem("noe", 1000, 1240, 2.2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + quem("viz2", -60, 1235, 2.1, t, { pose: "queixo", cara: "serio", olhar: 0.6 }) + quem("idosa", 1270, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6 }) + g(540, 500, 1.4, lanterna(t)));
  }, { tr: "funde", som: [[0.7, "passos"]] }),
  L1("b", 17, "a fim de preparar para o Senhor", (t, d) => {
    const c = zum(t, d, 1.06, 1), u = ease((t - 0.3) / 0.7);
    return ermo(c, t, "ouro") + clarao(540, 700, 700, 0.8) + cam(c, `<path d="M470 1010 H610 L860 1400 H220Z" fill="#f3e0b0"/>` + P("joao", lerp(420, 330, u), 1245, 2.4, t, { pose: "abracaL", cara: "riso", olhar: 0.6, tomba: 4 }) + g(lerp(560, 720, u), 1235, 1.5, `<ellipse rx="70" ry="10" fill="#000" opacity=".15"/><path d="M-74 0 Q-90 -84 -20 -100 Q70 -104 78 -40 Q86 0 60 0Z" fill="#a3907c"/><path d="M-40 -70 Q0 -90 34 -74" stroke="#c3b29c" stroke-width="9" fill="none" stroke-linecap="round"/>`, 90 * u) + quem("viz2", 1040, 1240, 2.2, t, { dir: -1, pose: "leva7", cara: "riso", olhar: 0.6, mao: g(-30, 10, 0.45, saco()) }) + P("menina2", 60, 1255, 2, t, { pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { som: [[0.4, "batida"]] }),
  L1("b", 17, "um povo perfeito.”", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.03];
    return colinas(c, t, "ouro") + clarao(540, 460, 900, 0.95) + raios(540, 420, 1100, t, 28, 0.4) + cam(c, [["mara", -330], ["P:homem2", -110], ["viz0", 120], ["P:menino2", 330], ["idosa", 520], ["P:menina", 720], ["dan", 930], ["viz1", 1180], ["eli", 1410]].map(([n, x], i) => quem(n.replace("P:", ""), x, 1250, 2.05, t, { ...alva(), pose: "ora", cara: "riso", cima: 0.6, k: i * 2 })).join(""));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L1("a", 18, "Zacarias disse ao anjo:", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return doisNoTemplo(t, c, { pose: [[0, "maos"], [0.7, "queixo"]], cara: [[0, "surpresa"], [0.7, "serio"]] }, { pose: "maos", olhar: 0.5 });
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  L1("b", 18, "“Como saberei que isso é verdade?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 520, 760);
    return lugarSanto([540, 760, 1.6], t, { luz: 0.6 }) + clarao(1080, 640, 600, 0.8) + cam(c, quem("zacT", 480, 1500, 3.4, t, { pose: "ombrinhos", cara: [[0, "serio"], [0.8, "surpresa"]], fala: 1, olhar: 0.7, cima: 0.2 })) + pergunta(880, 460, 190, t, 0.4);
  }, { som: [[0.4, "estouro"]] }),
  L1("c", 18, "Pois eu sou velho,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820);
    return lugarSanto(c, t, { luz: 0.5 }) + cam(c, g(170, 1190, 1.2, menora(t)) + quem("zacT", 560, 1245, 2.6, t, { pose: "queixo", cara: "triste", fala: 1, olhar: [[0, 0.6], [0.6, 0]], cima: [[0, 0], [0.6, -0.7]], tomba: 5 }));
  }),
  L1("c", 18, "e a minha mulher já está avançada em anos.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 560, 780), u = pop(t, 0.2, 0.6);
    return lugarSanto(c, t, { luz: 0.5 }) + cam(c, quem("zacT", 240, 1245, 2.3, t, { pose: "peito", cara: "triste", fala: 1, olhar: 0.7, cima: 0.4 })) + quadro(VISTA[0] ? 860 : 770, 520, u * 0.86, "velhaL", `<rect x="-300" y="-220" width="600" height="440" fill="#f2b278"/><path d="M-300 110 H300 V230 H-300Z" fill="#cf9a5e"/>${g(-190, 130, 0.9, casa(200, 210, "#edc88c"))}` + quem("isa", lerp(10, 90, t / d), 200, 1.25, t, { anda: "anda", pose: "bastaoL", tomba: 6, mao: `<path d="M0 -40 V170" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "feliz" }) + g(240, 200, 0.5, galinha(t)));
  }, { som: [[0.3, "estouro"]] }),
  L1("a", 19, "O anjo lhe respondeu: “Eu sou Gabriel,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return lugarSanto([540, 780, 1.3], t, { luz: 1 }) + cam(c, clarao(540, 800, 900, 1) + raios(540, 800, 1000, t, 30, 0.45) + gab(540, 1260, 2.35, t, { pose: [[0, "maos"], [0.9, "peito"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [1, 0]] })) + letreiro("Gabriel", 540, 370, 170, t, 0.9);
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L1("a", 19, "que estou na presença de Deus,", (t, d) => {
    const c = [540, lerp(860, 740, ease(t / d)), 1.04];
    return ret("#5a7ac0") + clarao(540, 260, 1200, 1) + ceuDoPai(t, 1) + cam(c, nuvens6(t, 1190) + gab(540, 1200, 2.4, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.9 }) + [[-190, 1], [1270, -1]].map(([x, l], i) => gab(x, 1140, 1.8, t, { dir: l, pose: "eleva7", cara: "riso", cima: 0.9, k: i * 3 + 7 })).join("") + nuvens6(t + 4, 1290));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L1("a", 19, "e fui enviado para te falar", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760), u = ease(t / d);
    return cam(c, ceu("dia"), 0.08) + ceuDoPai(t, 0.6) + cam(c, nuvem(100, 420, 1.3) + nuvem(980, 330, 1.2) + nuvem(-300, 560, 1.4) + nuvem(1380, 620, 1.4) + g(540, 1330, 2.1, fachada(1, "dia")), 0.8) + cam(c, clarao(lerp(860, 560, u), lerp(480, 720, u), 420, 0.9) + gab(lerp(900, 560, u), lerp(620, 1010, u), 1.6, t, { dir: -1, pose: "aponta7", tomba: 14, cara: "feliz", cima: -0.5 }));
  }, { som: [[0.1, "vento"]] }),
  L1("a", 19, "e te dar esta boa nova.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return doisNoTemplo(t, c, { pose: "peito", cara: "surpresa" }, { pose: "oferece", fala: 1, cara: "riso" }) + cam(c, clarao(585, 860, 190 * pop(t, 0.3), 1) + g(585, 860, 1.3 * pop(t, 0.3), coracao(0, 0, 1, t)));
  }, { tr: "funde", som: [[0.4, "estouro"]] }),
  L1("a", 20, "Desde agora ficarás mudo", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return lugarSanto([540, 760, 1.6], t, { luz: 0.6 }) + multiplica("#4a4a8a", 0.2) + cam(c, quem("zacT", 540, 1500, 3.4, t, { pose: [[0, "maos"], [0.8, "bocaL"]], cara: "surpresa", olhar: [[0, 0.6], [1, 0]], fala: [[0, 1], [0.7, 0]] }));
  }, { tr: "funde", som: [[0.6, "sombra"]] }),
  L1("a", 20, "e não poderás falar", (t, d) => {
    const c = zum(t, d, 1.06, 1), v = pop(t, 0.2, 0.4);
    return lugarSanto(c, t, { luz: 0.7 }) + tab(c, t, { x: 850, s: 1.1, fumo: 0.5 }) + cam(c, quem("zacT", 330, 1245, 2.5, t, { pose: "abre", cara: "surpresa", fala: fala2(t), olhar: 0.3 })) + g(VISTA[0] ? 720 : 690, 520, v, `<path d="M-90 90 L-190 200 L-20 120Z" fill="#fff"/><rect x="-190" y="-120" width="380" height="230" rx="100" fill="#fff"/>${[-80, 0, 80].map((x, i) => `<circle cx="${x}" r="${n1(17 + S(t * 6 + i) * 5)}" fill="#8f88a8"/>`).join("")}`);
  }, { som: [[0.3, "batida"]] }),
  L1("a", 20, "até o dia em que estas coisas acontecerem,", (t, d) => {
    const u = t / d, a = u * PI * 4, c = [540, 780, 1.04], dia = S(a) > 0;
    return cam(c, ceu(dia ? "dia" : "noite"), 0.08) + (dia ? "" : estrelas(t, 80, 900)) + [0, 1].map((k) => { const q = a - k * PI, x = 540 - C(q) * 520, y = 980 - S(q) * 560; return S(q) > 0 ? clarao(x, y, 260, 0.8) + `<circle cx="${n1(x)}" cy="${n1(y)}" r="70" fill="${k ? "#fdf3cf" : "#ffd24a"}"/>` : ""; }).join("") + cam(c, `<path d="M-1200 1040 Q500 930 2300 1040 V2400 H-1200Z" fill="${dia ? "#8fb86a" : "#263a5a"}"/>` + g(540, 1080, 1.5, casa(260, 240, CASAS11[dia ? "dia" : "noite"][1], { luz: dia ? 0 : 0.8 })) + g(130, 1090, 1.5, oliveira(t, 1, OLIVA[dia ? "dia" : "noite"])) + g(1010, 1085, 1.3, oliveira(t, 3, OLIVA[dia ? "dia" : "noite"])));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 20, "porque não deste crédito às minhas palavras,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return doisNoTemplo(t, c, { pose: "peito", cara: "triste", cima: -0.7, inclina: 8 }, { pose: "saudaL", fala: 1, cara: "serio" });
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 20, "que se hão de cumprir a seu tempo.”", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.1, 1.02, 540, 900);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 620, 800, 0.8) + cam(c, `<path d="M-1200 1100 Q500 1050 2300 1100 V2400 H-1200Z" fill="#8a5a34"/><path d="M-1200 1100 Q500 1050 2300 1100 V1130 Q500 1080 -1200 1130Z" fill="#8fb86a"/>` + vezes(9, (i) => { const x = -420 + i * 240, q = cl(u * 1.5 - Math.abs(i - 4) * 0.1); return g(x, 1092, 0.4 + 1.5 * q, `<path d="M0 0 Q6 -60 0 ${n1(-150 * q)}" stroke="#5f9a4a" stroke-width="9" fill="none"/><path d="M0 -50 Q-50 -70 -60 -40 Q-30 -20 0 -40 M0 -70 Q50 -90 60 -60 Q30 -40 0 -60" fill="#78ae58"/>${q > 0.75 ? g(0, -150 * q, (q - 0.75) * 4, vezes(6, (j) => `<ellipse cx="0" cy="-26" rx="15" ry="26" fill="${["#f2a0b0", "#fff", "#f6c95c"][i % 3]}" transform="rotate(${j * 60})"/>`) + `<circle r="13" fill="#e59a2e"/>`) : ""}`); }));
  }, { tr: "luz", som: [[0.4, "passaros"]] }),
  L1("a", 21, "O povo estava à espera de Zacarias", (t, d) => {
    const c = vai(t, d, 480, 600, 1.05);
    return atrio(c, t, "tarde") + cam(c, P("menino", 540, 1255, 2.2, t, { pose: "procura", cara: "surpresa", olhar: S(t * 2) * 0.7, cima: 0.4 }) + quem("eli", 250, 1240, 2.2, t, { pose: "procura", cara: "serio", olhar: 0.5, cima: 0.4 }) + quem("mara", 830, 1240, 2.15, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5, cima: 0.4 }) + alas(t, ["noe", "viz1", "dan", "idosa"], 1235, 2.05, { cara: "surpresa" }));
  }, { musica: "caminho", tr: "desliza", som: [[0.3, "vento"]] }),
  L1("a", 21, "e se admirava de que ele se demorasse no templo.", (t, d) => {
    const c = vai(t, d, 620, 470, 1.05);
    return atrio(c, t, "tarde") + cam(c, P("idoso", 800, 1245, 2.3, t, { dir: -1, pose: "maos", cara: "dorme", tomba: 6 + S(t * 1.6) * 6, inclina: 12 }) + quem("dan", 260, 1240, 2.25, t, { pose: "cochicha", cara: "surpresa", fala: fala2(t), olhar: 0.7 }) + quem("rute", 530, 1240, 2.2, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.7 }) + P("menina2", 1010, 1255, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + quem("viz2", -60, 1235, 2.1, t, { pose: "queixo", cara: "serio", olhar: 0.6 }) + quem("viz0", 1260, 1235, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 })) + pergunta(400, 480, 150, t, 0.6);
  }, { som: [[0.6, "estouro"], [1.6, "risada"]] }),
  L1("a", 22, "Quando saiu, não conseguia falar com eles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800), w = lerp(620, 540, sai(t / 0.8));
    return atrio(c, t, "tarde") + cam(c, clarao(540, 860, 420, 0.7) + quem("zacT", w, 1240, 2.5, t, { anda: t < 0.7 ? "anda" : 0, pose: [[0, "peito"], [0.8, "abre"], [1.7, "bocaL"]], cara: "surpresa", fala: t > 0.8 && t < 1.7 ? fala2(t) : 0, olhar: [[0, 0.3], [1, -0.6], [1.8, 0.6]] }) + quem("eli", 160, 1250, 2.2, t, { pose: "ouvido", cara: "surpresa", olhar: 0.7 }) + quem("mara", 920, 1250, 2.15, t, { dir: -1, pose: "ouvido", cara: "surpresa", olhar: 0.7 }) + alas(t, [null, "dan", "noe", null], 1240, 2.1, { cara: "surpresa" }));
  }, { som: [[0.2, "porta"]] }),
  L1("a", 22, "e entenderam que ele tivera alguma visão no templo.", (t, d) => {
    const c = zum(t, d, 1.08, 1), v = pop(t, 0.6, 0.6);
    return atrio(c, t, "tarde") + cam(c, [["eli", 130], ["mara", 390], ["P:menino", 590], ["dan", 780], ["rute", 1030], ["noe", -140], ["viz1", -390], ["viz0", 1290]].map(([n, x], i) => quem(n.replace("P:", ""), x, 1250, 2.15, t, { pose: i % 2 ? "bocaL" : "peito", cara: [[0, "serio"], [0.6 + i * 0.08, "surpresa"]], cima: 0.7, olhar: (540 - x) / 1400, k: i * 2 })).join("")) + quadro(540, 440, 0.82 * v, "visaoL", `<rect x="-300" y="-220" width="600" height="440" fill="#5a3f8a"/>${clarao(0, 0, 330, 1)}${raios(0, 0, 380, t, 20, 0.5)}` + gab(0, 200, 1.25, t, { pose: "abre" }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  L1("b", 22, "Ele se explicava por acenos e continuou mudo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return atrio(c, t, "tarde") + cam(c, quem("zacT", 420, 1245, 2.5, t, { pose: [[0, "alegria"], [0.9, "abre"], [1.7, "apontaAlto"], [2.4, "bocaL"]], cara: [[0, "surpresa"], [1.7, "riso"]], olhar: [[0, 0], [1.6, 0.5]], cima: 0.2 }) + P("menino2", 800, 1258, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.3, "alegria"], [1.2, "abre"], [2, "apontaAlto"]], cara: "riso", olhar: 0.6 }) + alas(t, ["mara", "eli", "dan", "viz1"], 1240, 2.1, { cara: "surpresa" }));
  }, { som: [[0.9, "risada"]] }),
  L1("a", 23, "Terminados os dias do seu ministério,", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = t / d;
    return atrio(c, t, "noite") + `<circle cx="${n1(lerp(60, 160, u))}" cy="340" r="72" fill="#fdf3cf"/>` + clarao(lerp(60, 160, u), 340, 380, 0.45) + cam(c, quem("zac", 560, 1245, 2.4, t, { pose: "acena", cara: "feliz", olhar: -0.6 }) + g(470, 1080, 0.7, saco()) + quem("pr0", 160, 1240, 2.15, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + quem("pr1", -90, 1235, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + g(960, 1160, 1, candelabro(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 23, "Zacarias voltou para sua casa.", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05), u = ease(t / d);
    return patio(c, t, "madrugada", { aberta: 1 }) + cam(c, quem("isa", 890, 1230, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.6, "alegria"]], cara: "riso", olhar: 0.7 }) + quem("zac", lerp(230, 560, u), 1250, 2.35, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.7 }) + g(lerp(-80, 200, u), 1240, 1.25, burrico(t, { anda: 1 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [1, "passaros"]] }),
  L1("a", 24, "Algum tempo depois, Isabel, sua mulher, concebeu", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 520, 820);
    return salaZ(c, t, "madrugada") + cam(c, clarao(500, 1010, 420 * ease(t / 1), 0.95) + quem("isa", 500, 1250, 2.6, t, { pose: [[0, "maos"], [0.8, "ventre"]], cara: [[0, "feliz"], [1, "surpresa"], [1.7, "riso"]], olhar: 0.1, cima: [[0, 0.3], [1, -0.7]] }));
  }, { tr: "luz", som: [[0.5, "coro"]] }),
  L1("a", 24, "e ficou escondida durante cinco meses, dizendo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return patio(c, t, "noite") + vezes(5, (i) => { const x = 180 + i * 180, y = 520 - S(i / 4 * PI) * 90, s = pop(t, 0.3 + i * 0.35, 0.4); return s <= 0 ? "" : clarao(x, y, 150 * s, 0.6) + `<circle cx="${x}" cy="${n1(y)}" r="${n1(48 * s)}" fill="#fdf3cf"/><circle cx="${x - 14}" cy="${n1(y - 8)}" r="${n1(9 * s)}" fill="#e3d6a8"/>`; }) + cam(c, clarao(800, 900, 300, 0.7) + quem("isa", 800, 1090, 1.55, t, { pose: "ventre", cara: "feliz", olhar: -0.4, cima: 0.5 }) + g(300, 1240, 1.3, ovelha(t)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 25, "“Esta é a graça que o Senhor me fez", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return salaZ([540, 760, 1.5], t, "ouro") + ceuDoPai(t, 0.5) + cam(c, quem("isa", 540, 1490, 3.3, t, { pose: "ora", cara: [[0, "reza"], [0.8, "riso"]], fala: [[0, 1], [2, 0]], cima: 0.6, olhar: 0.1 }));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  L1("a", 25, "nos dias em que se dignou tirar a minha vergonha", (t, d) => {
    const c = zum(t, d, 1.08, 1), u = ease((t - 0.5) / 1.3);
    return salaZ(c, t, "dia") + `<rect width="1080" height="1920" fill="#2a2448" opacity="${(0.62 * (1 - u)).toFixed(2)}"/>` + cam(c, clarao(540, 860, 700 * u, 0.9) + raios(540, 860, 760 * u, t, 24, 0.35) + op(1 - u, g(0, -260 * u, 1, `<path d="M330 1000 Q300 480 540 470 Q780 480 750 1000 Q640 1040 540 1000 Q420 1040 330 1000Z" fill="#6d6a86" opacity=".85"/>`)) + quem("isa", 540, 1250, 2.5, t, { pose: [[0, "peito"], [1, "abre"]], cara: [[0, "triste"], [1, "riso"]], cima: [[0, -0.7], [1.2, 0.5]] }));
  }, { som: [[0.6, "vento"]] }),
  L1("a", 25, "diante dos homens.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 820);
    return salaZ(c, t, "dia") + cam(c, quem("isa", 300, 1245, 2.35, t, { pose: "mostraTabua", cara: "riso", olhar: 0.6, cima: -0.2, mao: "" }) + g(300, 960, 1, `<path d="M-90 -50 L-50 -74 Q0 -50 50 -74 L90 -50 L70 -6 L52 -14 V64 H-52 V-14 L-70 -6Z" fill="#fff6e0" stroke="#e0c48e" stroke-width="6"/><path d="M0 -44 V30" stroke="#cfe0a8" stroke-width="8"/>`, S(t * 3) * 4) + quem("zac", 760, 1245, 2.35, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + g(1040, 1220, 1.1, `<path d="M-150 0 Q0 70 150 0" stroke="#6b4426" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-140 -96 H140 L104 0 H-104Z" fill="#b07a48"/><path d="M-120 -98 Q0 -128 120 -98Z" fill="#cfe0a8"/><path d="M-156 -104 H156 L146 -76 H-146Z" fill="#8a5a34"/>`, S(t * 2.4) * 4));
  }, { som: [[0.3, "risada"]] }),
];
