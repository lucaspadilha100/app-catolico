// inclui: 1-pecas.js
// Gênesis 3: a tentação, o esconderijo, a promessa e a saída
const V3 = planosG(3);
// a árvore da ciência com a serpente no galho; cobra: o que ela faz; aberta à direita da árvore
const arvoreG = (t, x, y, s, cobra = {}, o = {}) => g(x, y, s, cienciaG(t, o) + (cobra === 0 ? "" : g(255, -420, 0.72, serpenteG(t, cobra))));
// o galho de perto, onde a serpente fala
const galhoG = (t, y, s, cobra = {}) => `<path d="M-900 ${y + 60} Q-100 ${y - 10} 540 ${y + 56} T1900 ${y + 20}" stroke="#4d372f" stroke-width="${n1(40 * s)}" fill="none" stroke-linecap="round"/>${vezes(LARGO_G ? 16 : 11, (i) => folhaG(-420 + i * (LARGO_G ? 135 : 170), y + 44 + (i % 2) * 20, (i % 2 ? 160 : 205) + S(t * 1.6 + i) * 6, 170, 48, ["#2c6266", "#3f7f78", "#24535a"][i % 3]))}` + g(cobra.x ?? 520, y, s, serpenteG(t, cobra));
// o jardim que perdeu a cor; u de 0 a 1
const tristeG = (u) => multiplica("#8f8fb0", 0.62 * u);
// Adão e Eva cobertos: "folhas" ou "peles", de corpo inteiro
const casalG = (t, xa, xe, y, s, veste, a = {}, e = {}) => adaoG(xa, y, s, t, { veste, ...a }) + evaG(xe, y + 4, s * 0.96, t, { veste, dir: -1, ...e });
const troncoG = (x, w, cor = "#6d4d3a") => `<path d="M${x - w * 1.8} 1210 Q${x - w} 1120 ${x - w} 900 L${x - w * 0.8} -400 H${x + w * 0.8} L${x + w} 900 Q${x + w} 1120 ${x + w * 1.8} 1210Z" fill="${cor}"/><path d="M${x + w * 0.2} 1200 L${x + w * 0.3} -400 H${x + w * 0.8} L${x + w} 900 Q${x + w} 1120 ${x + w * 1.8} 1210Z" fill="#000" opacity=".14"/><path d="M${x - w * 0.5} 300 q14 60 0 130 M${x - w * 0.3} 620 q-14 70 4 150 M${x + w * 0.1} 420 q12 50 -2 100" stroke="#000" stroke-opacity=".18" stroke-width="8" fill="none" stroke-linecap="round"/>`;
// a figueira: folhas largas de cinco pontas
const figoFolhaG = (x, y, r, l, cor) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r)}) scale(${n1(l * 10) / 10})"><path d="M0 0 Q-6 -20 -40 -16 Q-60 -34 -44 -52 Q-58 -76 -34 -84 Q-28 -112 0 -124 Q28 -112 34 -84 Q58 -76 44 -52 Q60 -34 40 -16 Q6 -20 0 0Z" fill="${cor}"/><path d="M0 26 V-104 M0 -30 L-34 -44 M0 -30 L34 -44 M0 -56 L-24 -80 M0 -56 L24 -80" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
const figueiraG = (t, k = 0) => vezes(26, (i) => figoFolhaG((sem(i + k) - 0.5) * 520, -300 + (sem(i + 5 + k) - 0.5) * 330, (sem(i + 9) - 0.5) * 80 + S(t * 1.6 + i) * 5, 1 + sem(i + 2) * 0.5, ["#4f8a40", "#6ba04e", "#3f7a3c", "#7fb356"][i % 4]));
// Adão ao trabalho: a enxada de madeira na mão
const enxadaG = `<g transform="rotate(38)"><path d="M0 60 V-150" stroke="#8a6040" stroke-width="13" stroke-linecap="round"/><path d="M-8 -150 L58 -138 L54 -106 L-4 -126Z" fill="#7d7a78"/></g>`;
// o jardim ao longe, visto de fora, com a entrada na luz
const entradaG = (t, x = 540, y = 1000, s = 1, chao = "#85605c") => clarao(x, y - 180 * s, 760 * s, 1) + raios(x, y - 180 * s, 700 * s, t, 24, 0.35) + g(x, y, s, matoG(-900, 900, -40, 90, "#6fae72", 3, t) + vezes(8, (i) => { const q = [-560, -400, -250, -150, 150, 250, 400, 560][i]; return g(q, 10, 1.25 + (i % 2) * 0.2, arvG(t, i, ["copa", "rosa", "manga", "palma", "palma", "ipe", "copa", "rosa"][i])); }) + clarao(0, -110, 300, 1) + clarao(0, -120, 190, 1) + `<path d="M-2600 2600 V50 Q0 -10 2600 50 V2600Z" fill="${chao}"/><path d="M-2600 50 Q0 -10 2600 50" stroke="#6fae72" stroke-width="16" fill="none"/>`);
// a tenda de peles, com luz dentro
const tendaG = (x, y, s, t) => g(x, y, s, `<path d="M-250 10 L-20 -250 L20 -250 L250 10Z" fill="#8f6640"/><path d="M20 -250 L250 10 H90Z" fill="#6f4d30"/><path d="M-120 10 L0 -200 L120 10Z" fill="#ffd98a"/><path d="M-120 10 L0 -200 L-70 10Z M120 10 L0 -200 L70 10Z" fill="#b0835a"/><path d="M-30 -290 L30 -230 M30 -290 L-30 -230" stroke="#5f4028" stroke-width="10" stroke-linecap="round"/>`);
