// inclui: 10-pecas.js
// a capa: Jesus envia os apóstolos, dois a dois, pela estrada
const capaM10 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], l = DEITADO ? 0 : 50;
  return F5.colinas("ouro")([c[0], c[1] - pe * 0.98, c[2]], t, d) + cam(c, clarao(x, 760 + pe, 760, 0.9) + raios(x, 740 + pe, 820, t, 26, 0.22)
    + `<g transform="translate(0 ${pe})">${J(x - 230 + l, 1262, 2.4, t, { pose: "acolhe", cara: "riso", olhar: 0.7 })}${ap("pedro", x + 115, 1262, 2, t, { dir: -1, pose: "noPeito5", cara: "riso", olhar: 0.7 })}${ap("andre", x + 340 - l, 1262, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 })}</g>`);
};
const planos = [
  { d: capaM10 },
  { d: (t, d) => { const c = vai(t, d, 470, 600, 1.03); return estrada10(c, t, "dia", vezes(6, (i) => g(330 + i * 84, 1240 - (i % 2) * 70, [0.5, 0.5 * (i % 2 ? 0.9 : 1)], `<ellipse rx="26" ry="50" fill="#b98f5e" opacity=".75"/>`)) + g(280, 1130 - Math.abs(S(t * 4)) * 30, 1.4, passaro12(t, 1))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12); return serra(c, t, "ouro") + cam(c, clarao(540, 700, 420, 0.8) + g(lerp(280, 700, ease(t / 2.4)), 640 + S(t * 3) * 30, 2, pomba(t, 1)) + g(250, 1240, 1.5, ovelha(t, 1)) + g(760, 1225, [-1.3, 1.3], ovelha(t, 2))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.14, 540, 900); return salaZ(c, t, "noite") + cam(c, clarao(540, 940, 480, 0.9, "#ffd58a") + g(540, 1240, 2.3, vela(t))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return F5.colinas("dia")(c, t, d) + cam(c, g(540, 1262, 1.7, oliveira(t, 1, OLIVA.dia)) + g(300, 1240 - Math.abs(S(t * 5)) * 30, 1.5, passaro12(t, 1)) + g(790, 1240 - Math.abs(S(t * 5 + 1)) * 30, [-1.5, 1.5], passaro12(t, 2))) + bando(180 + t * 80, 400, t, 4, "#fff"); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12, 540, 900); return F5.vila("dia")(c, t, d) + cam(c, poco10(540, 1180) + g(270, 1240, 1.1, jarra15(1)) + g(830, 1262, 1.4, flor(t, 1, "#ff8fa6")) + g(460, 1000 - Math.abs(S(t * 4)) * 24, 1.2, passaro12(t, 2))); } },
];
