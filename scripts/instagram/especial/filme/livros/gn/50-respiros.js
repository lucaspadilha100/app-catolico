// inclui: 50-pecas.js
const r = (d) => ({ d, t: "" });
const planos = [
  r(cenaG(DUN({ h: 0.3, sol: 0, longe: piramideG(vG(170, 460), 1000, 230) }), [1.02, 1.1, 540, 880], (t) => [g(vG(270, 760) + t * 12, 1236, 0.72, carroLuto50(t, { anda: 1 })), kG(JG, vG(850, 1330) + t * 12, 1262, vG(1.3, 1.4), t, { anda: "anda", pose: "peito", cara: "triste", olhar: 0.5 })], { h: 0.3 })),
  r(cenaG(JOR({ h: 0.76, y: 1130 }), LONGE, (t) => [g(vG(520, 540) + S(t * 0.8) * 14, 1112, 0.9, passaroG(t, 1, "#f4f1ea")), g(vG(640, 700) + S(t * 0.8 + 1) * 12, 1116, 0.75, passaroG(t, 2, "#f4f1ea")), peixinho50(t, vG(330, 300), 1150)], { h: 0.76 })),
  r(cenaG(EFR({ h: 0.27, gx: [540, 560], gs: [0.84, 1.05], fech: 1, fech2: 1 }), [1.02, 1.1, 540, 890], (t) => [vezes(vG(7, 11), (i) => g(vG(110, -260) + i * vG(144, 162), 1256 + (i % 2) * 10, 1.15, brotoG(t, i, ["margarida", "lirio", "tulipa"][i % 3], 1, 90))), g(vG(420, 420) + S(t * 1.6) * 120, 980 + C(t * 2.4) * 50, 1, borboleta(t, "#fff1b8"))], { h: 0.27 })),
  r(cenaG(CAN({ h: 0.42, seco: 0, tendas: [], nuv: 1 }), [1.02, 1.1, 540, 900], (t) => [clarao(540, 1000, 560, 0.5), vezes(vG(11, 21), (i) => g(vG(40, -480) + i * vG(100, 104), 1262 - (i % 2) * 26, 1.5, brotoG(t, i, "trigo", 1, 130))), g(vG(300, 330), 1010, 0.9, passaroG(t, 2))], { h: 0.42 })),
  r(cenaG(CRU((c, t) => estrada50(c, t, { h: 0.27, estr: 0.3 }))(), [1.02, 1.12, 540, 880], (t) => [rebanhoG(t * 0.5, [[vG(270, 40), 1236, 1.15], [vG(400, 200), 1262, 1.1], [vG(820, 960), 1244, 1.15, -1]]), bando(vG(300, 100) + t * 40, 520, t, 7)], { h: 0.27 })),
];
