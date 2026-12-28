// inclui: elenco-abraao.js
// Gênesis 13: Abrão e Ló se separam em paz, e Deus renova a promessa
const V13 = planosG(13);
const pedra13G = `<rect x="-52" y="-46" width="84" height="54" rx="22" fill="#b3a798"/><path d="M-34 -34 h36" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/>`;
const altar13G = (t, x, y, s, u, fogo) => g(x, y, 1, altarG(t, s, { u, fogo }));
// o alto do monte, com o vale do Jordão lá embaixo: a gente fica na beira de pedra (y 1180 a 1260)
const beiraG = `<path d="M-1500 2600 V1176 L-700 1150 L-300 1172 L60 1148 L420 1176 L760 1150 L1120 1174 L1500 1148 L2600 1170 V2600Z" fill="#b98f5e"/><path d="M-1500 1176 L-700 1150 L-300 1172 L60 1148 L420 1176 L760 1150 L1120 1174 L1500 1148 L2600 1170" stroke="#d9b483" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M-1500 2600 V1290 Q-200 1250 540 1286 T2600 1270 V2600Z" fill="#a67c4d"/>${vezes(12, (i) => `<path d="M${n1(-560 + i * 175)} ${n1(1200 + sem(i) * 60)} l40 10 l34 -8" stroke="#94693f" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}`;
const miranteG = (c, t, o = {}) => valeJordaoG(c, t, { flor: 0, ...o, frente: beiraG + (o.meio ?? "") + (o.frente ?? ""), meio: o.fundo ?? "" }) + (o.luzes ? cam(c, o.luzes) : "");
// Sodoma ao longe: só muros, sombra e a hora do dia
const sodomaG = (c, t, o = {}) => valeJordaoG(c, t, { cidades: 0, flor: 0, ...o, meio: cidadeG(xG(700, 760), 1080, 0.86, { k: 4, luz: o.luzVila ?? 0, muro: "#d6b68c", torre: "#c49c70" }) + (o.fundo ?? ""), frente: o.meio ?? "" }) + (o.luzes ? cam(c, o.luzes) : "");
// quem pastoreia, em fila, com o cajado
const pastores13G = (t, l) => l.map(([n, x, y, s, o = {}]) => quemG(n, x, y, s, t, { pose: "bastaoG", mao: cajadoAbG, ...o })).join("");
POSES.pega13G = (t) => ({ d: [44, -58 + S(t * 2) * 3], e: [-46, -92], frente: 1 });
POSES.derrama13G = (t) => ({ d: [104, -150 + S(t * 2) * 5], e: [-44, -96], frente: 1 });
POSES.longe13G = (t) => ({ d: [104, -196 + S(t * 2) * 3], e: [-44, -92], frente: 1 });
POSES.queixo13G = (t) => ({ d: [30, -166 + S(t * 2) * 2], e: [-30, -104], frente: 1 });
POSES.colhe13G = (t) => ({ d: [58, -112 + S(t * 3) * 5], e: [34, -104 + S(t * 3) * 5], frente: 1 });
