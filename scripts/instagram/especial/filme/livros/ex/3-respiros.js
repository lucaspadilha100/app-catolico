// inclui: elenco.js
const r = (d) => ({ d, t: "" });
const planos = [
  r((t, d, x) => { const L = LARGO_G, k = [540, 860, 1.03 + 0.05 * cl(t / 5)], y = L ? 1230 : 1250; return HOREB({ h: 0.93, estr: 1, mx: x + (L ? 160 : 0), ms: L ? 1.15 : 0.85 })(k, t) + cam(k, g(x + (L ? 170 : 130), L ? y : 1390, L ? 1.2 : 1.1, sarcaEx(t)) + kG("moises", x - (L ? 290 : 330), L ? y + 10 : 1400, L ? 1.4 : 1.24, t, { pose: "cobre", cara: "surpresa", olhar: 0.8 })); }),
  r(cenaG(MAD({ h: 0.34, acacias: [[vG(860, 1160), 1096, 1.4]] }), [1.0, 1.08, 540, 880], (t) => [rebanhoG(t * 0.5, [[vG(240, 120), 1200, 1.2], [vG(470, 420), 1240, 1.35, -1], [vG(690, 700), 1196, 1.15]]), g(vG(860, 960), 1256, 0.8, ovelha(t * 1.6, 4)), g(vG(110, -120), 1262, 1, lagartoG(t))], { h: 0.34 })),
  r((t, d) => { const k = [540, 880, 1.0 + 0.12 * t / d]; return HOREB({ h: 0.86, mx: vG(300, 160), ms: vG(0.8, 1.1) })(k, t) + cam(k, g(vG(720, 800), 1200, 1, sarcaEx(t)) + rebanhoG(t * 0.3, [[vG(200, 60), 1240, 1.2], [vG(360, 280), 1256, 1.05]])); }),
  r((t, d) => { const k = [540, 860, 1.1 - 0.06 * t / d]; return chaoSantoEx(k, t) + cam(k, g(vG(400, 380), 860, 2.5, sandaliaEx(1, -16)) + g(vG(700, 720), 900, 2.5, sandaliaEx(1, 12)) + luzNoChaoEx(t + 2)); }),
  r(cenaG(CAN({ h: 0.34, seco: 0, flor: 1, tendas: [] }), [1.04, 1.04, 460, 880, 620, 880], (t) => [g(vG(240, 60), 1190, 1.1, videiraG(t)), g(vG(820, 1000), 1250, 1.2, cabraG(t, 1)), g(vG(560, 560) + S(t) * 60, 900 + C(t * 1.4) * 40, 1.4, borboleta(t, "#f3b04a")), bando(vG(500, 500) + t * 40, 460, t, 6)], { h: 0.34 })),
  r((t, d) => { const k = [540, 900 - 60 * t / d, 1.12 - 0.1 * t / d]; return HOREB({ h: 0.95, estr: 1, mx: 540, ms: vG(1, 1.35) })(k, t) + cam(k, g(vG(660, 720), 1180, 0.66, sarcaEx(t)) + kG("moises", vG(340, 320), 1210, 0.96, t, { pose: "ora", cara: "reza", ajoelha: 1 })); }),
];
