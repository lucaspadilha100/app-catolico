// inclui: ../lc/2-pecas.js
// peças do capítulo 1 de Mateus: a linhagem de Jesus (cada nome com o seu rosto), a lâmpada que passa de pai para filho (1Rs 11,36) e as placas de nome
const M1 = (f, v, t, d, o) => ({ ...L1(f, v, t, d, o), ref: `Mt 1,${v}` });
POSES.daM = (t) => ({ d: [98, -152 + S(t * 3) * 2], e: [62, -132 + S(t * 3) * 2], frente: 1 });
POSES.seguraM = (t) => ({ d: [22, -98 + S(t * 2) * 2], e: [-22, -98 + S(t * 2) * 2], frente: 1 });
const cenaM = (fundo, z, dentro, frente) => (t, d) => { const c = zum(t, d, z[0], z[1], z[2] ?? 540, z[3] ?? 790); return fundo(c, t) + cam(c, dentro(t, d)) + (frente ? frente(t, d) : ""); };

const H = (tunica, manto, o = {}) => ["homem", { tunica, manto, faixa: "#54361d", ...o }];
const REI = (tunica, manto, o = {}) => ["rei", { tunica, manto, faixa: OURO, ...o }];
const LINHAGEM = {
  isaac: H("#e8d3b0", "#b5653f", { barba: 2, cabelo: "#a59c90", longo: 1, pele: 1 }),
  jaco: H("#dfe3c4", "#5f6fa8", { cabelo: "#5a3a1f", longo: 1, pele: 1, turbante: "#e9dcc0" }),
  juda: H("#e8b765", "#a8432f", { cabelo: "#3a2210", longo: 1, pele: 1, faixa: "#6b2a1a" }),
  fares: H("#cfe0a8", "#4f7a4a", { cabelo: "#2a1a0c", pele: 1 }),
  hesron: H("#f0d9b0", "#c47a35", { cabelo: "#5a3a1f", pele: 1, turbante: "#fbeccb" }),
  aram: H("#d6c3e0", "#6f4f8a", { cabelo: "#17100a", pele: 2 }),
  aminadab: H("#e6cfae", "#7a5a3f", { cabelo: "#2a1a0c", pele: 2, turbante: "#f3e2bc" }),
  naasson: H("#f3e0b0", "#b5832f", { cabelo: "#1d120a", pele: 1, longo: 1, faixa: "#8a2f24" }),
  salmon: H("#bfe0d8", "#2f7a78", { cabelo: "#6b3f22", pele: 1 }),
  booz: H("#f3e4c0", "#8a5a2e", { cabelo: "#7a6a5a", pele: 1, turbante: "#e6c98a", barba: 2 }),
  obed: H("#dbe8b8", "#6f8f3a", { cabelo: "#4a2e18", pele: 1 }),
  jesse: H("#f0dcc0", "#9a6f4a", { cabelo: "#ece6d8", pele: 1, barba: 2, turbante: "#f3ead2" }),
  salomao: REI("#e8c46a", "#5a3a8a", { faixa: "#fff1c2", pele: 1, cabelo: "#1d120a", longo: 1 }),
  roboao: REI("#c9dcf0", "#8a2f3a", { pele: 1, cabelo: "#3b2412" }),
  abia: REI("#f0dcb0", "#3f6f5a", { pele: 1, cabelo: "#5a3a1f", barba: 1 }),
  asa: REI("#fff1d6", "#b5563f", { pele: 0, cabelo: "#2a1a0c", longo: 1 }),
  josafat: REI("#d8ecd0", "#2f7a5a", { pele: 1, cabelo: "#6b3f22" }),
  jorao: REI("#e6d3c0", "#7a4a3a", { pele: 2, cabelo: "#17100a" }),
  ozias: REI("#f6e3a4", "#6f8f3a", { pele: 1, cabelo: "#a59c90", barba: 2 }),
  joatao: REI("#e0e6f2", "#4f6f9a", { pele: 0, cabelo: "#5a3a1f" }),
  acaz: REI("#dcc6d8", "#6a4470", { pele: 1, cabelo: "#17100a" }),
  ezequias: REI("#fbf0d4", "#c98a2f", { pele: 1, cabelo: "#4a2e18", longo: 1 }),
  manasses: REI("#d9d0c4", "#6f6258", { pele: 1, cabelo: "#d8d2c6", barba: 2 }),
  amon: REI("#e8c9a0", "#a8603a", { pele: 2, cabelo: "#2a1a0c", barba: 0 }),
  josias: REI("#f3e6c8", "#2f6f8a", { pele: 0, cabelo: "#6b3f22", barba: 0 }),
  jeconias: REI("#e6d6e8", "#5f4a86", { pele: 1, cabelo: "#2a1a0c", barba: 1 }),
  salatiel: H("#d8c8a8", "#5a6f7a", { cabelo: "#3b2412", pele: 1, turbante: "#b8c8c8" }),
  zorobabel: H("#f0d8a4", "#a85a2f", { cabelo: "#2a1a0c", pele: 1, longo: 1 }),
  abiud: H("#cfe0c0", "#5a7a4a", { cabelo: "#7a4a26", pele: 0, turbante: "#efe3c8" }),
  eliacim: H("#ead0b8", "#8f5f7a", { cabelo: "#2a1a0c", pele: 1 }),
  azor: H("#f3e0b8", "#b5733f", { cabelo: "#17100a", pele: 3 }),
  sadoc: H("#dfe6ee", "#5f7f9a", { cabelo: "#5a3a1f", pele: 0, barba: 2, turbante: "#f7f0e0" }),
  aquim: H("#f0d0b0", "#a8503f", { cabelo: "#3b2412", pele: 1 }),
  eliud: H("#c8e0dc", "#3f7a80", { cabelo: "#2a1a0c", pele: 2, turbante: "#f0e2bc" }),
  eleazar: H("#f3dfc0", "#c9863a", { cabelo: "#8a5a2e", pele: 0 }),
  mata: H("#dcd8b0", "#7a7a3a", { cabelo: "#ece6d8", pele: 1, barba: 2, turbante: "#d9c08a" }),
  jacoP: H("#e8dcc8", "#6f5a8a", { cabelo: "#b9b0a4", pele: 0, barba: 2 }),
};
Object.assign(GENTE, LINHAGEM, {
  sara: ["idosa", { tunica: "#f3dcc0", manto: "#8a4f86", veu: "#e6c9e0", faixa: "#8a4f86" }],
  tamar: ["mulher", { tunica: "#f3d8c0", manto: "#b5563f", veu: "#d98a6a", faixa: "#8a3a2a", pele: 1, cabelo: "#2a1a0c" }],
  raab: ["mulher", { tunica: "#f6e0b4", manto: "#8f3f6a", veu: "#c26a90", faixa: "#8a2f3a", pele: 3, cabelo: "#17100a" }],
  ruteM: ["mulher", { tunica: "#f7ebcc", manto: "#6f9a4a", veu: "#93b866", faixa: "#4f7a34", pele: 1, cabelo: "#5a3218" }],
  noemi: ["idosa", { tunica: "#e6d6c4", manto: "#7a6250", veu: "#efe6d6", faixa: "#5a4636", pele: 1 }],
  betsabe: ["mulher", { tunica: "#f3e2cc", manto: "#7a3f5e", veu: "#a86a86", faixa: OURO, pele: 0, cabelo: "#3b2412" }],
  isaiasM: ["simeao", { tunica: "#efe0bd", manto: "#8f4a2c", faixa: "#d9a94a", pele: 1, cabelo: "#ece6d8", longo: 1, barba: 2 }],
  escribaM: ["fariseu", { tunica: "#efe3c8", manto: "#7a4a5a", faixa: "#7a4a5a", turbante: "#f7efdc", cabelo: "#8a8278", pele: 3 }],
});
const NOMES_M = { abraao: "Abraão", isaac: "Isaac", jaco: "Jacó", juda: "Judá", fares: "Farés", hesron: "Hesron", aram: "Aram", aminadab: "Aminadab", naasson: "Naasson", salmon: "Salmon", booz: "Booz", obed: "Obed", jesse: "Jessé", davi: "Davi", salomao: "Salomão", roboao: "Roboão", abia: "Abia", asa: "Asa", josafat: "Josafat", jorao: "Jorão", ozias: "Ozias", joatao: "Joatão", acaz: "Acaz", ezequias: "Ezequias", manasses: "Manassés", amon: "Amon", josias: "Josias", jeconias: "Jeconias", salatiel: "Salatiel", zorobabel: "Zorobabel", abiud: "Abiúd", eliacim: "Eliacim", azor: "Azor", sadoc: "Sadoc", aquim: "Aquim", eliud: "Eliúd", eleazar: "Eleazar", mata: "Matã", jacoP: "Jacó", jose: "José", jesus: "Jesus" };

