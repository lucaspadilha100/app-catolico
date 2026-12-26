// inclui: ../lc/16-pecas.js
// peças do Sermão da Montanha (Mateus 5 a 7): o monte sobre o lago, Jesus sentado na pedra, o povo sentado na relva, a cidade no alto, a rua de hoje
const M5 = (f, v, t, d, o) => ({ f, ref: `Mt 5,${v}`, t, d, ...o });
const F5 = FUNDOS11;
POSES.daM = (t) => ({ d: [98, -152 + S(t * 3) * 2], e: [62, -132 + S(t * 3) * 2], frente: 1 });
POSES.seguraM = (t) => ({ d: [22, -98 + S(t * 2) * 2], e: [-22, -98 + S(t * 2) * 2], frente: 1 });
POSES.rosto5m = (t) => ({ d: [42, -204 + S(t * 2) * 2], e: [-56, -80], frente: 1 });
POSES.solta5m = (t) => ({ d: [96, -86 + S(t * 2) * 3], e: [-60, -84] });

const TOM5 = {
  dia: ["#8fbcd6", "#6cb7d8", "#a9cbb4", "#8cc063", "#74ab4e", "#5f9440"],
  ouro: ["#e0b98a", "#e6c58e", "#d9b27c", "#b9b456", "#a3a048", "#8c8a3e"],
  tarde: ["#a87a94", "#c98f86", "#b57f78", "#9a7a4a", "#86683f", "#735836"],
  noite: ["#2f3768", "#33508a", "#2c3a66", "#26405a", "#20364e", "#1b2d44"],
};
// o monte: lá embaixo o lago; na frente, a relva do alto
const monte5 = (c, t, n = "dia", dentro = "", o = {}) => {
  const q = TOM5[n], no = n === "noite";
  return cam(c, ceu(n), 0.08) + (no ? cam(c, estrelas(t, 110, 900), 0.12) : cam(c, nuvem(-160 + t * 13, 310, 1) + nuvem(760 + t * 9, 230, 0.85) + nuvem(1300 + t * 8, 360, 0.7), 0.2))
    + cam(c, `<path d="M-1400 960 L-760 760 L-300 850 L200 730 L700 840 L1200 740 L1700 830 L2500 960Z" fill="${q[0]}"/><rect x="-1400" y="900" width="3900" height="240" fill="${q[1]}"/>` + vezes(14, (i) => `<path d="M${n1(((sem(i) * 3000 + t * 34) % 3200) - 1100)} ${n1(920 + sem(i + 8) * 90)} q34 -8 68 0" stroke="#fff" stroke-opacity="${no ? 0.25 : 0.55}" stroke-width="5" fill="none"/>`), 0.35)
    + cam(c, `<path d="M-1500 1060 Q-900 960 -300 1030 T900 1000 T2600 1060 V1400 H-1500Z" fill="${q[2]}"/>` + [-420, -250, 1180, 1370].map((x, i) => g(x, 1040 - (i % 2) * 12, 0.75, oliveira(t, i, OLIVA[n]))).join(""), 0.7)
    + cam(c, `<path d="M-1500 1210 Q-400 1080 540 1090 T2600 1210 V3000 H-1500Z" fill="${q[3]}"/><path d="M-1500 1290 Q-200 1190 540 1196 T2600 1290 V3000 H-1500Z" fill="${q[4]}"/>` + (o.semFlor ? "" : vezes(18, (i) => g(-620 + i * 140 + sem(i) * 50, 1180 + (i % 3) * 44, 0.55 + sem(i + 4) * 0.25, no ? op(0.5, flor(t, i, "#cfd8f0")) : flor(t, i, ["#fff", "#f6c95c", "#e8737a", "#fff6dc"][i % 4])))) + dentro);
};
const pedra5 = (x, y, s) => g(x, y, s, `<path d="M-150 14 Q-168 -78 -104 -110 Q0 -140 104 -112 Q172 -78 152 14Z" fill="#9a8f86"/><path d="M-104 -110 Q0 -140 104 -112 Q60 -88 -104 -110Z" fill="#c4b9ae"/><path d="M-126 -20 q26 -12 44 6 M88 -44 q22 -14 40 4" stroke="#7d736a" stroke-width="7" fill="none" stroke-linecap="round"/>`);
// Jesus sentado na pedra (5,1: "depois que se sentou")
const mestre5 = (x, y, s, t, o = {}) => clarao(x, y - 210 * s, 240 * s, 0.55) + pedra5(x, y, s * 0.86) + J(x, y - 54 * s, s, t, { ajoelha: 1, ...o }) + `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s})"><ellipse cx="-20" cy="2" rx="22" ry="11" fill="#7a4a2c"/><ellipse cx="24" cy="2" rx="22" ry="11" fill="#7a4a2c"/></g>`;
// o povo sentado na relva, à volta
const roda5 = (t, l, y = 1290, s = 1.95) => l.map(([n, x, pose = "peito", cara = "feliz", o = {}], i) => quem(n, x, y, (TIPOS[GENTE[n]?.[0] ?? n]?.crianca) ? s * 1.12 : s, t, { dir: x > 540 ? -1 : 1, ajoelha: 1, olhar: 0.6, cima: 0.4, pose, cara, k: i * 1.9 + 1, ...o })).join("");
const largo5 = (c) => (DEITADO ? c : "");

