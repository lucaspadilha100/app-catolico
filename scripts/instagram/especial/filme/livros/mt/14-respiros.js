// inclui: 14-pecas.js
// a capa: Jesus segura Pedro sobre as águas
const capaM14 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], X = x - 540;
  return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 1300), 0.12) + cam(c, `<g transform="translate(${X} ${pe})">` + clarao(500, 760, 760, 1) + raios(480, 740, 860, t, 26, 0.3) + ondao14(t, 1050, "#2c5a94", 30, 1.4) + naAgua14(ap("pedro", 770, 1300, 2.15, t, { dir: -1, pose: "maoDada14", cara: "surpresa", olhar: 0.6, cima: 0.5 }), 770, 1140, 190, t, "#244c80") + ondao14(t + 2, 1235, "#1d3f6d", 22, 1.6) + aneis14(350, 1200, t, 1.4) + J(350, 1210, 2.4, t, { pose: "maoDada14", cara: "feliz", olhar: 0.7, cima: -0.2 }) + "</g>");
};
const planos = [
  { d: capaM14 },
  { d: C13(campo14("tarde"), [1.02, 1.1], (t) => bando(200 + t * 80, 420, t, 5, "#fff") + g(760, DEITADO ? 1110 : 1220, 1.5, ovelha(t, 1)) + g(330, DEITADO ? 1120 : 1240, 1.5, flor(t, 1, "#ff8fa6"))) },
  { d: C13(campo14("ouro"), [1.02, 1.12, 540, 900], (t) => clarao(540, 980, 460, 0.9) + g(540, DEITADO ? 1130 : 1200, 1.6, cesto(cincoPaes14 + g(-22, -78, 0.85, peixe(), -10) + g(30, -84, 0.85, peixe(1, "#8fb0c4"), 8), 1)) + g(860, 1240 - Math.abs(S(t * 5)) * 26, 1.3, passaro12(t, 1))) },
  { d: C13(aguas14("noite"), [1.0, 1.08], (t) => lua12(760, 440) + reflexos(t, 1030, 1200, 24) + bote14(t, 330 + t * 14, 1090, 0.6, "", { semVela: 0, f: 0.5 })) },
  { d: C13((c, t) => lago5(c, t, "ouro"), [1.02, 1.1], (t) => bando(200 + t * 90, 460, t, 5, "#fff") + clarao(700, 640, 460, 0.8)) },
  { d: C13((c, t) => prisao14(c, t, { feixe: 1 }), [1.02, 1.1], (t) => clarao(560, 1000, 460, 0.7) + g(560, 1210, 1.5, palma(1, 24)) + g(420, 760 + S(t * 3) * 20, 1.5, pomba(t, 1))) },
];
