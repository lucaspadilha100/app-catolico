// inclui: 12-pecas.js
const SALA = sala7({ cor: "#ecd9b4" });
const planos = [
  C12(46, "Enquanto ele ainda falava ao povo,", SALA, [540, 800, 1.02], [540, 790, 1.1], (t) => clarao(540, 760, 520, 0.8) + gente(t, ["jesus", 540, 1130, 2.1, "prega", "feliz", { dir: 1, fala: 1, olhar: S(t * 2) * 0.7 }], ["menino2", 200, 1240, 1.95, "junto11m", "riso", { olhar: 0.7, cima: 0.6 }], [LAV11, 890, 1230, 1.9, "junto11m", "feliz", { ajoelha: 1, olhar: 0.7, cima: 0.6 }], ["idosa", -170, 1230, 1.95, "junto7", "feliz", { olhar: 0.7 }], ["mulher2", 1260, 1230, 1.95, "junto11m", "feliz", { olhar: 0.7 }]), { tr: "funde" }),
  M12(46, "sua mãe e seus irmãos estavam do lado de fora,", ["3-casa", "Chegaram sua mãe e seus irmãos."], { tr: "luz", som: [[0.2, "passos"], [0.6, "passaros"]] }),
  M12(46, "procurando falar com ele.", ["3-casa", "Ficaram do lado de fora"], {}),
  M12(47, "Alguém lhe disse:", ["3-casa", "e lhe disseram:"], { tr: "funde" }),
  M12(47, "“Olha, tua mãe e teus irmãos estão lá fora", ["3-casa", "“Tua mãe e teus irmãos estão lá fora"], {}),
  M12(47, "e querem falar contigo.”", ["3-casa", "e querem falar contigo.”"], { tr: "luz", som: [[0.3, "passaros"]] }),
  C12(48, "Ele respondeu a quem lhe falava:", SALA, [540, 800, 1.05], [540, 790, 1.13], (t) => clarao(400, 800, 480, 0.8) + gente(t, ["jesus", 370, 1205, 2.4, "abraca11m", "feliz", { fala: 1, olhar: 0.7, cima: -0.3 }], ["menino", 800, 1250, 2.1, "junto11m", "feliz", { olhar: 0.7, cima: 0.5 }]), { tr: "desliza" }),
  M12(48, "“Quem é minha mãe,", ["3-casa", "“Quem é minha mãe"], {}),
  M12(48, "e quem são os meus irmãos?”", ["3-casa", "e quem são meus irmãos?”"], { som: [[0.2, "estouro"]] }),
  C12(49, "E, estendendo a mão para os seus discípulos, disse:", SALA, [440, 800, 1.03], [620, 800, 1.03], (t) => gente(t, ["pedro", 640, 1230, 1.95, "junto11m", "surpresa", { olhar: 0.7 }], [DOZE11[2], 925, 1230, 1.9, "peito", "feliz", { olhar: 0.7 }], ["evangelista", 1240, 1230, 1.9, "junto11m", "feliz", { olhar: 0.7, roupa: { aureola: 0 } }], ["andre", 1530, 1230, 1.9, "maos", "feliz", { olhar: 0.7 }], ["jesus", 260, 1205, 2.35, "ampara12", "feliz", { olhar: 0.7 }]), { tr: "funde", musica: "gloria" }),
  M12(49, "“Eis aqui minha mãe", ["3-casa", "“Aqui estão minha mãe"], { tr: "luz", som: [[0.2, "coro"]] }),
  M12(49, "e meus irmãos.", ["3-casa", "e meus irmãos."], { som: [[0.2, "risada"]] }),
  // a primeira a fazer a vontade do Pai: Nossa Senhora no sim da Anunciação
  M12(50, "Porque todo aquele que fizer a vontade de meu Pai,", ["3-casa", "Quem fizer a vontade de Deus,"], { tr: "luz", som: [[0.3, "coro"]] }),
  C12(50, "que está nos céus,", (c, t) => ceu7(c, t, "ouro") + cam(c, vezes(6, (i) => nuvem(-460 + i * 380 + t * 10, 900 + (i % 2) * 90, 1.6)), 0.6), [540, 840, 1], [540, 700, 1.14], (t) => clarao(540, 420, 900, 1) + raios(540, 400, 1300, t, 34, 0.6) + [[260, 700, 0], [820, 620, 1], [680, 820, 2]].map(([x, y, k]) => g(x + t * 40, y - t * 30, 1, ave(t + k, "#fff"))).join(""), { tr: "luz", som: [[0.2, "coro"]] }),
  M12(50, "esse é meu irmão, minha irmã", ["3-casa", "esse é meu irmão, minha irmã"], { tr: "funde", som: [[0.3, "risada"]] }),
  M12(50, "e minha mãe.”", ["3-casa", "e minha mãe.”"], { tr: "luz", som: [[0.2, "coro"]] }),
];
