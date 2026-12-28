// inclui: 36-pecas.js
const planos = [
  { d: (t, d, x = 540, b = 0) => seir36(t, d, quemG("esau36", x - (b ? 150 : 190), b ? 1500 : 1330, b ? 2.1 : 2.2, t, { ...cajado3, cara: "sereno", olhar: 0.4, cima: 0.2 }) + tendaAbG(x + (b ? 250 : 260), b ? 1420 : 1290, 0.8, t, { cor: 1, luz: 1 }) + pano36(t, x + (b ? 60 : 60), b ? 1470 : 1310, 1.3, tons36.ada[0][1]), { h: 0.62 }) },
  { d: (t, d) => canaaG(panG(t, d, 480, 600, 1.05, xG(890, 900)), t, { h: 0.74, seco: 0.35, arv: 0, flor: 0, fundo: serras36(), meio: caravanaG(t, xG(820, 1000) + t * 20, 1210, 0.55, [["esau36", { pose: "bastaoAndaG", mao: cajadoAbG }], "camelo:ada36", "ovelha", "cabra", "camelo:oolibama36", "ovelha", "jumento", "ovelha", "camelo", "cordeiro"]) }) },
  { d: (t, d) => fogo36(t, d, "", { fx: 540, y: xG(860, 840), z0: 1.1, z1: 1 }) },
  { d: (t, d) => deserto36(t, d, fonte36(t, 540, xG(1300, 1180), 1.2) + sopro36(t, 540, xG(1280, 1160), 6) + g(xG(250, 140), xG(1310, 1220), 1.1, jumentoAbG(t, { carga: 0 })), { h: 0.72 }) },
  { d: (t, d) => cidade36(t, d, 1, vezes(4, (i) => pano36(t, xG(130, -80) + i * xG(230, 340), 1310, 1.2, REIS36[i * 2][1], i)), { h: 0.79, luz: 1, cx: 540, cs: 1.5, z0: 1.12, z1: 1 }) },
  { d: (t, d) => seir36(t, d, costas21G("esau36", 540, 1330, 1.5, t, { maos: [[96, -150], [-60, -84]] }) + vezes(xG(5, 8), (i) => tendaAbG(xG(60, -380) + i * xG(240, 265), 1150, 0.45, t, { cor: i % 4, luz: 1 })), { h: 0.92, estr: 1, nuv: 0, z0: 1, z1: 1.08 }) },
];
