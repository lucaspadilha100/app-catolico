// inclui: 7-antigo.js
const planos = [
  // o Nilo ao amanhecer
  { d: (t, d) => { const c = [lerp(480, 600, t / d), 780, 1.03]; return nilo(c, t, "madrugada", g(200 + t * 40, 1150, 0.62, barco(t)) + g(600 - t * 20, 1080, 0.4, barco(t + 1)), g(660, 1330, 1, passaro7(t))) + bando(200 + t * 170, 430, t, 5, "#fff"); } },
  // Moisés e o rebanho; o cordeiro puxa o seu manto
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.09, 540, 880); return ermo(c, t, "noite") + cam(c, tenda(860, 1130, 1.7) + g(740, 1240, 1, fogueira2(t)) + quem("moisesA", 380, 1245, 2.3, t, { pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: [[0, "feliz"], [1.2, "riso"]], olhar: [[0, 0.5], [1.1, -0.6]], cima: -0.4 }) + g(200, 1255, 1.35, ovelhaSusto(t)) + g(80, 1240, 1.2, ovelha(t * 0.4, 1)) + g(1000, 1255, 1.3, ovelha(t * 0.4, 3)) + g(-190, 1240, 1.3, ovelha(t, 2)) + g(1290, 1240, 1.3, ovelha(t, 5))); } },
];
