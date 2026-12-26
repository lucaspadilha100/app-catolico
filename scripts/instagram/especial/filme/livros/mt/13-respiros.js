// inclui: 13-pecas.js
// a capa: Jesus semeia, e o trigo já amadurece
const capaM13 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return campo13("ouro")([c[0], c[1] - pe * 0.98, c[2]], t) + cam(c, clarao(x, 760 + pe, 760, 0.9) + raios(x, 740 + pe, 820, t, 26, 0.22)
    + `<g transform="translate(0 ${pe})">${J(x - 170, 1262, 2.45, t, { pose: "semeia13", cara: "riso", olhar: 0.6 })}${chuvaGraos13(x + 60, 880, t, 10, 330, 260)}${[[150, 1.1, 0], [390, 1.25, 1]].map(([a, s, k]) => g(x + a, 1240, s, trigo13(t, k, 5, "riso", 250))).join("")}${g(x + 270, 1200, 1.1, semente13(t, 1, { bracos: "alto", cara: "riso", luz: 1, broto: 0.3 }))}</g>`);
};
const planos = [
  { d: capaM13 },
  { d: C13(campo13("dia"), [1.02, 1.1], (t) => [240, 540, 840].map((x, i) => g(x, q13(1150), 1.35, semente13(t, i, { broto: 0.2 + 0.6 * ease((t - i * 0.3) / 1.6), bracos: "alto", cara: "riso" }))).join("") + g(400, 1230 - Math.abs(S(t * 5)) * 24, 1.2, passaro12(t, 1))) },
  { d: C13((c, t) => trigal6(c, t, "ouro"), [1.02, 1.1], (t) => bando(180 + t * 80, 420, t, 5, "#fff") + clarao(700, 480, 420, 0.8)) },
  { d: C13(campo13("tarde"), [1.03, 1.1], (t) => lavoura13(t, { ciz: 4, cara: "feliz" })) },
  { d: C13(F5.colinas("dia"), [1.02, 1.12, 540, 760], (t) => g(540, 1262, 2.7, mostardinha13(t)) + g(260, 1240 - Math.abs(S(t * 5)) * 30, 1.5, passaro12(t, 1)) + g(830, 1240 - Math.abs(S(t * 5 + 1)) * 30, [-1.5, 1.5], passaro12(t, 2))) },
  { d: C13(sala13("noite"), [1.02, 1.14, 540, 900], (t) => clarao(540, 940, 480, 0.9, "#ffd58a") + g(300, 1150, 0.95, rolo13) + g(620, 1160, 1.9, vela(t))) },
  { d: C13((c, t) => fundo5(c, t), [1.02, 1.1], (t) => vezes(8, (i) => nada13([240, 480, 720, 880, 340, 600, 820, 180][i], [520, 440, 560, 740, 700, 820, 940, 900][i], 1.1 + (i % 3) * 0.3, t, i, i % 2 ? 1 : -1))) },
  { d: C13((c, t) => nazare(c, t, "tarde"), [1.02, 1.1], (t) => poco10(540, 1180) + g(280, 1240, 1.1, jarra15(1)) + g(830, 1262, 1.4, flor(t, 1, "#ff8fa6"))) },
];
