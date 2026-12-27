// inclui: 21-pecas.js
const planos = [
  // capa: Paulo nos degraus da fortaleza faz sinal ao povo
  { d: (t, d, x = 540, b = 0) => { const c = [1080 - x, 790 - b * 0.92, lerp(1.02, 1.08, t / d)]; return escadaria21("ouro", { aberta: 1 })(c, t) + clarao(x, 760 + b * 0.9, 700, 0.45) + cam(c, at("s0", 250, 1000, 1.5, t, { pose: "lancaNaMao12", mao: lanca12, cara: "serio", dir: 1 }) + trib21(815, 1000, 1.6, t, { dir: -1, pose: "peito", cara: "serio" }) + paulo(540, 1070, 2.05, t, { dir: 1, pose: "sinal21", cara: "feliz" }) + plateia21(t, 1360, 1.6)); } },
  // a praia de Tiro depois da partida: a concha, as pegadas e o barco longe
  { d: (t, d) => { const c = [lerp(500, 580, t / d), 790, 1.02]; return beiraMar9("ouro", { cidade: 0, barcos: 0 })(c, t) + cam(c, g(lerp(700, 860, t / d), 940, 1, barquinho21(t, 0.34))) + cam(c, gente9(t, [TIRO21[6], 330, 1290, 1.95, "acena", "triste", { dir: 1 }], [TIRO21[5], 160, 1290, 2, "peito", "triste", { dir: 1 }]) + g(720, 1290, 1.3, concha21()) + g(930, 1320, 1.1, tartaruga10(t))); } },
  // o quintal de Filipe: a mais nova dá de comer às galinhas
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1, 540, 830); return casaMn21(860, 1, { n: "dia" })(c, t) + cam(c, gente9(t, [FILHAS21[3], 330, 1260, 2.05, "oferece", "riso", { dir: 1, mao: g(0, 0, 0.5, cesto("")) }], [FILHAS21[0], 90, 1245, 2, "peito", "riso", { dir: 1 }]) + g(600, 1290, 1.4, galinha(t, 1, { bica: 1 })) + g(760, 1320, 1.3, galinha(t + 1, 0, { bica: 1 })) + g(930, 1285, 1.35, galo9(t, 1)) + g(690, 1250, 1, galinha(t + 2, 1, { bica: 1 }))); } },
  // Jerusalém à noite, o gato no muro
  { d: (t, d) => { const c = [540, lerp(820, 770, t / d), 1.03]; return ceu9(c, t, "noite") + cam(c, `<circle cx="800" cy="360" r="66" fill="#fdf3cf"/>`, 0.1) + cam(c, g(540, 1090, 0.7, fachada21(1, "noite")), 0.6) + cam(c, vezes(9, (i) => (Math.abs(-560 + i * 270 - 540) < 200 ? "" : g(-560 + i * 270, 1090, 1, casa(230, 200 + (i * 83) % 140, ["#6d6a94", "#5d5a86"][i % 2])))), 0.8) + cam(c, `<path d="M-1300 1090 H2400 V2500 H-1300Z" fill="#4b4a74"/>${blocos12("#3a3960", -1280, 2380, 1130, 1500, 0.5)}` + g(360, 1096, 1.7, gato9(t, 1))); } },
  // os cordeiros da oferta e as pombas no pátio
  { d: (t, d) => { const c = [lerp(480, 600, t / d), 800, 1.03]; return templo21("dia")(c, t) + cam(c, cordeiros21(t, [[240, 1230, 1.8, 0], [520, 1260, 1.9, 1], [830, 1235, 1.8, 2], [1120, 1250, 1.8, 3]]) + g(400, 1330, 1.2, pombo21(t, 1, { bica: 1 })) + g(690, 1335, 1.2, pombo21(t, 2, { bica: 1 }))) + bando(160 + t * 170, 380, t, 5, "#fff"); } },
  // a rua vazia depois da correria: a sandália caída e o cachorro
  { d: (t, d) => { const c = [lerp(600, 500, t / d), 790, 1.03]; return viela(c, t, "tarde", { luz: 0 }) + cam(c, g(lerp(780, 560, t / d), 1290, 1.6, cao21(t, 0, { anda: 1 })) + g(330, 1310, 1.6, `<ellipse rx="52" ry="14" fill="#8a5a34"/><path d="M-20 -4 Q6 -34 30 -4 M4 -20 L40 -2" stroke="#5a3820" stroke-width="8" fill="none" stroke-linecap="round"/>`)) + poeira(t, 14); } },
  // Paulo diante do povo em silêncio, e a pomba no degrau
  { d: (t, d) => { const c = [540, lerp(760, 790, t / d), lerp(1.16, 1.02, t / d)]; return escadaria21("ouro", { aberta: 1 })(c, t) + clarao(540, 740, 640, 0.45) + cam(c, paulo(540, 1060, 2, t, { dir: 1, pose: "abre", cara: "feliz", fala: 1, olhar: S(t) * 0.5 }) + g(800, 1085, 1, pombo21(t, 1)) + plateia21(t, 1360, 1.6)); } },
];
