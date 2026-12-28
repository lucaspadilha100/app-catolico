// inclui: 43-pecas.js
const planos = [
  // capa: Judá com a mão no ombro de Benjamim, José ao fundo
  { d: (t, d, x0 = 540) => { const x = x0 + vG(0, 40), c = [540, vG(640, 790), 1 + 0.05 * (t / d)]; return celeirosG(c, t, { h: 0.66, sol: 0 }) + cam(c, clarao(x, 860, 560, 0.7) + kG("joseGovernador", x, vG(1130, 1080), vG(1.5, 1.6), t, { pose: "peito", cara: "sereno", olhar: S(t) * 0.4, cima: -0.3 }) + kG("benjamimRapaz", x + vG(215, 230), vG(1262, 1236), vG(1.45, 1.6), t, { dir: -1, pose: "seguraG", cara: "surpresa", olhar: 0.3, cima: 0.3 }) + kG("judaVelho", x - vG(200, 215), vG(1268, 1240), vG(1.6, 1.75), t, { pose: "peito", cara: "sereno", olhar: 0.4 })); } },
  // panela vazia, o fogo apagado e o rato que desiste
  { d: (t, d) => { const c = zumG(t, d, 1.02, 1.12, 540, 930); return dentroTendaG(c, t, { h: 0.68 }) + cam(c, kG("jaco", vG(300, 260), 1200, 1.8, t, { ajoelha: 1, pose: "cabisbaixoG", cara: "triste", olhar: 0.5, cima: -0.5 }) + g(vG(700, 720), 1256, 1, `<path d="M-130 -110 H130 Q160 -30 96 10 H-96 Q-160 -30 -130 -110Z" fill="#b5764a"/><ellipse cy="-110" rx="130" ry="28" fill="#5f3a22"/>`) + g(lerp(vG(860, 900), vG(980, 1150), ease((t - 1) / 1.6)), 1264, 1.2, ratinhoG(t))); } },
  // pai e filho, o último abraço antes da estrada
  { d: (t, d) => { const c = zumG(t, d, 1.02, 1.14, 540, 830); return canaaF(c, t, { h: 0.31, tendas: [[vG(880, 1120), 1096, 0.9, {}]], sol: [vG(200, 60), 600] }) + cam(c, clarao(540, 940, 460, 0.45) + abracaG(t, "jaco", "benjamimRapaz", 540, 1290, 2.2, { cara: "triste", lagrima: 1 }, { cara: "dorme" })); } },
  // a estrada, as pirâmides ao longe
  { d: (t, d) => { const c = [lerp(480, 600, t / d), 860, 1.05]; return dunasG(c, t, { h: 0.42, longe: piramideG(vG(860, 1120), 1000, 230) + piramideG(vG(640, 800), 1000, 130) }) + cam(c, vezes(LARGO_G ? 5 : 3, (i) => g(vG(180, -200) + i * vG(300, 320) + t * 28, 1196, 0.9, jumentoTrigoG(t, { anda: 1, k: i, vazio: 1, manta: ["#b5704a", "#5f7f9a", "#8a6a9a"][i % 3] })) + kG(["judaVelho", "benjamimRapaz", "levi", "ruben", "issacar"][i], vG(320, -50) + i * vG(300, 320) + t * 28, 1256, 0.98, t, { anda: "anda", pose: "puxaG", cara: i === 1 ? "surpresa" : "sereno", olhar: 0.5 }))); } },
  // Simeão reencontra os irmãos
  { d: (t, d) => { const c = zumG(t, d, 1.02, 1.12, 540, 830); return patioEgG(c, t, { h: 0.44, tanque: 0 }) + cam(c, clarao(540, 920, 460, 0.45) + kG("benjamimRapaz", vG(880, 960), 1256, 1.6, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.5 }) + abracaG(t, "levi", "simeao", vG(420, 440), 1280, 2, { cara: "riso" }, { cara: "feliz" })); } },
  // José chora sozinho
  { d: (t, d) => { const c = zumG(t, d, 1.04, 1.18, 540, 840); return quartoJoseG(c, t) + cam(c, clarao(540, 900, 420, 0.45) + kG("joseGovernador", 540, 1340, 2.4, t, { pose: "noRostoG", cara: "triste", lagrima: 1, olhar: 0.1, cima: -0.5, inclina: S(t * 2.4) * 2 })); } },
  // o jumento prova a guirlanda
  { d: (t, d) => { const c = zumG(t, d, 1.02, 1.12, 540, 900); return patioEgG(c, t, { h: 0.68 }) + cam(c, g(vG(400, 420), 1240, 1.9, jumentoTrigoG(t, { vazio: 1 })) + g(vG(652, 672), 912, 1, vezes(8, (i) => `<g transform="translate(${n1(i * 9 + S(t * 3 + i * 0.4) * 5)} ${i * 27})"><circle r="17" fill="${["#ef7f92", "#f7d774", "#8fb8e8"][i % 3]}"/><circle r="6" fill="#fff6dc"/></g>`)) + kG("meninoEg", vG(880, 960), 1258, 1.6, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 })); } },
  // a casa acesa à noite
  { d: (t, d) => { const c = [540, lerp(860, 790, ease(cl(t / d))), 1.03]; return casaFrenteG(c, t, { h: 0.84, luz: 1, cs: vG(1, 1.2), estr: 0.7 }) + cam(c, clarao(540, 1020, 420, 0.5) + g(vG(200, 60), 1258, 1.3, jumentoTrigoG(t, { vazio: 1 })) + g(vG(880, 1060), 1262, 1.1, gatoG(t, 1, { cor: "#c9a06a" }))); } },
];
