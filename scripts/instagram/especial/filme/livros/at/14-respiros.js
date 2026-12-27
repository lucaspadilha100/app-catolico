// inclui: 14-pecas.js
const planos = [
  // capa: Paulo e Barnabé chegando a Listra, o monte ao fundo
  { d: (t, d, x = 540, b = 0) => { const y = b * 0.8, c = [540, 780 - y * 0.12, lerp(1, 1.05, t / d)], u = t / d; return listra14("ouro")([c[0], c[1] - y * 0.9, c[2]], t) + cam(c, paulo(x - 110 + 40 * u, 1230 + y, 1.75, t, { dir: 1, anda: "anda", pose: "mostra9", cara: "riso", olhar: 0.5 }) + at("barnabe", x + 90 + 40 * u, 1226 + y, 1.75, t, { dir: 1, anda: "anda", pose: "leva", mao: cajado, cara: "riso", olhar: -0.4 }) + g(x - 330 + 40 * u, 1245 + y, 1.25, jumento(t, 1)) + g(x + 330, 1240 + y, 1.2, cabra9(t, 2))); } },
  // os álamos e a galinha com os pintinhos em Icônio
  { d: (t, d) => { const u = t / d, c = [lerp(480, 600, u), 790, 1.03]; return iconio14("dia")(c, t) + cam(c, g(lerp(380, 540, u), 1300, 1.7, galinha(t, 1, { anda: 1 })) + vezes(4, (i) => g(lerp(250, 410, u) - i * 74, 1312 + (i % 2) * 8 - Math.abs(S(t * 9 + i)) * 10, 1, `<circle r="24" fill="#f6cf4a"/><circle cx="18" cy="-18" r="15" fill="#f6cf4a"/><path d="M31 -18 l13 5 l-13 5Z" fill="#e5822e"/><circle cx="22" cy="-22" r="3.500" fill="#2a1a0c"/><path d="M-6 22 v12 M8 22 v12" stroke="#e5822e" stroke-width="5"/>`))); } },
  // o touro solto come a grinalda, e o menino ri
  { d: (t, d) => { const c = zum(t, d, 1.03, 1.12, 560, 860); return listra14("ouro")(c, t) + cam(c, touro14(480, 1280, 1.75, t, 1, { come: 1 }) + LISTRA14[5](890, 1310, 2.1, t, { dir: -1, pose: [[0, "maos"], [1, "tapa"]], cara: "riso", olhar: 0.5 }) + borboletas(t, 2, 480, 800)); } },
  // a noite em volta da cidade: a luz numa janela
  { d: (t, d) => { const c = zum(t, d, 1, 1.08, 540, 800); return listra14("noite")(c, t) + cam(c, clarao(540, 1040, 420, 0.4) + g(300, 1290, 1.2, ovelha(t * 0.3, 1)) + g(430, 1310, 1.1, ovelha(t * 0.3, 2)) + g(820, 1300, 1.4, gato9(t, 1))); } },
  // o mar da volta, com gaivotas
  { d: (t, d) => { const u = t / d, c = [lerp(480, 600, u), 790, 1.02]; return beiraMar9("ouro")(c, t) + cam(c, g(lerp(300, 460, u), 1085 + S(t * 1.6) * 8, 0.8, barco(t)) + g(700, 1310, 1.4, gaivota9(t, 1)) + g(860, 1330, 1.1, gaivota9(t, 3))) + bando(260 + t * 150, 430, t, 5, "#fff"); } },
];
