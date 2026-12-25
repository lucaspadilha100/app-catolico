// inclui: ../mc/14-pecas.js
// peças da Quarta-feira Santa. Judas é um amigo que se perde: o rosto dele é sempre de tristeza
Object.assign(DOZE.judas[1], { pele: 0 });
const Q = (f, ref, t, d, o = {}) => ({ f, ref, t, d, ...o });
POSES.bolsaNaMao = (t) => ({ d: [34, -96 + S(t * 2) * 2], e: [-34, -96 + S(t * 2) * 2], frente: 1 });
POSES.concha = (t) => ({ d: [40, -116 + S(t * 2) * 2], e: [-14, -112 + S(t * 2) * 2], frente: 1 });
POSES.esconde = (t) => ({ d: [-30, -104 + S(t * 2) * 1.5], e: [26, -90 + S(t * 2) * 1.5], frente: 1 });
const judas = (x, y, s, t, o = {}) => ap("judas", x, y, s, t, { cara: "triste", ...o });
const comBolsa = (s = 0.62) => g(-34, 6, s, bolsa());
const caifas = (x, y, s, t, o = {}) => chefe(0, x, y, s, t, o);
const noitinha = (o = 0.35) => multiplica("#6a6ab0", o);
// a mesa da Ceia com Judas perto de Jesus; os outros nos lugares de sempre
const LUGAR_Q = [["pedro", 338, 1], ["mateus", 262, 0], ["andre", 178, 1], ["bartolomeu", 104, 0], ["filipe", 20, 1], ["simao", -54, 0], ["joao", 742, 1], ["tiago", 822, 0], ["judas", 902, 1], ["tadeu", 984, 0], ["tome", 1064, 1], ["menor", 1140, 0]];
const roda = (t, f = () => ({})) => [0, 1].map((fila) => LUGAR_Q.map(([n, x, fr], i) => (fr !== fila ? "" : ap(n, lado(x, 1.36), fr ? 1152 : 1062, fr ? 1.45 : 1.32, t, { dir: x < 540 ? 1 : -1, olhar: 0.6, cara: n === "judas" ? "triste" : "feliz", pose: "maos", ...f(n, i) }))).join("")).join("");
const mesaQ = (t, c, j = {}, f, o = {}) => cenaculo(c, t, o.sala) + (o.fundo ?? "") + cam(c, roda(t, f) + clarao(540, 820, 430, o.luz ?? 0.55) + J(540, 1180, 2.05, t, j) + (o.depois ?? "") + toalha(1040, servida(t, 1040, o)) + (o.sobre ?? ""));
const pesar = (n, i) => ({ cara: "triste", pose: ["maos", "peito", "queixo"][i % 3], olhar: 0.6 });
const emDois = (q, a, b) => (t, d) => (t < d * q ? a(t, d * q) : b(t - d * q, d * (1 - q)));
const multiplicaLocal = (x, y, r = 620, cor = "#2a2550") => `<radialGradient id="ml${Math.round(x)}"><stop offset="0" stop-color="${cor}" stop-opacity=".5"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#ml${Math.round(x)})"/>`;
const madeira = (t, x = 540, y = 800) => ret("#5a3826") + vezes(9, (i) => `<rect x="-900" y="${60 + i * 170}" width="2900" height="162" fill="${["#7a4e32", "#83553a", "#74492f"][i % 3]}"/><path d="M${-700 + (i % 3) * 300} ${130 + i * 170} q300 -26 620 6 t640 -10" stroke="#5a3826" stroke-width="6" fill="none" opacity=".5"/>`) + clarao(x, y, 1000, 0.75);
