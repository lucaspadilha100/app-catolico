// inclui: 23-pecas.js
const planos = [
  L23(1, 1, "Então toda a assembleia daquele conselho se levantou,", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.12], [d, 540, 780, 1]]), sobe = (q) => 46 * (1 - ease((t - q) / 0.7));
    return casaDentro(c, t) + cam(c, clarao(540, 700, 760, 0.6) + `<rect x="-900" y="1010" width="2900" height="46" rx="14" fill="#7d5230"/><rect x="-900" y="1050" width="2900" height="150" fill="#5a3a22"/>` + [[3, -210, 1, 0.6], [1, 150, 1, 0.3], [0, 400, 1, 0.1], [2, 680, -1, 0.35], [4, 930, -1, 0.55], [1, 1290, -1, 0.7]].map(([i, x, l, q], k) => chefe(i, x, 1210 + sobe(q) + (k % 2) * 16, 1.85, t, { dir: l, pose: k % 2 ? "maos" : "cruzados", olhar: 0.6, k: k * 1.7 })).join(""));
  }, { tr: "luz", som: [[0.3, "passos"]] }),
  L23(1, 1, "e levaram Jesus a Pilatos.", JUD("levaram-no e o entregaram ao governador Pôncio Pilatos."), { tr: "funde", som: [[0.2, "passos"]] }),
  L23(2, 2, "Começaram a acusá-lo, dizendo:", (t, d) => pretorio([400, 720, 1.45], t, "dia") + sombrear(0.2) + chefe(4, 820, 1420, 2.7, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + chefe(3, 330, 1440, 2.95, t, { pose: [[0, "maos"], [0.6, "acolhe1"]], fala: [[0, 0], [0.6, 1]], olhar: [[0, 0], [0.6, 0.7]] }), { tr: "funde", musica: "tenso" }),
  L23(3, 2, "“Encontramos este homem pervertendo a nossa nação,", PIL1("“Encontramos este homem pervertendo a nossa nação,"), { tr: "funde", som: [[0.3, "passos"]] }),
  L23(3, 2, "proibindo pagar o tributo a César", PIL1("proibindo pagar o tributo a César")),
  L23(3, 2, "e dizendo que ele é o Cristo Rei.”", PIL1("e dizendo que ele é o Cristo Rei.”"), { pausa: 0.5 }),
  L23(4, 3, "Pilatos lhe perguntou: “Tu és o rei dos judeus?”", PIL1("“Tu és o rei dos judeus?”"), { tr: "funde", pausa: 0.5 }),
  L23(5, 3, "Ele respondeu: “Tu o dizes.”", PIL15("Ele respondeu: “Tu o dizes.”"), {pausa: 0.8, som: [[0.4, "coro"]] }),
  L23(6, 4, "Então Pilatos disse", PIL1("Então Pilatos disse"), { tr: "funde" }),
  L23(6, 4, "aos chefes dos sacerdotes e ao povo:", PIL1("aos chefes dos sacerdotes e ao povo:")),
  L23(6, 4, "“Não encontro neste homem crime algum.”", PIL1("“Não encontro neste homem crime algum.”"), { pausa: 0.6 }),
  L23(7, 5, "Mas eles insistiam cada vez mais, dizendo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([540, 740, 1.25], t, "dia") + sombrear(0.3) + cam(c, pilatos(860, 1225, 2.2, t, { dir: -1, pose: "pare", olhar: 0.7, cara: "triste" }) + chefe(1, -180, 1240, 2.1, t, { pose: "cruzados", olhar: 0.6 }) + chefe(0, 190, 1260, 2.3, t, { pose: "leva", fala: t % 1.6 < 0.8 ? 1 : 0, olhar: 0.7 }) + chefe(3, 480, 1240, 2.15, t, { pose: "maos", fala: t % 1.6 < 0.8 ? 0 : 1, olhar: 0.7 }) + sold(1, 1150, 1210, 2, t, { dir: -1, pose: "cruzados" }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  L23(8, 5, "“Ele agita o povo com a doutrina que prega", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return lembra23(colinas(c, t, "dia") + clarao(540, 720, 760, 0.6) + cam(c, J(540, 1190, 2.35, t, { pose: "abre", fala: 1, cara: "feliz", olhar: S(t * 1.4) * 0.6, cima: -0.3 }) + um(6, 140, 1250, 1.95, t, { ajoelha: 1, cara: "feliz", pose: "peito", olhar: 0.6, cima: 0.6 }) + um(7, 310, 1262, 1.8, t, { ajoelha: 1, cara: "feliz", olhar: 0.6, cima: 0.7 }) + um(9, 800, 1258, 1.95, t, { dir: -1, ajoelha: 1, cara: "feliz", pose: "ora", olhar: 0.6, cima: 0.6 }) + um(3, 980, 1245, 1.95, t, { dir: -1, ajoelha: 1, cara: "feliz", olhar: 0.6, cima: 0.6 }) + um(2, -90, 1240, 1.95, t, { cara: "feliz", olhar: 0.6 }) + um(4, 1210, 1235, 1.95, t, { dir: -1, cara: "feliz", olhar: 0.6 })));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passaros"]] }),
  L23(8, 5, "por toda a Judeia, desde a Galileia,", (t, d) => { const x = 330 + t * 150, c = [x + 60, 790, 1.03]; return lembra23(viagem(c, t) + cam(c, clarao(x, 850, 460, 0.55) + segue(1, x - 460, 1200, 1.85, t, { anda: "anda", olhar: 0.5 }) + segue(0, x - 215, 1212, 1.95, t, { anda: "anda", olhar: 0.6 }) + J(x + 40, 1220, 2.15, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + segue(3, x + 330, 1205, 1.9, t, { anda: "anda", olhar: 0.3 }))); }, { tr: "funde", som: [[0.1, "agua"], [0.6, "passos"]] }),
  L23(8, 5, "onde começou, até aqui.”", (t, d) => { const x = 1180 + t * 170, c = [x + 160, 790, 1.03]; return lembra23(viagem(c, t) + cam(c, clarao(x, 850, 460, 0.55) + segue(1, x - 460, 1200, 1.85, t, { anda: "anda", olhar: 0.5 }) + segue(0, x - 215, 1212, 1.95, t, { anda: "anda", olhar: 0.6 }) + J(x + 40, 1220, 2.15, t, { anda: "anda", cara: "sereno", pose: "leva", olhar: 0.6 }))); }, { pausa: 0.6, som: [[0.1, "passos"]] }),
  L23(9, 6, "Ao ouvir falar da Galileia,", (t, d) => pretorio([660, 720, 1.5], t, "dia") + pilatos(540, 1470, lerp(3, 3.12, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.7, "queixo"]], cara: [[0, "sereno"], [0.5, "surpresa"]], olhar: [[0, 0], [0.5, 0.7], [1.6, 0.2]], cima: [[0, 0], [1.4, 0.5]] }), { tr: "funde" }),
  L23(9, 6, "Pilatos perguntou se aquele homem era galileu.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([540, 740, 1.25], t, "dia") + cam(c, pilatos(300, 1245, 2.35, t, { pose: "leva", fala: 1, olhar: 0.7 }) + clarao(740, 820, 520, 0.8) + preso(760, 1255, 2.4, t, { dir: -1, olhar: 0.3 }) + centuriao(1060, 1235, 2.15, t, { dir: -1, pose: "maos", olhar: 0.6 }) + chefe(1, 20, 1230, 2.05, t, { pose: "maos", olhar: 0.7 }) + chefe(4, 1330, 1230, 2, t, { dir: -1, pose: "cruzados", olhar: 0.7 }));
  }),
];
