// inclui: 1-pecas.js
const trouxa = (cor = "#cfa16a") => `<path d="M-60 20 Q-74 -46 0 -54 Q74 -46 60 20 Q0 44 -60 20Z" fill="${cor}"/><path d="M-22 -50 Q-34 -86 0 -66 Q34 -86 22 -50Z" fill="${cor}"/><path d="M-30 -46 Q0 -34 30 -46" stroke="#8a5a2e" stroke-width="7" fill="none"/>`;
const ondas = (t, x, y, x1, cor = "#fff6d6") => vezes(4, (i) => { const u = (t * 0.9 + i / 4) % 1, px = lerp(x, x1, u), r = 30 + 70 * u; return `<path d="M${n1(px)} ${n1(y - r)} Q${n1(px + (x1 > x ? 1 : -1) * r * 0.7)} ${y} ${n1(px)} ${n1(y + r)}" stroke="${cor}" stroke-width="13" stroke-linecap="round" fill="none" opacity="${(S(u * PI) * 0.9).toFixed(2)}"/>`; });
const primas = (t, c, n, m = {}, i = {}, o = {}) => patio(c, t, n, { aberta: 1 }) + cam(c, maria(340, 1245, 2.3, t, { pose: "maos", cara: "riso", olhar: 0.7, ...m }) + quem("isa", 760, 1245, 2.3, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, ...i }) + (o.mais ?? ""));