// o filho ainda menino, com as cores do adulto; o.coroa põe a coroa do príncipe
const filho = (n, x, y, s, t, o = {}) => { const r = GENTE[n][1]; return P("menino", x, y, s, t, { k: n.length * 1.7 + 1, cara: "riso", ...o, roupa: { tunica: r.tunica, manto: r.manto, faixa: r.faixa, pele: r.pele ?? 1, cabelo: r.barba > 1 ? "#5a3a1f" : r.cabelo, coroa: o.coroa ? 1 : 0, ...(o.roupa ?? {}) } }); };

// a lâmpada da promessa: "para que Davi tenha sempre uma lâmpada diante de mim"
const lampM = (t, s = 1) => clarao(0, -30 * s, 170 * s, 0.6) + g(0, 0, 1.25 * s, `<path d="M-34 -4 Q-40 26 0 30 Q40 26 46 -6 L30 0Z" fill="#c98f2e"/><path d="M-34 -4 Q0 -18 46 -6 Q8 12 -34 -4Z" fill="${OURO}"/><path d="M-34 2 Q-64 -6 -52 18 Q-44 28 -28 18" stroke="${OURO}" stroke-width="7" fill="none"/>${g(36, -6, 1, chama(t))}`);
// a lâmpada vai das mãos de um para as mãos do outro
const passaM = (t, a, b, ini = 0.45, dur = 0.6, s = 0.8) => { const u = ease((t - ini) / dur), x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - 46 * S(u * PI); return g(x, y, 1, lampM(t, s)); };

