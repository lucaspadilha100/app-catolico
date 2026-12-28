// inclui: 46-pecas.js
// Gênesis 47: os irmãos e Jacó diante do faraó, a fome e as terras, as sementes, e o juramento de José
const V47 = planosG(47);
const f47 = (v, t, d, o = {}) => V47(v, "", t, d, o);
const EGIPCIOS_47 = ["egipcia2", "egipcio2", "egipcia1", "egipcio1", "meninaEg", "egipcio3", "servaG43", "meninoEg"];
// fila do povo: gente de pé, com dignidade
const povoEgG = (t, n, o = {}) => vezes(n, (i) => kG(EGIPCIOS_47[(i + (o.k ?? 0)) % 8], (o.x ?? 540) + (i - (n - 1) / 2) * (o.p ?? vG(200, 225)), (o.y ?? 1250) + (i % 2) * 18, (o.s ?? 1.45), t, { dir: o.dir ?? 1, pose: ["peito", "maos", "seguraG", "ouve40G"][(i + (o.k ?? 0)) % 4], cara: o.cara ?? "triste", olhar: 0.6, ...(o.f ? o.f(i) : {}) }));
// arca do tesouro: a prata fica dentro
const arcaG47 = (t, u = 1, s = 1) => g(0, 0, s, `<ellipse cy="8" rx="170" ry="17" fill="#000" opacity=".18"/><path d="M-150 -96 L-134 -196 Q0 -226 134 -196 L150 -96Z" fill="#8a5a34"/><path d="M-134 -196 Q0 -226 134 -196 L138 -174 Q0 -204 -138 -174Z" fill="#e9b93f"/>${vezes(17, (i) => { const q = cl(u * 1.6 - i * 0.04); return q <= 0 ? "" : `<ellipse cx="${n1(-124 + i * 15.5)}" cy="${n1(-92 - S(PI * i / 16) * 44 * q)}" rx="19" ry="14" fill="${i % 3 ? "#dfe6ec" : "#f6d877"}" stroke="${i % 3 ? "#9fb0bc" : "#c98f1e"}" stroke-width="3"/>`; })}<path d="M-150 -96 H150 L138 4 H-138Z" fill="#a8693c"/><path d="M30 -96 H150 L138 4 H40Z" fill="#000" opacity=".09"/><path d="M-150 -96 H150 V-78 H-149Z" fill="#e9b93f"/><rect x="-22" y="-92" width="44" height="48" rx="8" fill="#e9b93f"/><circle cy="-68" r="8" fill="#5a3a1e"/>`);
// campo lavrado: os sulcos na terra e os brotos que sobem; u de 0 a 1
const brotinhoG47 = (t, k, u) => u <= 0.02 ? "" : `<g transform="rotate(${n1(S(t * 2 + k) * 5)}) scale(${n1(u * 10) / 10})"><path d="M0 4 V-52" stroke="#5fa04a" stroke-width="8" stroke-linecap="round"/><path d="M0 -26 q-32 -8 -34 -34 q32 2 34 34 M0 -34 q30 -8 32 -36 q-30 4 -32 36" fill="#7cc05c"/></g>`;
const lavradoG = (t, o = {}) => { const y0 = o.y ?? 1096, u = o.u ?? 0; return `<path d="M-1300 ${y0} Q540 ${y0 - 22} 2380 ${y0} V2500 H-1300Z" fill="${o.cor ?? "#8f6240"}"/>` + vezes(6, (r) => `<path d="M-1300 ${n1(y0 + 24 + r * (26 + r * 7))} Q540 ${n1(y0 + 4 + r * (26 + r * 7))} 2380 ${n1(y0 + 24 + r * (26 + r * 7))}" stroke="${o.sulco ?? "#744c30"}" stroke-width="${10 + r * 3}" fill="none"/>`) + (u > 0 ? vezes(LARGO_G ? 54 : 33, (i) => { const r = i % 3, x = (LARGO_G ? -470 : 0) + Math.floor(i / 3) * 112 + r * 38; return g(x, y0 + 26 + r * 44, 0.8 + r * 0.16, brotinhoG47(t, i, cl(u * 1.7 - sem(i) * 0.6))); }) : ""); };
const CELE = comG((c, t, o) => celeirosG(c, t, { h: 0.45, ...o }));
const LAV = comG((c, t, o) => egitoG(c, t, { barcos: 0, h: 0.42, ...o }) + (o.cor ? multiplica("#f3cf96", 0.55) : "") + cam(c, lavradoG(t, { u: o.u, cor: o.cor, sulco: o.sulco })));
const SECO_47 = { cor: "#b98f60", sulco: "#a27a4e" };
// o boi com o arado
const aradoG47 = (t, k = 0) => g(230, 0, 1, boiG(t, k, "#b98a5a")) + `<path d="M150 -112 Q0 -96 -120 -34" stroke="#7d5430" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-60 -40 Q-150 -60 -190 -170" stroke="#8f6238" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M-150 -44 L-60 -52 L-34 22 Q-110 24 -150 -44Z" fill="#6d5a4a"/>` + vezes(5, (i) => { const u = (t * 1.6 + i / 5) % 1; return `<circle cx="${n1(-70 - u * 90)}" cy="${n1(14 - S(u * PI) * 34)}" r="9" fill="#7d5636" opacity="${n1((1 - u) * 10) / 10}"/>`; });
const enxadaG47 = `<path d="M0 70 V-190" stroke="#8a5a34" stroke-width="15" stroke-linecap="round"/><path d="M-6 -196 Q50 -206 78 -160 L58 -148 Q34 -176 -6 -168Z" fill="#7f8a92"/>`;
const sementesG47 = (t, n = 9) => vezes(n, (i) => { const u = (t * 0.9 + i / n) % 1; return `<ellipse cx="${n1(26 + u * 120 + sem(i) * 40)}" cy="${n1(-10 + u * u * 130 - S(u * PI) * 40)}" rx="8" ry="6" fill="#f0c763" opacity="${n1((1 - u * 0.6) * 10) / 10}"/>`; });
// os cinco sacos: um vai para o rei, quatro ficam
const cincoG47 = (t, u, s = 1) => vezes(5, (i) => { const vai = i === 4, x = (i - 2) * 172 + (vai ? u * 60 : -u * 24), y = vai ? -u * 40 : 0; return g(x * s, y, s * pop(t, 0.1 + i * 0.12, 0.35), (vai && u > 0.1 ? clarao(0, -80, 150 * u, 0.6) : "") + sacoTrigoG({ aberto: 1, cor: vai ? "#e9c67a" : "#d6b98a" }) + (vai ? g(0, -20, u, `<circle cy="-46" r="34" fill="#2f8f8a"/><path d="M-20 -36 L-24 -60 L-10 -50 L0 -68 L10 -50 L24 -60 L20 -36Z" fill="#f6d877"/>`) : "")); });
// a gruta dos pais, em Canaã, com a pedra e o carvalho
const grutaG47 = (t, s = 1) => g(0, 0, s, `<path d="M-430 20 Q-410 -190 -250 -270 Q-90 -380 90 -330 Q300 -290 380 -120 Q420 -40 430 20Z" fill="#b7a78c"/><path d="M120 20 Q200 -150 90 -330 Q300 -290 380 -120 Q420 -40 430 20Z" fill="#000" opacity=".08"/><path d="M-250 -270 Q-90 -380 90 -330 Q200 -310 280 -250 Q120 -290 -20 -270 Q-140 -270 -250 -270Z" fill="#93ab70"/><path d="M-110 20 V-110 Q-110 -200 -10 -204 Q90 -200 90 -110 V20Z" fill="#4a3a30"/>` + clarao(-10, -70, 190, 0.75) + `<path d="M-134 20 V-116 Q-134 -226 -10 -230 Q114 -226 114 -116 V20" stroke="#d2c4a8" stroke-width="24" fill="none"/>` + g(-176, 20, 0.8, brotoG(t, 1, "margarida", 1, 90)) + g(168, 22, 0.8, brotoG(t, 2, "margarida", 1, 90)));
const MAC = comG((c, t, o) => canaaG(c, t, { seco: 0.25, tendas: [], longe: montesG46, ...o }) + cam(c, g(vG(...(o.gx ?? [640, 700])), 1150, vG(0.95, 1.1), grutaG47(t))));
// a cama de lado, com a cabeceira à esquerda
const camaLadoG47 = (quem = "", o = {}) => `<ellipse cy="128" rx="420" ry="22" fill="#000" opacity=".2"/><path d="M-372 120 V-210 Q-372 -262 -330 -262 Q-292 -262 -292 -210 V120Z" fill="#8a5a34"/><circle cx="-332" cy="-262" r="24" fill="#e9b93f"/><path d="M340 120 V-24 H376 V120Z" fill="#8a5a34"/><path d="M-292 -30 Q-286 -74 -190 -74 Q-116 -72 -112 -26Z" fill="#f3ead4"/><path d="M-300 -26 H350 V56 H-300Z" fill="${o.manta ?? "#a5606c"}"/><path d="M-300 -26 H350 V-6 H-300Z" fill="#f3dcae"/><path d="M-300 30 H350" stroke="#e9b93f" stroke-width="7"/><path d="M-330 56 H372 V88 H-330Z" fill="#9a6538"/>${quem}`;
Object.assign(POSES, {
  despedeG47: (t) => ({ d: [104, -206 + S(t * 4) * 10], e: [-58, -92] }),
  daMaoG47: (t) => ({ d: [122, -68 + S(t * 2)], e: [96, -62 + S(t * 2)], frente: 1 }),
  daMaoJ47: (t) => ({ d: [122, -135 + S(t * 2)], e: [98, -128 + S(t * 2)], frente: 1 }),
  abencoaRei47: (t) => ({ d: [112, -218 + S(t * 2) * 5], e: [84, -232 + S(t * 2 + 1) * 5] }),
});
// mãos dadas: as quatro mãos juntas, no meio dos dois
const juntasG47 = (t, x, y, s) => g(x, y + S(t * 2) * 2, s, clarao(0, 0, 150, 0.6) + `<circle cx="-20" cy="4" r="30" fill="${PELE[1]}"/><circle cx="22" cy="6" r="30" fill="${mixG(PELE[1], "#7a4a2a", 0.12)}"/><path d="M-36 -12 Q-6 -34 26 -16 Q38 -4 20 6 Q-10 -6 -32 8Z" fill="${mixG(PELE[1], "#ffe0c0", 0.22)}"/>`);
// a família olha o quinto saco ir para o rei
const cincoRei47 = (t) => kG("egipcio1", vG(170, 60), 1150, 1.45, t, { pose: "peito", cara: "sereno", olhar: 0.5 }) + kG("egipcia1", vG(400, 400), 1150, 1.4, t, { pose: "maos", cara: "feliz", olhar: 0.5 }) + g(vG(400, 420), 1262, 1, cincoG47(t, ease((t - 0.9) / 0.8), vG(0.8, 1.12))) + kG("mordomo", vG(940, 1190), 1240, 1.5, t, { dir: -1, pose: "contaG", cara: "sereno", olhar: 0.6 });
const pombaChaoG47 = (t) => g(0, -8, 1, passaroG(t));
const TEJ = comG((c, t, o) => dentroTendaG(c, t, { cor: "#b98a62", h: 0.86, ...o }).split(`translate(${vG(300, 260)}.0 560.0)`).join(`translate(${vG(190, 40)}.0 440.0)`).split(`cx="${vG(300, 260)}.0" cy="560.0"`).join(`cx="${vG(190, 40)}.0" cy="440.0"`));
const planos = [];
