// inclui: 23-pecas.js
const lanca = { pose: "lancaNaMao12", mao: lanca12, cara: "serio" };
const planos = [
  // capa: Paulo a cavalo na noite, entre as tochas da escolta
  { d: (t, d, x = 540, b = 0) => { const y = b * 0.62, c = [540, 770, 1], a = t * 14; return estradaN23({ lua: x + 330, ly: DEITADO ? 330 : 720 })(c, t) + cam(c, [-370, DEITADO ? 470 : 405].map((q, i) => at(`s${i}`, x + q + a, 1160 + y, i ? 1.35 : 1.5, t, { dir: 1, pose: "tocha23", mao: comTocha23(t), cara: "serio", anda: "anda" })).join("") + clarao(x + a, 960 + y, 560, 0.5) + monta23(x - 60 + a, 1270 + y, 1.65, t, { anda: 1, v: 5, cor: 0, k: 1, riso: 1, ...PAULO23, q: { cara: "sereno", cima: 0.4 } })); } },
  // o pátio do templo enquanto o conselho discute: as pombas em paz
  { d: (t, d) => { const c = [lerp(480, 600, t / d), 790, 1.03]; return portico21("dia")(c, t) + cam(c, g(250, 1290, 1.4, pombo21(t, 1, { bica: 1 })) + g(520, 1310, 1.4, pombo21(t, 2)) + g(760, 1280, 1.3, pombo21(t, 3, { bica: 1 })) + at("c3", 940, 1290, 1.95, t, { dir: -1, pose: "dedo12", cara: "riso" })); } },
  // depois da visão: Paulo descansa em paz, com o gato ao lado
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1, 540, 840); return salaF21({ n: "noite", j: 760 })(c, t) + feixe(820, -300, 430, 1300, 80, 300, 0.5) + cam(c, clarao(430, 1000, 460, 0.3) + paulo(430, 1290, 2.1, t, { ajoelha: 1, dir: 1, pose: "peito", cara: "dorme", inclina: 7 + S(t * 1.6) * 1.5 }) + g(720, 1300, 1.5, gato9(t, 3))); } },
  // o sobrinho volta para casa com o segredo; o cachorro vai atrás
  { d: (t, d) => { const c = [lerp(460, 600, t / d), 800, 1.03], x = lerp(260, 560, t / d); return viela(c, t, "tarde", { luz: 0 }) + cam(c, sobrinho23(x + 240, 1250, 2, t, { dir: 1, anda: "anda", pose: "silencio23", mao: dedo23, cara: "riso", olhar: S(t * 3) * 0.8 }) + g(x - 60, 1290, 1.5, cao21(t, 0, { anda: 1 }))); } },
  // os cavalos esperam no pátio: um cochila, o gato no lombo
  { d: (t, d) => { const c = [lerp(600, 480, t / d), 800, 1.04]; return ESC23.noite(c, t) + cam(c, monta23(260, 1265, 1.75, t, { cor: 1, k: 3, dorme: 1 }) + g(215, 885, 1.15, gato9(t, 2, { cor: "#d99a5a" })) + monta23(880, 1265, 1.7, t, { cor: 2, k: 6, dir: -1, riso: 1 })); } },
  // a carta sobre a mesa ganha a marca das patas do gato
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08, 540, 830), n = Math.floor(t * 2.2); return ret("#6b4a34") + cam(c, `<rect x="-900" y="-200" width="2900" height="2300" fill="#8a6038"/>${vezes(8, (i) => `<path d="M-900 ${60 + i * 190} H2000" stroke="#000" stroke-opacity=".12" stroke-width="8"/>`)}` + g(480, 800, 1.2, cartaPerto23(t + 3, "", 5)) + vezes(Math.min(5, n), (i) => g(270 + i * 110, 1080 - i * 34 + (i % 2) * 40, 0.8, `<ellipse rx="20" ry="17" fill="#4a3a4a"/><circle cx="-20" cy="-24" r="8" fill="#4a3a4a"/><circle cy="-31" r="8" fill="#4a3a4a"/><circle cx="20" cy="-24" r="8" fill="#4a3a4a"/>`, 60)) + g(880, 1130, 2.3, gato9(t, 1)) + clarao(900, 420, 620, 0.5)); } },
  // a janela do pretório sobre o mar: Paulo reza
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12, 560, 830); return guarda23({ n: "ouro", j: 760 })(c, t) + feixe(760, -200, 460, 1300, 110, 330, 0.5) + cam(c, clarao(460, 960, 520, 0.35) + paulo(430, 1290, 2.2, t, { ajoelha: 1, dir: 1, pose: "ora", cara: "feliz", cima: 0.6 }) + g(800, 1310, 1.35, pombo21(t, 1))); } },
];