const planos = [
  L1("a", 39, "Naqueles dias, Maria se levantou", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.2) / 0.6);
    return quartoM(c, t, "ouro") + cam(c, maria(460, 1250, 2.4, t, { ajoelha: 1 - u, pose: [[0, "ora"], [0.8, "leva7"]], cara: "riso", olhar: [[0, 0], [1, 0.6]], cima: 0.2, mao: t > 0.9 ? g(-30, 30, 0.75, trouxa()) : "" }) + g(850, 1235, 1.1, cesto(pao())));
  }, { musica: "caminho", tr: "luz", som: [[0.4, "passaros"]] }),
  L1("a", 39, "e foi às pressas para a região das montanhas,", (t, d) => {
    const c = vai(t, d, 430, 650, 1.04), u = t / d;
    return serra(c, t, "dia") + cam(c, clarao(lerp(240, 680, u), 960, 260, 0.6) + maria(lerp(240, 680, u), 1245, 2.2, t, { anda: "corre", pose: "leva7", cara: "riso", olhar: 0.6, balanca: -1, mao: g(-30, 30, 0.75, trouxa()) }) + g(-160, 1235, 1.25, ovelha(t)) + g(1320, 1235, 1.3, cabra(t, 1, { come: 1 }))) + bando(80 + 600 * u, 400, t, 5, "#fff");
  }, { som: [[0.1, "passos"], [0.7, "passaros"]] }),
  L1("a", 39, "a uma cidade de Judá.", (t, d) => {
    const c = [560, 770, lerp(1.03, 1.14, ease(t / d))], u = t / d;
    return serra(c, t, "tarde", { longe: g(870, 800, 1, clarao(0, -60, 260, 0.8)) }) + cam(c, maria(lerp(300, 420, u), 1235, 1.7, t, { anda: "anda", pose: "leva7", cara: "riso", olhar: 0.7, cima: 0.4, mao: g(-30, 30, 0.75, trouxa()) })) + nomeL("Judá", 560, 420, 170, t, 0.4);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 40, "Entrou na casa de Zacarias", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = sai(t / 1.3);
    return patio(c, t, "ouro", { aberta: 1 }) + cam(c, quem("zac", 760, 1245, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.4, "abre"]], cara: [[0, "surpresa"], [0.6, "riso"]], olhar: 0.7 }) + maria(lerp(40, 330, u), 1245, 2.25, t, { anda: u < 0.96 ? "anda" : 0, pose: "leva7", cara: "riso", olhar: 0.7, mao: g(-30, 30, 0.75, trouxa()) }) + g(1040, 1240, 1.1, galinha(t)));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  L1("a", 40, "e saudou Isabel.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return primas(t, c, "ouro", { pose: [[0, "maos"], [0.3, "acena"]], fala: [[0, 0], [0.3, 1]] }, { cara: "surpresa", pose: "peito", olhar: [[0, -0.4], [0.7, 0.7]] });
  }, { som: [[0.3, "passaros"]] }),
  L1("a", 41, "Assim que Isabel ouviu a saudação de Maria,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 750);
    return patio([700, 760, 1.35], t, "ouro", { aberta: 1 }) + ondas(t, -120, 760, 330) + cam(c, quem("isa", 600, 1490, 3.2, t, { dir: -1, pose: [[0, "maos"], [0.6, "ouvido"]], cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.7, cima: 0.1 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 41, "o menino saltou no seu ventre,", (t, d) => {
    const p = -Math.abs(S(t * 5)) * 70;
    return visao(t, "#c9743f", "#ffd9a0", 540, 720, 1000) + noVentre(t, 540, 720, 1.75, { pulo: p, olhar: 1 }) + faiscas(540, 700, t, 0.3, 22, 480);
  }, { tr: "luz", som: [[0.3, "risada"], [0.7, "batida"]] }),
  L1("a", 41, "e Isabel ficou cheia do Espírito Santo.", (t, d) => {
    const c = [540, lerp(840, 770, ease(t / d)), 1.05], u = ease(t / 1.2);
    return patio(c, t, "ouro", { aberta: 1 }) + ceuDoPai(t, 0.9) + cam(c, quem("isa", 540, 1255, 2.3, t, { pose: [[0, "ventre"], [0.9, "recebe"]], cara: [[0, "surpresa"], [1, "riso"]], cima: 0.8 })) + pomba7(t, lerp(200, 540, u), lerp(210, 350, u) + S(t * 3) * 6, 1.25);
  }, { tr: "funde", som: [[0.2, "vento"], [0.9, "coro"]] }),
  L1("a", 42, "Ela exclamou em alta voz:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 640, 780);
    return primas(t, c, "ouro", { pose: "peito", cara: "surpresa" }, { pose: [[0, "peito"], [0.3, "alegria"]], cara: "riso", fala: [[0, 0], [0.3, 2]], cima: 0.4 });
  }),
  L1("b", 42, "“Bendita és tu entre as mulheres,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760), u = sai(t / 0.9);
    return patio(c, t, "ouro", { aberta: 1 }) + clarao(540, 760, 620, 0.8) + cam(c, raios(540, 760, 700, t, 22, 0.25) + maria(lerp(330, 385, u), 1245, 2.45, t, { pose: "abracaL", cara: "riso", olhar: 0.7 }) + quem("isa", lerp(780, 715, u), 1245, 2.4, t, { dir: -1, pose: "abracaL", cara: "riso", fala: 1, olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("b", 42, "e bendito é o fruto do teu ventre!", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 480, 860), u = ease((t - 0.2) / 0.7);
    return patio(c, t, "ouro", { aberta: 1 }) + cam(c, maria(360, 1245, 2.4, t, { pose: "peito", cara: "feliz", olhar: 0.3, cima: -0.6 }) + luzDoVerbo(t, 366, 1010, 0.8, pop(t, 0.2, 0.8)) + quem("isa", 780, 1245, 2.3, t, { dir: -1, ajoelha: u, pose: "ora", cara: "riso", fala: 1, olhar: 0.7, cima: -0.2 }));
  }, { som: [[0.3, "vento"]] }),
  L1("a", 43, "De onde me vem esta felicidade,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return patio([700, 760, 1.35], t, "ouro", { aberta: 1 }) + clarao(120, 700, 620, 0.8) + cam(c, quem("isa", 560, 1490, 3.2, t, { dir: -1, pose: "ombrinhos", cara: "riso", fala: 1, olhar: [[0, 0.7], [1, 0]], cima: [[0, 0.2], [1, 0.7]], lagrima: 1 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 43, "que venha visitar-me a mãe do meu Senhor?", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return primas(t, c, "ouro", { pose: [[0, "peito"], [1.3, "maos"]], cara: "feliz", cima: -0.1 }, { pose: "ora", fala: 1, inclina: [[0, 0], [0.6, 12], [2, 0]], cima: 0.2 }, { mais: quem("zac", 1050, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) });
  }),
  L1("a", 44, "Pois, assim que a voz da tua saudação", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return visao(t, "#3f7480", "#bfe0c8", 540, 700, 900) + cam(c, maria(250, 1245, 2.3, t, { pose: "acena", cara: "riso", fala: 1, olhar: 0.7 }) + quem("isa", 850, 1245, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 })) + ondas(t, 420, 740, 690);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 44, "chegou aos meus ouvidos,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 560, 740);
    return visao(t, "#3f7480", "#bfe0c8", 540, 700, 900) + ondas(t, -60, 720, 360) + cam(c, quem("isa", 640, 1500, 3.3, t, { dir: -1, pose: "ouvido", cara: [[0, "feliz"], [0.5, "surpresa"], [1, "riso"]], olhar: 0.6 }));
  }),
  L1("a", 44, "o menino saltou de alegria no meu ventre.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), p = -Math.abs(S(t * 5)) * 60;
    return visao(t, "#b5653a", "#ffe3ae", 540, 760, 1000) + cam(c, quem("isa", 230, 1245, 2.3, t, { pose: "ventre", cara: "riso", fala: 1, olhar: 0.5, cima: -0.3 }) + noVentre(t, 730, 690, 1.35, { pulo: p })) + vezes(9, (i) => { const a = i * 0.7 + t * 1.2; return estrelinha(730 + C(a) * 310, 690 + S(a) * 290, 1.3, t * 90 + i * 40, 0.6 + 0.4 * S(t * 4 + i)); });
  }, { tr: "luz", som: [[0.2, "risada"], [0.7, "batida"]] }),
  L1("a", 45, "Bem-aventurada és tu, que creste,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 480, 750);
    return patio([540, 760, 1.3], t, "ouro", { aberta: 1 }) + clarao(430, 740, 760, 0.9) + raios(430, 740, 800, t, 26, 0.3) + cam(c, maria(400, 1480, 3.1, t, { pose: "peito", cara: "riso", olhar: 0.3, cima: 0.1 }) + quem("isa", 960, 1500, 2.8, t, { dir: -1, pose: "estende", cara: "riso", fala: 1, olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L1("a", 45, "porque se hão de cumprir as coisas", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.03], u = ease(t / d);
    return serra(c, t, "madrugada") + clarao(540, lerp(900, 640, u), 700, 1) + raios(540, lerp(900, 640, u), 800, t, 26, 0.4) + `<circle cx="540" cy="${n1(lerp(900, 640, u))}" r="90" fill="#fff6d8"/>` + cam(c, `<path d="M-1200 1090 Q500 1040 2300 1090 V2400 H-1200Z" fill="#8f8a6a"/>` + maria(370, 1250, 2.3, t, { pose: "ombro", cara: "riso", olhar: 0.2, cima: 0.7 }) + quem("isa", 690, 1250, 2.25, t, { dir: -1, pose: "ora", cara: "riso", fala: 1, cima: 0.7 }));
  }, { som: [[0.3, "passaros"]] }),
  L1("a", 45, "que da parte do Senhor te foram ditas.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 520, 780), u = pop(t, 0.2, 0.6);
    return patio(c, t, "tarde", { aberta: 1 }) + cam(c, maria(290, 1245, 2.35, t, { pose: "ora", cara: "feliz", olhar: 0.4, cima: 0.6 })) + quadro(VISTA[0] ? 860 : 750, 570, u * 0.92, "gabV", `<rect x="-300" y="-220" width="600" height="440" fill="#fbe8c4"/>${clarao(0, 0, 340, 1)}${raios(0, 0, 380, t, 20, 0.4)}` + gab(0, 205, 1.3, t, { pose: "saudaL" }));
  }, { tr: "funde", som: [[0.3, "estouro"]] }),
];
