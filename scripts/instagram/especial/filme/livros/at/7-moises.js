// inclui: 7-antigo.js
const areia7 = (c, t, n = "ouro") => ermo(c, t, n) + cam(c, `<path d="M-1200 1060 Q-600 760 -160 1000 Q200 1160 540 1040 Q900 900 1240 1020 Q1600 1130 2300 980 V2600 H-1200Z" fill="#e0b478" opacity=".55"/>`, 0.8);
const sarcaEm = (t, x, y, s) => clarao(x, y - 150 * s, 420 * s, 0.9) + g(x, y, s, sarca7(t));
const anjoNaSarca = (t, x, y, s, u = 1) => op(0.85 * u, P("anjo", x, y, s, t, { k: 5, voa: 1, pose: "bencao", cara: "feliz", cima: -0.2, olhar: -0.4 }));
const planos = [
  A7("20a1", "Foi nesse tempo que nasceu Moisés,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 500, 880), u = ease(t / 0.8);
    return casaHeb(c, t, "noite") + cam(c, clarao(500, 960, 560 * u, 0.9) + comBebe("joquebede", 440, 1250, 2.35, t, { acordado: 1, manta: "#f3e2b8", cabelo: "#3a2413" }) + E(t, [["amram", 760, 1250, 2.25, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, cima: -0.3 }], ["miriam", 170, 1260, 2.2, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.2 }], ["hebF", 1220, 1240, 2, { dir: -1, pose: "maos", cara: "riso" }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "coro"]] }),
  A7("20a2", "e ele agradou a Deus.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 900);
    return casaHeb(c, t, "noite") + cam(c, feixe(540, -200, 540, 1290, 80, 360, 0.7) + clarao(540, 960, 460, 0.9) + g(540, 1130, 1.9, cestinho(t)) + g(250, 1240, 0.9, ovelha(t)));
  }, { tr: "luz", som: [[0.6, "risada"]] }),
  A7("20b1", "Durante três meses, foi criado", (t, d) => {
    const m = Math.min(2, Math.floor((t / d) * 3)), c = [540, 860, 1.06], n = ["dia", "noite", "dia"][m];
    return casaHeb(c, t, n) + cam(c, clarao(540, 960, 460, 0.6) + comBebe(["joquebede", "amram", "joquebede"][m], [400, 540, 660][m], 1250, 2.3 , t, { acordado: m !== 1, manta: "#f3e2b8", cabelo: "#3a2413" }, { dir: m === 2 ? -1 : 1 }) + quem("miriam", [760, 230, 280][m], 1260, 2.2, t, { dir: m ? 1 : -1, pose: ["alegria", "cochicha", "acena"][m], cara: "riso", olhar: 0.6 }) + vezes(m + 1, (i) => g(430 + i * 110, 420, pop(t, i * d / 3, 0.3), `<circle r="42" fill="#fff6d8"/><circle cx="17" cy="-8" r="35" fill="${n === "noite" ? "#5b5073" : "#dcb98a"}"/>`)));
  }, { som: [[0.3, "risada"]] }),
  A7("20b2", "na casa de seu pai.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 880);
    return casaHeb(c, t, "noite") + cam(c, clarao(540, 960, 460, 0.7) + quem("amram", 540, 1250, 2.35, t, { pose: "pare", cara: "serio", olhar: S(t * 2.4) * 0.8 }) + quem("miriam", 850, 1262, 2.2, t, { dir: -1, pose: "um", cara: "serio", olhar: 0.5 }) + g(230, 1235, 1.05, cestinho(t, { acordado: 0 })) + g(1220, 1245, 1.1, gatinho7(t)));
  }, { tr: "funde" }),

  A7("21a1", "Depois teve de ser abandonado,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 500, 960);
    return nilo(c, t, "madrugada", g(500 + S(t) * 16, 1180 + S(t * 1.7) * 6, 1.25, cestinho(t, { acordado: 0 }), S(t * 1.5) * 4), quem("miriam", 960, 1330, 2, t, { dir: -1, pose: "cobre", cara: "triste", olhar: 0.7 }) + vezes(4, (i) => junco(860 + i * 60, 1400, 200 + (i % 2) * 60, i, t)));
  }, { tr: "funde", musica: "noite", som: [[0.2, "agua"], [0.9, "passaros"]] }),
  A7("21b1", "e a filha do Faraó o recolheu", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 900), u = ease((t - 0.2) / 0.8);
    return nilo(c, t, "dia", clarao(560, 1000, 460, 0.6), quem("princesa", 330, 1310, 2.35, t, { pose: "pega7", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.5, cima: -0.4 }) + g(lerp(690, 560, u), lerp(1230, 1110, u), 1.2, cestinho(t)) + quem("aia", 880, 1310, 2.1, t, { dir: -1, pose: "cobre", cara: "riso", olhar: 0.6 }) + quem("aia", -160, 1300, 2, t, { pose: "maos", cara: "riso", k: 4, roupa: { tunica: "#f3e2bc", manto: "#7da36c" } }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "agua"], [1, "risada"]] }),
  A7("21b2", "e o criou como seu filho.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 880);
    return salaoFarao(c, t) + clarao(540, 900, 520, 0.7) + cam(c, E(t, [["princesa", 330, 1250, 2.3, { pose: "bate", cara: "riso", olhar: 0.6, cima: -0.3 }], ["moisesM", 660, 1258, 2.3, { dir: -1, pose: [[0, "alegria"], [1.1, "toma"]], cara: "riso", olhar: 0.5 }], ["aia", 1220, 1240, 2, { dir: -1, pose: "maos", cara: "riso" }]]) + g(930, 1258, 1.1, gatinho7(t)) + g(-160, 1240, 1, `<path d="M-60 0 V-120 Q-90 -190 0 -196 Q90 -190 60 -120 V0Z" fill="#2f7f8a"/><path d="M-60 -110 H60" stroke="${OURO}" stroke-width="12"/>`));
  }, { tr: "funde", som: [[0.4, "risada"]] }),

  A7("22a1", "Moisés aprendeu toda a ciência dos egípcios", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 860), n = Math.min(3, Math.floor((t / d) * 4));
    return salaoFarao(c, t) + cam(c, `<rect x="440" y="380" width="560" height="520" rx="14" fill="#f3e0b0"/><rect x="440" y="380" width="560" height="520" rx="14" fill="none" stroke="#b98a4a" stroke-width="16"/>` + op(ease((t - 0.1) / 0.3), `<path d="M520 640 L600 470 L680 640Z" fill="none" stroke="#a8543a" stroke-width="12"/>`) + op(ease((t - 0.7) / 0.3), `<circle cx="850" cy="540" r="54" fill="#e2b03f"/>${vezes(8, (i) => `<path d="M850 462 V438" stroke="#e2b03f" stroke-width="10" transform="rotate(${i * 45} 850 540)"/>`)}`) + op(ease((t - 1.3) / 0.3), `<path d="M520 760 q40 -34 80 0 t80 0 t80 0" stroke="#2f7f8a" stroke-width="14" fill="none"/><path d="M520 810 q40 -34 80 0 t80 0 t80 0" stroke="#2f7f8a" stroke-width="14" fill="none"/>`) + op(ease((t - 1.8) / 0.3), vezes(5, (i) => estrelinha(860 + (i % 3) * 50, 710 + Math.floor(i / 3) * 70, 1.6, i * 20).replace("#fff1b8", "#5a6fa8"))) + E(t, [["moisesP", 260, 1258, 2.15, { pose: "tabuinha", cara: "feliz", olhar: 0.6, cima: 0.5 }], ["egipcio", 860, 1250, 2.15, { dir: -1, pose: "ergue7", cara: "feliz", fala: 1, olhar: 0.6 }], ["egipcio2", 1230, 1240, 2, { dir: -1, pose: "queixo" }], ["moisesM", -170, 1250, 2, { pose: "coca", cara: "serio", roupa: { tunica: "#e8c9a0", manto: "#b5763f" } }]]));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "papel"]] }),
  A7("22b1", "e era poderoso no que dizia", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 860);
    return salaoFarao(c, t) + cam(c, clarao(540, 840, 460, 0.7) + E(t, [["moisesP", 540, 1250, 2.4, { pose: "fala7", cara: "riso", fala: 1, olhar: S(t * 1.4) * 0.6 }], ["egipcio", 170, 1240, 2, { pose: "queixo", cara: "feliz", olhar: 0.7 }], ["egipcio2", 910, 1240, 2, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }], ["farao", -160, 1240, 2, { pose: "maos", cara: "feliz", olhar: 0.7 }], ["princesa", 1230, 1240, 2, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }]]));
  }, {}),
  A7("22b2", "e no que fazia.", (t, d) => {
    const u = t / d, c = zum(t, d, 1.02, 1.08, 540, 860);
    return olaria(c, t, "dia") + cam(c, `<path d="M640 1190 V${n1(700 + 60 * (1 - u))} H760 V1190Z" fill="#efcf92"/><path d="M640 760 H760 M640 900 H760" stroke="#2f7f8a" stroke-width="14"/><path d="M620 700 H780 L764 650 H636Z" fill="#e2b03f"/>` + E(t, [["moisesP", 370, 1250, 2.3, { pose: "aponta", cara: "riso", olhar: 0.7, cima: 0.3 }], ["egipcio2", 930, 1250, 2.05, { dir: -1, pose: "tabuinha", olhar: 0.6 }], ["egipcio", 1240, 1240, 2, { dir: -1, pose: "alegria", cara: "riso" }], ["hebA", -170, 1240, 2, { pose: "carga7" }]]) + g(-170, 1240 - 568, 2, tijolo7));
  }, { tr: "funde", som: [[0.3, "batida"]] }),

  A7("23a1", "Quando completou quarenta anos,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 820);
    return salaoFarao(c, t) + cam(c, clarao(540, 820, 480, 0.6)) + quem("moisesA", 540, 1460, 3.4, t, { pose: "queixo", cara: "serio", olhar: [[0, -0.6], [1.1, 0.6]] });
  }, { tr: "funde", musica: "sereno" }),
  A7("23a2", "Moisés sentiu no coração o desejo", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 840);
    return salaoFarao(c, t) + cam(c, quem("moisesA", 330, 1250, 2.35, t, { pose: "peito", cara: "feliz", olhar: 0.6, cima: 0.3 }) + coracao(400, 1010, 0.7 + 0.1 * S(t * 5), t) + balao(780, 640, 1.45 * pop(t, 0.35), E(t, [["hebD", -50, 80, 0.85, { cara: "triste" }], ["menino", 60, 80, 0.85, { cara: "triste" }]])));
  }, { som: [[0.4, "vento"]] }),
  A7("23a3", "de visitar os seus irmãos, os filhos de Israel.", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.03], x = lerp(260, 450, u);
    return egitoM(c, t, "dia") + cam(c, quem("moisesA", x, 1250, 2.3, t, { anda: "anda", pose: "abre", cara: "feliz", olhar: 0.7 }) + E(t, [["menino", 800, 1258, 2.15, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }], ["hebD", 980, 1245, 2.05, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["hebC", 1230, 1240, 2, { dir: -1, pose: "ombrinhos", cara: "surpresa" }], ["hebF", 1400, 1240, 1.95, { dir: -1, pose: "cochicha" }]]) + g(120, 1255, 1.2, cabra(t, 1, { come: 1 })));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "risada"]] }),

  A7("24a1", "Viu que um deles estava sendo maltratado por um egípcio.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 580, 880);
    return olaria(c, t, "tarde") + cam(c, tijolos7(400, 1245, 2) + E(t, [["hebE", 640, 1258, 2.2, { ajoelha: 1, pose: "ouvido", cara: "triste", olhar: 0.7, cima: 0.4 }], ["egipcio2", 930, 1245, 2.2, { dir: -1, pose: "um", cara: "bravo", fala: 1, olhar: 0.7, cima: -0.3 }], ["moisesA", 190, 1250, 2.25, { pose: "peito", cara: "surpresa", olhar: 0.8 }]]));
  }, { tr: "funde", musica: "tenso", som: [[0.5, "batida"]] }),
  A7("24b1", "Então defendeu o seu irmão e o vingou,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 880), u = sai((t - 0.1) / 0.5);
    return olaria(c, t, "tarde") + cam(c, E(t, [["hebE", 210, 1262, 2.15, { ajoelha: 1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.4 }], ["moisesA", lerp(330, 480, u), 1250, 2.35, { pose: "mostra", cara: "bravo", olhar: 0.7 }], ["egipcio2", lerp(800, 910, u), 1245, 2.1, { dir: -1, pose: "cobre", cara: "surpresa", tomba: 8 * u, olhar: 0.7 }]]));
  }, { som: [[0.1, "passos"]] }),
  A7("24b2", "matando o egípcio.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 900);
    return areia7(c, t, "noite") + cam(c, `<ellipse cx="730" cy="1190" rx="210" ry="44" fill="#6f6a8a"/><path d="M560 1200 Q730 1080 900 1200Z" fill="#77728f"/>` + g(760, 1130, 1, `<path d="M-50 14 Q-56 -44 0 -48 Q56 -44 50 14Z" fill="#efe3c8"/><path d="M-50 0 Q0 16 50 0" stroke="#5a6a34" stroke-width="10" fill="none"/>`, 14) + quem("moisesA", 330, 1250, 2.3, t, { pose: [[0, "nosOlhos"], [1, "peito"]], cara: "triste", olhar: S(t * 1.5) * 0.8 })) + multiplica("#4a4a86", 0.2);
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),

  A7("25a1", "Moisés pensava que os seus irmãos entenderiam", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 840);
    return egitoM(c, t, "ouro") + cam(c, quem("moisesA", 300, 1250, 2.35, t, { pose: "queixo", cara: "feliz", olhar: 0.5, cima: 0.4 }) + balao(760, 660, 1.6 * pop(t, 0.3), E(t, [["hebB", -70, 82, 0.8, { pose: "alegria", cara: "riso" }], ["hebD", 0, 84, 0.8, { pose: "maos", cara: "riso" }], ["hebA", 76, 82, 0.8, { pose: "alegria", cara: "riso" }]])) + g(960, 1250, 1.2, ovelha(t)));
  }, { tr: "funde", musica: "sereno" }),
  A7("25a2", "que Deus ia libertá-los por meio dele,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.04, 1.12, 540, 880);
    return egitoM(c, t, "ouro") + luz7(t, 540, 0.9, 0.85) + cam(c, quem("moisesA", 540, 1250, 2.4, t, { pose: "bencao", cara: "riso", cima: 0.6 }) + [-1, 1].map((l) => quem(l < 0 ? "hebE" : "hebA", 540 + l * 350, 1250, 2.05, t, { dir: -l, pose: "ergue7", cara: "riso", cima: 0.5 }) + g(540 + l * 350, 1230 + 24 * u, 0.8, `<path d="M-60 0 q14 -20 30 0 t30 0 M8 0 q14 -20 30 0" stroke="#7a7280" stroke-width="13" fill="none"/>`)).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A7("25b1", "mas eles não entenderam.", (t, d) => {
    const c = zum(t, d, 1.08, 1.02);
    return egitoM(c, t, "tarde") + cam(c, E(t, [["moisesA", 270, 1250, 2.3, { pose: [[0, "abre"], [0.9, "peito"]], cara: "triste", olhar: 0.6 }], ["hebB", 640, 1250, 2.15, { dir: -1, pose: "ombrinhos", cara: "serio", olhar: 0.6 }], ["hebA", 890, 1245, 2.1, { dir: -1, pose: "coca", cara: "serio", olhar: 0.6 }], ["hebC", 1230, 1240, 2, { dir: -1, pose: "ombrinhos", cara: "surpresa" }], ["hebF", -170, 1240, 2, { pose: "cochicha" }]]) + g(480, 1255, 1, passaro7(t)));
  }, { tr: "funde" }),

  A7("26a1", "No dia seguinte,", (t, d) => {
    const u = t / d, c = [lerp(470, 590, u), 780, 1.03];
    return olaria(c, t, "madrugada") + clarao(860, 400, 700 * u, 0.6) + cam(c, quem("moisesA", lerp(120, 380, u), 1250, 2.3, t, { anda: "anda", pose: "acena", cara: "feliz", olhar: 0.7 }) + g(900, 1255, 1, `<g>${passaro7(t)}</g>`) + g(1010, 1255, 1, passaro7(t + 1, "#6f8aa0")));
  }, { tr: "funde", som: [[0.1, "passaros"], [0.4, "passos"]] }),
  A7("26a2", "Moisés viu dois deles brigando", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 900), k = S(t * 9) * 14;
    return olaria(c, t, "dia") + cam(c, poeirao(540, 1240, t % 1, 0.1, 9, 1) + E(t, [["hebA", 390 + k, 1250, 2.3, { pose: "puxa7", cara: "bravo", olhar: 0.7, fala: 1, tomba: 5 }], ["hebE", 710 + k, 1250, 2.3, { dir: -1, pose: "puxa7", cara: "bravo", olhar: 0.7, tomba: 5 }], ["hebC", -150, 1240, 2, { pose: "cobre", cara: "surpresa" }], ["menino", 1220, 1250, 2, { dir: -1, pose: "cobre", cara: "surpresa" }]]) + g(550 + k, 1010, 1.1, `<path d="M-90 -14 Q0 10 90 -14 L96 26 Q0 50 -96 26Z" fill="#b5563f"/>`));
  }, { musica: "tenso", som: [[0.2, "batida"]] }),
  A7("26a3", "e quis fazer as pazes entre os dois. Ele disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 880);
    return olaria(c, t, "dia") + cam(c, E(t, [["hebA", 190, 1250, 2.15, { pose: "cruzados", cara: "bravo", olhar: 0.7 }], ["hebE", 890, 1250, 2.15, { dir: -1, pose: "cruzados", cara: "bravo", olhar: 0.7 }], ["moisesA", 540, 1258, 2.35, { pose: "mostra", cara: "feliz", fala: 1, olhar: S(t * 2) * 0.7 }], ["hebC", -170, 1240, 2, { pose: "maos", olhar: 0.7 }], ["menino", 1230, 1250, 2, { dir: -1, pose: "ora", cara: "feliz" }]]));
  }, { tr: "funde" }),
  A7("26b1", "‘Homens, vós sois irmãos!", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 820);
    return olaria(c, t, "dia") + clarao(540, 820, 420, 0.5) + quem("moisesA", 540, 1470, 3.5, t, { pose: "bate", cara: "feliz", fala: 1, olhar: [[0, -0.7], [0.9, 0.7]] });
  }),
  A7("26c1", "Por que vos maltratais um ao outro?’", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 880);
    return olaria(c, t, "dia") + cam(c, E(t, [["hebE", 240, 1250, 2.2, { pose: "coca", cara: "triste", olhar: -0.4, cima: -0.4 }], ["moisesA", 560, 1255, 2.3, { pose: "ombrinhos", cara: "triste", fala: 1, olhar: S(t * 2) * 0.6 }], ["hebA", 890, 1250, 2.2, { pose: "cruzados", cara: "bravo", olhar: 0.6 }]]) + g(1210, 1245, 1.35, jumento(t)));
  }, { tr: "funde" }),

  A7("27a1", "Mas o que estava maltratando o outro empurrou Moisés", (t, d) => {
    const c = zum(t, d, 1.04, 1.13, 640, 820);
    return olaria(c, t, "tarde") + quem("moisesA", 235, 1440, 2.7, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + quem("hebA", 760, 1460, 3.1, t, { dir: -1, pose: "cruzados", cara: "bravo", olhar: [[0, -0.4], [0.8, 0.7]] });
  }, { tr: "funde", musica: "tenso" }),
  A7("27a2", "e disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.1, 540, 880), u = sai((t - 0.25) / 0.4);
    return olaria(c, t, "tarde") + cam(c, E(t, [["moisesA", lerp(420, 300, u), 1250, 2.3, { pose: "abre", cara: "surpresa", tomba: -9 * S(PI * cl(u)), olhar: 0.7 }], ["hebA", 700, 1250, 2.3, { dir: -1, pose: "daM", cara: "bravo", fala: 1, tomba: 5 * u, olhar: 0.7 }], ["hebE", 1220, 1240, 2, { dir: -1, pose: "cobre", cara: "surpresa" }]]) + poeirao(300, 1245, t, 0.35, 7, 0.8));
  }, { som: [[0.3, "passos"]] }),
  A7("27b1", "‘Quem te fez chefe e juiz sobre nós?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820);
    return olaria(c, t, "tarde") + quem("hebA", 540, 1470, 3.5, t, { pose: [[0, "um"], [1.3, "ombrinhos"]], cara: "bravo", fala: 1, olhar: -0.6 }) + cam(c, E(t, [["hebB", -190, 1240, 2, { pose: "cochicha", cara: "serio" }], ["hebF", 1250, 1240, 2, { dir: -1, pose: "cochicha", cara: "surpresa" }]]));
  }, { tr: "funde" }),
  A7("28a1", "Queres matar-me,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 880);
    return olaria(c, t, "tarde") + cam(c, E(t, [["moisesA", 270, 1250, 2.3, { pose: "nega", cara: "surpresa", olhar: 0.7 }], ["hebA", 640, 1250, 2.3, { dir: -1, pose: "peito", cara: "bravo", fala: 1, olhar: 0.7 }], ["hebD", 910, 1245, 2.05, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }], ["hebC", 1230, 1240, 2, { dir: -1, pose: "cobre", cara: "surpresa" }], ["menino", -170, 1250, 2, { pose: "cobre", cara: "surpresa" }]]));
  }),
  A7("28a2", "como mataste ontem aquele egípcio?’", (t, d) => {
    const c = zum(t, d, 1.04, 1.13, 540, 800);
    return areia7(c, t, "noite") + multiplica("#5a4a86", 0.25) + quem("moisesA", 400, 1460, 3.4, t, { pose: "naoVe7", cara: "surpresa", olhar: 0.7, cima: -0.2 }) + cam(c, `<path d="M720 1100 Q850 1000 980 1100Z" fill="#77728f"/>` + g(870, 1030, 0.8, `<path d="M-50 14 Q-56 -44 0 -48 Q56 -44 50 14Z" fill="#efe3c8"/><path d="M-50 0 Q0 16 50 0" stroke="#5a6a34" stroke-width="10" fill="none"/>`, 14));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),

  A7("29a1", "Quando ouviu isso, Moisés fugiu", (t, d) => {
    const u = t / d, c = [lerp(420, 660, u), 780, 1.02];
    return areia7(c, t, "tarde") + cam(c, quem("moisesA", lerp(200, 800, u), 1250, 2.2, t, { anda: "corre", cara: "surpresa", olhar: [[0, -0.7], [1.1, 0.7]] }) + vezes(4, (i) => poeirao(lerp(150, 700, i / 4), 1250, t, 0.2 + i * 0.45, 7, 0.9)));
  }, { tr: "funde", musica: "caminho", som: [[0, "passos"], [0.7, "passos"]] }),
  A7("29a2", "e foi viver como estrangeiro na terra de Madiã,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 880);
    return ermo(c, t, "ouro") + cam(c, g(830, 1240, 1.25, poco7m(t)) + E(t, [["moisesA", 330, 1250, 2.3, { pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "feliz", olhar: 0.6 }], ["sefora", 1010, 1235, 2.05, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }], ["idoso", 1290, 1240, 2, { dir: -1, pose: "maos", cara: "feliz", roupa: { calvo: 0, turbante: "#a3b26a" } }]]) + g(90, 1258, 1.3, ovelha(t)) + g(560, 1268, 1.2, ovelha(t, 2)) + g(-200, 1240, 1.3, ovelha(t, 4)));
  }, { tr: "funde", som: [[0.4, "agua"], [1, "passaros"]] }),
  A7("29a3", "onde teve dois filhos.", (t, d) => {
    const c = zum(t, d, 1.03, 1.11, 540, 900);
    return ermo(c, t, "dia") + cam(c, tenda(870, 1130, 2.1) + clarao(540, 960, 460, 0.6) + quem("moisesA", 300, 1250, 2.3, t, { pose: "daM", cara: "riso", olhar: 0.6, cima: -0.3 }) + P("menino", 560, 1262, 2.15, t, { dir: -1, pose: "alegria", cara: "riso", k: 2, roupa: { tunica: "#c9d3a0", manto: "#c9d3a0", pele: 1, faixa: "#54662f" } }) + comBebe("sefora", 850, 1250, 2.2, t, { acordado: 1, manta: "#e8d3b0", cabelo: "#17100a" }, { dir: -1 }) + g(-160, 1240, 1.3, cabra(t, 2, { come: 1 })) + g(1240, 1245, 1.3, ovelha(t)));
  }, { tr: "funde", som: [[0.4, "risada"]] }),

  A7("30a1", "Quarenta anos depois,", (t, d) => {
    const c = zum(t, d, 1.04, 1.1, 540, 820), u = ease((t - 0.9) / 0.6);
    return noSinai7(c, t, "madrugada") + quem("moises", 540, 1470, 3.5, t, { pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: [[0, "feliz"], [1.2, "surpresa"]], olhar: [[0, -0.3], [1.1, 0.8]] }) + clarao(1100, 900, 700 * u, 0.7);
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  A7("30a2", "no deserto do monte Sinai,", (t, d) => {
    const u = t / d, c = [lerp(480, 580, u), 740, lerp(1, 1.08, u)];
    return noSinai7(c, t, "madrugada") + cam(c, quem("moises", lerp(250, 380, u), 1235, 1.7, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "feliz", olhar: 0.7 }) + vezes(4, (i) => g(lerp(-60, 60, u) - i * 130, 1240 + (i % 2) * 20, 1.1, ovelha(t * 1.5, i))) + sarcaEm(t, 900, 1190, 0.75));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A7("30a3", "um anjo apareceu a Moisés na chama de uma sarça que ardia em fogo.", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = zum(t, d, 1, 1.12, 540, 900);
    return noSinai7(c, t, "madrugada") + multiplica("#4a3a6a", 0.25) + cam(c, clarao(540, 820, 700, 0.9) + sarcaEm(t, 540, 1245, 1.7) + anjoNaSarca(t, 540, 1110, 1.9, u)) + poeira(t, 30, "#ffd98a");
  }, { tr: "luz", som: [[0.2, "coro"]], musica: "gloria" }),

  A7("31a1", "Moisés ficou admirado com o que via.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 480, 880);
    return noSinai7(c, t, "madrugada") + cam(c, sarcaEm(t, 860, 1235, 1.3) + quem("moises", 340, 1250, 2.35, t, { pose: [[0, "bastaoL"], [0.6, "abre"]], cara: "surpresa", olhar: 0.7 }) + g(90, 1262, 1.25, ovelhaSusto(t)) + g(-170, 1240, 1.25, ovelha(t, 3)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A7("31b1", "Quando chegou mais perto para olhar,", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 860, 1.05];
    return noSinai7(c, t, "madrugada") + cam(c, sarcaEm(t, 880, 1235, 1.4) + quem("moises", lerp(240, 460, u), 1250, 2.35, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  A7("31b2", "ouviu a voz do Senhor:", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 860);
    return noSinai7(c, t, "madrugada") + luz7(t, 760, 1.1, 1) + cam(c, sarcaEm(t, 840, 1235, 1.45) + quem("moises", 330, 1250, 2.35, t, { pose: "cobre", cara: "surpresa", cima: 0.7, olhar: 0.5 }));
  }, { tr: "luz", som: [[0.1, "trovao"], [0.8, "coro"]] }),

  A7("32a1", "‘Eu sou o Deus de teus pais,", (t, d) => {
    const c = zum(t, d, 1, 1.14, 540, 860);
    return noSinai7(c, t, "madrugada") + multiplica("#4a3a6a", 0.3) + luz7(t, 540, 1.2, 1) + cam(c, sarcaEm(t, 540, 1260, 1.9)) + poeira(t, 40, "#ffe0a0");
  }, { tr: "luz" }),
  A7("32a2", "o Deus de Abraão,", (t, d) => retrato7(t, d, "abraao"), { tr: "funde" }),
  A7("32a3", "o Deus de Isaac", (t, d) => retrato7(t, d, "isaac"), { tr: "funde" }),
  A7("32a4", "e o Deus de Jacó.’", (t, d) => retrato7(t, d, "jaco"), { tr: "funde", som: [[0.2, "coro"]] }),
  A7("32b1", "Moisés tremia de medo e não tinha coragem de olhar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 480, 880);
    return noSinai7(c, t, "madrugada") + luz7(t, 800, 1, 0.8) + cam(c, sarcaEm(t, 860, 1235, 1.3) + quem("moises", 340, 1255, 2.4, t, { ajoelha: [[0.3, 0], [0.8, 1]], pose: "naoVe7", cara: "surpresa", olhar: -0.5, cima: -0.6 }) + g(70, 1265, 1.2, ovelha(t)));
  }, { tr: "funde", som: [[0.4, "vento"]] }),

  A7("33a1", "O Senhor lhe disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return noSinai7(c, t, "madrugada") + luz7(t, 540, 1.1, 1) + quem("moises", 540, 1500, 3.6, t, { pose: "peito", cara: "surpresa", cima: 0.7, olhar: 0.3 });
  }, { tr: "luz" }),
  A7("33a2", "‘Tira as sandálias dos teus pés,", (t, d) => {
    const u = ease((t - 0.7) / 0.6), c = zum(t, d, 1, 1.08, 540, 940);
    return cam(c, ceu("madrugada"), 0.1) + cam(c, `<path d="M-1200 780 Q540 720 2300 780 V2600 H-1200Z" fill="#d6a274"/>${vezes(40, (i) => `<ellipse cx="${n1(-480 + sem(i) * 2040)}" cy="${n1(810 + sem(i + 50) * 600)}" rx="${n1(6 + sem(i + 9) * 16)}" ry="${n1(3 + sem(i + 4) * 5)}" fill="${i % 3 ? "#b98358" : "#ecc596"}"/>`)}` + clarao(540, 1100, 620, 0.8) + `<path d="M250 -200 L330 760 Q540 820 750 760 L830 -200Z" fill="#e3cfa0"/><path d="M250 -200 L330 760 Q400 790 470 792 L450 -200Z" fill="#4f7f74"/><path d="M330 742 Q540 800 750 742" stroke="#7d5230" stroke-width="16" fill="none"/>` + [-1, 1].map((l) => { const v = l < 0 ? 1 : u; return g(540 + l * (110 + 300 * v), 870 + 130 * v - 150 * S(PI * (l < 0 ? 0 : cl(u))), 1.4, `<ellipse rx="62" ry="92" cy="20" fill="#7a4f2c"/><path d="M-58 -4 Q0 26 58 -4 M-40 40 Q0 0 40 40" stroke="#5a3a20" stroke-width="15" fill="none"/>`, l * 24 * v) + g(540 + l * 110, 850, 1.5, `<path d="M-46 -40 Q0 -70 46 -40 L52 40 Q0 70 -52 40Z" fill="${PELE[1]}"/>${[-34, -14, 6, 24, 40].map((q, i) => `<circle cx="${q}" cy="${[84, 90, 90, 84, 74][i]}" r="${[15, 12, 12, 11, 10][i]}" fill="${PELE[1]}"/>`).join("")}`); }).join(""));
  }, { tr: "funde", som: [[0.8, "porta"]] }),
  A7("33a3", "porque o lugar onde estás é terra santa.", (t, d) => {
    const c = zum(t, d, 1.08, 1.0);
    return noSinai7(c, t, "madrugada") + luz7(t, 700, 1.1, 0.9) + cam(c, `<ellipse cx="560" cy="1225" rx="${n1(720 * ease(t / 1.2))}" ry="92" fill="#ffe9a8" opacity=".55"/>` + sarcaEm(t, 850, 1235, 1.3) + quem("moises", 340, 1250, 2.35, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.2 }) + [70, 130].map((x) => g(x, 1235, 0.42, `<ellipse rx="62" ry="40" cy="20" fill="#7a4f2c"/><path d="M-46 14 Q0 -16 46 14" stroke="#5a3a20" stroke-width="15" fill="none"/>`)).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),

  A7("34a1", "Eu vi o sofrimento do meu povo que está no Egito.", (t, d) => {
    const u = t / d, c = [540, 800, 1.04], x = lerp(200, 400, u);
    return olaria(c, t, "tarde") + feixe(540, -200, 540, 1290, 90, 520, 0.6) + clarao(540, 60, 800, 0.8) + cam(c, comCarga("hebE", x, 1250, 2.05, t, { k: 1, cima: -0.4 }) + quem("hebC", x + 340, 1258, 2.05, t, { ajoelha: 1, pose: "joelhos7", cara: "triste", olhar: -0.3, cima: 0.4 }) + quem("hebD", 1000, 1245, 2, t, { dir: -1, pose: "ora", cara: "triste", lagrima: 1, cima: 0.6 }) + comCarga("hebB", x - 380, 1250, 2, t, { k: 4, cima: -0.4 }));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"]] }),
  A7("34a2", "Ouvi os seus gemidos", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 840);
    return casaHeb(c, t, "noite") + feixe(540, -200, 540, 1290, 80, 380, 0.7) + clarao(540, 940, 440, 0.6) + quem("hebD", 540, 1450, 3.3, t, { pose: "ora", cara: "triste", lagrima: 1, cima: 0.8 }) + cam(c, quem("hebB", -170, 1240, 2, t, { pose: "nosOlhos", cara: "triste" }) + quem("menina2", 1230, 1250, 2, t, { dir: -1, pose: "ora", cara: "triste" }));
  }, { tr: "funde" }),
  A7("34a3", "e desci para libertá-lo.", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.08);
    return olaria(c, t, "madrugada") + luz7(t, 540, 0.5 + 0.8 * u, 1) + cam(c, clarao(540, 1000, 620 * u, 0.9) + fila7(t, ["hebE", "hebD", "menino", "hebA"], 170, 245, 1250, 2.05, (i, n, x) => ({ dir: x < 540 ? 1 : -1, pose: ["peito", "ora", "alegria", "ora"][i], cara: "riso", cima: 0.8 })) + E(t, [["hebC", -170, 1240, 2, { pose: "ora", cara: "riso", cima: 0.7 }], ["hebF", 1230, 1240, 2, { dir: -1, pose: "ora", cara: "riso", cima: 0.7 }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  A7("34b1", "Agora vem,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 860);
    return noSinai7(c, t, "madrugada") + luz7(t, 700, 1.1, 0.9) + cam(c, sarcaEm(t, 860, 1235, 1.3) + quem("moises", 380, 1250, 2.4, t, { ajoelha: [[0.3, 1], [1, 0]], pose: "peito", cara: "serio", olhar: 0.6, cima: 0.5 }));
  }, { tr: "funde" }),
  A7("34b2", "e eu te enviarei ao Egito.’", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.03];
    return ermo(c, t, "ouro") + cam(c, piramideM(1010, 1040, 260) + piramideM(1240, 1040, 180), 0.45) + clarao(960, 780, 520, 0.8) + cam(c, quem("moises", lerp(280, 540, u), 1250, 2.35, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "serio", olhar: 0.7 }) + g(lerp(20, 250, u), 1258, 1.2, ovelha(t * 1.5)));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"], [0.9, "passos"]] }),

  A7("35a2", "dizendo:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 880);
    return olaria(c, t, "tarde") + multiplica("#8a6a8a", 0.25) + cam(c, E(t, [["moisesA", 200, 1250, 2.2, { dir: -1, anda: t > 0.7 ? "anda" : 0, pose: "peito", cara: "triste", olhar: -0.4 }], ["hebA", 560, 1250, 2.25, { dir: -1, pose: "nega", cara: "bravo", olhar: 0.7 }], ["hebB", 850, 1245, 2.15, { dir: -1, pose: "cruzados", cara: "bravo", olhar: 0.7 }], ["hebC", 1230, 1240, 2, { dir: -1, pose: "nega", cara: "serio" }]]));
  }, { tr: "funde" }),
  A7("35a3", "‘Quem te fez chefe e juiz?’", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 820);
    return olaria(c, t, "tarde") + multiplica("#8a6a8a", 0.25) + quem("hebA", 380, 1460, 3.2, t, { pose: "um", cara: "bravo", fala: 1, olhar: -0.5 }) + quem("hebB", 830, 1440, 3, t, { dir: -1, pose: "ombrinhos", cara: "serio", olhar: 0.5 });
  }),
  A7("35b1", "Mas foi ele que Deus enviou como chefe e libertador,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 860);
    return egitoM(c, t, "ouro") + luz7(t, 540, 1.1, 1) + cam(c, clarao(540, 900, 520, 0.8) + quem("moises", 540, 1250, 2.55, t, { pose: "ergueCajado7", mao: g(0, 40, 0.8, cajado2), cara: "riso", cima: 0.4, olhar: S(t) * 0.4 }) + E(t, [["aarao", 180, 1245, 2.1, { pose: "ora", cara: "riso", cima: 0.4 }], ["hebD", 900, 1245, 2.05, { dir: -1, pose: "ora", cara: "riso", cima: 0.4 }], ["menino", -160, 1250, 2, { pose: "alegria", cara: "riso" }], ["hebE", 1230, 1240, 2, { dir: -1, pose: "alegria", cara: "riso" }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  A7("35b2", "por meio do anjo que lhe apareceu na sarça.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 880);
    return noSinai7(c, t, "madrugada") + multiplica("#4a3a6a", 0.2) + cam(c, clarao(760, 850, 620, 0.9) + sarcaEm(t, 790, 1245, 1.6) + anjoNaSarca(t, 790, 1110, 1.85) + quem("moises", 280, 1250, 2.2, t, { ajoelha: 1, pose: "ora", cara: "feliz", cima: 0.7, olhar: 0.7 }));
  }, { tr: "funde" }),

  A7("36a1", "Foi Moisés quem tirou o povo de lá,", (t, d) => {
    const u = t / d, c = [lerp(470, 620, u), 780, 1.02], x = lerp(560, 850, u);
    return egitoM(c, t, "madrugada") + clarao(1200, 700, 700, 0.8) + cam(c, fila7(t, ["hebF", "menino", "hebE", "hebD", "menina2", "hebB"], x - 1180, 185, 1240, 2, (i) => ({ anda: "anda", cara: "riso", olhar: 0.7, pose: i % 3 === 1 ? "alegria" : undefined })) + quem("moises", x, 1250, 2.35, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "passos"]] }),
  A7("36a2", "fazendo prodígios e milagres na terra do Egito,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 860), u = ease((t - 0.5) / 1);
    return salaoFarao(c, t, { escuro: 1 }) + luz7(t, 330, 0.8, 0.8) + cam(c, g(860, 1140, 1.5, trono) + quem("farao2", 860, 1225, 2.2, t, { dir: -1, ajoelha: 1, pose: "nosOlhos", cara: "surpresa", olhar: 0.7 }) + E(t, [["moises", 370, 1250, 2.3, { pose: "ergueCajado7", mao: g(0, 40, 0.8, cajado2), cara: "serio", olhar: 0.7, cima: 0.2 }], ["aarao", 110, 1245, 2.1, { pose: "peito", cara: "serio", olhar: 0.7 }], ["egipcio", 1240, 1240, 2, { dir: -1, pose: "esconde", cara: "surpresa" }]]) + vezes(7, (i) => { const q = (t * 0.7 + i * 0.31) % 1.4; return g(lerp(720, 430, q / 1.4) + (i % 3) * 30, 1290 - (i % 3) * 14 - Math.abs(S(q * 9)) * 70, 0.75, ra7(t)); }));
  }, { tr: "funde", som: [[0.4, "trovao"]] }),
  A7("36a3", "no mar Vermelho", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1, 1.09, 540, 840);
    return marAberto(c, t, "madrugada", u) + cam(c, clarao(540, 940, 520, 0.8) + quem("moises", 540, 1250, 2.3, t, { pose: "ergueCajado7", mao: g(0, 40, 0.8, cajado2), cara: "riso", cima: 0.6 }));
  }, { tr: "luz", som: [[0, "agua"], [0.4, "vento"]] }),
  A7("36a4", "e no deserto,", (t, d) => {
    const c = zum(t, d, 1.04, 1);
    return acampamento(c, t, "madrugada") + clarao(540, 500, 700, 0.7) + cam(c, manaNoChao(1170, 1300, 70) + E(t, [["hebD", 280, 1250, 2.1, { inclina: 14, pose: "pega7", cara: "riso", cima: -0.5 }], ["menino", 560, 1262, 2.15, { pose: "alegria", cara: "riso", cima: 0.7 }], ["hebA", 850, 1250, 2.1, { dir: -1, pose: "recebe", cara: "surpresa", cima: 0.6 }], ["hebC", -160, 1245, 2, { pose: "bencao", cara: "riso", cima: 0.6 }], ["hebF", 1230, 1245, 2, { dir: -1, pose: "ora", cara: "riso", cima: 0.6 }]])) + flocos(t, 60);
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  A7("36a5", "durante quarenta anos.", (t, d) => {
    const u = t / d, c = [lerp(440, 640, u), 780, 1], x = lerp(500, 820, u), n = ["ouro", "tarde", "noite", "madrugada"][Math.min(3, Math.floor(u * 4))];
    return ermo(c, t, n) + cam(c, gente7Longe(t, x - 130, 12) + quem("moises", x, 1240, 1.8, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "vento"]] }),

  A7("37a2", "que disse aos filhos de Israel:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 860);
    return sinai(c, t) + cam(c, povo(t, 1120, 1180, 3, 0.95, 1.1, { ...LADOS, cada: (j) => ({ olhar: j < 7 ? 0.8 : -0.8 }) }) + quem("moises", 540, 1235, 2.3, t, { pose: "brado", cara: "riso", fala: 1, olhar: S(t * 1.3) * 0.7 }) + povo(t, 1300, 1330, 2, 1.2, 1.3, { ...LADOS, k: 30, de: () => -640 }));
  }, { tr: "funde", musica: "sereno" }),
  A7("37b1", "‘Deus fará surgir para vós, do meio dos vossos irmãos,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 820);
    return sinai(c, t) + quem("moises", 540, 1470, 3.5, t, { pose: "ergue7", cara: "riso", fala: 1, cima: 0.4, olhar: 0.3 });
  }),
  A7("37b2", "um profeta como eu.", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 840), u = ease(t / 1.2);
    return noite7(c, t) + clarao(700, 700, 720 * u, 0.9) + raios(700, 700, 900 * u + 1, t, 22, 0.35) + quem("moises", 260, 1330, 2.5, t, { pose: "aponta", cara: "riso", olhar: 0.8, cima: 0.4 }) + op(u, `<g style="filter:brightness(1.12)">${quem("jesus", 740, 1235, 2.4, t, { pose: "abre", cara: "feliz", olhar: -0.2 })}</g>`);
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  A7("37b3", "Ouvi o que ele disser.’", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 860);
    return colinas(c, t, "ouro") + clarao(540, 820, 620, 0.8) + cam(c, quem("jesus", 540, 1215, 2.35, t, { pose: "prega", cara: "feliz", fala: 1, olhar: S(t) * 0.4 }) + fila7(t, ["menino", "mulher", "homem2", "menina"], 115, 285, 1300, 1.7, (i, n, x) => ({ dir: x < 540 ? 1 : -1, pose: ["queixo", "maos", "peito", "alegria"][i], cara: "feliz", olhar: 0.7, cima: 0.5 })) + E(t, [["idosa", -170, 1260, 1.9, { pose: "ouvido", cara: "feliz", cima: 0.4 }], ["homem", 1240, 1260, 1.9, { dir: -1, pose: "ouvido", cara: "feliz", cima: 0.4 }]]));
  }, { tr: "funde", pausa: 0.3 }),

  A7("38a1", "Foi Moisés que esteve com o povo reunido no deserto.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return sinai(c, t) + cam(c, povo(t, 1100, 1190, 4, 0.8, 1.1, { ...LADOS, cada: (j) => ({ olhar: j < 7 ? 0.8 : -0.8, bracos: j % 5 === 0 }) }) + E(t, [["aarao", 250, 1250, 2, { pose: "peito", cara: "feliz", olhar: 0.6 }], ["moises", 540, 1250, 2.2, { pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "feliz", olhar: S(t) * 0.6 }], ["josue", 830, 1250, 2, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }]]));
  }, { tr: "funde", musica: "gloria", som: [[0.2, "vento"]] }),
  A7("38a2", "Esteve com o anjo que lhe falava no monte Sinai", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return noSinai7(c, t, "ouro") + clarao(720, 640, 760, 0.95) + raios(720, 640, 900, t, 22, 0.35) + cam(c, vezes(4, (i) => nuvem(-200 + i * 400 + S(t + i) * 14, 1120, 1.7, 0.9, i % 2 ? "#ffeab8" : "#fff6dc")) + g(0, 0, 1, `<path d="M-1200 1290 Q540 1150 2300 1290 V2600 H-1200Z" fill="#8a5a6a"/>`) + quem("moises", 290, 1265, 2.15, t, { ajoelha: 1, pose: "ora", cara: "feliz", cima: 0.7, olhar: 0.7 }) + P("anjo", 760, 1100, 2.1, t, { k: 5, voa: 1, dir: -1, pose: "mostra", cara: "feliz", fala: 1, olhar: 0.5, cima: -0.3 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A7("38a3", "e com os nossos pais,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 880);
    return sinai(c, t) + cam(c, fila7(t, ["hebD", "hebC", "hebA", "hebF"], 140, 262, 1250, 2.1, (i, n, x) => ({ dir: x < 540 ? 1 : -1, pose: ["ora", "bencao", "peito", "ora"][i], cara: "feliz", cima: 0.7 })) + E(t, [["menino", -160, 1255, 2.05, { pose: "alegria", cara: "riso", cima: 0.6 }], ["hebE", 1230, 1245, 2, { dir: -1, pose: "ora", cara: "reza" }]]));
  }, { tr: "funde" }),
  A7("38b1", "e recebeu palavras de vida", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.1, 540, 840);
    return noSinai7(c, t, "ouro") + luz7(t, 540, 1.1, 1) + cam(c, quem("moises", 540, 1265, 2.3, t, { pose: "alegria", cara: "riso", cima: 0.9 }) + tabuasLuz(t, 540, lerp(440, 560, u), 1.45));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A7("38b2", "para dar a nós.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 880);
    return sinai(c, t) + cam(c, clarao(430, 960, 420, 0.7) + quem("moises", 330, 1250, 2.35, t, { pose: "oferece", cara: "riso", olhar: 0.6 }) + g(500, 1055, 1, tabuas(1)) + E(t, [["hebA", 760, 1250, 2.15, { dir: -1, pose: "recebe", cara: "riso", olhar: 0.6 }], ["hebD", 980, 1245, 2.05, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }], ["menino", 1230, 1255, 2, { dir: -1, pose: "alegria", cara: "riso" }], ["aarao", -160, 1245, 2, { pose: "maos", cara: "riso", olhar: 0.7 }]]));
  }, { tr: "funde", pausa: 0.3 }),
];
