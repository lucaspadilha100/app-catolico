// inclui: 33-pecas.js
// Gênesis 35: os ídolos enterrados, Betel, o Carvalho do Choro, o nome Israel, Raquel e Benjamim, os doze filhos e a morte de Isaac
const f35 = planosJ3(35);
const cz35 = (t, d, o) => o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.1, o.x ?? 540, o.y ?? xG(860, 900));
const siq35 = (t, d, meio, o = {}) => canaaG(cz35(t, d, o), t, { h: 0.4, seco: 0.3, arv: 0, escuro: (o.h ?? 0.4) > 0.85 ? 0.34 : 0.62, ...o, fundo: g(0, 60, 1, montes3) + (o.tds === 0 ? "" : tendas33(t, { luz: o.luz })) + (o.fundo ?? ""), meio });
// Betel: o alto pedregoso, com o céu grande por cima
const lajes35 = `<g><path d="M-520 1140 q-10 -90 90 -96 q70 -40 130 20 q70 6 74 76Z" fill="#a99c8c"/><path d="M-300 1140 q10 -60 40 -80 q36 12 34 80Z" fill="#8f8374"/><path d="M1180 1140 q0 -110 100 -110 q60 -50 130 6 q110 0 120 104Z" fill="#a99c8c"/><path d="M1400 1140 q0 -70 20 -100 q100 6 110 100Z" fill="#8f8374"/><path d="M-20 1132 q6 -46 60 -44 q50 0 56 44Z M940 1130 q0 -54 62 -52 q64 2 66 52Z" fill="#b7ab9a"/></g>`;
const betel35 = (t, d, meio, o = {}) => canaaG(cz35(t, d, o), t, { h: 0.6, seco: 0.45, arv: 0, flor: 0, k: 2.2, escuro: (o.h ?? 0.6) > 0.85 ? 0.34 : 0.62, ...o, fundo: lajes35 + (o.fundo ?? ""), meio });
// a luz de Deus que desce: só luz e voz
const luzDeus35 = (t, x = 540, y = 330, k = 1) => feixe(x, -500, x, 1320, 120 * k, 460 * k, 0.55) + clarao(x, y, 620 * k, 0.9) + raios(x, y, 700 * k, t, 22, 0.22) + poG(t, 34, { cai: 1, w: 900 });
const olharDeus35 = { pose: "maosJuntas21G", cara: "sereno", cima: 0.8 };
const J35 = "jaco35";
// o carvalho sozinho, no alto
const carvalho35 = (t, d, meio, o = {}) => canaaG(cz35(t, d, o), t, { h: 0.5, seco: 0.3, arv: 0, ...o, fundo: g(o.ax ?? xG(700, 820), 1152, o.as ?? xG(2, 2.15), carvalhoG(t)) + (o.fundo ?? ""), meio: `<ellipse cx="${o.ax ?? xG(700, 820)}" cy="1236" rx="620" ry="86" fill="#2f4a2a" opacity=".2"/>` + meio });
// a cova rasa, com os ídolos cobertos: u de 0 (aberta) a 1 (terra por cima)
const cova35 = (x, y, s, u, t) => g(x, y, s, `<ellipse rx="210" ry="46" fill="#7d5a3a"/><ellipse cy="8" rx="180" ry="34" fill="#4f3725"/>` + (u < 0.98 ? `<clipPath id="cova35"><path d="M-190 -240 H190 V20 Q0 58 -190 20Z"/></clipPath><g clip-path="url(#cova35)">${g(-70, 22, 0.62, cobertoJ2(1))}${g(74, 24, 0.56, cobertoJ2(1))}</g>` : "") + (u > 0.01 ? `<g transform="translate(0 20) scale(1 ${n1(100 * u) / 100})"><path d="M-206 6 Q-150 -78 -60 -84 Q10 -112 90 -80 Q170 -66 206 6 Q0 44 -206 6Z" fill="#a47a4e"/><path d="M-150 -20 q50 -40 110 -44 M20 -80 q70 0 120 48" stroke="#c49a68" stroke-width="10" fill="none" stroke-linecap="round"/></g>` : ""));
const brinco35 = (x, y, s, t) => g(x, y, s, `<circle r="17" fill="none" stroke="#e3b23e" stroke-width="7"/><circle cy="19" r="6" fill="#f6d873"/>`, S(t * 2 + x) * 8);
// o caminho de Efrata, na primavera
const flores35 = (t, k = 0) => vezes(xG(16, 30), (i) => g(xG(-20, -500) + i * xG(72, 70) + sem(i + k) * 30, 1160 + sem(i + 3 + k) * 60, 0.62 + sem(i) * 0.25, flor(t, i, CORES_FLOR_G[(i + k) % 7])));
const efrata35 = (t, d, meio, o = {}) => canaaG(cz35(t, d, o), t, { h: 0.44, seco: 0, arv: 1, ...o, fundo: (o.belem === 0 ? "" : aldeiaG(o.bx ?? xG(790, 1120), 1098, o.bs ?? 0.8, 3, { luz: o.luz })) + (o.fundo ?? ""), meio: caminho33(o.cx ?? xG(560, 640)) + (o.flores === 0 ? "" : flores35(t)) + meio });
const noite35 = (t, d, o = {}) => noiteVivaG(cz35(t, d, { z1: 1.07, ...o }), t, { n: 240, tinta: 0.28, ...o });
const NENE35 = { manta: "#f4df90", pele: PELE[1], cabelo: "#17100a" };
// a Torre do Rebanho
const torre35 = (t, x, y, s) => g(x, y, s, `<ellipse cy="8" rx="190" ry="20" fill="#000" opacity=".15"/><path d="M-130 6 L-104 -430 H104 L130 6Z" fill="#c9b08c"/><path d="M40 6 L34 -430 H104 L130 6Z" fill="#000" opacity=".09"/>${vezes(20, (i) => `<rect x="${-96 + (i % 4) * 50 + (Math.floor(i / 4) % 2) * 20}" y="${-400 + Math.floor(i / 4) * 80}" width="42" height="24" rx="8" fill="#a98f6c" opacity=".6"/>`)}<path d="M-122 -430 H122 V-470 H86 V-448 H46 V-470 H-20 V-448 H-60 V-470 H-122Z" fill="#b89b76"/><path d="M-30 6 V-80 Q0 -118 30 -80 V6Z" fill="#5a4030"/><rect x="-20" y="-300" width="40" height="60" rx="18" fill="#5a4030"/>`);
// a mãe e os filhos já moços, com os nomes
const NOME35 = { rubenA: "RÚBEN", simeaoA: "SIMEÃO", leviA: "LEVI", judaA: "JUDÁ", issacarA: "ISSACAR", zabulonA: "ZABULON", joseA: "JOSÉ", joseM: "JOSÉ", daA: "DÃ", neftaliA: "NEFTALI", gadA: "GAD", aserA: "ASER", benjamimM: "BENJAMIM" };
const filhos35 = (t, L, x0, x1, y, s, o = {}) => L.map((n, i) => { const x = lerp(x0, x1, L.length > 1 ? i / (L.length - 1) : 0.5), Y = y + (i % 2) * (o.dy ?? 26), k = pop(t, (o.ini ?? 0.2) + i * (o.passo ?? 0.3), 0.45), pq = /M$/.test(n); return quemG(n, x, Y, s * (pq ? 0.9 : 1), t, { pose: ["peito", "parado", "maos", "queixo15G"][i % 4], cara: "feliz", olhar: x < 540 ? 0.4 : -0.4, ...(o.p ?? {}) }) + (o.nomes === 0 || k <= 0 ? "" : g(x, Y - (pq ? 210 : 318) * s - (o.sobe ?? 0) * (i % 2), k, texto3(NOME35[n], 0, 0, o.tam ?? 40, "#ffe7ad"))); }).join("");
// a tenda de Isaac em Mambré
const mamb35 = (t, d, meio, o = {}) => mambreG(cz35(t, d, o), t, { h: 0.6, ...o, meio });
const leito35 = (t, d, meio, o = {}) => tendaIsaacJ(cz35(t, d, o), t, { h: 0.93, escuro: 0.35, ...o, meio });
POSES.empurra35 = (t) => ({ d: [116, -150 + S(t * 6) * 3], e: [96, -112 + S(t * 6) * 3], frente: 1 });
POSES.colo35 = (t) => ({ d: [44, -94 + S(t * 1.6) * 2], e: [-22, -84 + S(t * 1.6) * 2], frente: 1 });
// a almofada onde o menino dorme
const ninho35 = (x, y, s, t) => g(x, y, s, `<ellipse cy="52" rx="170" ry="20" fill="#000" opacity=".16"/><path d="M-160 44 Q-176 -4 -120 -10 Q0 -30 124 -8 Q176 0 160 44 Q0 66 -160 44Z" fill="#c4603f"/><path d="M-140 30 Q0 50 142 28" stroke="#f0cf94" stroke-width="7" fill="none"/>` + g(-10, -20, 1.7, nenem(t, NENE35)));
