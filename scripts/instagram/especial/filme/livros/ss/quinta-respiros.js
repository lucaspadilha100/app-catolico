// inclui: quinta-pecas.js
const capaDaCeia = (t, d, x = 540, pe = 330) => {
  const c = [x, 780, 1], y = 1230 + pe, s = pe ? 2.35 : 2.4, u = ease(t / 1.2);
  return cenaculo([540, 760, 1.02], t, { alto: 330, semLampada: 1, luz: 0.3 }) + multiplica("#7a5a6a", 0.3) + clarao(x, y - 300, 900, 0.95) + raios(x, y - 290, 1250, t, 36, 0.42 * u) +
    [pe ? ["andre", -1, 1] : ["andre", 1, 2], ["tiago", 1, 1], ["pedro", 1, 0], ["joao", -1, 0]].map(([n, l, i]) => ap(n, x + l * (pe ? 312 : 300) * (1 + i * 0.6), y - 20 - i * 16, s * (0.76 - i * 0.05), t, { dir: -l, pose: i ? "peito" : "ora", cara: n === "joao" ? "reza" : "feliz", olhar: 0.7, cima: 0.2 })).join("") +
    J(x, y, s, t, { pose: "mostra", cara: "feliz", olhar: 0, cima: 0.1 }) + toalha(y - 130, "") + paoSanto(t, x, y - 128 * s + 14, 0.86 * s / 2) + g(x - 170, y - 150, 1.35, calice()) + clarao(x - 170, y - 250, 170, 0.5) +
    [[-330, () => vela(t, 1, 1.15)], [330, () => vela(t + 2, 1, 1.15)], [215, () => chato(1.1)], [-470, () => copo()], [470, () => chato()]].map(([k, f]) => g(x + k, y - 134, 1, f())).join("");
};
const planos = [
  { t: "", d: (t, d, x, pe) => capaDaCeia(t, d, x, pe) },
  calado(2.8, (t, d) => {
    const c = zum(t, d, 1, 1.07, 540, 820);
    return jerusalem(c, t, "ouro", {}) + clarao(540, 620, 760, 0.6) + cam(c, [[0, "idoso", 1.45], [150, "menino", 1.5], [290, "mulher", 1.45], [430, "homem2", 1.5]].map(([k, n, s], i) => P(n, 250 + k + t * 60, 1215 + (i % 2) * 14, s, t, { anda: "anda", cara: "feliz", olhar: 0.5, k: i * 1.6 })).join("") + g(800 + t * 66, 1235 - Math.abs(S(t * 6)) * 8, 1, ovelha(t))) + bando(100 + t * 170, 420, t, 6, "#fff");
  }),
  calado(3, (t, d) => {
    const c = [540, lerp(800, 740, t / d), 1.04];
    return getsemani(c, t, { lua: [540, 420, 92] }) + luar(0.3) + op(0.7, nuvem(-300 + t * 60, 500, 1.4, 0.6, "#4a5a94")) + folhas(t, 14, "#6f8a90");
  }),
  calado(3, (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780), u = t / d;
    return getsemani(c, t, { lua: [240, 400, 80] }) + luar(0.3) + cam(c, vezes(9, (i) => g(lerp(700, 1000, u) + i * 74, 1030 - i * 14 + S(t * 7 + i) * 3, 0.34, chama(t + i * 0.4))) + clarao(400, 1080, 260, 0.45) + g(400, 1110, 1.6, lamparina(t, 0.4), -34)) + folhas(t, 9, "#6f8a90");
  }),
];
