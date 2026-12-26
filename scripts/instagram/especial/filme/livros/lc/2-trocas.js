// inclui: 2-pecas.js
const planos = [
  L2("a", 21, "para a circuncisão do menino,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = sai(t / 1.2);
    return sinag(c, t, "ouro") + clarao(400, 820, 560, 0.8) + cam(c, comBebe("maria", lerp(160, 390, u), 1245, 2.25, t, { santo: 1, acordado: 1 }, { anda: u < 0.96 ? "anda" : 0, cara: "feliz", olhar: 0.5 }) + jose(lerp(-90, 130, u), 1245, 2.3, t, { anda: u < 0.96 ? "anda" : 0, pose: "peito", olhar: 0.7 }) + quem("sacer", 800, 1245, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.8, "acolhe"]], cara: "riso", olhar: 0.7, cima: -0.2 }) + quem("eli", 1060, 1240, 2.05, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + quem("viz1", -140, 1240, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),
  L2("b", 21, "deram-lhe o nome de Jesus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return sinag(c, t, "ouro") + ceuDoPai(t, 0.8) + clarao(540, 840, 900, 1) + cam(c, raios(540, 860, 800, t, 26, 0.35) + maria(200, 1245, 2.25, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: -0.1 }) + comBebe("jose", 540, 1250, 2.35, t, { santo: 1, acordado: 1 }, { cara: "riso", fala: 1 }) + quem("sacer", 890, 1245, 2.2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 })) + nomeL("Jesus", 540, 400, 200, t, 0.3, OURO2);
  }, { som: [[0.3, "coro"]] }),
  L2("a", 17, "a respeito deste menino.", (t, d) => {
    const c = zum(t, d, 1, 1.07), v = pop(t, 0.15, 0.6);
    return campoL(c, t, "noite") + cam(c, clarao(690, 560, 720 * v, 1) + raios(690, 560, 780 * v, t, 22, 0.45) + g(690, 560, v, `<circle r="262" fill="#5a3c22"/><circle r="262" fill="none" stroke="${OURO2}" stroke-width="16"/>` + g(0, 60, 1.6, cocho2(t))) + gabR(210, 900, 1.6, t, { voa: 1, pose: "aponta", fala: 1, olhar: 0.8 }) + P("pastor", 300, 1270, 1.9, t, { cara: "surpresa", olhar: 0.6, cima: 0.8, pose: "peito" }) + zagal(570, 1275, 2, t, { cara: "riso", pose: "aponta", cima: 0.9 }) + pastorB(840, 1270, 1.9, t, { dir: -1, cara: "surpresa", cima: 0.8, olhar: 0.5, pose: "maos" }) + g(-160, 1240, 1.4, ovelha(t)) + g(1200, 1240, 1.4, ovelha(t, 2)));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L2("b", 18, "também do que os pastores lhes contavam.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return mercado(c, t) + cam(c, zagal(540, 1180 + salto(t % 0.9, 0.1, 50, 0.45), 2.1, t, { pose: [[0, "acolhe"], [0.9, "alegria"]], cara: "riso", fala: 2, cima: 0.4 }) + g(540, 1250, 1.1, `<rect x="-120" y="-66" width="240" height="70" rx="10" fill="#9a6538"/>`) + P("pastor", 190, 1250, 2.05, t, { pose: "abre", cara: "riso", fala: 1, olhar: 0.6 }) + P("menina", 830, 1260, 2.1, t, { dir: -1, cara: "riso", pose: [[0, "maos"], [1, "alegria"]], olhar: 0.7, cima: 0.3, k: 6 }) + P("idosa", 1060, 1245, 2, t, { dir: -1, cara: "surpresa", pose: "peito", olhar: 0.7, k: 8 }) + pastorB(-90, 1245, 2, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + quem("eli", 1290, 1245, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 })) + balao(VISTA[0] ? 760 : 700, VISTA[0] ? 420 : 460, 1.15 * pop(t, 0.35, 0.5), clarao(0, -30, 150, 0.8) + g(0, 64, 0.8, gabR(0, 0, 1, t, { pose: "acolhe" })), 0);
  }, { som: [[0.3, "risada"], [1.2, "risada"]] }),
  L2("c", 21, "como o anjo o tinha chamado", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), v = pop(t, 0.4, 0.5);
    return quartoM(c, t, "luz") + cam(c, clarao(820, 800, 620, 0.9) + raios(820, 800, 620, t, 20, 0.3) + maria(VISTA[0] ? 200 : 230, 1245, 2.2, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: "feliz", olhar: 0.7, cima: 0.2 }) + gabR(VISTA[0] ? 880 : 830, 1245, 2.15, t, { dir: -1, pose: "peito", fala: 1, cara: "feliz", olhar: 0.7 })) + nomeL("Jesus", 500, VISTA[0] ? 400 : 420, 190, t, 0.45, OURO2);
  }, { tr: "funde", som: [[0.2, "vento"], [0.5, "coro"]] }),
  L2("a", 27, "para cumprir por ele o que mandava o costume da lei,", (t, d) => {
    const v = ease((t - 0.6) / 0.6), c = zum(t, d, 1.02, 1.08);
    return templo2(c, t, "ouro") + cam(c, clarao(420, 900, 600, 0.6) + comBebe("maria", 170, 1245, 2.15, t, { santo: 1, acordado: 1 }, { cara: "feliz", olhar: 0.6 }) + jose(470, 1245, 2.2, t, { pose: [[0, "maos"], [0.4, "oferece"], [1.5, "peito"]], olhar: 0.7 }) + quem("sacer", 900, 1240, 2.2, t, { dir: -1, pose: [[0, "abre"], [0.8, "oferece"]], cara: "riso", olhar: 0.6, cima: -0.2 }) + g(lerp(620, 740, v), 1010 - 40 * S(v * PI), 0.95, cesto(g(-34, -34, 0.6, rolinha(t)) + g(40, -34, 0.6, `<g transform="scale(-1 1)">${rolinha(t, 2)}</g>`))));
  }),
  L2("b", 31, "que preparaste diante de todos os povos,", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return ret("#101a48") + estrelas(t, 90, 1900) + cam(c, clarao(540, 520, 760, 1) + raios(540, 520, 820, t, 24, 0.4) + g(540, 1440, 1, `<circle r="540" fill="url(#terra)"/><path d="M-420 -250 q130 -200 300 -130 q60 120 -60 190 q-150 60 -240 -60Z M90 -420 q200 -20 290 110 q-60 130 -200 90 q-130 -60 -90 -200Z M-100 -40 q160 -40 200 80 q-120 90 -200 -80Z" fill="#6cbf5a"/>`, -t * 9) + ["mulher2", "homem2", "mulher", "menina2", "viz2", "idoso"].slice(0, 6).map((n, i) => { const a = (-90 + (i - 2.5) * 21) * PI / 180, w = n === "viz2" ? "homem" : n; return g(540 + C(a) * 548, 1440 + S(a) * 548, 1, P(w, 0, 0, (TIPOS[w].crianca ? 1.5 : 1.25) * pop(t, 0.1 + i * 0.18), t, { pose: i % 2 ? "alegria" : "ora", cara: "riso", cima: 0.8, olhar: (2.5 - i) * 0.25, k: i * 2 }), (i - 2.5) * 21); }).join("") + g(555, 455 + S(t * 2) * 8, 2.3 * pop(t, 0.05), nenem(t, { santo: 1, acordado: 1 })));
  }, { tr: "sobe", som: [[0.1, "estouro"], [0.35, "estouro"], [0.6, "estouro"], [0.85, "estouro"]] }),
  L2("a", 34, "e disse a Maria, sua mãe:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return templo2(c, t, "ouro") + clarao(540, 820, 700, 0.6) + cam(c, comBebe("maria", 780, 1290, 2.6, t, { santo: 1, acordado: 1 }, { cara: [[0, "feliz"], [0.8, "surpresa"]], dir: -1, olhar: 0.6 }) + P("simeao", lerp(140, 270, sai(t / 0.6)), 1290, 2.6, t, { tomba: 4, pose: "peito", cara: [[0, "feliz"], [0.7, "surpresa"]], fala: 1, olhar: 0.8, k: 5 }));
  }),
  L2("a", 34, "e para salvação de muitos em Israel,", (t, d) => {
    const c = zum(t, d, 1.08, 1), q = (i) => ease((t - 0.35 - i * 0.18) / 0.45);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 760, 800, 0.9) + raios(540, 760, 800, t, 22, 0.3) + P("jesus", 540, 1200, 2.4, t, { pose: "acolhe", cara: "riso", cima: -0.1 }) + [["idosa", -40], ["homem2", 200], ["mulher", 880], ["homem", 1120]].map(([n, x], i) => P(n, x, 1260, 1.85, t, { dir: i < 2 ? 1 : -1, tomba: 8 * (1 - q(i)), pose: q(i) > 0.4 ? "peito" : "cobre", cara: q(i) > 0.4 ? "riso" : "triste", olhar: 0.7, cima: 0.4, k: i * 2 })).join(""));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  L2("c", 16, "e o menino deitado na manjedoura.", (t, d) => {
    const c = [540, lerp(880, 820, ease(t / d)), lerp(1.3, 1.04, ease(t / d))], q = (k) => pop(t, k, 0.45);
    return ret("#4a2f22") + cam(c, vezes(16, (i) => `<path d="M${-660 + i * 150} -200 V1500" stroke="#38231a" stroke-width="12"/>`) + clarao(540, 860, 900, 0.95) + raios(540, 900, 760, t, 18, 0.3) + zagal(150, 1290 + 420 * (1 - q(0.35)), 2.5, t, { cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7, cima: -0.4, pose: "ora" }) + P("pastor", 930, 1290 + 520 * (1 - q(0.6)), 2.4, t, { dir: -1, cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.6, cima: -0.4, pose: "peito" }) + pastorB(1240, 1290, 2.3, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + g(-180, 1270, 1.8, ovelha(t)) + g(540, 1130, 2.4, cocho2(t)));
  }),
];
