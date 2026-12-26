// inclui: 11-pecas.js
// flores perto da câmera, no chão que só o quadro em pé mostra
const moita = (t) => (LARGO ? "" : [[90, 1560, 2.4], [330, 1700, 2.9], [640, 1580, 2.1], [860, 1740, 3], [1010, 1520, 2.2]].map(([x, y, s], i) => g(x, y, s, flor(t, i, ["#fff", "#ffd35c", "#ff9eb5"][i % 3]))).join(""));
const planos = [
  // capa: a luz sai do sepulcro aberto, e Lázaro está de pé ao lado de Jesus
  { d: (t, d, x = 540, pe = 0) => { const y = 1245 + pe * 0.75, u = ease(t / 1.2), s = pe ? 2.45 : 2.35; return jardimDoTumulo([540, pe ? 700 : 780, 1.05], t) + g(x - 720, y - 90, 1.5, oliveira(t, 1)) + g(x + 700, y - 90, 1.5, oliveira(t, 3)) + sepulcro(x + 10, y - 85, 1.5, 1, t, 0.95 * u) + J(x - 160, y, s, t, { pose: "poeOmbro", cara: "feliz", olhar: 0.6 }) + lazaro(x + 180, y + 12, s * 0.94, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }) + petalas(t, 14, "#fff"); } },
  // a noite na casa: a janela acesa, e as duas irmãs à porta olhando a estrada
  { d: (t, d) => { const c = zum(t, d, 1, 1.1, 560, LARGO ? 840 : 820); return frente11(c, t, "noite") + multiplica("#7480cc", 0.45) + estrelas(t, 40, 420) + cam(c, clarao(1160, 700, 260, 0.7) + ela(500, 1245, 2, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7, cima: 0.3 }) + marta(790, 1250, 2, t, { dir: -1, pose: "poeOmbro", cara: "triste", olhar: 0.7, cima: 0.3 }) + g(330, 1262, 1.2, lamparina(t))); } },
  // o caminho até Betânia, no fim da tarde
  { d: (t, d) => { const c = chaves(t, [[0, 380, 800, 1.12], [d, 680, 780, 1.04]]); return aldeia(c, t, "tarde") + cam(c, g(120, 1262, 1.2, flor(t, 1, "#fff")) + g(230, 1275, 1, flor(t, 2, "#ffd35c")) + g(860, 1262, 1.1, ovelha(t)) + g(990, 1272, 0.95, vira(ovelha(t, 2)))) + moita(t) + bando(200 + t * 130, 420, t, 6, "#7a4a3a"); } },
  // a pedra fechada e o vento
  { d: (t, d) => { const c = zum(t, d, 1.12, 1, 560, 880); return horto(c, t, "tarde", 0, 0, 560, 1.35) + multiplica("#8f86b4", 0.35) + cam(c, vezes(3, (i) => g(430 + i * 110, 1225, 1, vela(t + i))) + clarao(540, 1160, 300, 0.5)) + petalas(t, 18, "#e8d9f0"); } },
  // o sepulcro vazio, as faixas no chão e a borboleta
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.16, 540, 900), bx = 300 + 420 * ease(t / d), by = 760 + S(t * 3) * 70; return horto(c, t, "ouro", 1, 0.6, 560, 1.45) + cam(c, `<path d="M330 1236 Q420 1190 500 1236 T680 1232 T790 1244" stroke="${FAIXA}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M360 1230 l16 -16 M450 1216 l14 14 M560 1246 l16 -16 M660 1238 l14 -14" stroke="${RISCO}" stroke-width="6" stroke-linecap="round"/>` + g(180, 1240, 1.2, flor(t, 0, "#fff")) + g(930, 1240, 1.2, flor(t, 2, "#ff9eb5")) + g(bx, by, 1.7, borboleta(t))) + folhasDeLuz(t) + moita(t); } },
  // amanhece no deserto de Efraim, e Jesus olha para longe
  { d: (t, d) => { const c = zum(t, d, 1, 1.1, 540, LARGO ? 840 : 820); return deserto(c, t, "madrugada") + clarao(860, 860, 700, 0.85) + raios(860, 860, 800, t, 22, 0.25) + cam(c, `<path d="M-900 1180 Q300 1050 900 1190 T2300 1200 V2400 H-900Z" fill="#c98f62"/>` + J(400, 1200, 2.1, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.3 }) + g(130, 1220, 1.1, palmeira(t, 1))); } },
];
