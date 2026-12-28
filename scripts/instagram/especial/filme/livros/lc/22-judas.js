// inclui: 22-pecas.js
const planos = [
  L22(1, 1, "Estava chegando a festa dos pães sem fermento,", BET("Faltavam dois dias para a Páscoa,"), { som: [[0.3, "passaros"]] }),
  L22(1, 1, "que se chama Páscoa.", BET("quando se começava a comer os pães sem fermento."), { tr: "funde" }),
  L22(2, 2, "Os chefes dos sacerdotes e os escribas", BET("Os chefes dos sacerdotes e os escribas"), { tr: "funde", musica: "tenso" }),
  L22(2, 2, "procuravam um modo de matar Jesus,", BET("procuravam um modo de prender Jesus à traição,")),
  L22(2, 2, "mas tinham medo do povo.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return templo(c, t) + multiplica("#ffcf8a", 0.2) + cam(c, clarao(540, 860, 620, 0.85) + gente22(t, [["idoso", -260, 1190, 1.9, { pose: "ora", olhar: 0.7 }], ["mulher2", -60, 1205, 1.95, { pose: "peito", olhar: 0.7 }], ["homem", 140, 1215, 2, { pose: "maos", olhar: 0.7 }], ["homem2", 950, 1215, 2, { dir: -1, pose: "peito", olhar: 0.7 }], ["mulher", 1150, 1205, 1.95, { dir: -1, pose: "ora", olhar: 0.7 }], ["idosa", 1340, 1190, 1.9, { dir: -1, pose: "maos", olhar: 0.7 }]]) + J(540, 1220, 2.4, t, { pose: "maos", fala: 1, olhar: [[0, -0.6], [1.1, 0.6]] }) + gente22(t, [["menina", 330, 1270, 1.8, { pose: "alegria", olhar: 0.7, cima: 0.5 }], ["menino", 750, 1270, 1.8, { dir: -1, pose: "maos", olhar: 0.7, cima: 0.5 }]]));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L22(3, 3, "Então Satanás entrou em Judas,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.12, 540, 800);
    return rua([540, 780, 1.3], t, "noite", 0.5) + multiplica("#4a3f78", 0.45 * u) + cam(c, clarao(180, 760, 520, 0.4 * (1 - u) + 0.15) + fumaca(870, 1280, 1.25, t, 0.95 * u, "#120b22") + fumaca(220, 1330, 0.95, t + 2, 0.8 * u, "#120b22") + ap("judas", 540, 1440, 2.9, t, { pose: [[0, "maos"], [1.3, "peito"]], cara: "triste", olhar: [[0, -0.5], [1.2, 0.5]], cima: [[0, 0.1], [1.4, -0.7]], inclina: 4 * u }));
  }, { tr: "funde", som: [[0.5, "sombra"], [0.3, "vento"]] }),
  L22(3, 3, "chamado Iscariotes,", BET("Então Judas Iscariotes,")),
  L22(3, 3, "que era um dos doze.", BET("um dos doze,")),
  L22(4, 4, "Ele foi falar com os chefes dos sacerdotes", MOE("foi ter com os chefes dos sacerdotes"), { tr: "funde", som: [[0.2, "passos"]] }),
  L22(4, 4, "e com os oficiais do templo, para combinar como lhes entregaria Jesus.", BET("para lhes entregar Jesus.")),
  L22(5, 5, "Eles se alegraram", BET("Ao ouvirem isso, eles se alegraram")),
  L22(5, 5, "e combinaram dar dinheiro a Judas.", BET("e prometeram dar-lhe dinheiro.")),
  L22(6, 6, "Judas aceitou", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho([540, 780, 1.25], t) + cam(c, clarao(560, 820, 620, 0.4) + chefe(0, 230, 1400, 2.55, t, { pose: [[0, "maos"], [0.4, "estende"]], olhar: 0.7 }) + chefe(4, 1080, 1370, 2.3, t, { dir: -1, pose: "queixo", olhar: 0.7, cara: "triste" }) + ap("judas", 720, 1410, 2.6, t, { dir: -1, pose: "peito", cara: "triste", olhar: [[0, 0.5], [0.8, 0]], cima: [[0, 0.1], [0.8, -0.8]] }));
  }, { tr: "funde" }),
  L22(6, 6, "e procurava uma ocasião", BET("E Judas procurava uma ocasião oportuna")),
  L22(6, 6, "para entregar Jesus sem que houvesse tumulto.", BET("para entregá-lo."), { som: [[0.3, "vento"]] }),
];