// a placa com o nome de quem nasce: pano nas tendas, ouro nos reis, madeira nas casas
const placa = (txt, t, ini = 0.5, tipo = "pano", x = 540, y = tipo === "ouro" ? 334 : 372) => {
  const tam = Math.min(150, 1250 / txt.length), w = [...txt].reduce((q, ch) => q + tam * 0.58 * (ch === "I" ? 0.74 : LARGURA(ch)), 0) / 2 + 62, s = pop(t, ini, 0.45);
  if (s <= 0) return "";
  const fundo = {
    pano: `<path d="M${n1(-w - 40)} -96 H${n1(w + 40)}" stroke="#7a4a2c" stroke-width="16" stroke-linecap="round"/><path d="M${n1(-w)} -92 H${n1(w)} V78 ${vezes(9, (i) => `L${n1(w - (i + 0.5) * w * 2 / 9)} 98 L${n1(w - (i + 1) * w * 2 / 9)} 78 `)}Z" fill="#a8432f"/><path d="M${n1(-w)} -66 H${n1(w)} M${n1(-w)} 58 H${n1(w)}" stroke="#f3cf8a" stroke-width="9"/>`,
    ouro: `<rect x="${n1(-w - 12)}" y="-94" width="${n1(w * 2 + 24)}" height="186" rx="40" fill="#8a2f3a"/><rect x="${n1(-w - 12)}" y="-94" width="${n1(w * 2 + 24)}" height="186" rx="40" fill="none" stroke="${OURO}" stroke-width="15"/><path d="M-52 -92 L-60 -142 L-28 -118 L0 -156 L28 -118 L60 -142 L52 -92Z" fill="${OURO}" stroke="#b5822a" stroke-width="5"/>`,
    madeira: `<path d="M${n1(-w * 0.6)} -86 V-150 M${n1(w * 0.6)} -86 V-150" stroke="#6b4426" stroke-width="9"/><rect x="${n1(-w - 6)}" y="-88" width="${n1(w * 2 + 12)}" height="172" rx="26" fill="#9a6538"/><rect x="${n1(-w + 10)}" y="-72" width="${n1(w * 2 - 20)}" height="140" rx="18" fill="#b07a48"/><path d="M${n1(-w + 34)} -40 H${n1(w - 60)} M${n1(-w + 60)} 46 H${n1(w - 34)}" stroke="#8a5a34" stroke-width="6" stroke-linecap="round" opacity=".6"/>`,
    pedra: `<rect x="${n1(-w - 6)}" y="-88" width="${n1(w * 2 + 12)}" height="172" rx="14" fill="#8f8474"/><rect x="${n1(-w + 8)}" y="-74" width="${n1(w * 2 - 16)}" height="142" rx="8" fill="#b9ad98"/>`,
  }[tipo];
  return g(x, y, s, fundo) + nomeL(txt, x, y - 2, tam, t, ini + 0.08, tipo === "ouro" ? "#ffe9a8" : "#fff");
};

