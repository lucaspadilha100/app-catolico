// inclui: 26-pecas.js
const E = cenas24(26);
const planos = [
  E(34, "Esaú, aos quarenta anos, tomou por mulheres", casa25, Z24(1.02, 1.1, 540, 850), (t, d) => G24("esau", 540, 540, 1290, 2.2, t, "convidaG feliz 0.4"), "luz", { h: 0.42 }),
  E(34, "Judite, filha de Beeri, o heteu,", imenso21G, Z24(1.02, 1.12, 540, 790), (t, d) => G24("judite26", 540, 540, 1420, 2.65, t, "peito sereno 0.3") + nomeG("JUDITE", xG(450, 440), 0.15, 92)(t), "desliza", { h: 0.45 }),
  E(34, "e Basemate, filha de Elon, da mesma terra.", imenso21G, Z24(1.02, 1.12, 540, 790), (t, d) => G24("basemate26", 540, 540, 1420, 2.65, t, "vira peito sereno 0.3") + nomeG("BASEMATE", xG(450, 440), 0.3, 88)(t), "desliza", { h: 0.6 }),
  E(35, "As duas deram muitos desgostos", casa25, Z24(1.02, 1.1, 540, 850), (t, d) => G24("rebeca", 230, 120, 1290, 1.95, t, "coracao24G triste -0.4 -0.4") + costas21G("judite26", xG(690, 740), 1260, 1.6, t, { olhar: 0.3 }) + costas21G("basemate26", xG(910, 1010), 1270, 1.55, t, { olhar: -0.3 }), "luz|noite|vento", { h: 0.76, t2: 0 }),
  E(35, "a Isaac e a Rebeca.", casa25, Z24(1.02, 1.12, 540, 850), (t, d) => ({ meio: G24("isaacGrisalho", 380, 370, 1290, 2.05, t, "abraco22G triste 0.4 -0.3") + G24("rebeca", 670, 670, 1290, 1.95, t, "vira coracao24G triste 0.4 -0.3"), luzes: luz24(540, 300, 460, 0.35) }), "funde", { h: 0.8, acesa: 1, tx: xG(860, 1120), t2: 0 }),
];
