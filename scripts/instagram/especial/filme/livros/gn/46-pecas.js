// inclui: 45-pecas.js
// Gênesis 46: a visão em Bersabeia, a viagem, as famílias dos doze e o abraço de Jacó e José
const V46 = planosG(46);
const f46 = (v, t, d, o = {}) => V46(v, "", t, d, o);

// ---- gente nova ----
Object.assign(GENTE_JG, {
  jacoMoco: { tipo: "homem", k: 5.6, roupa: { tunica: "#b3a6bf", manto: "#85838f", faixa: "#5f5670", pele: 1, cabelo: "#17100a", barba: 1 } },
  abraaoG46: { tipo: "homem", k: 1.3, roupa: { tunica: "#cf9540", manto: "#6f7c3e", faixa: "#5a3a1e", pele: 1, cabelo: "#f3f0e8", barba: 2 } },
  labao: { tipo: "homem", k: 3.1, roupa: { tunica: "#84303f", manto: "#5f1f2c", faixa: "#d9a94a", pele: 1, cabelo: "#9b958c", barba: 1 } },
  liaG46: { tipo: "mulher", k: 8.8, roupa: { tunica: "#a9bf98", manto: "#7f9a76", veu: "#f6f1e4", faixa: "#4f6a48", pele: 1, cabelo: "#2a1a0c" } },
  dinaG46: { tipo: "mulher", k: 9.9, roupa: { tunica: "#c3d3ae", manto: "#93a986", veu: "#f0c9b8", faixa: "#8a5a5f", pele: 1, cabelo: "#2a1a0c" } },
  cananeiaG46: { tipo: "mulher", k: 11.4, roupa: { tunica: "#e0b06a", manto: "#a8653f", veu: "#c9d0a0", faixa: "#5f3a24", pele: 2, cabelo: "#1f140c" } },
  noraG46: { tipo: "mulher", k: 13.1, roupa: { tunica: "#e6c4a0", manto: "#b5795a", veu: "#efe0b8", faixa: "#6f4030", pele: 1, cabelo: "#2a1a0c" } },
  nora2G46: { tipo: "mulher", k: 14.7, roupa: { tunica: "#d3b7c4", manto: "#8f6a80", veu: "#ead6c4", faixa: "#54384a", pele: 1, cabelo: "#2a1a0c" } },
});
// cabelo de criança: a cabeça dela é menor e fica mais embaixo
const cabelinhoG = (c) => () => `<g transform="translate(0 70) scale(.76)">${c}</g>`;
GENTE_JG.manassesG = { ...GENTE_JG.manasses, cabeca: cabelinhoG(topeteG()) };
GENTE_JG.efraimG = { ...GENTE_JG.efraim, cabeca: cabelinhoG(cachosJG()) };
// os netos: cada família na cor do pai, mais clara; [nome, tipo, cabelo]
const CASA_46 = {
  ruben: [["Enoc", "homem2", 0], ["Falu", "menino", 1], ["Hesron", "menino", 2], ["Carmi", "menino", 3]],
  simeao: [["Jamuel", "homem2", 1], ["Jamim", "menino", 0], ["Aod", "menino", 2], ["Jaquim", "menino", 1], ["Soar", "menino", 3], ["Saul", "menino", 0]],
  levi: [["Gérson", "homem2", 2], ["Caat", "menino", 0], ["Merari", "menino", 1]],
  juda: [["Her", "homem2", 0], ["Onan", "homem2", 3], ["Sela", "homem2", 0], ["Farés", "homem2", 1], ["Zara", "homem2", 0], ["Hesron", "menino", 0], ["Hamul", "menino", 1]],
  issacar: [["Tola", "homem2", 0], ["Fua", "menino", 2], ["Jó", "menino", 1], ["Semron", "menino", 0]],
  zabulon: [["Sared", "menino", 1], ["Elon", "menino", 0], ["Jaelel", "menino", 1]],
  gad: [["Sefion", "homem2", 0], ["Agi", "menino", 1], ["Suni", "menino", 0], ["Esebon", "menino", 2], ["Heri", "menino", 1], ["Arodi", "menino", 0], ["Areli", "menino", 3]],
  aser: [["Jemna", "homem2", 1], ["Jesua", "menino", 0], ["Jessui", "menino", 2], ["Beria", "homem2", 0], ["Sara", "menina", 9], ["Héber", "menino", 1], ["Melquiel", "menino", 3]],
  benjamimRapaz: [["Bela", "menino", 0], ["Becor", "menino", 1], ["Asbel", "menino", 2], ["Gera", "menino", 3], ["Naaman", "menino", 0], ["Equi", "menino", 1], ["Ros", "menino", 2], ["Mofim", "menino", 0], ["Ofim", "menino", 1], ["Ared", "menino", 3]],
  da: [["Husim", "menino", 1]],
  neftali: [["Jasiel", "homem2", 0], ["Guni", "menino", 1], ["Jeser", "menino", 2], ["Salem", "menino", 0]],
};
const netoG = (pai, i) => `n46_${pai}_${i}`;
for (const [pai, l] of Object.entries(CASA_46)) l.forEach(([, tipo, cab], i) => {
  const r = GENTE_JG[pai].roupa, m = r.manto, cor = mixG(i % 2 ? m : r.tunica, "#fff0cf", [0.34, 0.5, 0.26, 0.6, 0.42][i % 5]), cs = [topeteG(), cachosJG(), faixaTestaG(r.faixa), ""][cab] ?? "";
  GENTE_JG[netoG(pai, i)] = { tipo, k: 90 + i * 2.7 + pai.length * 3.1, roupa: { tunica: cor, manto: tipo === "homem2" ? mixG(cor, "#5a3a2a", 0.22) : cor, faixa: r.faixa, pele: 1, cabelo: "#17100a", barba: 0 }, cabeca: tipo === "homem2" ? () => cs : cabelinhoG(cs) };
});
const nomeNeto = (pai, i) => CASA_46[pai][i][0];
// o nome escrito, em pé sobre a cabeça
const tagG = (txt, x, y, t, ini = 0, tam = 50, cor = "#fff6dc") => { const u = pop(t, ini, 0.35); return u <= 0 ? "" : g(x, y + S(t * 2.4 + x) * 4, u, `<text text-anchor="middle" font-family="Literata" font-weight="700" font-size="${tam}" fill="${cor}" stroke="#2a1608" stroke-width="${n1(tam * 0.2)}" stroke-linejoin="round" paint-order="stroke">${txt}</text>`); };
// uma fileira de netos com os nomes; quais: os índices; f(j, i) dá as opções de cada um
const netosG = (t, pai, quais, o = {}) => { const n = quais.length, p = o.p ?? vG(Math.min(290, 1010 / n), Math.min(400, 1750 / n)), s = o.s ?? 1.75, x0 = o.x ?? 540, y = o.y ?? 1252; return quais.map((i, j) => { const c = GENTE_JG[netoG(pai, i)].tipo === "homem2" ? 0.78 : 1, x = x0 + (j - (n - 1) / 2) * p + (o.dx ?? 0); return kG(netoG(pai, i), x, y + (j % 2) * 16, s * c, t, { cara: j % 2 ? "riso" : "feliz", olhar: S(t * 1.6 + j * 2) * 0.5, ...(o.f ? o.f(j, i) : {}) }); }).join("") + quais.map((i, j) => tagG(nomeNeto(pai, i), x0 + (j - (n - 1) / 2) * p + (o.dx ?? 0), y - 236 * s - 32 + (j % 2) * 16 - (o.alto?.[j] ?? 0), t, (o.ini ?? 0.1) + j * (o.passo ?? 0.45), o.tam ?? vG(n > 4 ? 40 : 48, 54))).join(""); };

