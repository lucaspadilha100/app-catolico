// inclui: 1-pecas.js
// Maria à esquerda, Gabriel à direita e longe: ele nunca encosta nela
const encontro = (t, c, n = "luz", m = {}, a = {}, o = {}) => quartoM(c, t, n, o) + cam(c, clarao(850, 800, 560, 0.85) + (o.semRaios ? "" : raios(850, 780, 560, t, 24, 0.28)) + clarao(235, 860, 380, 0.5) + gabR(860, 1200, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6, ...a }) + maria(235, 1245, 2.2, t, { pose: "peito", olhar: 0.7, cima: 0.2, ...m }));
const closeM = (t, c, n, o = {}) => quartoM([540, 760, 1.45], t, n, { semMoveis: 1 }) + clarao(540, 760, 820, 0.7) + cam(c, maria(540, 1490, 3.2, t, o));
const oficina = (c, t) => ret("#b98652") + cam(c, `<rect x="-900" y="-500" width="2900" height="1660" fill="#d9a870"/>${vezes(9, (i) => `<path d="M${-820 + i * 330} -400 V1100" stroke="#c08f58" stroke-width="10"/>`)}<path d="M350 760 V480 H730 V760Z" fill="#aee0f5"/><path d="M350 760 V700 Q540 640 730 710 V760Z" fill="#a9c98a"/><path d="M350 760 V480 H730 V760Z" fill="none" stroke="#7a4a2c" stroke-width="22"/>${[[-120, 480], [30, 480], [960, 480], [1120, 480], [-300, 480], [1300, 480]].map(([x, y], i) => `<path d="M${x} ${y} v${120 + (i % 2) * 40}" stroke="#7a4a2c" stroke-width="16" stroke-linecap="round"/><rect x="${x - 34}" y="${y + 100 + (i % 2) * 40}" width="68" height="${i % 2 ? 30 : 84}" rx="6" fill="${i % 2 ? "#8d8894" : "#c9b9a0"}"/>`).join("")}<path d="M-900 470 H290 M790 470 H2000" stroke="#7a4a2c" stroke-width="20"/>`, 0.75) + cam(c, `<path d="M-1200 1080 H2300 V2400 H-1200Z" fill="#a8733f"/>${vezes(16, (i) => `<path d="M${-420 + i * 120} ${1140 + (i * 53) % 110} q14 -22 28 0 q-6 14 -16 4" stroke="#ecc992" stroke-width="7" fill="none"/>`)}`) + feixe(540, 480, 420, 1300, 170, 330, 0.25);
const luas = (t, n, y, r, x0, x1, ini = 0.2, passo = 0.25) => vezes(n, (i) => { const x = lerp(x0, x1, n > 1 ? i / (n - 1) : 0.5), s = pop(t, ini + i * passo, 0.4), q = y - S((i / Math.max(1, n - 1)) * PI) * 70; return s <= 0 ? "" : clarao(x, q, r * 3 * s, 0.6) + `<circle cx="${n1(x)}" cy="${n1(q)}" r="${n1(r * s)}" fill="#fdf3cf"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(q - r * 0.15)}" r="${n1(r * 0.18 * s)}" fill="#e3d6a8"/>`; });

const planos = [
  L1("a", 26, "No sexto mês de Isabel,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return patio(c, t, "ouro", { aberta: 1 }) + cam(c, `<path d="M-420 470 Q100 540 620 460" stroke="#8a5a34" stroke-width="7" fill="none"/>` + vezes(6, (i) => { const x = -330 + i * 165, y = 478 + S(((i + 0.6) / 6) * PI) * 24; return g(x, y + 60, 0.75, `<path d="M-90 -50 L-50 -74 Q0 -50 50 -74 L90 -50 L70 -6 L52 -14 V64 H-52 V-14 L-70 -6Z" fill="${["#fff6e0", "#cfe0a8", "#f3c9b4"][i % 3]}"/>`, S(t * 2 + i) * 5); }) + quem("isa", 420, 1245, 2.35, t, { pose: [[0, "maos"], [0.8, "ventre"]], cara: "riso", olhar: 0.2, cima: -0.4 }) + g(-140, 1240, 1.1, galinha(t)) + g(1010, 1240, 1.2, ovelha(t, 2)));
  }, { musica: "sereno", tr: "luz", som: [[0.3, "passaros"]] }),
  L1("a", 26, "o anjo Gabriel foi enviado por Deus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740), u = ease(t / d);
    return ret("#5f86cf") + ceuDoPai(t, 1) + cam(c, nuvens6(t, 1240) + gab(540, lerp(980, 1180, u), 2.4, t, { pose: [[0, "ora"], [1.1, "abre"]], cara: "riso", cima: [[0, 0.8], [1, -0.4]], olhar: [[0, 0], [1.2, 0.4]] }) + nuvens6(t + 5, 1330, 9, "#ffffff"));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L1("a", 26, "a uma cidade da Galileia chamada Nazaré,", (t, d) => {
    const c = [540, 780, lerp(1, 1.13, ease(t / d))], u = ease(t / 1.5);
    return nazare(c, t, "madrugada", { luz: 0.5 }) + clarao(lerp(860, 540, u), lerp(260, 560, u), 260, 1) + raios(lerp(860, 540, u), lerp(260, 560, u), 200, t, 18, 0.5) + cam(c, g(-200, 1240, 1.2, ovelha(t)) + g(1290, 1240, 1.2, galo(t, 0, t > 1 ? 1 : 0))) + nomeL("Nazaré", 540, 400, 170, t, 0.7);
  }, { tr: "funde", som: [[0.2, "vento"], [1, "passaros"]] }),
  L1("a", 27, "a uma virgem desposada", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 480, 800);
    return quartoM(c, t, "manha", { semMoveis: 1 }) + cam(c, g(200, 1190, 1.6, tear(t)) + g(1010, 1190, 1.5, lirio(t)) + maria(600, 1245, 2.35, t, { dir: -1, pose: "tabuinha", cara: "feliz", olhar: 0.7, cima: -0.2 }));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  L1("a", 27, "com um homem chamado José,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return oficina(c, t) + cam(c, P("jose", 520, 1235, 2.2, t, { pose: "leva7", cara: "feliz", olhar: 0.3, cima: [[0, -0.5], [1.3, 0]] }) + g(640, 1190, 1.05, mesa(320, `<rect x="-250" y="-52" width="480" height="30" rx="6" fill="#ecc992"/>`)) + g(620 + S(t * 6) * 90, 1118, 1, `<rect x="-62" y="-32" width="124" height="38" rx="12" fill="#7a4a2c"/><path d="M-20 -32 q14 -40 40 -20" stroke="#7a4a2c" stroke-width="14" fill="none"/>`) + vezes(4, (i) => `<path d="M${n1(740 + i * 30)} ${n1(1090 - ((t * 120 + i * 40) % 90))} q12 -18 24 0" stroke="#fbe6bd" stroke-width="7" fill="none"/>`)) + nomeL("José", 540, 375, 180, t, 0.5);
  }, { tr: "desliza", som: [[0.2, "batida"], [0.8, "batida"]] }),
  L1("a", 27, "da casa de Davi.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 740);
    return belem7(c, t, "noite") + cam(c, clarao(540, 780, 460, 0.8) + quem("davi", 540, 1245, 2.5, t, { pose: "leva7", cara: "riso", olhar: 0.4, cima: 0.5, mao: g(-30, 30, 0.8, harpa) }) + g(180, 1245, 1.4, ovelha(t)) + g(900, 1250, 1.4, ovelha(t, 3)));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L1("b", 27, "O nome da virgem era Maria.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 780);
    return quartoM(c, t, "manha") + cam(c, clarao(540, 840, 560, 0.85) + maria(540, 1255, 2.25, t, { pose: [[0, "maos"], [0.9, "ora"]], cara: "riso", olhar: [[0, -0.5], [0.9, 0]], cima: 0.2 })) + nomeL("Maria", 520, 375, 170, t, 0.6);
  }, { tr: "luz", som: [[0.5, "coro"]] }),
  L1("a", 28, "Entrando onde ela estava, o anjo lhe disse:", (t, d) => {
    const c = zum(t, d, 1.1, 1), u = ease((t - 0.2) / 1.1);
    return quartoM(c, t, u > 0.5 ? "luz" : "manha") + clarao(880, 780, 900 * u, 1) + cam(c, raios(860, 780, 640 * u, t, 26, 0.45) + op(u, gabR(lerp(980, 860, u), 1200, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6 })) + maria(235, 1245, 2.2, t, { dir: 1, pose: [[0, "ora"], [0.9, "peito"]], cara: [[0, "reza"], [0.7, "surpresa"]], olhar: [[0, -0.3], [0.9, 0.7]], cima: 0.2 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 28, "“Deus te salve, cheia de graça,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 600, 780), u = ease((t - 0.3) / 0.8);
    return encontro(t, c, "luz", { pose: "peito", cara: "surpresa" }, { ajoelha: u, pose: [[0, "maos"], [0.4, "saudaL"]], cara: "riso", fala: 1, inclina: 8 * u, cima: 0.2 });
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 28, "o Senhor é contigo;", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.06];
    return quartoM(c, t, "luz") + ceuDoPai(t, 0.8) + cam(c, clarao(540, 860, 620, 1) + maria(540, 1250, 2.5, t, { pose: [[0, "peito"], [0.8, "ora"]], cara: [[0, "surpresa"], [1, "feliz"]], cima: 0.6 }));
  }, { som: [[0.2, "vento"]] }),
  L1("a", 28, "bendita és tu entre as mulheres.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return visao(t, "#5a7fc4", "#f3e2c8", 540, 760, 900) + cam(c, raios(540, 760, 900, t, 28, 0.45) + clarao(540, 800, 560, 0.9) + [["rute", 130], ["viz1", 330], ["mara", 760], ["P:menina", 940], ["viz0", -110], ["P:mulher2", -340], ["idosa", 1160], ["P:mulher", 1400]].map(([n, x], i) => quem(n.replace("P:", ""), x, 1205, 1.9, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "ora" : "peito", cara: "riso", olhar: 0.7, cima: 0.3, k: i * 2 })).join("") + maria(540, 1250, 2.6, t, { pose: "ora", cara: "feliz", cima: 0.3 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L1("a", 29, "Ao ouvir isso, ela se perturbou", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return closeM(t, c, "luz", { pose: [[0, "ora"], [0.5, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [1.2, -0.2]], cima: [[0, 0.3], [1.2, -0.4]] });
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 29, "com as suas palavras", (t, d) => {
    const c = vai(t, d, 640, 480, 1.05);
    return encontro(t, c, "luz", { pose: "peito", cara: "surpresa", olhar: [[0, 0.7], [0.9, -0.5]] }, { pose: "maos", cima: -0.1 });
  }),
  L1("a", 29, "e pensava consigo que saudação seria aquela.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 480, 780);
    return quartoM(c, t, "azul") + cam(c, clarao(400, 860, 460, 0.7) + maria(420, 1250, 2.5, t, { pose: "queixo", cara: "feliz", olhar: [[0, -0.5], [1.4, 0.3]], cima: [[0, -0.3], [1.4, 0.6]] })) + vezes(7, (i) => { const u = (t * 0.3 + i / 7) % 1; return estrelinha(620 + S(i * 2 + t) * 60 + u * 160, 760 - u * 380, 1.2 + sem(i), t * 60 + i * 40, S(u * PI)); });
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L1("a", 30, "Então o anjo lhe disse: “Não temas, Maria,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 620, 760);
    return quartoM([540, 760, 1.4], t, "luz", { semMoveis: 1 }) + clarao(620, 760, 900, 1) + raios(620, 760, 900, t, 26, 0.3) + cam(c, gabR(620, 1470, 3.1, t, { dir: -1, pose: [[0, "maos"], [1.1, "saudaL"]], fala: [[0, 0], [1, 1]], cara: "riso", olhar: 0.5 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L1("a", 30, "pois achaste graça diante de Deus.", (t, d) => {
    const c = [540, lerp(720, 800, ease(t / d)), lerp(1.12, 1.02, ease(t / d))];
    return quartoM(c, t, "luz") + ceuDoPai(t, 1) + cam(c, maria(540, 1250, 2.5, t, { pose: [[0, "peito"], [0.7, "recebe"]], cara: [[0, "surpresa"], [0.8, "riso"]], cima: 0.8 })) + vezes(12, (i) => { const u = (t * 0.35 + sem(i)) % 1; return g(240 + sem(i + 3) * 600, 260 + u * 760, 0.42 * S(u * PI), flor(t, i, ["#fff", "#f6c95c"][i % 2]), u * 120); });
  }, { som: [[0.2, "coro"]] }),
  L1("a", 31, "Eis que conceberás no teu ventre", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return ret("#2f4a8f") + estrelas(t, 80, 1100) + clarao(540, 900, 900, 0.8) + cam(c, luzDoVerbo(t, 540, 400 + S(t * 2) * 10, 1.3, pop(t, 0.1, 0.8)) + maria(540, 1255, 2.25, t, { pose: "ventre", cara: "feliz", cima: 0.7 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L1("a", 31, "e darás à luz um filho,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return belem7(c, t, "noite") + cam(c, clarao(540, 900, 620, 1) + raios(540, 900, 700, t, 24, 0.35) + comBebe("maria", 540, 1255, 2.6, t, { santo: 1, acordado: 1, manta: "#fff3d6" }, { cara: "riso", inclina: S(t * 1.6) * 5 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L1("a", 31, "e lhe porás o nome de Jesus.", (t, d) => {
    const u = pop(t, 0.1, 0.6);
    return visao(t, "#c98a3a", "#fff0c8", 540, 860, 1000) + raios(540, 880, 1000, t, 30, 0.5) + g(540, 900, 3.5 * u, nenem(t, { santo: 1, acordado: 1, manta: "#fffaf0" }), S(t * 2) * 3) + nomeL("Jesus", 540, 470, 250, t, 0.8) + faiscas(540, 820, t, 0.8, 24, 480);
  }, { tr: "luz", som: [[0.8, "estouro"]] }),
  L1("a", 32, "Ele será grande", (t, d) => {
    const c = [540, lerp(880, 760, ease(t / d)), 1.05];
    return serra(c, t, "ouro", { semVila: 1 }) + clarao(540, 760, 900, 1) + raios(540, 760, 1000, t, 30, 0.4) + cam(c, J(540, 1250, 2.9, t, { pose: [[0, "peito"], [0.6, "acolhe"]], cara: "riso" }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 32, "e será chamado Filho do Altíssimo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return jordao(c, t, "ouro") + ceuDoPai(t, 1) + cam(c, J(540, 1262, 2.3, t, { pose: "ora", cara: "reza", cima: 0.6 }) + P("joao", 190, 1235, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.5 }) + rio7("M-1200 1270 Q540 1230 2300 1270", 90, t, 1)) + pomba7(t, 540, lerp(230, 390, ease(t / 1.2)), 1.15);
  }, { som: [[0.2, "agua"], [0.8, "coro"]] }),
  L1("b", 32, "O Senhor Deus lhe dará o trono de seu pai Davi,", (t, d) => {
    const c = zum(t, d, 1, 1.09);
    return palacioDavi(c, t) + ceuDoPai(t, 0.7) + cam(c, g(600, 1130, 1.7, trono) + clarao(600, 780, 520, 0.9) + raios(600, 760, 560, t, 22, 0.4) + J(600, 1130, 2.1, t, { pose: "acolhe", cara: "feliz" }) + quem("davi", 190, 1255, 2.2, t, { ajoelha: ease((t - 0.4) / 0.7), pose: "estende", cara: "riso", olhar: 0.7, cima: 0.6 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  L1("b", 32, "e ele reinará eternamente na casa de Jacó,", (t, d) => {
    const c = vai(t, d, 480, 600, 1.04);
    return acampamento(c, t, "ouro") + cam(c, clarao(540, 800, 560, 1) + J(540, 1230, 2.5, t, { pose: "abre", cara: "riso", olhar: S(t * 1.5) * 0.5 }) + [["mara", 150], ["P:menino2", 320], ["dan", 930], ["P:menina", 760], ["eli", -90], ["viz1", 1170], ["noe", -340], ["P:homem2", 1400]].map(([n, x], i) => quem(n.replace("P:", ""), x, 1262, 2, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "ora" : "alegria", cara: "riso", olhar: 0.7, cima: 0.3, k: i * 2 })).join(""));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  L1("b", 33, "e o seu reino não terá fim.”", (t, d) => {
    const u = sai(t / 1.2), c = zum(t, d, 1.08, 1);
    return ret("#101a48") + estrelas(t, 130, 1900) + cam(c, clarao(540, 640, 1000 * u, 1) + raios(540, 640, 1200 * u, t, 34, 0.45) + `<circle cx="540" cy="1560" r="620" fill="url(#terra)"/><path d="M100 1180 Q300 960 520 1010 Q560 1100 430 1160 Q300 1240 100 1180Z M620 980 Q820 960 960 1140 Q860 1260 720 1180Z" fill="#6cbf5a"/>` + J(540, 990, 2.3, t, { pose: "abre", cara: "riso" }));
  }, { tr: "luz", som: [[0.2, "coro"], [0.6, "vento"]] }),
  L1("a", 34, "Maria disse ao anjo:", (t, d) => {
    const c = zum(t, d, 1.09, 1);
    return encontro(t, c, "luz", { pose: [[0, "peito"], [0.6, "maos"]], cara: "feliz", fala: [[0, 0], [0.7, 1]] }, { pose: "peito" });
  }, { tr: "luz" }),
  L1("a", 34, "“Como se fará isso, se eu não conheço homem?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return closeM(t, c, "luz", { pose: "peito", cara: "feliz", fala: [[0, 1], [2.3, 0]], olhar: 0.6, cima: 0.3 }) + clarao(1080, 620, 480, 0.8);
  }, { som: [[0.3, "vento"]] }),
  L1("a", 35, "O anjo lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 640, 780);
    return encontro(t, c, "luz", { pose: "maos", cara: "feliz" }, { pose: [[0, "maos"], [0.5, "apontaAlto"]], fala: 1, cima: 0.6, cara: "riso" });
  }),
  L1("a", 35, "“O Espírito Santo descerá sobre ti,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1.4);
    return quartoM(c, t, "luz") + ceuDoPai(t, 0.9) + cam(c, maria(540, 1255, 2.2, t, { pose: "recebe", cara: "surpresa", cima: 0.8 })) + pomba7(t, 540 + S(t * 1.5) * 20, lerp(200, 370, u), 1.25);
  }, { tr: "luz", som: [[0.1, "vento"], [0.8, "coro"]] }),
  L1("a", 35, "e o poder do Altíssimo te cobrirá", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1.3);
    return quartoM(c, t, "azul") + ceuDoPai(t, 1) + cam(c, maria(540, 1250, 2.35, t, { pose: "ora", cara: "feliz", cima: 0.7 })) + vezes(9, (i) => nuvem(540 + (i - 4) * lerp(330, 150, u), 380 + (i % 2) * 50 - 160 * (1 - u) + S(t + i) * 10, 1.3, 0.95 * u, i % 2 ? "#fff3cc" : "#fffdf4"));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 35, "com a sua sombra.", (t, d) => {
    const c = zum(t, d, 1.05, 1.13, 540, 800), u = ease(t / 0.9);
    return quartoM(c, t, "azul") + ret("#6f86c8", 0.35 * u) + cam(c, vezes(11, (i) => nuvem(540 + (i - 5) * 150, 360 + Math.abs(i - 5) * 46 + S(t + i) * 10, 1.45, 0.95, i % 2 ? "#dfe8ff" : "#fffaf0")) + clarao(540, 860, 520, 1) + maria(540, 1250, 2.35, t, { pose: "ora", cara: "reza", cima: 0.3 }) + vezes(2, (l) => vezes(4, (i) => nuvem(540 + (l ? 1 : -1) * (390 + i * 60), 720 + i * 130 + S(t * 0.8 + i) * 12, 1.2, 0.8, "#eef2ff"))));
  }, { som: [[0.3, "vento"]] }),
  L1("b", 35, "Por isso mesmo, o Santo que há de nascer de ti", (t, d) => {
    const u = ease(t / 1.2);
    return ret("#1f2f6f") + estrelas(t, 90, 1700) + clarao(540, 740, 1100, 0.9) + luzDoVerbo(t, 540, 720, 2.6, u) + vezes(12, (i) => { const a = i * PI / 6 + t * 0.25; return estrelinha(540 + C(a) * 430, 720 + S(a) * 380, 1.4, t * 60 + i * 30, u); });
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L1("b", 35, "será chamado Filho de Deus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 820);
    return ret("#2a3f86") + ceuDoPai(t, 1) + cam(c, nuvens6(t, 1250) + clarao(540, 940, 520, 1) + g(540, 1010, 2.6, nenem(t, { santo: 1, acordado: 1, manta: "#fffaf0" })) + gab(60, 1235, 1.7, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: -0.4, k: 9 }) + gab(1020, 1235, 1.7, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", cima: -0.4, k: 3 }) + nuvens6(t + 4, 1340, 9, "#fff"));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  L1("a", 36, "Eis que também Isabel, tua parenta,", (t, d) => {
    const c = vai(t, d, 480, 600, 1.05), u = t / d;
    return patio(c, t, "dia", { aberta: 1 }) + cam(c, quem("isa", 400, 1245, 2.35, t, { pose: "leva7", cara: "riso", olhar: 0.4, mao: g(-30, 40, 0.6, cesto(uvas(1.3))) }) + g(lerp(760, 880, u), 1245, 1.1, galinha(t, 0, { anda: 1 })) + g(lerp(680, 800, u), 1255, 0.55, galinha(t, 2, { anda: 1 })));
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  L1("a", 36, "concebeu um filho na sua velhice,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaZ(c, t, "dia") + cam(c, clarao(400, 1000, 380, 0.8) + quem("isa", 390, 1245, 2.4, t, { pose: "ventre", cara: "riso", olhar: 0.5, cima: -0.3 }) + quem("zac", 760, 1245, 2.4, t, { dir: -1, pose: [[0, "peito"], [0.8, "alegria"]], cara: "riso", olhar: 0.7 }));
  }, { som: [[0.8, "risada"]] }),
  L1("a", 36, "e este é o sexto mês", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return serra(c, t, "noite") + luas(t, 6, 520, 56, 130, 950, 0.05, 0.12) + cam(c, g(250, 1240, 1.4, ovelha(t)) + g(560, 1250, 1.3, ovelha(t, 2)) + g(840, 1240, 1.4, ovelha(t, 4)) + g(-200, 1245, 1.4, ovelha(t, 5)) + g(1250, 1245, 1.4, ovelha(t, 7)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 36, "daquela que é chamada estéril,", (t, d) => {
    const c = zum(t, d, 1.05, 1.13, 540, 720), u = ease((t - 0.3) / 1.3);
    return cam(c, ceu("madrugada"), 0.08) + clarao(540, 620, 760 * u, 0.9) + cam(c, `<path d="M-1200 1120 Q500 1060 2300 1120 V2400 H-1200Z" fill="#a08a7a"/>` + op(u, `<path d="M-1200 1120 Q500 1060 2300 1120 V2400 H-1200Z" fill="#8fb86a"/>`) + g(540, 1130, 1.9, `<path d="M-30 6 Q-6 -120 -14 -240 M-12 -140 Q-90 -190 -130 -290 M-10 -190 Q70 -230 120 -330 M-14 -240 Q-20 -310 -50 -370 M-14 -240 Q20 -300 30 -390 M-90 -210 L-170 -230 M80 -250 L160 -260" stroke="#7a5a48" stroke-width="22" fill="none" stroke-linecap="round"/>${vezes(22, (i) => { const [x, y] = [[-130, -290], [120, -330], [-50, -370], [30, -390], [-170, -230], [160, -260], [-70, -200], [60, -230], [-14, -300], [-110, -250], [100, -290]][i % 11], q = cl(u * 1.8 - (i % 11) * 0.08); return g(x + (sem(i) - 0.5) * 50, y + (sem(i + 5) - 0.5) * 50, q * (0.9 + sem(i) * 0.5), i % 2 ? vezes(5, (j) => `<circle cx="${n1(C(j * 1.257) * 17)}" cy="${n1(S(j * 1.257) * 17)}" r="14" fill="#fff"/>`) + `<circle r="9" fill="#f2a0b0"/>` : `<ellipse rx="30" ry="15" fill="#8cc063" transform="rotate(${i * 40})"/>`); })}`));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  L1("a", 37, "porque para Deus nada é impossível.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return acampamento(c, t, "noite") + cam(c, estrelas(t, 80, 800, 40), 0.12) + cam(c, clarao(540, 860, 620, 0.9) + g(150, 1130, 1.9, `<path d="M-150 0 L-20 -230 L150 0Z" fill="#c9a27a"/><path d="M-20 -230 L-60 0 H40Z" fill="#ffd58a"/>`) + quem("abraao", 330, 1245, 2.4, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + comBebe("idosa", 740, 1245, 2.35, t, { acordado: 1, manta: "#f6dfa8", cabelo: "#6b3f22" }, { dir: -1, roupa: { tunica: "#f3dcc0", manto: "#8a4f86", veu: "#e6c9e0" } }));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  L1("a", 38, "Então Maria disse:", (t, d) => {
    const c = zum(t, d, 1.08, 1), u = ease((t - 0.3) / 0.7);
    return encontro(t, c, "luz", { ajoelha: u, pose: [[0, "peito"], [0.5, "ora"]], cara: "feliz", cima: 0.4 }, { pose: "ora" });
  }, { tr: "luz" }),
  L1("a", 38, "“Eis aqui a escrava do Senhor;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return quartoM([540, 760, 1.45], t, "luz", { semMoveis: 1 }) + ceuDoPai(t, 0.7) + cam(c, maria(540, 1490, 3.2, t, { pose: [[0, "ora"], [0.7, "recebe"]], cara: "riso", fala: [[0, 1], [1.7, 0]], cima: 0.6, olhar: 0.2 }));
  }, { som: [[0.3, "vento"]] }),
  L1("a", 38, "faça-se em mim segundo a tua palavra.”", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 860), u = ease(t / 1.7), v = ease((t - 1.5) / 0.6);
    return quartoM(c, t, "luz") + ceuDoPai(t, 1) + cam(c, clarao(540, 1000, 1000 * v, 0.95 * v) + raios(540, 1000, 900 * v, t, 26, 0.4) + maria(540, 1250, 2.35, t, { ajoelha: 1, pose: [[0, "recebe"], [1.6, "peito"]], cara: [[0, "feliz"], [1.4, "reza"]], cima: [[0, 0.8], [1.6, 0.1]] }) + luzDoVerbo(t, 540, lerp(320, 1130, u), 1.1 - v * 0.15));
  }, { tr: "funde", som: [[0.2, "vento"], [1.3, "coro"]] }),
  L1("b", 38, "E o anjo se afastou dela.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.2) / 1.4);
    return quartoM(c, t, "ouro") + cam(c, clarao(lerp(830, 740, u), lerp(800, 420, u), 460 * (1 - u * 0.4), 0.9) + op(1 - u * 0.45, gabR(lerp(850, 740, u), lerp(1200, 660, u), lerp(2.1, 1.1, u), t, { dir: -1, pose: "ora", cara: "riso", cima: -0.3 })) + clarao(300, 1090, 260, 0.85) + maria(300, 1250, 2.35, t, { ajoelha: 1, pose: "ora", cara: [[0, "feliz"], [1.2, "reza"]], olhar: [[0, 0.6], [1.2, 0]], cima: 0.3 }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
];
