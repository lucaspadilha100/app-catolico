// inclui: 23-pecas.js
// Gênesis 24 a 26: a casa de Batuel em Harã, a fonte, os gêmeos Esaú e Jacó, e o jeito curto de escrever a cena
const cachosIsG = (a, b) => CACHOS_AB_G(a, b);
// Esaú e Jacó moços, copiados de elenco-jaco.js (Gênesis 27)
const RUIVO_25 = "#b4521f", PELO_25 = ["#8a5a34", "#a8744a", "#6b4326"], CABRITO_25 = ["#8f6640", "#c08f62", "#e2c39a"];
const golaPelo25 = (cs) => `<path d="M-46 -158 Q-58 -128 -30 -118 Q-14 -108 0 -114 Q16 -106 32 -118 Q58 -130 46 -158 Q0 -136 -46 -158Z" fill="${cs[1]}"/>${vezes(9, (i) => `<path d="M${-42 + i * 10.5} ${n1(-142 + 8 * S(i / 8 * PI))} l-4 16 l8 -6" stroke="${cs[i % 2 ? 0 : 2]}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}`;
const JACO_25 = { tunica: "#b3a6bf", manto: "#8d829c", faixa: "#5f5670", pele: 1, cabelo: "#17100a" };
const ESAU_25 = { tunica: "#a56a3a", manto: "#6b4326", faixa: "#36210f", pele: 1, cabelo: RUIVO_25, bagunca: 1, pelo: 1 };
Object.assign(QUEM_G, {
  servo24: { tp: "homem", k: 6.6, roupa: { tunica: "#7d97a8", manto: "#c9b184", faixa: "#4a3a24", pele: 3, cabelo: "#dcd6ca", barba: 1, turbante: "#efe3c8" } },
  batuel24: { tp: "homem", k: 3.6, roupa: { tunica: "#c87a5a", manto: "#9a5238", faixa: "#e8c878", pele: 1, cabelo: "#b5ada0", barba: 1 } },
  mae24: { tp: "mulher", k: 7.2, roupa: { tunica: "#b06a86", manto: "#84486a", faixa: "#e8c878", pele: 1, cabelo: "#8a8078", veu: "#f0dcc4" } },
  labao24: { tp: "homem", k: 3.1, roupa: { tunica: "#84303f", manto: "#5f1f2c", faixa: "#d9a94a", pele: 1, cabelo: "#2e1d12", barba: 1 } },
  irmao24: { tp: "homem", k: 8.4, roupa: { tunica: "#c99a5c", manto: "#7a5a72", faixa: "#e8c878", pele: 1, cabelo: "#2a1a10", barba: 0 } },
  ama24: { tp: "mulher", k: 2.6, roupa: { tunica: "#9aa06a", manto: "#6f7548", faixa: "#4f5430", pele: 3, cabelo: "#d9d3c8", veu: "#efe6cf" } },
  criada24: { tp: "mulher", k: 5.4, roupa: { tunica: "#c78f6a", manto: "#96603f", faixa: "#6a3f28", pele: 2, cabelo: "#17100a", veu: "#e9d2a4" } },
  criada24b: { tp: "mulher", k: 9.1, roupa: { tunica: "#a3b89a", manto: "#748a6a", faixa: "#4a5c42", pele: 0, cabelo: "#6a4526", veu: 0, longo: 1 } },
  vizinha24: { tp: "mulher", k: 1.7, roupa: { tunica: "#c98aa0", manto: "#94586e", faixa: "#e0c070", pele: 1, cabelo: "#2a1a10", veu: "#ead2b0" } },
  vizinha24b: { tp: "mulher", k: 3.9, roupa: { tunica: "#d6a24a", manto: "#a06f2a", faixa: "#6a4418", pele: 4, cabelo: "#14100c", veu: 0, longo: 1 } },
  esau: { tp: "homem", k: 7.2, roupa: { ...ESAU_25, barba: 1 }, corpo: golaPelo25(PELO_25) },
  jaco: { tp: "homem", k: 3.9, roupa: { ...JACO_25, barba: 0 } },
  esauMenino: { tp: "menino", k: 7.2, roupa: { ...ESAU_25, manto: "#a56a3a" } },
  jacoMenino: { tp: "menino", k: 3.9, roupa: { ...JACO_25, manto: "#b3a6bf" } },
  isaacGrisalho: { ...QUEM_G.isaac, roupa: { ...QUEM_G.isaac.roupa, cabelo: "#8f897f" }, cabeca: cachosIsG("#8f897f", "#a39d92") },
});
// os brincos e as pulseiras que o servo deu, e a flor de noiva
const BRINCOS_24 = [-1, 1].map((l) => `<path d="M${l * 62} 26 v14" stroke="#c98f1e" stroke-width="4"/><circle cx="${l * 62}" cy="52" r="13" fill="none" stroke="#f3c44a" stroke-width="7"/><circle cx="${l * 62 - 4}" cy="44" r="3.500" fill="#fff6cf"/>`).join("");
const pulseira24 = (s = 1) => g(0, 0, s, `<ellipse rx="19" ry="11" fill="none" stroke="#c98f1e" stroke-width="9"/><ellipse cy="-2" rx="19" ry="11" fill="none" stroke="#f7d264" stroke-width="6"/>`);
QUEM_G.rebecaOuro = { ...QUEM_G.rebeca, cabeca: BRINCOS_24 };
QUEM_G.rebecaVeu = { ...QUEM_G.rebeca, roupa: { ...QUEM_G.rebeca.roupa, veu: "#dba632" }, cabeca: `<path d="M-70 96 Q-94 -78 0 -82 Q94 -78 70 96 Q0 122 -70 96Z" fill="#f7e0a8" opacity=".42"/><path d="M-70 96 Q-94 -78 0 -82 Q94 -78 70 96" stroke="#fff3cf" stroke-width="6" fill="none"/><path d="M-70 96 Q0 122 70 96" stroke="#e3a93a" stroke-width="9" fill="none"/>${vezes(9, (i) => `<circle cx="${-60 + i * 15}" cy="${n1(98 + S((i + 0.5) / 9 * PI) * 10)}" r="4.500" fill="#fff3cf"/>`)}` };
Object.assign(POSES, {
  queixo24G: (t) => ({ d: [30, -166 + S(t * 2) * 2], e: [-30, -104], frente: 1 }),
  ombro24G: (t) => ({ d: [92, -150 + S(t * 2) * 2], e: [-58, -84] }),
  verte24G: (t) => ({ d: [110, -158 + S(t * 2) * 2], e: [58, -118 + S(t * 2) * 2], frente: 1 }),
  bebe24G: (t) => ({ d: [34, -168 + S(t * 3) * 3], e: [-34, -168 + S(t * 3) * 3], frente: 1 }),
  jura24G: (t) => ({ d: [122, -262 + S(t * 2) * 3], e: [-14, -122] }),
  mostra24G: (t) => ({ d: [114, -166 + S(t * 2.4) * 6], e: [-52, -92] }),
  conta24G: (t) => ({ d: [104 + S(t * 3) * 12, -168 + S(t * 3.7) * 22], e: [-70, -112 + S(t * 3.3 + 1) * 14] }),
  pergunta24G: (t) => ({ d: [92, -138 + S(t * 2) * 4], e: [-86, -132 + S(t * 2 + 1) * 4] }),
  coracao24G: (t) => ({ d: [16, -128 + S(t * 2) * 2], e: [-14, -112 + S(t * 2) * 2], frente: 1 }),
  redea24G: (t) => ({ d: [98, -124 + S(t * 3) * 4], e: [-50, -84] }),
  veste24G: (t) => ({ d: [66, -212 + S(t * 3) * 4], e: [-66, -212 + S(t * 3 + 1) * 4] }),
  mexe25G: (t) => ({ d: [70 + C(t * 4) * 16, -112 + S(t * 4) * 7], e: [-44, -96], frente: 1 }),
});
// ---- escrever curto ----
// q24(quem, x em pé, x deitado, y, escala, t, opções)
const q24 = (n, a, b, y, s, t, o) => quemG(n, xG(a, b), y, s, t, o);
// G24("rebeca", x, xd, y, s, t, "pose cara 0.5 -0.3 fala vira anda joelho", mais): o jeito de cada um em poucas palavras
const CARAS_24 = "feliz riso surpresa triste serio bravo dorme reza sereno".split(" ");
const G24 = (n, a, b, y, s, t, jeito = "", mais = {}) => { const o = {}; let i = 0; for (const w of jeito.split(" ")) { if (!w) continue; if (/^-?[\d.]+$/.test(w)) o[["olhar", "cima", "inclina"][i++]] = +w; else if (CARAS_24.includes(w)) o.cara = w; else if (w === "fala") o.fala = 1; else if (w === "vira") o.dir = -1; else if (w === "anda") Object.assign(o, { anda: "anda", pose: o.pose ?? "anda" }); else if (w === "corre") Object.assign(o, { anda: "corre", pose: "corre" }); else if (w === "joelho") o.ajoelha = 1; else if (w === "cajado") Object.assign(o, { pose: o.anda ? "bastaoAndaG" : "bastaoG", mao: cajadoAbG }); else o.pose = w; } return quemG(n, xG(a, b), y, s, t, { ...o, ...mais }); };
// com o cântaro no ombro, ou despejando
const comCantaro24 = (n, a, b, y, s, t, jeito = "", mais = {}) => G24(n, a, b, y, s, t, "ombro24G " + jeito, { mao: g(12, -36, 0.95, cantaroG(1), -6), ...mais });
const verteCantaro24 = (n, a, b, y, s, t, jeito = "", mais = {}) => G24(n, a, b, y, s, t, "verte24G " + jeito, { mao: g(6, -14, 0.9, cantaroG(1), 74), ...mais });
const Z24 = (z0 = 1.02, z1 = 1.1, x = 540, y = 850) => (t, d) => zumG(t, d, z0, z1, x, y);
const N24 = (x0 = 470, x1 = 610, z = 1.06, y = 850) => (t, d) => panG(t, d, x0, x1, z, y);
// "luz|sereno|vento@.4 passos@1.1" = transição, música e sons
const efeitos24 = (s = "") => { const [tr, musica, som] = s.split("|"); return { tr: tr || "funde", ...(musica ? { musica } : {}), ...(som ? { som: som.split(" ").map((x) => { const [n, q] = x.split("@"); return [+(q ?? 0.4), n]; }) } : {}) }; };
// E(versículo, texto, lugar, câmera, desenho, "tr|música|sons", opções do lugar)
const cenas24 = (cap) => { const V = planosG(cap); return (v, txt, lugar, camera, f, e, o) => V(v, "", txt, cenaG(lugar, camera, f, o), efeitos24(e)); };
// ---- camelos: deitado e bebendo ----
const cameloDeita24 = (t, o = {}) => { const k = o.k ?? 0; return `<ellipse rx="170" ry="16" fill="#000" opacity=".15"/>` + g(0, 92, 1, cameloAbG(t * 0.7, { ...o, k }).replace(/<path d="M-?\d+ -130 Q[^>]*stroke-width="21"[^>]*>/g, "").replace(/^<ellipse[^>]*>/, "")) + `<path d="M-96 -6 Q-60 -44 -10 -14 M44 -6 Q86 -42 126 -10" stroke="${o.cor ?? "#dcab69"}" stroke-width="24" fill="none" stroke-linecap="round"/>`; };
const cameloBebe24 = (t, o = {}) => { const k = o.k ?? 0, b = S(t * 5 + k) * 6; return cameloAbG(t, { ...o, anda: 0, k }).replace(/<path d="M84 -170 Q154 -140 152 -224 Q150 -276 172 -300"/, `<path d="M84 -170 Q150 -190 176 -130 Q190 -104 206 ${n1(-92 + b)}"`).replace(/translate\(178\.0 -312\.0\) rotate\([^)]*\)/, `translate(214.0 ${n1(-84 + b)}) rotate(${n1(34 + S(t * 3 + k) * 3)})`).replace(/<path d="M140 -262 Q160 -290 206 -304"/, `<path d="M112 -190 Q160 -200 196 -110"`); };
// o bebedouro de pedra: u diz quanta água tem
const bebedouro24 = (t, s = 1, u = 1) => g(0, 0, s, `<ellipse cy="8" rx="270" ry="20" fill="#000" opacity=".16"/><path d="M-250 -70 H250 L232 6 H-232Z" fill="#a99a86"/><path d="M-250 -70 L-222 -92 H222 L250 -70Z" fill="#6a5a4a"/>${u > 0.02 ? `<path d="M${n1(-226 - 18 * u)} ${n1(-72 - 4 * u)} L${n1(-214)} ${n1(-76 - 13 * u)} H214 L${n1(226 + 18 * u)} ${n1(-72 - 4 * u)}Z" fill="#6cc3de"/><path d="M-160 ${n1(-76 - 7 * u)} q20 ${n1(-5 + S(t * 3) * 3)} 40 0 t40 0 M40 ${n1(-75 - 7 * u)} q20 ${n1(-5 + S(t * 3 + 1) * 3)} 40 0 t40 0" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none"/>` : ""}<path d="M-256 -72 H256" stroke="#c9bca8" stroke-width="14" stroke-linecap="round"/><path d="M-150 -62 V2 M-20 -62 V4 M110 -62 V2" stroke="#8f806c" stroke-width="6"/>`);
const fio24 = (t, x0, y0, x1, y1, l = 15) => `<path d="M${x0} ${y0} Q${x1} ${n1(y0 + 10)} ${x1} ${y1}" stroke="#9fdcf0" stroke-width="${l}" fill="none" stroke-linecap="round"/><path d="M${x0} ${y0} Q${x1} ${n1(y0 + 10)} ${x1} ${y1}" stroke="#fff" stroke-width="${n1(l * 0.3)}" fill="none" stroke-dasharray="24 20" stroke-dashoffset="${n1(-t * 160)}"/>`;
// ---- a cidade de Nacor no alto e a fonte embaixo, na hora em que as moças saem ----
const vila24 = (cx, y, s, lz) => g(cx, y, s, `<path d="M-900 190 Q-420 150 -300 20 Q0 -70 300 20 Q440 150 1000 190Z" fill="#c7b078"/><path d="M40 -8 Q-40 60 -10 110 Q40 150 -120 190" stroke="#e8d3a0" stroke-width="30" fill="none" stroke-linecap="round"/>` + [[-250, 34, 62], [-140, 0, 74], [200, 12, 66], [-20, -30, 84], [96, -10, 72], [290, 44, 58]].map(([x, yy, l], i) => redomaG(x, yy, l, 150 + (i % 3) * 30, ["#e4b873", "#d9a963", "#efc98c"][i % 3], lz ? { luz: 1 } : {})).join("") + g(-330, 60, 0.6, palmeira(9, 1)) + g(370, 76, 0.55, palmeira(9, 3)));
const fora24 = (c, t, o = {}) => { const h = o.h ?? 0.72, lz = h > 0.7 || h < 0.27; return cam(c, ceuG(h, 1040), 0.05) + (o.estr ? cam(c, estrelasG(t, o.estr, 100), 0.08) : "") + (o.sol ? cam(c, solG(...o.sol, 64, t), 0.1) : "") + (o.nuv === 0 ? "" : cam(c, nuvensG(t, h, [[-380, 310, 0.9, 12], [230, 260, 0.7, 9], [880, 320, 0.95, 11]]), 0.16)) + cam(c, serraG(950, 34, 0.8, "#cdc7a4"), 0.28) + (o.vila === 0 ? "" : cam(c, vila24(o.cx ?? xG(740, 1080), o.vy ?? 960, o.vs ?? 1, lz), 0.55))
  + cam(c, `<path d="M-1500 1500 V1096 Q0 1064 2600 1090 V1500Z" fill="#c9b478"/>` + (o.arv === 0 ? "" : [-420, 40, 1290, 1520].map((x, i) => g(x, 1100, 0.72 + (i % 2) * 0.16, i % 2 ? palmeira(t, i) : oliveiraG(t, i))).join("")), 0.75) + (o.fundo ? cam(c, o.fundo, 0.86) : "")
  + cam(c, `<path d="M-1500 2600 V1140 Q-300 1106 540 1134 T2600 1122 V2600Z" fill="#cda968"/><path d="M-1500 2600 V1276 Q-200 1230 540 1268 T2600 1256 V2600Z" fill="#bd9656"/>${vezes(12, (i) => `<path d="M${n1(-560 + i * 180)} ${n1(1186 + sem(i) * 140)} q30 -10 60 0" stroke="#a57d46" stroke-width="6" fill="none" stroke-linecap="round"/>`)}` + canteirinhoG(t, -520, 1600, 1150, 11, { k: 8, dy: 90, s: 0.7, tipos: ["capim", "capim", "margarida", "capim"] })) + (o.meio ? cam(c, o.meio) : "") + (o.frente ?? "") + luzAbG(h, o.escuro ?? 0.5) + (o.luzes ? cam(c, o.luzes) : ""); };
// ---- a casa de Batuel por dentro: barro, nichos, tapete, lâmpadas ----
const pote24 = (i, s = 1) => g(0, 0, s, [`<path d="M-26 0 Q-44 -40 -16 -62 H16 Q44 -40 26 0Z" fill="#b8693c"/><path d="M-34 -30 H34" stroke="#f0c48a" stroke-width="6"/>`, `<path d="M-30 0 Q-36 -30 -30 -40 H30 Q36 -30 30 0Z" fill="#d9a06a"/>`, `<path d="M-18 0 Q-30 -46 -9 -66 V-84 H9 V-66 Q30 -46 18 0Z" fill="#8f9a5a"/>`][i % 3]);
const sala24 = (c, t, o = {}) => { const px = o.porta ?? xG(850, 1180), h = o.h ?? 0.8, n = h > 0.74 || h < 0.24, lx = o.lamp ?? xG(250, 130), ly = o.lampY ?? xG(400, 400), w = n ? "#c98f66" : "#dfae80", w2 = n ? "#b87c56" : "#cd9668"; return ret(w)
  + cam(c, `<path d="M-1500 -900 H2600 V1190 H-1500Z" fill="${w}"/>${vezes(48, (i) => `<rect x="${n1(-900 + (i % 12) * 250 + (Math.floor(i / 12) % 2) * 120)}" y="${n1(330 + Math.floor(i / 12) * 190 + sem(i) * 30)}" width="${n1(80 + sem(i + 2) * 50)}" height="26" rx="12" fill="${w2}" opacity=".55"/>`)}<path d="M-1500 250 Q540 150 2600 250 V-900 H-1500Z" fill="${n ? "#8a5a42" : "#a87650"}"/>${vezes(15, (i) => `<path d="M${-860 + i * 200} ${n1(238 - 44 * S((i + 0.6) / 15 * PI))} v46" stroke="#6b4430" stroke-width="30" stroke-linecap="round"/>`)}<path d="M-1500 1010 H2600" stroke="#8a4a34" stroke-width="26"/>${vezes(40, (i) => `<path d="M${-1000 + i * 80} 1022 l20 -24 l20 24" stroke="#f0cf94" stroke-width="6" fill="none" stroke-linejoin="round"/>`)}`, 0.66)
  + cam(c, (o.nichos ?? xG([[470, 660]], [[-330, 640], [620, 640]])).map(([x, y], j) => g(x, y, 1, `<path d="M-120 70 V-30 Q-110 -120 0 -124 Q110 -120 120 -30 V70Z" fill="#7d4e38"/>` + [-66, 4, 70].map((q, i) => g(q, 68, 0.94, pote24(i + j))).join("") + `<rect x="-136" y="66" width="272" height="20" rx="8" fill="#a5663f"/>`)).join("")
    + (o.semPorta ? "" : `<clipPath id="porta24"><path d="M${px - 150} 1190 V720 Q${px - 140} 540 ${px} 532 Q${px + 140} 540 ${px + 150} 720 V1190Z"/></clipPath><g clip-path="url(#porta24)">${ceuG(h, 1050)}${n ? vezes(26, (i) => `<circle cx="${n1(px - 150 + sem(i) * 300)}" cy="${n1(550 + sem(i + 4) * 440)}" r="${n1(3 + sem(i + 7) * 4)}" fill="#fff5d6"/>`) : ""}${o.fora ?? ""}<path d="M-500 1200 V1070 Q${px} 1030 1800 1080 V1200Z" fill="${n ? "#6a6a5a" : "#cdb070"}"/></g><path d="M${px - 150} 1190 V720 Q${px - 140} 540 ${px} 532 Q${px + 140} 540 ${px + 150} 720 V1190" fill="none" stroke="#8a4a34" stroke-width="30"/>`), 0.8) + (o.fundo ? cam(c, o.fundo, 0.9) : "")
  + cam(c, `<path d="M-1500 1186 H2600 V2600 H-1500Z" fill="#b5835a"/><path d="M${xG(40, -220)} 1204 H${xG(1040, 1300)} L${xG(1200, 1500)} 1410 H${xG(-120, -420)}Z" fill="#7a3f58"/><path d="M${xG(80, -170)} 1220 H${xG(1000, 1250)} L${xG(1110, 1400)} 1384 H${xG(-30, -320)}Z" fill="none" stroke="#f0cf94" stroke-width="10"/>${vezes(12, (i) => `<path d="M${xG(100, -130) + i * xG(80, 118)} 1286 l24 -20 l24 20 l-24 20Z" fill="${i % 2 ? "#e3b23e" : "#d98a5a"}"/>`)}`) + (o.meio ? cam(c, o.meio) : "") + (n ? multiplica("#dcb8bc", o.escuro ?? 0.42) : "") + (o.lampada === 0 ? "" : cam(c, `<path d="M${lx} -200 V${ly - 60}" stroke="#4a3020" stroke-width="6"/><path d="M${lx - 34} ${ly + 4} L${lx} ${ly - 62} L${lx + 34} ${ly + 4}" stroke="#4a3020" stroke-width="5" fill="none"/>` + clarao(lx, ly + 40, 560, 0.7) + g(lx - 10, ly, 1.3, lamparina(t)))) + (o.luzes ? cam(c, o.luzes) : ""); };
// diante da casa, de dia ou de noite
const casa24 = (c, t, o = {}) => haraG(c, t, { h: 0.34, casas: 0, ...o, fundo: redomaG(o.px ?? xG(780, 1080), 1140, xG(230, 260), xG(640, 640), "#e0b070", o.aceso ? { luz: 1 } : {}) + redomaG((o.px ?? xG(780, 1080)) + 330, 1140, 150, 420, "#d3a062", o.aceso ? { luz: 1 } : {}) + (o.fundo ?? "") });
const feno24 = (s = 1) => g(0, 0, s, `<path d="M-120 8 Q-130 -60 -60 -84 Q0 -120 64 -82 Q130 -58 120 8Z" fill="#e3b650"/>${vezes(18, (i) => `<path d="M${n1(-104 + i * 12)} ${n1(-4 - sem(i) * 50)} l${n1(-14 + sem(i + 3) * 28)} -34" stroke="${i % 2 ? "#c9942e" : "#f5d67e"}" stroke-width="6" stroke-linecap="round"/>`)}`);
// lembrança que o servo conta: a cena grande na moldura de luz
const lembra24 = (lugar) => (c, t, o = {}) => lugar(c, t, o) + `<path fill-rule="evenodd" d="M-1500 -1500 H2600 V3400 H-1500Z M${xG(120, -330)} ${xG(210, 260)} H${xG(960, 1410)} Q${xG(1010, 1470)} ${xG(210, 260)} ${xG(1010, 1470)} ${xG(270, 320)} V${xG(1560, 1500)} H${xG(70, -390)} V${xG(270, 320)} Q${xG(70, -390)} ${xG(210, 260)} ${xG(120, -330)} ${xG(210, 260)}Z" fill="#5a3348" opacity=".78"/><path d="M${xG(70, -390)} 1560 V${xG(270, 320)} Q${xG(70, -390)} ${xG(210, 260)} ${xG(120, -330)} ${xG(210, 260)} H${xG(960, 1410)} Q${xG(1010, 1470)} ${xG(210, 260)} ${xG(1010, 1470)} ${xG(270, 320)} V1560" fill="none" stroke="#f3d08a" stroke-width="13"/>`;
LARG_G.servo24 = 300;