// ---- a multidão: n pessoas em fileiras, as de trás menores ----
const POVO_46 = ["ruben", "noraG46", netoG("gad", 1), "simeao", netoG("levi", 0), "levi", "nora2G46", netoG("ruben", 1), "judaVelho", netoG("juda", 3), "issacar", netoG("issacar", 2), "zabulon", "dinaG46", netoG("zabulon", 0), "gad", netoG("aser", 4), "aser", "maeG43", netoG("simeao", 3), "da", netoG("da", 0), "neftali", netoG("neftali", 1), "benjamimRapaz", netoG("benjamimRapaz", 4), netoG("juda", 5), netoG("aser", 1), netoG("ruben", 3), "netaG43"];
const povoG = (t, n, o = {}) => { const fil = o.fil ?? 3, porF = Math.ceil(n / fil), w = o.w ?? vG(980, 1860); return vezes(fil, (r) => { const q = Math.min(porF, n - r * porF), y = (o.y ?? 1240) - (fil - 1 - r) * (o.dy ?? 92), s = (o.s ?? 1) * (1 - (fil - 1 - r) * 0.07); return vezes(q, (j) => { const i = (r * 7 + j + (o.k ?? 0)) % (o.nomes ?? POVO_46).length, x = (o.x ?? 540) + (j - (q - 1) / 2) * (w / porF) + (r % 2 ? w / porF / 2.6 : 0) - (r % 2 ? w / porF / 5.2 : 0); return kG((o.nomes ?? POVO_46)[i], x + (o.dx ?? 0), y, s, t, { cara: (i + j) % 3 ? "feliz" : "riso", olhar: S(t + i) * 0.5, ...(o.f ? o.f(j, r) : {}) }); }); }); };
// gente feita de luz: a promessa
const deLuzG = (svg, o = 0.6, cor = "#ffe9b0") => op(o, sombraG(svg, cor));
const povoDeLuzG = (t, u, o = {}) => { const n = o.n ?? vG(18, 30); return vezes(3, (r) => vezes(n / 3, (j) => { const q = cl(u * 2.4 - r * 0.35 - Math.abs(j - n / 6) * 0.09), x = 540 + (j - (n / 3 - 1) / 2) * vG(178, 196) + (r % 2) * 60 - 30; return q <= 0 ? "" : deLuzG(kG(["noraG46", "netaG43", "judaVelho", "gad", "benjamim", "levi"][(j + r * 2) % 6], x, (o.y ?? 1120) - (2 - r) * 100, 1.02 - (2 - r) * 0.1, t, { pose: j % 3 === 1 ? "acena" : "parado" }), q * (0.34 + r * 0.08)); })); };

