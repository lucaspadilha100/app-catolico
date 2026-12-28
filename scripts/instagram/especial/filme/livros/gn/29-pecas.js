// inclui: elenco-jaco.js
// Gênesis 29: o poço no campo, a casa de Labão, os sete anos, a festa e os filhos de Lia
const V29 = planosG(29), f29 = (v, t, d, o = {}) => V29(v, "", t, d, o);
const OV29 = ["ovelha", "ovelha", "cordeiro", "ovelha"];
const PX29 = xG(560, 580);
const redomas29 = (x, s = 1) => [[-150, 90, 200, "#e4b873"], [0, 120, 260, "#dba764"], [150, 84, 180, "#e8c084"]].map(([dx, l, a, c]) => redomaG(x + dx * s, 1122, l * s, a * s, c)).join("");
// o campo do poço, com a cidade ao longe
const campo29 = (t, d, meio, o = {}) => canaaG(o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.12, o.x ?? 540, o.y ?? xG(860, 890)), t, { h: 0.48, seco: 0.35, arv: 0, ...o, fundo: (o.cidade === 0 ? "" : redomas29(o.cx ?? xG(880, 1240), 0.62)) + (o.fundo ?? ""), meio });
const poco29 = (t, d, u, meio, o = {}) => campo29(t, d, (o.atras ?? "") + g(o.px ?? PX29, o.py ?? 1250, o.ps ?? 1.3, pocoJ(t, 1, u, { para: o.para })) + meio, o);
// três rebanhos à espera
const rebs29 = (t, o = {}) => rebanhoG(t, xG(-10, -470), xG(330, 260), 1180, xG(3, 5), { tipos: OV29, s: 0.95, ...o }) + rebanhoG(t, xG(760, 840), xG(1100, 1560), 1180, xG(3, 5), { tipos: OV29, s: 0.95, k: 7, ...o });
const casa29 = (t, d, meio, o = {}) => casaLabaoJ(o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.1, o.x ?? 540, o.y ?? xG(860, 890)), t, { h: 0.45, ...o, meio });
const rosto29 = (t, d, n, p = {}, o = {}) => casa29(t, d, (o.antes ?? "") + (n === "labao" ? labaoJ(o.px ?? 540, o.py ?? 1560, o.ps ?? 3.1, t, p) : quemG(n, o.px ?? 540, o.py ?? 1570, o.ps ?? 3.2, t, p)) + (o.depois ?? ""), { z0: 1, z1: 1.08, y: xG(840, 860), ...o });
const rostoFora29 = (t, d, n, p = {}, o = {}) => campo29(t, d, (o.antes ?? "") + (n === "labao" ? labaoJ(o.px ?? 540, o.py ?? 1560, o.ps ?? 3.1, t, p) : quemG(n, o.px ?? 540, o.py ?? 1570, o.ps ?? 3.2, t, p)) + (o.depois ?? ""), { z0: 1, z1: 1.08, y: xG(840, 860), ...o });
const dois29 = (t, a, b, o = {}) => labaoJ(o.lx ?? xG(290, 270), 1300, 2.15, t, { olhar: 0.6, ...a }) + quemG(o.quem ?? "jacoMoco", o.jx ?? xG(750, 790), 1300, 2.15, t, { dir: -1, olhar: 0.6, pose: "peito", ...b });
// o terreiro de Labão: casas de barro e o curral
const terreiro29 = (t, d, meio, o = {}) => haraG(o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.12, o.x ?? 540, o.y ?? xG(860, 890)), t, { h: 0.5, ...o, meio: (o.rd === 0 ? "" : redomaG(o.rx ?? xG(860, 1090), 1190, 190, 400, "#e4b873", o.rl ? { luz: 1 } : {})) + meio });
const curral29 = (x, y, w) => `<g stroke="#8a5f3c" stroke-width="15" stroke-linecap="round">${vezes(Math.round(w / 90) + 1, (i) => `<path d="M${x + i * 90} ${y + 6} v-104"/>`)}<path d="M${x - 20} ${y - 74} h${w + 40} M${x - 20} ${y - 30} h${w + 40}"/></g>`;
// a tenda longe e a lua: nada mais aparece dessa noite
const noiteLonge29 = (t, d, o = {}) => noiteVivaG(o.c ?? zumG(t, d, 1.0, 1.06, 540, xG(800, 850)), t, { n: 260, tinta: 0.34, ceu: luaG(o.lx ?? xG(330, 180), 420, 84, t), fundo: tendaAbG(xG(760, 860), 1120, 0.55, t, { luz: o.luz ?? 1 }) + (o.fundo ?? ""), ...o });
const bercoJ29 = (t, i, s = 1) => g(0, 0, s, `<ellipse cy="10" rx="120" ry="13" fill="#000" opacity=".16"/><g transform="rotate(${n1(S(t * 1.6) * 5)} 0 8)"><path d="M-110 -70 Q-104 4 -60 8 H60 Q104 4 110 -70Z" fill="#a5764a"/><path d="M-108 -56 H108 M-98 -26 H98" stroke="#7d5030" stroke-width="7"/><path d="M-104 -70 Q0 -112 104 -70 Q0 -48 -104 -70Z" fill="${DOLIA_J[i][0]}"/><path d="M-90 -74 Q0 -104 90 -74" stroke="${DOLIA_J[i][1]}" stroke-width="7" fill="none"/>` + g(-52, -92, 0.62, `<circle r="44" fill="${PELE[1]}"/><path d="M-44 0 Q-46 -46 0 -46 Q46 -46 44 0 Q20 -26 -44 0Z" fill="#17100a"/><path d="M-20 6 q8 8 16 0 M8 6 q8 8 16 0 M-6 20 q8 6 14 0" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/>`) + `</g>`);