const luzDoReino5 = (c, t, x = 540) => cam(c, ceu("ouro"), 0.08) + ceuDoPai(t, 0.9, x);
const cidadeAlta5 = (t, n = "noite") => { const no = n === "noite", a = no ? "#2c3f5e" : "#93a85a", b = no ? "#243550" : "#7d944a"; return `<path d="M-620 1500 Q-420 1120 -180 900 Q0 800 190 900 Q430 1120 640 1500Z" fill="${a}"/><path d="M190 900 Q430 1120 640 1500 H300 Q260 1120 60 850Z" fill="${b}"/><path d="M-40 1500 Q-150 1300 40 1180 T-30 960" stroke="${no ? "#8a7a5a" : "#e6d3a0"}" stroke-width="26" fill="none" stroke-linecap="round"/>${clarao(0, 760, 460, no ? 1 : 0.4)}${[[-210, 950, 0.5], [205, 950, 0.52], [-130, 895, 0.62], [128, 900, 0.62], [-48, 868, 0.74], [54, 872, 0.7]].map(([x, y, s], i) => g(x, y, s, casa(190, 190 + (i % 3) * 70, no ? ["#8a7fae", "#9a8cba", "#7d74a4"][i % 3] : ["#eed6ae", "#f4e0b8", "#dfc297"][i % 3], { luz: no ? 1 : 0 }))).join("")}${no ? vezes(16, (i) => estrelinha(-210 + (i % 8) * 60, 700 + (i % 4) * 58, 0.5 + 0.4 * Math.abs(S(t * 3 + i)), i * 20)) : ""}`; };
const alqueire5 = (s = 1) => g(0, 0, s, `<path d="M-128 0 L-104 -210 H104 L128 0Z" fill="#a56d3f"/><path d="M40 0 V-210 H104 L128 0Z" fill="#000" opacity=".12"/><path d="M-122 -44 H122 M-110 -150 H110" stroke="#6b4426" stroke-width="16"/><path d="M-60 -206 L-70 -4 M0 -206 V-4 M60 -206 L70 -4" stroke="#7d4f2a" stroke-width="6"/>`);
const candeeiro5 = (t, x, y, s, luz = 1) => (luz ? clarao(x, y - 360 * s, 520 * s, 0.95) + raios(x, y - 370 * s, 420 * s, t, 18, 0.3) : "") + g(x, y, s, castical11(t, 1, luz));
const tigela5 = (s, cheio = "#fff", brilho = 1, t = 0) => g(0, 0, s, `<path d="M-108 -34 Q0 -132 108 -34Z" fill="${cheio}"/><path d="M-108 -34 Q-50 -84 -6 -90 Q-40 -50 -52 -34Z" fill="#000" opacity=".05"/><path d="M-124 -38 H124 Q112 46 0 52 Q-112 46 -124 -38Z" fill="#a8643a"/><path d="M-118 -14 Q0 14 118 -14" stroke="#f3dcb0" stroke-width="9" fill="none"/>${brilho ? vezes(6, (i) => estrelinha(-70 + i * 28, -64 - (i % 3) * 18, 0.6 + 0.5 * Math.abs(S(t * 4 + i * 1.7)), t * 40 + i * 20)) : ""}`);
const tabuasLei5 = (s = 1) => g(0, 0, s, `<path d="M-170 130 V-90 Q-170 -170 -88 -170 Q-6 -170 -6 -90 V130Z M6 130 V-90 Q6 -170 88 -170 Q170 -170 170 -90 V130Z" fill="#d8cfc0" stroke="#8d8374" stroke-width="9"/>${vezes(5, (i) => `<path d="M-140 ${-90 + i * 44} H${-44 - (i % 2) * 22} M36 ${-90 + i * 44} H${136 - (i % 3) * 18}" stroke="#8d8374" stroke-width="10" stroke-linecap="round"/>`)}`);
const grades5 = (n = 7, cor = "#3a3a48") => vezes(DEITADO ? 15 : n, (i) => `<path d="M${(DEITADO ? -460 : 60) + i * (DEITADO ? 142 : 160)} -200 V1900" stroke="${cor}" stroke-width="22"/>`) + `<path d="M-1200 330 H2300 M-1200 1150 H2300" stroke="${cor}" stroke-width="24"/>`;
const cela5 = (c, t, luz = 0.6) => ret("#4a4766") + cam(c, `<rect x="-900" y="-500" width="2900" height="1640" fill="#5a5678"/>${vezes(30, (i) => `<rect x="${-880 + (i % 6) * 470 + (Math.floor(i / 6) % 2) * 220}" y="${190 + Math.floor(i / 6) * 180}" width="250" height="84" rx="12" fill="#000" opacity=".07"/>`)}<rect x="-1200" y="1130" width="3500" height="1500" fill="#3a3756"/><path d="M720 520 V380 Q790 300 860 380 V520Z" fill="#ffe7a8"/>` + feixe(790, 420, 470, 1260, 66, 300, luz));
const marco5 = (s, txt) => g(0, 0, s, `<ellipse cy="6" rx="92" ry="16" fill="#000" opacity=".16"/><path d="M-72 6 V-250 Q-72 -318 0 -318 Q72 -318 72 -250 V6Z" fill="#c4b8a6"/><path d="M28 6 V-314 Q72 -306 72 -250 V6Z" fill="#000" opacity=".1"/><path d="M-90 6 H90 V-30 H-90Z" fill="#a89b88"/><text y="-150" text-anchor="middle" font-family="Literata" font-weight="700" font-size="96" fill="#5f5344">${txt}</text>`);
const coracaoM = (x, y, s, cor = "#ff7272", o = {}) => g(x, y, s, `${o.luz === 0 ? "" : `<circle r="110" fill="url(#clarao)"/>`}<path d="M0 56 C-104 -12 -70 -96 0 -46 C70 -96 104 -12 0 56Z" fill="${cor}"/><path d="M-46 -36 q12 -20 32 -10" stroke="#fff" stroke-opacity=".7" stroke-width="8" fill="none" stroke-linecap="round"/>`);
// a rua de hoje
const RUA5 = { dia: ["#e8b48a", "#a9c4d6", "#e6cf8e", "#c9a0b4", "#9fc4a4"], tarde: ["#c97f6a", "#8a7ab0", "#d99a5a", "#a8607a", "#7f8fa8"], noite: ["#5a5a8a", "#4a5a86", "#6a5f8f", "#54507e", "#4f6a8a"] };
const ruaHoje5 = (c, t, n = "noite", dentro = "") => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 60, 500), 0.12) : cam(c, nuvem(-60 + t * 12, 260, 0.9) + nuvem(780 + t * 8, 200, 0.8), 0.2))
  + cam(c, vezes(11, (i) => { const h = 420 + sem(i + 3) * 300, x = -760 + i * 240; return `<rect x="${x}" y="${n1(1080 - h)}" width="224" height="${n1(h)}" rx="8" fill="${RUA5[n][i % 5]}"/>` + vezes(3 * Math.floor(h / 110), (j) => `<rect x="${x + 28 + (j % 3) * 62}" y="${n1(1080 - h + 34 + Math.floor(j / 3) * 104)}" width="42" height="56" rx="6" fill="${n === "noite" ? (sem(i * 7 + j) > 0.45 ? "#ffd98a" : "#3a3f66") : "#dff1fa"}"/>`); }), 0.6)
  + cam(c, `<rect x="-1300" y="1070" width="3700" height="70" fill="${n === "noite" ? "#7a7898" : "#d8d2c6"}"/><rect x="-1300" y="1128" width="3700" height="1500" fill="${n === "noite" ? "#4a4a68" : "#a8a49c"}"/>` + dentro);
