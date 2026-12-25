// inclui: ../mc/11-respiros.js
const planos = [
  { d: entradaDosRamos },
  // o fio de luz sai do rolo de Zacarias e chega à manhã em que a palavra se cumpre
  PARTES["ramos-elo"][0],
  // Jesus desce o monte em silêncio, e a cidade acende as luzes
  { d: (t, d) => { const u = t / d, c = [540, lerp(760, 800, u), lerp(1.12, 1.02, u)]; return campo(c, t, "tarde", { cidade: [760, 880, 1.25], luz: 0.5 + 0.4 * u }) + cam(c, clarao(lerp(170, 380, u), 960, 380, 0.7) + montado(lerp(170, 380, u), 1230, 1.65, t, { anda: 1, cara: "triste", olhar: 0.7 }) + ap("joao", lerp(-60, 150, u), 1235, 1.6, t, { anda: "anda", cara: "triste", olhar: 0.7 }) + g(1090, 1190, 1.7, oliveira(t, 2, OLIVA.tarde))) + bando(820 - 260 * u, 360, t, 5, "#5a3b3a"); } },
  ...planosBase.slice(1, 3),
];
