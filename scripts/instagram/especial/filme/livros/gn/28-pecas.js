// inclui: 27-pecas.js
// Gênesis 28: a despedida, o caminho, a escada do sonho e a pedra de Betel
const V28 = planosG(28), f28 = (v, t, d, o = {}) => V28(v, "", t, d, o);
const PED28 = xG([[60, 1220, 0.9], [250, 1200, 0.6], [900, 1215, 1], [1010, 1330, 1.2], [90, 1390, 1.3]], [[-400, 1230, 1.1], [-160, 1205, 0.7], [60, 1290, 1], [1010, 1215, 0.8], [1240, 1260, 1.2], [1470, 1215, 0.9]]);
const pedras28 = () => PED28.map(([x, y, s]) => g(x, y, s, pedraJ(1))).join("");
// o lugar ermo, de noite
const noite28 = (t, d, o = {}) => noiteVivaG(o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.12, o.x ?? 540, o.y ?? xG(850, 890)), t, { n: 260, tinta: 0.3, ...o, meio: (o.ped === 0 ? "" : pedras28()) + (o.meio ?? "") });
const dorme28 = (t, x = xG(560, 560), y = 1300, s = 1.15) => g(x, y, s, jacoDormeJ(t, 1));
// a escada com os anjos; a luz do Senhor é só luz, no alto
const sonho28 = (t, d, o = {}) => noite28(t, d, { tinta: 0.26, ...o, meio: escadaJ(t, { u: o.u ?? 1 }) + (o.anjos === 0 ? "" : anjosJ(t + (o.at ?? 0), { n: 8, v: 0.055 })) + (o.dorme === 0 ? "" : dorme28(t, o.dx ?? 560, 1310, o.ds ?? 1.15)) + (o.meio ?? ""), luzes: (o.luz === 0 ? "" : (o.voz ? vozG(t, 540, 230, 230) : diante18G(t, 540, 230, 250))) + poG(t, 26, { cai: 1, w: 700 }) + (o.luzes ?? "") });
// o mesmo lugar de dia, com a pedra em pé
const betel28 = (t, d, meio, o = {}) => canaaG(o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.12, o.x ?? 540, o.y ?? xG(860, 890)), t, { h: 0.3, seco: 0.3, arv: 0, ...o, meio: pedras28() + meio });
const caminho28 = (x) => `<path d="M${x - 230} 1750 Q${x - 80} 1400 ${x + 30} 1270 Q${x + 110} 1180 ${x + 10} 1112 h24 Q${x + 190} 1180 ${x + 130} 1280 Q${x + 90} 1400 ${x + 110} 1750Z" fill="#ead6a6" opacity=".55"/>`;
const viaja28 = (n, x, y, s, t, o = {}) => quemG(n, x, y, s, t, { anda: "anda", pose: "bastaoAndaG", mao: cajadoAbG, cara: "sereno", olhar: 0.4, ...o });
// o rio largo da Mesopotâmia
const rio28 = (t, d, o = {}) => haraG(o.c ?? panG(t, d, 480, 600, 1.05, xG(860, 890)), t, { h: 0.42, casas: 0, ...o, meio: `<path d="M-1500 1210 H2600 V1420 H-1500Z" fill="#5fb0cf"/>${vezes(16, (i) => `<path d="M${n1(-700 + (i % 8) * 300 + S(t + i) * 24)} ${1240 + (i % 4) * 42} q34 -12 68 0 t68 0" stroke="#d8f2fb" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>`)}` + vezes(9, (i) => g(-520 + i * 250, 1216, 1.1, `<path d="M-14 6 Q${n1(-22 + S(t * 1.4 + i) * 6)} -60 -18 -96 M0 6 Q${n1(4 + S(t * 1.4 + i) * 7)} -80 4 -124 M14 6 Q${n1(24 + S(t * 1.4 + i) * 6)} -50 26 -84" stroke="#6f9a4c" stroke-width="9" fill="none" stroke-linecap="round"/>`)) + (o.meio ?? "") });
// amendoeira em flor, ao redor da cidade de Luza
const amendoeira28 = (t) => `<ellipse cy="6" rx="80" ry="12" fill="#000" opacity=".15"/><path d="M-12 6 Q-6 -80 -44 -130 M4 6 Q2 -90 40 -150 M-4 -60 Q-2 -120 0 -170" stroke="#7a5236" stroke-width="18" fill="none" stroke-linecap="round"/>${vezes(26, (i) => { const a = sem(i) * 6.28, r = 30 + sem(i + 5) * 78; return `<circle cx="${n1(C(a) * r + S(t * 1.2 + i) * 3)}" cy="${n1(-172 + S(a) * r * 0.72)}" r="${n1(17 + sem(i + 2) * 9)}" fill="${["#fbe4ea", "#f6cbd6", "#fff4f2"][i % 3]}"/>`; })}`;
