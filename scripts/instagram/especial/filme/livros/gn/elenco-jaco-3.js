// inclui: elenco-jaco-2.js
// Gênesis 33 a 36: os filhos de Jacó já moços, Hemor e a gente de Siquém, a família de Esaú e os reis de Edom
const planosJ3 = (cap) => { let n = 0, antes = "", f = ""; return (v, t, d, o = {}) => { if (!f || /[.?!;]”?$/.test(antes)) f = `${v}.${++n}`; antes = t; return { f, ref: `Gn ${cap},${v}`, t, d, ...o }; }; };
const cachosJ3 = (a = "#17100a", b = "#2a1c12") => vezes(11, (i) => { const r = PI * (1.02 + i * 0.096); return `<circle cx="${n1(C(r) * 57)}" cy="${n1(-14 + S(r) * 55)}" r="${n1(15 + (i % 2) * 3)}" fill="${a}"/>`; }) + vezes(6, (i) => `<circle cx="${-40 + i * 16}" cy="${n1(-48 + Math.abs(i - 2.5) * 4)}" r="13" fill="${i % 2 ? b : a}"/>`);
const topeteJ3 = (cor = "#1c120b") => `<path d="M-60 -6 Q-70 -68 -10 -74 Q-4 -88 14 -84 Q10 -76 16 -74 Q68 -66 61 -4 Q54 -22 46 -32 Q26 -20 4 -30 Q-20 -40 -34 -26 Q-50 -20 -60 -6Z" fill="${cor}"/>`;
const temporasJ3 = (cor = "#a39a90") => `<path d="M-58 -20 Q-56 -50 -34 -60 M58 -20 Q56 -50 34 -60" stroke="${cor}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
const mocoJ3 = (n, k, cabelo, barba, o = {}, cabeca) => ({ tp: "homem", k, roupa: { tunica: FILHOS_J2[n][0], faixa: FILHOS_J2[n][1], pele: 1, cabelo, barba, ...o }, ...(cabeca ? { cabeca } : {}) });
Object.assign(QUEM_G, {
  jaco34: { ...QUEM_G.jaco, roupa: { ...QUEM_G.jaco.roupa, cabelo: "#3b332d" }, cabeca: temporasJ3() },
  jaco35: { ...QUEM_G.jaco, roupa: { ...QUEM_G.jaco.roupa, cabelo: "#9a9188" } },
  esau35: { ...QUEM_G.esau, roupa: { ...QUEM_G.esau.roupa, cabelo: "#a8613a" }, cabeca: temporasJ3("#c9b6a2") },
  lia35: { ...QUEM_G.lia, roupa: { ...QUEM_G.lia.roupa, cabelo: "#6b5f55" } },
  rubenA: mocoJ3("ruben", 1.3, "#2a1a0e", 1, { manto: "#1f4c33" }), simeaoA: mocoJ3("simeao", 2.7, "#17100a", 1, { manto: "#4c3466" }, cachosJ3()),
  leviA: mocoJ3("levi", 4.2, "#2e1d10", 1, { manto: "#d6c596", faixa: "#245562" }, fitaJ("#d6c596")), judaA: mocoJ3("juda", 6.4, "#130d08", 1, { manto: "#74371d" }),
  daA: mocoJ3("da", 7.9, "#241509", 0, { manto: "#5f642c", bagunca: 1 }), neftaliA: mocoJ3("neftali", 9.1, "#2a1a0e", 0, { manto: "#6b4a2e" }, fitaJ("#6b4a2e")),
  gadA: mocoJ3("gad", 10.6, "#1a110a", 0, { manto: "#414f5e", turbante: "#dfd3b4" }), aserA: mocoJ3("aser", 12.2, "#3a2413", 0, { manto: "#ecdcb4", faixa: "#3f7a62", bagunca: 1 }),
  issacarA: mocoJ3("issacar", 13.5, "#2e1d10", 0, { manto: "#d3b083", faixa: "#5f3038" }), zabulonA: mocoJ3("zabulon", 15.1, "#20140b", 0, { manto: "#e0c78c", faixa: "#2c4a75" }, cachosJ3("#20140b", "#33221a")),
  joseA: mocoJ3("jose", 3.1, "#17100a", 0, { manto: "#d9c294" }, topeteJ3()),
  dinaA: { tp: "mulher", k: 9.9, roupa: { tunica: "#c3d3ae", manto: "#a9bd92", faixa: "#e39a9a", pele: 1, cabelo: "#2a1a0c", veu: "#f3e3d2" } },
  benjamimM: { tp: "menino", k: 16.4, roupa: { tunica: "#f4df90", manto: "#f4df90", faixa: "#b58a3a", pele: 1, cabelo: "#17100a" } },
  hemor: { tp: "homem", k: 5.7, roupa: { tunica: "#8a5a6f", manto: "#c9a24a", faixa: "#e8cf8a", pele: 1, cabelo: "#8d857c", barba: 1, turbante: "#e6d2a0" } },
  siquem: { tp: "homem", k: 8.6, roupa: { tunica: "#5f7a86", manto: "#8a6a3a", faixa: "#e0bd6a", pele: 1, cabelo: "#2a1a10", barba: 0 } },
  heveu1: { tp: "homem", k: 2.4, roupa: { tunica: "#b08a5a", manto: "#6f5a3f", faixa: "#3f3020", pele: 1, cabelo: "#2a1a0c", barba: 1 } },
  heveu2: { tp: "homem", k: 4.9, roupa: { tunica: "#8f8a6a", manto: "#5f6a5a", faixa: "#c9a86a", pele: 3, cabelo: "#17100a", barba: 1, turbante: "#d9c49a" } },
  heveu3: { tp: "homem", k: 7.3, roupa: { tunica: "#a9745f", manto: "#6b4a44", faixa: "#d9b87a", pele: 1, cabelo: "#8a8278", barba: 1 } },
  heveu4: { tp: "homem", k: 9.8, roupa: { tunica: "#7a8a94", manto: "#4f5f6a", faixa: "#d9c49a", pele: 1, cabelo: "#3a2413", barba: 0, turbante: "#b98a5a" } },
  servaJ3: { tp: "mulher", k: 5.9, roupa: { tunica: "#cdb79a", manto: "#8f7f9a", faixa: "#5f4f3a", pele: 3, cabelo: "#2a1a0c", veu: "#e9dcc2" } },
  parteiraJ3: { tp: "idosa", k: 7.8, roupa: { tunica: "#c9b39a", manto: "#7f9080", faixa: "#5a6a5c", pele: 1, cabelo: "#d6d0c4", veu: "#ece4d2" } },
  deboraJ3: { tp: "idosa", k: 3.7, roupa: { tunica: "#b9c0a0", manto: "#8a7f9a", faixa: "#5f5670", pele: 1, cabelo: "#ece8df", veu: "#e6dcc8" } },
});
const FILHOS3 = { bala: ["daM", "neftaliM"], zelfa: ["gadM", "aserM"], lia: ["rubenM", "simeaoM", "leviM", "judaM", "issacarM", "zabulonM", "dinaM"], raquel: ["joseM"] };
const TAM3 = { rubenM: 1.06, simeaoM: 1, leviM: 0.96, judaM: 0.94, daM: 0.92, neftaliM: 0.88, gadM: 0.88, aserM: 0.84, issacarM: 0.8, zabulonM: 0.76, dinaM: 0.74, joseM: 0.7 };
const MOCOS3 = ["rubenA", "simeaoA", "leviA", "judaA", "daA", "neftaliA", "gadA", "aserA", "issacarA", "zabulonA"];
const sobra3 = (x, i, w) => x + (i % 2 ? 1 : -1) * Math.ceil((i + 1) / 2) * w;
// a mãe com os seus filhos em volta; o.lados lista as distâncias das crianças
const fam3 = (t, mae, x, y, s, o = {}) => quemG(mae, x, y, s, t, { pose: "maos", ...(o.mae ?? {}) }) + FILHOS3[mae].map((n, i) => quemG(n, x + (o.lados?.[i] ?? (i % 2 ? 1 : -1) * Math.ceil((i + 1) / 2) * 96) * s, y + 20 + (i % 2) * 14, s * TAM3[n] * 1.12, t, { pose: ["peito", "maos", "acena"][i % 3], olhar: i % 2 ? -0.4 : 0.4, ...(typeof o.filho === "function" ? o.filho(n, i) : o.filho ?? {}) })).join("");
// Jacó manca desde Fanuel: o corpo cede num dos passos e o cajado ampara
const mancoJ3 = (x, y, s, t, o = {}) => { const q = Math.max(0, S(t * 8.5 + 3.9)); return quemG(o.quem ?? "jaco", x, y + 9 * q * s, s, t, { anda: "anda", pose: "bastaoAndaG", mao: cajadoAbG, tomba: 2 + 7 * q, ...o }); };
const cajado3 = { pose: "bastaoG", mao: cajadoAbG };
// os dois irmãos abraçados: a fica à esquerda, na frente; b à direita, com o braço por cima das costas de a
POSES.cerca3G = (t) => ({ d: [146, -124 + S(t * 1.6) * 2], e: [66, -84 + S(t * 1.6) * 2], frente: 1 });
POSES.recebe3G = (t) => ({ d: [70, -112 + S(t * 1.6) * 2], e: [22, -96 + S(t * 1.6) * 2], frente: 1 });
const abraco3 = (t, a, b, x, y, s, oa = {}, ob = {}) => { const f = S(t * 1.6) * 1.2, my = y - 116 * s + S(t * 2) * 2 * s, mx = x - 112 * s; return quemG(b, x + 60 * s, y - 8, s, t, { dir: -1, pose: "recebe3G", cara: "reza", inclina: -5 + f, ...ob }) + quemG(a, x - 58 * s, y, s, t, { pose: "cerca3G", cara: "reza", inclina: 6 + f, ...oa }) + `<path d="M${n1(mx - 12 * s)} ${n1(my - 13 * s)} q${n1(22 * s)} ${n1(-8 * s)} ${n1(38 * s)} ${n1(4 * s)} q${n1(6 * s)} ${n1(12 * s)} ${n1(-4 * s)} ${n1(22 * s)} q${n1(-18 * s)} ${n1(8 * s)} ${n1(-34 * s)} ${n1(-2 * s)}Z" fill="${PELE[1]}"/><path d="M${n1(mx + 4 * s)} ${n1(my - 6 * s)} h${n1(20 * s)} M${n1(mx + 4 * s)} ${n1(my + 3 * s)} h${n1(20 * s)}" stroke="#8a5a38" stroke-width="${n1(2.6 * s)}" stroke-linecap="round" opacity=".6"/>`; };
const prostrado3 = (quem, t, s, u = 1, o = {}) => { const R = QUEM_G[quem].roupa, r = S(t * 2) * 1.5; return g(0, 0, s, `<clipPath id="cabP3"><path d="M-110 -330 H110 V-190 Q74 -128 40 -108 Q0 -92 -40 -108 Q-74 -128 -110 -190Z"/></clipPath><ellipse cx="30" cy="6" rx="236" ry="18" fill="#000" opacity=".17"/><path d="M40 -44 Q140 -14 222 -12" stroke="${R.tunica}" stroke-width="42" fill="none" stroke-linecap="round"/><ellipse cx="248" cy="-10" rx="21" ry="16" fill="${PELE[1]}"/><g transform="translate(0 ${n1(-r)})"><path d="M-164 8 Q-184 -112 -92 -146 Q6 -170 86 -106 Q112 -76 100 8Z" fill="${R.tunica}"/><path d="M-164 8 Q-184 -112 -92 -146 Q-46 -160 2 -152 Q-46 -76 -14 8Z" fill="${R.manto}"/><path d="M-34 -154 Q-68 -74 -44 8" stroke="${R.faixa}" stroke-width="14" fill="none"/></g><g transform="translate(${n1(lerp(124, 132, u))} ${n1(lerp(-112, -80, u) - r)}) rotate(${n1(lerp(44, 78, u))}) translate(0 218)"><g clip-path="url(#cabP3)">${quemG(quem, 0, 0, 1, t, { pose: "solto17G", cara: "reza", olhar: 0, cima: 0, ...o })}</g></g>`); };
// os homens de Esaú, em fileiras; tc troca a ordem das roupas
const tropa3 = (t, x0, x1, y, n, s, o = {}) => vezes(n, (i) => quemG(`homemEsau${1 + (i * 2 + (o.tc ?? 0)) % 3}`, lerp(x0, x1, (i + 0.5) / n) + (sem(i + 3) - 0.5) * 30, y + (i % 2) * 22, s * (0.94 + sem(i) * 0.12), t, { k: i * 1.7, cara: "sereno", ...o }));
// a poeira de muita gente andando
const poeira3 = (t, x0, x1, y, r = 90, o = 0.5) => vezes(14, (i) => { const u = (t * 0.3 + sem(i)) % 1; return `<circle cx="${n1(lerp(x0, x1, sem(i + 4)) + 50 * u)}" cy="${n1(y - 90 * u - sem(i + 2) * 40)}" r="${n1(r * (0.5 + 0.8 * u))}" fill="#f0dcb0" opacity="${(o * S(PI * u)).toFixed(2)}"/>`; });
// o vale de Siquém entre os dois montes
const montes3 = `<path d="M-900 1010 Q-420 560 20 640 Q340 700 520 1010Z" fill="#a9c797"/><path d="M-60 640 Q300 690 520 1010 H200 Q150 780 -60 640Z" fill="#8fb27f"/><path d="M560 1010 Q760 640 1100 610 Q1560 660 1960 1010Z" fill="#b5cf9d"/><path d="M1100 610 Q1560 660 1960 1010 H1500 Q1380 750 1100 610Z" fill="#99b987"/>`;
// a cidade de Siquém, vista de longe
const siquemLonge3 = (x, y, s, o = {}) => cidadeG(x, y, s, { k: 4, muro: "#d9bd90", torre: "#c5a578", ...o });
const succa3 = (x, y, s, t, u = 1) => u <= 0.01 ? "" : g(x, y, [s, s * u], `<ellipse cy="6" rx="170" ry="16" fill="#000" opacity=".15"/><path d="M-64 4 V-190 H64 V4Z" fill="#5f4530"/><path d="M-130 4 V-190 M130 4 V-190 M-60 4 V-196 M60 4 V-196" stroke="#8a6238" stroke-width="15" stroke-linecap="round"/><path d="M-130 4 V-186 H-60 V4Z M60 4 V-186 H130 V4Z" fill="#d9b878"/><path d="M-160 -186 H160" stroke="#a5764a" stroke-width="17" stroke-linecap="round"/>${vezes(19, (i) => `<path d="M${-162 + i * 18} -184 Q${n1(-176 + i * 19 + S(t * 1.6 + i) * 5)} -226 ${n1(-150 + i * 17)} ${n1(-250 + (i % 3) * 14)} Q${-138 + i * 17} -216 ${-144 + i * 18} -184Z" fill="${["#7fa653", "#97bd66", "#6a9248"][i % 3]}"/>`)}${vezes(12, (i) => `<path d="M${-150 + i * 27} -180 q${n1(S(t * 1.8 + i) * 5)} 18 -3 ${30 + (i % 3) * 12}" stroke="${i % 2 ? "#6a9248" : "#8fb45c"}" stroke-width="9" fill="none" stroke-linecap="round"/>`)}`);
const flores3 = (x, y, s = 1, n = 5) => vezes(n, (i) => g(x + (i - (n - 1) / 2) * 34 * s, y - (i % 2) * 14 * s, s * 0.9, flor23(0, -14, i) + `<path d="M0 -6 q-4 12 0 22" stroke="#6f9150" stroke-width="5" fill="none"/>`));
const texto3 = (txt, x, y, tam, cor = "#fff") => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="middle" font-family="Literata" font-weight="700" font-size="${tam}" fill="${cor}" stroke="#2a1608" stroke-width="${n1(tam * 0.1)}" stroke-linejoin="round" paint-order="stroke">${txt}</text>`;
