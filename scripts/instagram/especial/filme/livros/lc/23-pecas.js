// inclui: ../ss/sexta1-dia.js
// peças do capítulo 23 de Lucas até a sentença. d pode ser um desenho ou [parte, frase, quantos planos depois] já aprovado
const L23 = (f, v, t, d, o = {}) => ({ f: `l${f}`, ref: `Lc 23,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const DE = (n) => (frase, mais = 0) => [n, frase, mais];
const PIL15 = DE("15-pilatos"), JUD = DE("sexta1-judas"), PIL1 = DE("sexta1-pilatos"), HER = DE("sexta1-herodes"), POV = DE("sexta1-povo"), HOM = DE("sexta1-homem");
const HERODES = { tunica: "#d98a3a", manto: "#4a7a5a", faixa: OURO, pele: 0, cabelo: "#5a3a22", barba: 1, coroa: 1 };
const herodes = (x, y, s, t, o = {}) => P("rei", x, y, s, t, { k: 2.2, cara: "sereno", ...o, roupa: HERODES });
const corte = (c, t, dentro) => palacio(c, t) + cam(c, `<rect x="-1200" y="1120" width="640" height="1300" fill="#8f6aa8"/><rect x="1690" y="1120" width="700" height="1300" fill="#8f6aa8"/>` + dentro);
const lembra23 = (c, f = 0.8) => c + `<radialGradient id="lem23" cx=".5" cy=".42" r=".74"><stop offset=".48" stop-color="#fff3d2" stop-opacity="0"/><stop offset="1" stop-color="#fff3d2" stop-opacity="${f}"/></radialGradient><rect ${QUADRO} fill="url(#lem23)"/>`;
// da beira do lago da Galileia (à esquerda) até Jerusalém (à direita), num só desenho
const viagem = (c, t) => cam(c, ceu("dia"), 0.08) + cam(c, nuvens15(t, "#fff", 0.9, 280), 0.2) + cam(c, monte(980, 50, 1.2, "#b9d3a0"), 0.4) + cam(c, `<path d="M-1700 930 H560 Q700 940 760 1010 L-1700 1060Z" fill="#6fb6d9"/>${vezes(9, (i) => `<path d="M${-900 + i * 170 + S(t + i) * 12} ${956 + (i % 3) * 24} q30 -12 60 0" stroke="#fff" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/>`)}` + g(120, 1000 + S(t * 1.6) * 5, 0.8, `<path d="M-120 -20 H120 Q100 40 60 44 H-70 Q-108 36 -120 -20Z" fill="#8a5a34"/><path d="M0 -20 V-210" stroke="#6b4426" stroke-width="12"/><path d="M8 -200 Q120 -130 96 -50 H8Z" fill="#fff6e2"/>`) + `<path d="M560 1070 Q1000 940 1500 930 Q2100 900 3300 940 V1200 H560Z" fill="#cbb983"/>` + g(1830, 945, 1.05, cidade15("#efd9a8", "#d9bf8a")) + [[720, 1.1], [1010, 0.95], [1330, 1.05]].map(([x, s], i) => g(x, 1040, s, oliveira15(t, i))).join("") + `<path d="M-1700 1050 Q300 1010 900 1050 T3300 1040 V2400 H-1700Z" fill="#a9c97c"/><path d="M-1700 1130 Q300 1096 1000 1136 T3300 1120 V1290 Q1500 1250 700 1286 T-1700 1290Z" fill="#efd9a0"/>`);
const DISCIPULOS = [["pedro"], ["andre"], ["tiago"], ["evangelista", { aureola: 0 }]];
const segue = (i, x, y, s, t, o = {}) => P(DISCIPULOS[i][0], x, y, s, t, { k: i * 1.9 + 1, cara: "feliz", ...o, ...(DISCIPULOS[i][1] ? { roupa: DISCIPULOS[i][1] } : {}) });
// um balão de pensamento com o rosto de Jesus só em luz
const pensa = (x, y, s, id, dentro, lado = -1) => g(x, y, s, `<circle cx="${lado * 170}" cy="250" r="30" fill="#fff"/><circle cx="${lado * 214}" cy="306" r="17" fill="#fff"/><rect x="-290" y="-220" width="580" height="440" rx="126" fill="#fff"/><clipPath id="${id}"><rect x="-270" y="-200" width="540" height="400" rx="110"/></clipPath><g clip-path="url(#${id})">${dentro}</g>`);
// o rolo da acusação, sem nada escrito
const rolo23 = (x, y, s, u) => g(x, y, s, `<rect x="-190" y="-150" width="380" height="${n1(40 + 400 * u)}" fill="#fbf0d4"/><path d="M-190 -150 H-168 V${n1(-110 + 400 * u)} H-190Z M168 -150 H190 V${n1(-110 + 400 * u)} H168Z" fill="#000" opacity=".06"/>${[-160, n1(-116 + 400 * u)].map((q) => `<rect x="-206" y="${q}" width="412" height="36" rx="16" fill="#e9d6ab"/><rect x="-240" y="${+q + 5}" width="40" height="26" rx="9" fill="#a9763f"/><rect x="200" y="${+q + 5}" width="40" height="26" rx="9" fill="#a9763f"/>`).join("")}`);
POSES.recusa23 = (t) => ({ d: [92, -150 + S(t * 3) * 3], e: [-92, -150 + S(t * 3 + 1) * 3], frente: 1 });
POSES.mao23 = (t) => ({ d: [116, -132 + S(t * 2) * 2], e: [-50, -84] });
const planos = [];
