// inclui: elenco-8.js
const M = MX7;
const r = (d) => ({ d, t: "" });
const planos = [
  r((t, d, x) => { const X = LARGO_G ? x + 60 : 540, k = [540, 860, 1.02 + 0.05 * cl(t / 5)]; return DUN({ h: 0.36 })(k, t) + cam(k, g(X, vG(1230, 1130), vG(0.95, 0.88), tendaAliancaEx8(t, 1, { luz: 1 })) + colunaNuvemEx5(t, X, vG(1250, 1150), vG(92, 80), { H: vG(560, 900) }) + costasEx(M, X - vG(300, 330), vG(1330, 1240), vG(1.35, 1.2), t)); }),
  r(cenaG(DUN({ h: 0.95, estr: 1, lua: [vG(820, 1180), 430], gh: 0.6 }), [1.0, 1.06, 540, 850], (t) => [tendasEx5(t, ACAMPA_EX5, { luz: 0.5 }), sentadoEx7(t, "hebreia1", vG(360, 330), 1262, 1.4, { pose: "peito", cara: "triste", cima: -0.5 }), sentadoEx7(t, "hebMenina1", vG(610, 590), 1262, 1.45, { pose: "ora", cara: "reza" }), g(vG(830, 880), 1262, 1, caoG(0))], { h: 0.72 })),
  r((t, d) => { const k = [540, 860, 1.12 - 0.09 * cl(t / 5)]; return DUN({ h: 0.4 })([540, 860, 1], t) + cam(k, acampaAltoEx7(t, { y: 860 }) + g(vG(780, 1080), 850, 0.34, tendaAliancaEx8(t, 1, { luz: 0.8 })) + colunaNuvemEx5(t, vG(780, 1080), 856, 44, { H: 1200 }) + bando(200 + t * 50, 520, t, 5)); }),
  r(cenaG(DUN({ h: 0.94, estr: 1 }), [1.0, 1.08, 540, 850], (t) => [g(540, 1210, 1.05, tendaAliancaEx8(t, 1, { luz: 1 })), colunaNuvemEx5(t, 540, 1226, 92, { luz: 1 }), clarao(540, 1000, 620, 0.5), costasEx("josueEx5", vG(210, 80), 1290, 1.25, t, { ajoelha: 1 })])),
  r(cenaG(DUN({ h: 0.3 }), [1.0, 1.07, 540, 850], (t) => [colunaNuvemEx5(t, vG(900, 1340), 1190, 74, { H: 1500 }), marchaPovoEx5(t, vG(660, 1040), 1262, 1.0, 30, { n: vG(5, 9), k: 2 })])),
  r((t, d) => { const k = [540, 860, 1.0 + 0.07 * cl(t / 5)]; return ENC7({ h: 0.96, estr: 1 })(k, t) + cam(k, nuvemNoAltoEx7(t, 1) + naEncostaEx7(t, vG(420, 460) + t * 16, 0.95)) + luzG(0.55); }),
  r((t, d) => { const k = [540, 860, 1.0 + 0.05 * cl(t / 5)]; return DUN({ h: 0.88 })(k, t) + cam(k, luzQuePassaEx8(t, lerp(vG(60, -300), vG(1020, 1400), cl(t / 5)), 620, 380, { dir: 1 }) + g(540, vG(1240, 1200), vG(0.82, 0.86), rochaFendaEx8(t, 1, kG(M, 0, 0, 1.3, t, { pose: "ora", cara: "reza" })))); }),
  r((t, d) => { const k = [540, 820, 1.08 - 0.07 * cl(t / 5)]; return HOREB({ h: 0.3 })(k, t) + cam(k, clarao(vG(800, 1080), 700, 620, 0.6) + kG(M, vG(380, 400), vG(1262, 1220), 1.5, t, { pose: "coracaoEx7", cara: "feliz", cima: 0.6, olhar: 0.6 })); }),
];