// o retrato redondo de alguém da linhagem, com o nome embaixo
let conta1 = 0;
const retratoM = (n, x, y, r, t, u = 1, o = {}) => {
  if (u <= 0) return "";
  const id = `rt${n}${o.id ?? ""}`, q = r / 100, dentro = n === "jose" ? jose(0, 292, 1.2, t, { cara: "feliz" }) : n === "jesus" ? clarao(0, 0, 190, 1) + g(8, 34, 1.75, nenem(t, { santo: 1, acordado: 1, manta: "#fffdf4" })) : quem(n, 0, 292, 1.2, t, { cara: "feliz", pose: "peito", olhar: 0 });
  return g(x, y, q * u, `<circle r="112" fill="${o.aro ?? OURO}"/><circle r="100" fill="${o.fundo ?? "#fff1cf"}"/><clipPath id="${id}"><circle r="99"/></clipPath><g clip-path="url(#${id})">${o.luz ? clarao(0, 0, 160, 1) : ""}${dentro}</g><circle r="106" fill="none" stroke="#a86f24" stroke-width="5"/>${o.semNome ? "" : `<text y="152" text-anchor="middle" font-family="Literata" font-weight="700" font-size="50" fill="#fff" stroke="#2a1608" stroke-width="10" stroke-linejoin="round" paint-order="stroke">${NOMES_M[n]}</text>`}`);
};
// a árvore da família: raiz, tronco e galhos; u faz crescer
const troncoM = (t, u = 1, o = {}) => { const a = o.a ?? "#7d5230", b = o.b ?? "#96683e"; return `<path d="M430 1420 Q500 1200 494 900 Q490 560 520 ${n1(lerp(1300, 240, u))} H560 Q590 560 586 900 Q580 1200 650 1420Z" fill="${a}"/><path d="M556 1420 Q560 1100 556 800 Q552 500 548 ${n1(lerp(1300, 260, u))} H560 Q590 560 586 900 Q580 1200 650 1420Z" fill="#000" opacity=".12"/>`; };
const galhoM = (x1, y1, x2, y2, w = 26, cor = "#7d5230") => `<path d="M${x1} ${y1} Q${n1((x1 + x2) / 2)} ${n1(y1 - 10)} ${x2} ${y2}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const folhasM = (t, l, cs = ["#5a9e48", "#6fb85a", "#83c56a"]) => l.map(([x, y, r], i) => `<circle cx="${n1(x + S(t * 1.4 + i) * 6)}" cy="${n1(y + C(t * 1.1 + i) * 4)}" r="${r}" fill="${cs[i % cs.length]}"/>`).join("");

// catorze retratos: 4-3-4-3 em pé, 7-7 deitado; ini e passo dizem quando cada um aparece
const quatorze = (t, nomes, o = {}) => nomes.map((n, i) => {
  const [x, y, r] = DEITADO ? [540 + ((i % 7) - 3) * 268, i < 7 ? 420 : 800, 104] : (() => { const l = [4, 3, 4, 3]; let q = i, k = 0; while (q >= l[k]) { q -= l[k]; k++; } return [540 + (q - (l[k] - 1) / 2) * 246, 340 + k * 226, 84]; })();
  return retratoM(n, x, y, r, t, pop(t, (o.ini ?? 0.1) + i * (o.passo ?? 0.08), 0.4), { id: `${o.id ?? "q"}${i}`, aro: o.aro, fundo: o.fundo });
}).join("");
const SERIE1 = ["abraao", "isaac", "jaco", "juda", "fares", "hesron", "aram", "aminadab", "naasson", "salmon", "booz", "obed", "jesse", "davi"];
const SERIE2 = ["salomao", "roboao", "abia", "asa", "josafat", "jorao", "ozias", "joatao", "acaz", "ezequias", "manasses", "amon", "josias", "jeconias"];
const SERIE3 = ["jeconias", "salatiel", "zorobabel", "abiud", "eliacim", "azor", "sadoc", "aquim", "eliud", "eleazar", "mata", "jacoP", "jose", "jesus"];

// ---- lugares ----
const piramideM = (x, y, h, a = "#ecc27a", b = "#c08a45") => `<path d="M${x - h * 0.82} ${y} L${x} ${y - h} L${x + h * 0.22} ${y}Z" fill="${a}"/><path d="M${x} ${y - h} L${x + h * 0.82} ${y} H${x + h * 0.22}Z" fill="${b}"/>`;
const egitoM = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, clarao(860, 400, 460, 0.8) + `<circle cx="860" cy="400" r="62" fill="#fff8dc"/>`, 0.15) + cam(c, piramideM(-260, 1030, 380) + piramideM(180, 1030, 320) + piramideM(760, 1040, 460) + piramideM(1290, 1030, 340), 0.4) + cam(c, `<rect x="-1200" y="1020" width="3500" height="110" fill="#57a9cf"/>` + reflexos(t, 1034, 1100, 14, 0.6), 0.7) + cam(c, `<path d="M-1200 1130 Q400 1090 2300 1130 V2400 H-1200Z" fill="#dcb06a"/>` + vezes(16, (i) => tufo(-580 + i * 145, 1142 + (i % 2) * 8, 0.42, i, t)) + g(-240, 1120, 1.5, palmeira(t)) + g(1290, 1120, 1.6, palmeira(t, 3)));
const pocoM = (t, s = 1) => g(0, 0, s, `<ellipse rx="150" ry="20" fill="#000" opacity=".15"/><path d="M-120 0 V-120 H120 V0Z" fill="#b9a68a"/>${vezes(8, (i) => `<rect x="${-112 + (i % 4) * 57}" y="${-112 + Math.floor(i / 4) * 56}" width="50" height="46" rx="10" fill="${i % 3 ? "#cbb99c" : "#a8957a"}"/>`)}<ellipse cy="-122" rx="124" ry="24" fill="#d8c8ac"/><ellipse cy="-122" rx="98" ry="16" fill="#3f7fa8"/><path d="M-128 -110 V-330 M128 -110 V-330 M-150 -330 H150" stroke="#7d5230" stroke-width="18" stroke-linecap="round"/><path d="M0 -330 V-190" stroke="#c9a062" stroke-width="7"/>${g(0, -170 + S(t * 2) * 8, 0.6, `<path d="M-46 -30 H46 L36 40 H-36Z" fill="#a56d3f"/><path d="M-46 -30 Q0 -84 46 -30" stroke="#6b4426" stroke-width="7" fill="none"/>`)}`);
// a bandeira de Judá, com o leão (Gn 49,9)
const bandeiraJuda = (t, s = 1) => g(0, 0, s, `<path d="M0 20 V-470" stroke="#7a4a2c" stroke-width="17" stroke-linecap="round"/><circle cy="-478" r="16" fill="${OURO}"/><path d="M8 -458 Q${n1(110 + S(t * 3) * 6)} ${n1(-486 + S(t * 3) * 12)} ${n1(236 + S(t * 3) * 8)} -452 V-262 Q${n1(110 + S(t * 3) * 6)} ${n1(-292 + S(t * 3) * 12)} 8 -270Z" fill="#c23a34"/><circle cx="122" cy="-366" r="62" fill="#e0a63a"/>${vezes(12, (i) => `<circle cx="${n1(122 + C(i * PI / 6) * 56)}" cy="${n1(-366 + S(i * PI / 6) * 56)}" r="17" fill="#b5702a"/>`)}<circle cx="122" cy="-364" r="43" fill="#f3c35f"/><circle cx="107" cy="-372" r="5" fill="${TINTA}"/><circle cx="137" cy="-372" r="5" fill="${TINTA}"/><path d="M113 -356 h18 l-9 10Z M122 -346 q-8 12 -17 6 M122 -346 q8 12 17 6" fill="#6b3a1f" stroke="#6b3a1f" stroke-width="4"/>`);
const muralhaM = (c, t, n = "ouro", dentro = "") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-40 + t * 12, 300, 1) + nuvem(820 + t * 9, 230, 0.8), 0.2) + cam(c, monte(960, 50, 1.4, "#d9a86a"), 0.4) + cam(c, `<path d="M-1200 1130 V620 H2300 V1130Z" fill="#c99a66"/>${vezes(25, (i) => `<rect x="${-1190 + i * 142}" y="560" width="86" height="70" fill="#c99a66"/>`)}${vezes(54, (i) => `<rect x="${-1180 + (i % 18) * 200 + (Math.floor(i / 18) % 2) * 90}" y="${680 + Math.floor(i / 18) * 150}" width="160" height="68" rx="10" fill="#000" opacity=".05"/>`)}${dentro}`, 0.9) + cam(c, `<path d="M-1200 1125 Q400 1095 2300 1125 V2400 H-1200Z" fill="#e2bd84"/>`);
const trigalM = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 12, 290, 1) + nuvem(790 + t * 8, 230, 0.8), 0.2) + cam(c, monte(930, 40, 1.1, "#c9b25c") + g(860, 930, 0.7, cidadezinha(0, 0, 0.9, n, 0, 2)), 0.4) + cam(c, `<path d="M-1200 1010 Q400 970 2300 1010 V1300 H-1200Z" fill="#dcae48"/>` + vezes(40, (i) => g(-900 + i * 74, 1110 + (i % 2) * 14, 0.72, trigo(t, i))), 0.75) + cam(c, `<path d="M-1200 1110 Q400 1080 2300 1110 V2400 H-1200Z" fill="#cf9f45"/>` + vezes(16, (i) => g(i < 8 ? -560 + i * 74 : 1080 + (i - 8) * 74, 1240 + (i % 2) * 20, 0.95, trigo(t, i + 7))));
const feixeTrigo = (t, s = 1) => g(0, 0, s, vezes(7, (i) => g((i - 3) * 15, 0, 0.62, trigo(t, i), (i - 3) * 9)) + `<path d="M-46 -34 Q0 -18 46 -34 L42 -8 Q0 6 -42 -8Z" fill="#b5702a"/>`);
// a margem dos rios da Babilônia, com salgueiros e o portão azul ao longe
const salgueiro = (t, k = 0) => `<path d="M-16 6 Q-4 -150 -40 -330 H20 Q18 -150 22 6Z" fill="#5f4a34"/>${vezes(11, (i) => { const x = -150 + i * 30, a = S(t * 1.1 + i * 0.7 + k) * 12; return `<path d="M-10 -340 Q${x * 0.7} -420 ${x} -330 Q${n1(x + a * 0.5)} -220 ${n1(x + a)} ${-120 + (i % 3) * 28}" stroke="${i % 2 ? "#6f9a5a" : "#86ad68"}" stroke-width="13" fill="none" stroke-linecap="round"/>`; })}${[[-110, -350, 52], [-50, -386, 60], [20, -392, 62], [84, -352, 54], [-10, -346, 60]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? "#7aa35f" : "#86ad68"}"/>`).join("")}`;
const PORTAO_AZUL = (n = 1) => `<path d="M-330 0 V-420 H-190 V-330 H190 V-420 H330 V0 H96 V-150 Q0 -262 -96 -150 V0Z" fill="${n ? "#3f6f9f" : "#2a4576"}"/>${[-300, -258, -216, 184, 226, 268].map((x) => `<rect x="${x}" y="-452" width="30" height="36" fill="${n ? "#3f6f9f" : "#2a4576"}"/>`).join("")}<path d="M-330 -300 H-190 M190 -300 H330 M-330 -60 H-110 M110 -60 H330" stroke="#e2b45a" stroke-width="11"/>${[-260, 260].map((x) => [-240, -150].map((y) => g(x, y, 0.5, `<path d="M-60 20 V-10 Q-60 -40 -20 -40 H30 Q50 -70 66 -40 L56 -20 V20 H36 V0 H-36 V20Z" fill="#f0d08a"/>`)).join("")).join("")}`;
const babilonia = (c, t, n = "tarde", o = {}) => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 100, 900), 0.12) : cam(c, nuvem(-60 + t * 12, 320, 1, 0.8) + nuvem(800 + t * 8, 250, 0.8, 0.8), 0.2)) + cam(c, vezes(9, (i) => g(-560 + i * 270, 960, 1, casa(210, 190 + (i % 3) * 60, n === "noite" ? "#4a5080" : ["#c98f6a", "#b57d5c", "#d6a37a"][i % 3], { luz: n === "noite" ? 0.8 : 0 }))) + g(540, 980, 1.05, PORTAO_AZUL(n === "noite" ? 0 : 1)), 0.5) + (o.semRio ? "" : cam(c, `<rect x="-1200" y="970" width="3500" height="170" fill="${n === "noite" ? "#2c4f86" : "#5f8fb5"}"/>` + reflexos(t, 990, 1110, 18, 0.45), 0.8)) + cam(c, `<path d="M-1200 1130 Q400 1085 2300 1130 V2400 H-1200Z" fill="${n === "noite" ? "#33405f" : "#8a8a55"}"/>` + vezes(14, (i) => tufo(-600 + i * 168, 1150 + (i % 2) * 12, 0.36, i, t, n === "noite" ? ["#2f5560", "#3a6670"] : ["#6f7f3e", "#8a9a4a"])));
// a oficina de madeira, com a janela para o campo
const oficinaM = (c, t) => ret("#b98652") + cam(c, `<rect x="-900" y="-500" width="2900" height="1660" fill="#d9a870"/>${vezes(9, (i) => `<path d="M${-820 + i * 330} -400 V1100" stroke="#c08f58" stroke-width="10"/>`)}${[60, 1020].map((x) => `<path d="M${x - 130} 760 V520 H${x + 130} V760Z" fill="#aee0f5"/><path d="M${x - 130} 760 V710 Q${x} 650 ${x + 130} 716 V760Z" fill="#a9c98a"/><path d="M${x - 130} 760 V520 H${x + 130} V760Z" fill="none" stroke="#7a4a2c" stroke-width="22"/>`).join("")}<path d="M-900 470 H2000" stroke="#7a4a2c" stroke-width="20"/>`, 0.75) + cam(c, `<path d="M-1200 1080 H2300 V2400 H-1200Z" fill="#a9764a"/>${vezes(14, (i) => `<path d="M${-560 + i * 170} ${1130 + (i % 4) * 44} q16 -20 30 0" stroke="#f0cf95" stroke-width="7" fill="none"/>`)}`);
const bancadaM = (y = 1190, x = 540, l = 320, em = "") => g(x, y, 1, mesa(l, em));
const plainaM = (t) => `<path d="M-62 10 V-20 Q-50 -40 -20 -26 H30 Q60 -26 62 10Z" fill="#7a4a2c"/>`;
const mateus = (x, y, s, t, o = {}) => ap("mateus", x, y, s, t, { cara: "feliz", ...o, roupa: { aureola: 1, ...(o.roupa ?? {}) } });

const ceuNoite1 = (c, t) => cam(c, ceu("noite"), 0.08) + estrelas(t, 160, 1200) + cam(c, monte(1010, 60, 1.2, "#2f3768"), 0.5) + cam(c, `<path d="M-1200 1130 Q400 1080 2300 1130 V2400 H-1200Z" fill="#3a3f66"/>`);
const notas20M = (x, y, t, n = 4) => vezes(n, (i) => { const v = (t * 0.5 + i / n) % 1; return op(S(v * PI), g(x + v * 190 + S(v * 8) * 24, y - 250 * v, 0.9, `<ellipse cx="-12" cy="16" rx="17" ry="12" fill="#8a5a2e"/><path d="M3 16 V-42 Q26 -34 30 -12" stroke="#8a5a2e" stroke-width="7" fill="none"/>`)); });

const planos = [];
