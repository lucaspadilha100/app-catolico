// inclui: 2-pecas.js
// a capa: os magos chegam a Belém seguindo a estrela
const capaM2 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], v = DEITADO ? 300 : 300;
  return noitada(c, t) + ceuEstrelado(c, t, 130) + estrelaGuia(x + (DEITADO ? 150 : 0), (DEITADO ? 400 : 790), 1, t) + feixe(x + (DEITADO ? 150 : 0), (DEITADO ? 430 : 820), x + (DEITADO ? 150 : 0), 1150 + pe, 30, 200, 0.5)
    + cam(c, (DEITADO ? cidadeB(x + 150, 1010, 0.8) : "") + clarao(x, 960 + pe, 480, 0.5) + [3, 2, 1].map((m, i) => magoN(m, x + (i - 1) * v, 1250 + pe + (i === 1 ? 26 : 0), DEITADO ? 1.95 : 1.9, t, { pose: "ora", cara: ["feliz", "riso", "feliz"][i], cima: 0.6, olhar: [0.5, 0, -0.5][i], k: i * 2 })).join(""));
};
const cidadeB = (x, y, s) => g(x, y, s, vezes(5, (i) => g(-260 + i * 130, 0, 0.8, casa(150, 150 + (i % 3) * 50, "#6f6394", { luz: i === 2 ? 1 : 0.5 }))));
const planos = [
  { d: capaM2 },
  { d: (t, d) => { const u = t / d, c = vai(t, d, 480, 600, 1.02); return deserto(c, t, "ouro", ["#e0a878", "#dca066", "#cf8f52"]) + cam(c, g(-120, 1130, 1.5, palmeira(t)) + g(1180, 1130, 1.3, palmeira(t, 2)) + caravana(lerp(420, 640, u), 1235, 1.05, t)); } },
  { d: (t, d) => { const c = [540, 780, lerp(1, 1.12, ease(t / d))]; return belem(c, t, [1, 0, 1, 0, 1]) + estrelaGuia(540, 380, 1, t) + cam(c, g(230, 1235, 1.2, ovelha(t)) + g(380, 1258, 1.1, ovelha(t, 2)) + g(860, 1245, 1.5, camelo(t, 0, 2, "#3a4f9a"))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return casaJ2(c, t) + cam(c, clarao(540, 940, 620, 1) + raios(540, 960, 640, t, 24, 0.35) + comBebe("maria", 540, 1300, 2.9, t, { santo: 1, acordado: 1 }, { cara: "riso" })); } },
  // os Santos Inocentes na glória, com as palmas
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.07); return ouroVivo(c, t, 540, 560) + cam(c, nuvens6(t, 1250) + [["menino2", 0, {}], ["menino", -1, {}], ["menina", 1, {}], ...(DEITADO ? [["menino", -2, { pele: 4, cabelo: "#17100a" }], ["menino2", 2, { pele: 2, cabelo: "#1d120a" }]] : [])].map(([n, k, roupa], i) => inocente(n === "menina" ? "menino" : n, 540 + k * (DEITADO ? 300 : 290), 1240 - Math.abs(k) * 20 + S(t * 3 + i) * 8, 2.4, t, { roupa: n === "menina" ? { pele: 0, cabelo: "#8a5a2b" } : roupa, k: i * 3, dir: k > 0 ? -1 : 1, olhar: k ? 0.3 : 0, pose: "acena", mao: palma(0.8, -14) })).join("")); } },
  { d: (t, d) => { const c = [540, 780, lerp(1.08, 1, ease(t / d))]; return egito(c, t, "ouro") + cam(c, g(250, 1240, 1.6, palmeira(t)) + g(DEITADO ? 1180 : 960, 1240, 1.4, palmeira(t, 2)) + g(620, 1240, 1.45, camelo(t, 0, 1, "#2f8078")) + g(420, 1262, 1, rolinha(t))) + bando(200 + t * 110, 430, t, 5, "#fff"); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08); return nazare(c, t, "tarde", { luz: 0.6 }) + cam(c, clarao(540, 1000, 520, 0.7) + pequeno(540, 1255, 2.5, t, { pose: "estende", cara: "riso", olhar: 0.5, cima: -0.3 }) + g(790, 1245, 1.3, ovelha(t)) + g(280, 1255, 1.1, rolinha(t)) + g(170, 1245, 1.2, flor(t, 2, "#ffd3df"))); } },
];
