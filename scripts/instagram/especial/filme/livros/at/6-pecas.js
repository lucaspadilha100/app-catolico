// inclui: 5-pecas.js
// peças do capítulo 6: as viúvas, os sete, a sinagoga e o rosto de Estêvão
const A6 = deAtos(6);
Object.assign(ELENCO, {
  vg1: ["idosa", { tunica: "#f0e3cc", manto: "#6f7f5a", veu: "#c9bda0", faixa: "#4f5c3f", pele: 0 }, 2.2],
  vg2: ["mulher", { tunica: "#ead6ba", manto: "#8a6a4f", veu: "#7a5f4c", faixa: "#54402f", pele: 1, cabelo: "#5a5450" }, 5.1],
  vh1: ["idosa", { tunica: "#efd9bd", manto: "#a5703f", veu: "#e0b98a", faixa: "#6f4a26", pele: 2 }, 3.7],
  grego1: ["homem2", { tunica: "#f3ead6", manto: "#c98a3a", faixa: "#8a5a22", pele: 0, cabelo: "#5f3d20", barba: 0 }, 1.4],
  grego2: ["homem", { tunica: "#dfe6d0", manto: "#5a7f6f", faixa: "#3f5a4f", pele: 1, cabelo: "#241509", barba: 1 }, 4.4],
  procoro: ["homem2", { tunica: "#dbe6c4", manto: "#4a8a5a", faixa: "#2f5f3f", pele: 1, cabelo: "#1f140c", barba: 1 }, 1.1],
  nicanor: ["homem", { tunica: "#f0dfb8", manto: "#d08a34", faixa: "#7a4a1c", pele: 3, cabelo: "#120c08", barba: 1 }, 2.7],
  timao: ["homem2", { tunica: "#ddd0ea", manto: "#6a4f8f", faixa: "#46346a", pele: 0, cabelo: "#9a938c", barba: 1 }, 4.1],
  parmenas: ["homem", { tunica: "#f2e4c6", manto: "#4f8a96", faixa: "#2f5f6a", pele: 4, cabelo: "#17100a", barba: 0 }, 5.6],
  nicolau: ["homem2", { tunica: "#e9cfa8", manto: "#8a4a62", faixa: "#5a2c40", turbante: "#efe3c8", pele: 2, cabelo: "#2a1a0e", barba: 1 }, 7.2],
  liberto: ["homem", { tunica: "#e6d2b0", manto: "#7a7f8f", faixa: "#4f5464", pele: 0, cabelo: "#4a321f", barba: 1 }, 1.9],
  cireneu: ["homem2", { tunica: "#e9b868", manto: "#5f7a3f", faixa: "#3f5428", turbante: "#f3ead2", pele: 4, cabelo: "#120c08", barba: 1 }, 3.3],
  alexandrino: ["homem", { tunica: "#f3ead6", manto: "#2f7f7a", faixa: OURO, pele: 2, cabelo: "#17100a", barba: 1 }, 5.2],
  liberto2: ["homem2", { tunica: "#d9c9a0", manto: "#9a6a3a", faixa: "#5f3f22", turbante: "#b5a07a", pele: 2, cabelo: "#17100a", barba: 1 }, 6.1],
  falso1: ["homem", { tunica: "#cbb994", manto: "#5a5570", faixa: "#3a364f", turbante: "#8d84a5", pele: 1, cabelo: "#1f140c", barba: 1 }, 2.5],
  falso2: ["homem2", { tunica: "#b89a66", manto: "#4a5f5c", faixa: "#2f3f3d", pele: 0, cabelo: "#8a5a34", barba: 1 }, 4.9],
  cilicio: ["homem2", { tunica: "#cdb58f", manto: "#6f4a34", faixa: "#452c1d", pele: 1, cabelo: "#2e1d10", barba: 1 }, 6.4],
});
const SETE6 = ["estevao", "filipe", "procoro", "nicanor", "timao", "parmenas", "nicolau"];
const tigela6 = (cheia = 0) => `${cheia ? g(0, -14, 0.62, pao()) : ""}<path d="M-46 -12 Q0 ${cheia ? -2 : -22} 46 -12 Q40 30 0 32 Q-40 30 -46 -12Z" fill="#b5703f"/><path d="M-46 -12 Q0 6 46 -12" stroke="#7a4522" stroke-width="6" fill="none"/>`;
const comTigela6 = (cheia = 0) => ({ pose: "oferece", mao: g(-4, -2, 1, tigela6(cheia)) });
// a luz no rosto: por trás e por cima, sem anel nem raio em volta da cabeça
const luzNoRosto6 = (x, y, s, u, dentro) => clarao(x, y - 150 * s, 330 * s * (0.55 + 0.45 * u), 0.95 * u) + dentro + clarao(x, y - 200 * s, 120 * s, 0.62 * u);
const estevaoDeLuz6 = (x, y, s, t, u, o = {}) => luzNoRosto6(x, y, s, u, at("estevao", x, y, s, t, { cara: "sereno", pose: "maos", olhar: 0, ...o }));
const tabuas6 = (s = 1) => g(0, 0, s, [-52, 52].map((x) => `<path d="M${x - 46} 66 V-34 Q${x} -96 ${x + 46} -34 V66Z" fill="#cfc6b4" stroke="#8f8674" stroke-width="7"/>${vezes(5, (i) => `<path d="M${x - 26} ${-22 + i * 18} H${x + 26}" stroke="#8f8674" stroke-width="6" stroke-linecap="round"/>`)}`).join(""));
const sinai6 = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, clarao(540, 420, 800, 0.9), 0.2) + cam(c, `<path d="M-900 1130 L-380 720 L-120 860 L240 420 Q330 340 420 420 L820 820 L1120 640 L1900 1130Z" fill="#b5835a"/><path d="M240 420 Q330 340 420 420 L820 820 L700 1130 H420 Q360 760 240 420Z" fill="#9a6a48"/>`, 0.45) + cam(c, `<path d="M-1200 1120 Q540 1060 2300 1120 V2400 H-1200Z" fill="#d9ae78"/>`);
const sinagoga6 = (c, t) => casaDentro(c, t) + cam(c, clarao(540, 760, 760, 0.5) + g(-150, 1130, 1, `<path d="M0 0 V-330" stroke="#a8763f" stroke-width="18"/><path d="M-60 0 H60" stroke="#8a5f30" stroke-width="22" stroke-linecap="round"/>${lamparina(t)}`));
const distribuicao6 = (c, t) => cam(c, "") + rua4(c, t, "dia") + cam(c, `<path d="M-900 640 Q540 560 2000 640 V700 Q540 630 -900 700Z" fill="#d98a4a"/>${vezes(15, (i) => `<path d="M${-900 + i * 200} ${n1(640 - 40 * S(i / 14 * PI))} v64 q50 40 100 0 v-64Z" fill="${i % 2 ? "#f3e3c0" : "#d98a4a"}"/>`)}`);
POSES.equil6 = (t) => ({ d: [126, -176 + S(t * 7) * 6], e: [-126, -176 - S(t * 7) * 6] });
const planos = [];