// ---- lugares e coisas ----
// a boca do poço, de pedra, sem trave nem corda
const pocoG46 = (s = 1) => g(0, 0, s, `<ellipse cy="10" rx="190" ry="22" fill="#000" opacity=".15"/><path d="M-150 -92 V-6 Q0 44 150 -6 V-92Z" fill="#b5a48c"/>${vezes(10, (i) => `<rect x="${-146 + (i % 5) * 60 + (i > 4 ? 0 : -6)}" y="${n1(-80 + (i > 4 ? 40 : 0) + S(((i % 5) + 0.5) / 5 * PI) * 22)}" width="52" height="32" rx="9" fill="${i % 3 ? "#c6b69e" : "#a3917a"}"/>`)}<ellipse cy="-92" rx="150" ry="36" fill="#cbbca4"/><ellipse cy="-90" rx="116" ry="24" fill="#2f4a5c"/><ellipse cy="-86" rx="96" ry="15" fill="#4f8fae"/><path d="M-60 -88 q30 -8 60 0" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>`);
// o altar de pedras, com o fogo e a fumaça que sobe
const altarG46 = (t, s = 1) => g(0, 0, s, `<ellipse cy="8" rx="190" ry="20" fill="#000" opacity=".16"/>${[[-108, -34, 78], [0, -30, 84], [108, -34, 78], [-62, -92, 72], [58, -94, 76], [0, -142, 118]].map(([x, y, r], i) => `<path d="M${x - r * 0.78} ${y + 38} Q${x - r} ${y - 6} ${x - r * 0.6} ${y - 30} Q${x} ${y - 46} ${x + r * 0.62} ${y - 28} Q${x + r} ${y} ${x + r * 0.76} ${y + 38}Z" fill="${["#a89a88", "#b9ab98", "#9c8e7c", "#b3a591", "#a59683", "#c4b7a4"][i]}"/>`).join("")}<path d="M-70 -176 L64 -190 M-62 -192 L70 -176" stroke="#6b4426" stroke-width="17" stroke-linecap="round"/>` + clarao(0, -230, 260, 0.7) + g(-32, -184, 1, chama(t, 1.2)) + g(32, -184, 1, chama(t + 1, 1.2)) + g(0, -184, 1, chama(t + 2, 1.8))) + fumacaG46(t, 0, -300 * s, s);
const fumacaG46 = (t, x, y, s = 1, n = 9) => vezes(n, (i) => { const u = (t * 0.16 + i / n) % 1; return `<circle cx="${n1(x + S(u * 5 + i * 0.4) * 46 * s * u)}" cy="${n1(y - 620 * u * s)}" r="${n1((22 + 70 * u) * s)}" fill="#fff6e2" opacity="${n1(S(PI * Math.min(1, u * 1.15)) * 3.4) / 10}"/>`; });
const tamargueiraG = (t, x, y, s) => g(x, y, s, `<path d="M-30 10 Q-6 -90 -30 -170 L-80 -250 L-58 -262 L-10 -200 L14 -290 H40 L26 -190 L82 -244 L98 -228 L36 -150 Q24 -60 40 10Z" fill="#7d6148"/>` + g(0, -280, 1, vezes(13, (i) => { const a = (i / 13) * 2 * PI; return `<ellipse cx="${n1(C(a) * 108)}" cy="${n1(S(a) * 62 - 20)}" rx="64" ry="44" fill="${i % 2 ? "#8fae86" : "#7a9c74"}"/>`; }) + `<ellipse cy="-24" rx="110" ry="62" fill="#9cba92"/>` + vezes(12, (i) => `<circle cx="${n1(-120 + sem(i) * 240)}" cy="${n1(-80 + sem(i + 4) * 110)}" r="8" fill="#f0c4cf"/>`), S(t * 1.3 + x) * 1.8));
// Bersabeia: o poço e a tamargueira de Abraão, no seco
const BER = comG((c, t, o) => canaaF(c, t, { tendas: [], ...o }) + cam(c, (o.arv === 0 ? "" : tamargueiraG(t, vG(150, -230), 1140, vG(1.05, 1.35))) + (o.poco === 0 ? "" : g(vG(...(o.px ?? [860, 1120])), 1184, vG(1, 1.15), pocoG46()))));
const NOITE_B = { h: 0.95, estr: 1, nuv: 0 };
// o acampamento de Gessen: tendas entre o verde e as palmeiras, com um fio de água
const riachoG = (t, y = 1196) => `<path d="M-1200 ${y} Q-300 ${y - 30} 540 ${y - 4} T2280 ${y - 20} V${y + 46} Q1300 ${y + 60} 540 ${y + 44} T-1200 ${y + 50}Z" fill="#5fb3d6"/>${vezes(16, (i) => `<path d="M${n1(-900 + (sem(i) * 2900 + t * 40) % 2900)} ${n1(y + 10 + sem(i + 3) * 24)} q26 -8 54 0" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>`)}`;
const GESS = comG((c, t, o) => canaaG(c, t, { seco: 0, ...o, longe: (o.longe ?? "") + (o.pir === 0 ? "" : piramideG(vG(700, 1130), 1010, 120) + piramideG(vG(820, 1300), 1010, 90)) }) + cam(c, (o.agua ? riachoG(t, o.agua) : "") + g(vG(70, -350), 1120, 1.15, palmeira(t, 1)) + g(vG(1020, 1420), 1112, 1.25, palmeira(t, 3))));
// o carro com gente dentro, atrás da borda; gente: [nome, x, escala, opções]
const dentroCarroG = (t, l) => l.map(([n, x, s, o]) => kG(n, x, -96, s, t, o)).join("");
const carroCheioG = (t, l, o = {}) => carrocaG(t, { anda: 1, ...o, atras: dentroCarroG(t, l) });
const jacoNoCarroG = [["jaco", -190, 0.86, { pose: "seguraG", cara: "feliz", olhar: 0.5 }], ["netaG43", -76, 0.92, { pose: "maos", cara: "riso", olhar: -0.4 }]];
// barquinho de papiro para os meninos de Zabulon
const barcoPapiroG = (t, k = 0, dentro = "") => g(0, S(t * 2 + k) * 6, 1, `${dentro}<path d="M-190 -96 Q-176 -20 -110 -6 H110 Q176 -20 190 -96 Q150 -60 96 -56 H-96 Q-150 -60 -190 -96Z" fill="#c9a55a"/><path d="M-176 -66 Q-150 -36 -100 -32 H100 Q150 -36 176 -66" stroke="#8f7034" stroke-width="8" fill="none"/>${[-90, -30, 30, 90].map((x) => `<path d="M${x} -56 V-8" stroke="#8f7034" stroke-width="7"/>`).join("")}`, S(t * 1.6 + k) * 3);
// pedra do luto, com um ramo de flor
const marcoG46 = (t, s = 1) => g(0, 0, s, `<ellipse cy="8" rx="110" ry="14" fill="#000" opacity=".15"/><path d="M-84 6 Q-96 -90 -50 -130 Q0 -156 48 -132 Q96 -90 84 6Z" fill="#b3a693"/><path d="M20 6 Q50 -70 22 -146 L48 -132 Q96 -90 84 6Z" fill="#000" opacity=".09"/>` + g(-70, 6, 0.8, brotoG(t, 1, "margarida", 1, 80)) + g(74, 8, 0.7, brotoG(t, 2, "margarida", 1, 80)));
const teiaG46 = (t, s = 1) => g(0, 0, s, `<path d="M-300 0 V-190 M300 0 V-190 M-300 -180 H300" stroke="#8a5a34" stroke-width="17" stroke-linecap="round"/><path d="M-290 -176 Q0 ${n1(-150 + S(t * 2) * 6)} 290 -176 V-46 Q0 ${n1(-16 + S(t * 2) * 8)} -290 -46Z" fill="#b5563f"/><path d="M-290 -132 Q0 ${n1(-106 + S(t * 2) * 6)} 290 -132 M-290 -88 Q0 ${n1(-60 + S(t * 2) * 7)} 290 -88" stroke="#f0c763" stroke-width="12" fill="none"/>`);
const maçaG46 = vezes(5, (i) => g(-60 + i * 30, -20 - (i % 2) * 16, 1, `<circle r="24" fill="${i % 2 ? "#d9663f" : "#c23b34"}"/><path d="M0 -22 q4 -14 12 -16" stroke="#5a3a1e" stroke-width="5" fill="none"/>`));
const fitaG46 = `<path d="M-22 -8 Q0 6 22 -8" stroke="#d9302e" stroke-width="15" fill="none"/><path d="M4 0 q-14 22 -24 26 M8 0 q12 20 20 24" stroke="#d9302e" stroke-width="8" fill="none" stroke-linecap="round"/>`;
Object.assign(POSES, {
  maoTestaG: (t) => ({ d: [104, -226 + S(t * 2) * 2], e: [-56, -84], frente: 1 }),
  abencoaG: (t) => ({ d: [92, -254 + S(t * 2) * 5], e: [-58, -92] }),
  ombro2G: (t) => ({ d: [98, -150 + S(t * 2) * 3], e: [-98, -150 + S(t * 2 + 1) * 3] }),
  tampaNarizG: (t) => ({ d: [14, -204 + S(t * 6) * 2], e: [-58, -92 + S(t * 5) * 4], frente: 1 }),
});
// a cama vista de frente: quem está sentado fica entre a cabeceira e a manta
const camaFrenteG = (quem, o = {}) => `<ellipse cy="158" rx="330" ry="22" fill="#000" opacity=".2"/><path d="M-270 40 V-250 Q-270 -300 0 -312 Q270 -300 270 -250 V40Z" fill="#9a6538"/><path d="M-236 40 V-232 Q-236 -268 0 -278 Q236 -268 236 -232 V40Z" fill="#b97f4a"/><path d="M-236 -190 H236" stroke="#e9b93f" stroke-width="9"/><path d="M-196 20 Q-226 -150 -150 -168 Q0 -196 150 -168 Q226 -150 196 20Z" fill="${o.travesseiro ?? "#f3ead4"}"/><path d="M-150 -168 Q0 -196 150 -168" stroke="#d9cbaa" stroke-width="7" fill="none"/>${quem}<path d="M-286 14 Q-150 -52 0 -46 Q150 -52 286 14 L292 126 H-292Z" fill="${o.manta ?? "#a5606c"}"/><path d="M-286 14 Q-150 -52 0 -46 Q150 -52 286 14 L287 40 Q150 -20 0 -16 Q-150 -20 -287 40Z" fill="#f3dcae"/><path d="M-290 84 H290" stroke="#e9b93f" stroke-width="8"/><path d="M-306 116 H306 V150 H-306Z" fill="#8a5a34"/>`;
// os montes de Canaã, ao longe
const montesG46 = `<path d="M-700 1010 Q-300 600 60 640 Q360 700 520 1010Z" fill="#a9c796"/><path d="M-60 640 Q300 690 520 1010 H200 Q160 780 -60 640Z" fill="#8fb27f"/><path d="M560 1010 Q760 640 1080 620 Q1500 680 1800 1010Z" fill="#b5cf9c"/><path d="M1080 620 Q1500 680 1800 1010 H1440 Q1360 760 1080 620Z" fill="#99b986"/>`;
// a tenda de Jacó em Gessen, mais clara
const TEG = comG((c, t, o) => dentroTendaG(c, t, { cor: "#c08d62", h: 0.44, fora: palmeira(t, 1).replace(/^/, `<g transform="translate(${vG(860, 1060)} 1010) scale(.7)">`) + "</g>", ...o }));
// José chega no carro; sai dele e corre
const carroJoseG = (t, x, y, s, o = {}, p = {}) => g(x, y, s, carroG(t, { ...o, gente: p.fora ? "" : noCarroG45(t, p) }));
const vezes5G46 = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const ovelhaViraG46 = (t) => viraG(ovelha(t, 1));
// o faraó sentado: só ele; o trono vem do fundo
const faraoG46 = (t, o = {}) => kG("farao", 0, 0, 1, t, o);
// irmãos em fila, escutando
const ouvemG46 = (t, l, o = {}) => vezes(l.length, (i) => kG(l[i], (o.x ?? 540) + (i - (l.length - 1) / 2) * (o.p ?? vG(215, 260)), (o.y ?? 1250) + (i % 2) * 16, o.s ?? 1.5, t, { dir: o.dir ?? -1, pose: ["peito", "maos", "ouve40G", "bracosCruzadosG", "seguraG", "duvidaG"][(i + (o.k ?? 0)) % 6], cara: o.cara ?? "sereno", olhar: 0.6, ...(o.f ? o.f(i) : {}) }));
const planos = [];
