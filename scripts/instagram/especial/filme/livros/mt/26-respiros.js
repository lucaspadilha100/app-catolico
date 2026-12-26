// inclui: 26-pecas.js
// a capa: Jesus na última ceia, com o cálice, entre Pedro e João
const capa26 = (t, d, x = 540, pe = 330) => {
  const y = 1230 + pe, s = pe ? 2.35 : 2.4, u = ease(t / 1.2);
  return cenaculo([540, 760, 1.02], t, { alto: 330, semLampada: 1, luz: 0.35 }) + multiplica("#8a5f5a", 0.25) + clarao(x, y - 330, 950, 0.95) + raios(x, y - 330, 1250, t, 34, 0.38 * u) +
    [["mateus", 1, 2], ["tiago", -1, 2], ["andre", 1, 1], ["filipe", -1, 1], ["joao", 1, 0], ["pedro", -1, 0]].map(([n, l, i]) => ap(n, x + l * (pe ? 318 : 300) * (1 + i * 0.6), y - 20 - i * 16, s * (0.76 - i * 0.05), t, { dir: -l, pose: ["ora", "peito", "maos"][i], cara: n === "joao" ? "reza" : "feliz", olhar: 0.7, cima: 0.2 })).join("") +
    J(x, y, s, t, { pose: "calice", cara: "feliz", olhar: 0, cima: 0.1 }) + toalha(y - 130, "") + calizSanto(t, x, y - 104 * s, 1.15 * s / 2) + g(x - 200, y - 136, 1.15, chato(1)) + g(x + 200, y - 136, 1.15, chato(1)) + [[-360, 0], [360, 2]].map(([k, q]) => g(x + k, y - 134, 1, vela(t + q, 1, 1.15))).join("");
};
const calmo = (d) => ({ t: "", d });
const planos = [
  calmo((t, d, x, pe) => capa26(t, d, x, pe)),
  // os peregrinos chegam para a Páscoa
  calmo((t, d) => {
    const c = zum(t, d, 1, 1.07, 540, 820);
    return jerusalem(c, t, "ouro", {}) + clarao(540, 620, 760, 0.6) + cam(c, [["idosa", 0], ["menina", 150], ["homem", 300], ["mulher2", 450]].map(([n, k], i) => P(n, 200 + k + t * 60, 1215 + (i % 2) * 14, 1.5, t, { anda: "anda", cara: "feliz", olhar: 0.5, k: i * 1.7 + 2 })).join("") + g(770 + t * 66, 1235 - Math.abs(S(t * 6)) * 8, 1, ovelha(t))) + bando(100 + t * 170, 420, t, 6, "#fff");
  }),
];