const poste5 = (x, y, t, luz = 1) => (luz ? feixe(x + 84, y - 640, x + 84, y + 40, 26, 230, 0.5) : "") + `<path d="M${x} ${y} V${y - 620} Q${x} ${y - 680} ${x + 60} ${y - 676}" stroke="#3a3a52" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${x + 44} ${y - 684} H${x + 124} L${x + 108} ${y - 650} H${x + 60}Z" fill="#3a3a52"/>${luz ? clarao(x + 84, y - 640, 200, 0.9) : ""}`;
const hoje5 = (n, tun, man, o = {}) => (x, y, s, t, p = {}) => quem(n, x, y, s, t, { ...p, roupa: { tunica: tun, manto: man, faixa: tun, turbante: undefined, veu: undefined, longo: 0, ...o, ...(p.roupa ?? {}) } });
const enfermeira5 = hoje5("mulher", "#e6f4f4", "#7ac0c0", { longo: 1, coque: 1, cabelo: "#5a3218" });
const rapazHoje5 = hoje5("noe", "#5f9a8a", "#e0a34a", { barba: 0 });
const mocaHoje5 = hoje5("mulher2", "#d9705a", "#8a4f86", {});
const senhorHoje5 = hoje5("idoso", "#8f8878", "#6a6f5a", { calvo: 1, pele: 1 });
const hospital5 = (c, t, dentro = "") => ret("#cfe0dc") + cam(c, `<rect x="-900" y="-500" width="2900" height="1660" fill="#e6f2ee"/><rect x="-900" y="820" width="2900" height="30" fill="#b9d8d0"/><rect x="250" y="330" width="560" height="400" rx="14" fill="#a9dcf3"/>${[[280, 210], [390, 290], [520, 180], [640, 260], [730, 200]].map(([x, h], i) => `<rect x="${x}" y="${730 - h}" width="96" height="${h}" fill="${RUA5.dia[i]}"/>${vezes(4, (j) => `<rect x="${x + 16 + (j % 2) * 36}" y="${750 - h + Math.floor(j / 2) * 50}" width="24" height="30" fill="#fff" opacity=".8"/>`)}`).join("")}<rect x="250" y="330" width="560" height="400" rx="14" fill="none" stroke="#fff" stroke-width="22"/><path d="M530 330 V730" stroke="#fff" stroke-width="16"/><rect x="-1200" y="1150" width="3500" height="1500" fill="#a8c4be"/>` + dentro);
const profeta5 = (i) => [
  veste11("idoso", { tunica: "#c9b48a", manto: "#6a5a3a", faixa: "#4a3a24", pele: 1, cabelo: "#d8d2c4", calvo: 0, longo: 1 }),
  veste11("homem", { tunica: "#d9c7a6", manto: "#8f4a2c", faixa: "#5a3018", pele: 1, cabelo: "#3a2413", longo: 1, barba: 2 }),
  veste11("idoso", { tunica: "#d8d0c0", manto: "#5a6f7a", faixa: "#3a4a54", pele: 3, cabelo: "#efeae0", calvo: 0, turbante: "#e6dcc4" }),
][i];
const palavra5 = (txt, x, y, tam, t, ini, cor) => nomeL(txt, x, y, tam, t, ini, cor);
const cordao5 = (x0, y0, x1, y1, cor = "#3a3346") => `<path d="M${x0} ${y0} Q${n1((x0 + x1) / 2)} ${n1(Math.max(y0, y1) + 120)} ${x1} ${y1}" stroke="${cor}" stroke-width="18" fill="none" stroke-linecap="round" stroke-dasharray="26 8"/>`;
const relampago5 = (x, y, s) => g(x, y, s, `<path d="M10 -40 L-22 8 H0 L-12 46 L26 -8 H4Z" fill="${OURO}"/>`);

const planos = [];
