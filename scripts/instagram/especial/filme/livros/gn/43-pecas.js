// inclui: 42-pecas.js
// Gênesis 43: Judá responde por Benjamim; a casa de José, os presentes, os pés lavados e o banquete
const V43 = planosG(43);
const f43 = (v, t, d, o = {}) => V43(v, "", t, d, o);

// ---- a cena em uma linha: fundo, câmera e uma lista de gente [nome, x, y, escala, opções] ou de desenho; [a, b] = em pé, deitado ----
const parG = (v) => (Array.isArray(v) ? vG(v[0], v[1]) : v);
const poeG = (t, l) => (typeof l === "string" ? l : l.map((i) => (typeof i === "string" ? i : kG(i[0], parG(i[1]), parG(i[2]), parG(i[3]), t, i[4] ?? {}))).join(""));
const cenaG = (fundo, z, gente, o = {}) => cenaKG(fundo, z.map(parG), (t, d) => poeG(t, gente(t, d)), o);
const fazG = (fx) => (v, txt, fundo, z, gente, cena = {}, o = {}) => fx(v, txt, cenaG(fundo, z, gente, cena), o);
const comG = (fundo) => (o = {}) => (c, t, p) => fundo(c, t, { ...p, ...(typeof o === "function" ? o(t) : o) });
const CAN = comG(canaaF), GOV = comG(govG), PAT = comG(patioEgG), EGI = comG(egitoG), RUA = comG(ruaEgG), DUN = comG(dunasG), CEL = comG(celeirosG), TEN = comG(dentroTendaG), PRI = comG(prisaoG), HOS = comG(hospedariaG);
const SECA = comG(secaG);
const LEMBRA = (t) => lembraG39(t);
const vento = (s = 0.4) => [[s, "vento"]], passos2 = [[0.2, "passos"], [0.9, "passos"]];
// Judá, já grisalho, no lugar do moço; os onze, com Benjamim já rapaz
const NOVE_43 = ["ruben", "levi", "judaVelho", "da", "neftali", "gad", "aser", "issacar", "zabulon"];
const DEZ_43 = [...NOVE_43.slice(0, 3), "benjamimRapaz", ...NOVE_43.slice(3)];
const ONZE_43 = ["ruben", "benjamimRapaz", "judaVelho", "simeao", "levi", "da", "neftali", "gad", "aser", "issacar", "zabulon"];
const maeRoupa = { tunica: "#d9a06a", manto: "#6f7f4a", veu: "#e6c98f", faixa: "#54602c", pele: 1, cabelo: "#2a1a0c" };
GENTE_JG.maeG43 = { tipo: "mulher", k: 81.3, roupa: maeRoupa };
GENTE_JG.netaG43 = { tipo: "menina", k: 82.6, roupa: { tunica: "#e39a7a", manto: "#e39a7a", faixa: "#8a4f3a", pele: 1, cabelo: "#17100a" } };
GENTE_JG.joseSemFaixa = { ...GENTE_JG.joseGovernador, cabeca: () => topeteG() };
GENTE_JG.servaG43 = { tipo: "mulher", k: 84.1, roupa: { ...linhoG("#c9703f", "#8fb89a"), veu: 0, longo: 1, pele: 2, cabelo: "#17110c" }, cabeca: () => perucaG({ l: 26, faixa: "#8fb89a" }) };

// ---- o abraço: b por trás, a por cima, a mão de b nas costas de a ----
const abracaG = (t, a, b, x, y, s, oa = {}, ob = {}) => kG(b, x + 52 * s, y - 6, s, t, { dir: -1, pose: "abracoG", cara: "reza", inclina: -7, ...ob }) + kG(a, x - 50 * s, y, s, t, { pose: "abracoG", cara: "reza", inclina: 7, ...oa }) + `<circle cx="${n1(x - 104 * s)}" cy="${n1(y - 122 * s + S(t * 2) * 2)}" r="${n1(14 * s)}" fill="${PELE[GENTE_JG[b].roupa.pele]}"/>`;

// ---- presentes da terra: resina, mel, estoraque, mirra, terebinto e amêndoas ----
const tigelaG = (cor, dentro = "", b = "#fff") => `<ellipse cy="8" rx="52" ry="9" fill="#000" opacity=".15"/>${dentro}<path d="M-66 -46 H66 Q58 6 0 10 Q-58 6 -66 -46Z" fill="${cor}"/><path d="M20 8 Q56 -4 66 -46 H44 Q40 -8 20 8Z" fill="#000" opacity=".1"/><path d="M-60 -30 Q0 -16 60 -30" stroke="${b}" stroke-opacity=".5" stroke-width="7" fill="none"/>`;
const grumosG = (cs, n = 9, r = 15) => `<ellipse cy="-46" rx="60" ry="12" fill="${cs[1]}"/>` + vezes(n, (i) => { const f = i < 5 ? 0 : 1, x = f ? -34 + (i - 5) * 23 : -46 + i * 23, y = -56 - f * 20; return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n1(r * 0.86)}" fill="${cs[i % cs.length]}"/><circle cx="${x - 4}" cy="${y - 5}" r="${n1(r * 0.26)}" fill="#fff" opacity=".6"/>`; });
const amendoasG = `<ellipse cy="-46" rx="60" ry="12" fill="#a8703a"/>` + vezes(12, (i) => { const f = i < 6 ? 0 : i < 10 ? 1 : 2, x = f === 0 ? -48 + i * 19 : f === 1 ? -30 + (i - 6) * 20 : -10 + (i - 10) * 20; return `<path transform="translate(${x} ${-54 - f * 17}) rotate(${(i * 53) % 120 - 60})" d="M0 -15 Q12 0 0 15 Q-12 0 0 -15Z" fill="${i % 2 ? "#c98a4e" : "#b5753c"}"/>`; });
const favoG = `<g fill="#f2b93a" stroke="#c9862a" stroke-width="4">${[[0, 0], [26, 0], [52, 0], [13, 22], [39, 22], [26, 44]].map(([x, y]) => `<path d="M${x} ${y - 15} l13 7.500 v15 l-13 7.500 l-13 -7.500 v-15Z"/>`).join("")}</g>`;
const presenteG43 = (i, t = 0) => [
  () => tigelaG("#8f6a9a", grumosG(["#f0a93a", "#d98a24", "#f7c65a"])),
  () => jarroG(1, "#d9a24a", "#8a4f2a") + `<path d="M-22 -132 Q0 -120 22 -132 L24 -108 Q28 -84 18 -80 Q10 -84 8 -106 Q0 -100 -6 -104 Q-8 -70 -16 -70 Q-26 -74 -24 -108Z" fill="#f7b92e"/>` + g(44, -40, 0.72, favoG),
  () => tigelaG("#5f8f7a", grumosG(["#e6c79a", "#c99a68", "#f3dcb4"], 9, 14)) ,
  () => tigelaG("#b5703f", grumosG(["#7a3a2a", "#94503a", "#5f2a20"])),
  () => tigelaG("#4f7f9a", grumosG(["#7fae5a", "#c95f52", "#5f9a6a", "#a8c46a"], 9, 11)),
  () => tigelaG("#c98a55", amendoasG),
][i % 6]();
const ramoAmendoaG = (t, s = 1) => g(0, 0, s, `<path d="M0 10 Q-20 -90 30 -170 M-6 -70 Q-60 -110 -84 -160 M14 -120 Q60 -140 92 -190" stroke="#7a5236" stroke-width="13" fill="none" stroke-linecap="round"/>` + [[-84, -160], [-50, -122], [30, -172], [92, -190], [60, -150], [4, -104], [-16, -40]].map(([x, y], i) => g(x, y, 1, vezes(5, (j) => `<ellipse cy="-13" rx="9" ry="14" fill="${i % 2 ? "#fbe3ea" : "#fff5f4"}" transform="rotate(${j * 72})"/>`) + `<circle r="6" fill="#e58aa0"/>`, S(t * 2 + i) * 8)).join(""));

// ---- a casa de José por fora ----
const casaGovG = (t, x, y, s, o = {}) => g(x, y, s, `<path d="M-520 10 L-500 -300 H500 L520 10Z" fill="#f3dfb6"/><path d="M-270 10 V-430 H270 V10Z" fill="#ecd0a0"/><path d="M120 10 V-430 H270 V-300 H500 L520 10Z" fill="#000" opacity=".07"/><rect x="-526" y="-330" width="260" height="38" rx="6" fill="#d9b272"/><rect x="266" y="-330" width="260" height="38" rx="6" fill="#d9b272"/><rect x="-292" y="-468" width="584" height="44" rx="6" fill="#d9b272"/><path d="M-270 -404 H270 M-500 -272 H-270 M270 -272 H500" stroke="#2f8f8a" stroke-width="18"/><path d="M-270 -382 H270 M-500 -250 H-270 M270 -250 H500" stroke="#e9b93f" stroke-width="9"/>${[-430, -350, 350, 430].map((q) => `<rect x="${q - 24}" y="-206" width="48" height="66" rx="5" fill="${o.luz ? "#ffd27a" : "#5a3f30"}"/>`).join("")}<path d="M-96 10 V-250 H96 V10Z" fill="${o.aberta === 0 ? "#6b4530" : "#ffe6ab"}"/>${o.aberta === 0 ? `<path d="M0 10 V-246" stroke="#4a2f20" stroke-width="7"/>` : clarao(0, -120, 240, 0.8)}<path d="M-120 -250 H120" stroke="#2f8f8a" stroke-width="22"/><path d="M-120 -270 H120" stroke="#e9b93f" stroke-width="11"/><path d="M-150 12 H150 V30 H-150Z M-190 30 H190 V50 H-190Z" fill="#e2c890"/>`) + g(x, y, s, colunaG(-170, 10, 350, { l: 24 }) + colunaG(170, 10, 350, { l: 24 }) + g(-600, 20, 1.15, palmeira(t, 1)) + g(610, 20, 1.1, palmeira(t, 3)));
const casaFrenteG = (c, t, o = {}) => ruaEgG(c, t, { toldos: 0, ...o, meio: "", frente: casaGovG(t, o.cx ?? 540, 1150, o.cs ?? vG(1.05, 1.25), o) + (o.frente ?? "") });
const FOR = comG(casaFrenteG);

// ---- por dentro: a entrada com as cortinas, o quarto e o salão do banquete ----
const cortinaG = (t, x, u, o = {}) => { const h = o.h ?? 620, w = o.w ?? 150, y = o.y ?? 1140, cor = o.cor ?? "#f3e6cc", a = w * (1 - 0.72 * u); return `<path d="M${x - w - 30} ${y - h} H${x + w + 30}" stroke="#8a5a34" stroke-width="18" stroke-linecap="round"/><path d="M${x - w} ${y - h} H${x + w} V${y} H${x - w}Z" fill="${o.dentro ?? "#8f6240"}"/>${o.luz ? clarao(x, y - h * 0.5, w * 2.2, o.luz) : ""}` + [-1, 1].map((l) => { const q = (p) => n1(x + l * (w - p)), b = S(t * 3 + l) * 8 * (0.3 + u); return `<path d="M${q(0)} ${y - h} L${q(a)} ${y - h} Q${n1(+q(a) + b)} ${n1(y - h * 0.5)} ${n1(+q(a * (1 - 0.3 * u)) + b)} ${y} L${q(0)} ${y}Z" fill="${cor}"/>` + vezes(3, (i) => `<path d="M${q(a * (0.25 + i * 0.25))} ${y - h + 8} Q${n1(+q(a * (0.25 + i * 0.25)) + b * 0.6)} ${n1(y - h * 0.5)} ${q(a * (0.22 + i * 0.22))} ${y}" stroke="#000" stroke-opacity=".08" stroke-width="7" fill="none"/>`); }).join(""); };
const quartoJoseG = (c, t, o = {}) => salaEgG(c, t, { h: 0.5, parede: "#9db8b4", chao: "#a9805a", friso: 250, ...o, janelas: [vG(790, 920)], atras: g(vG(230, 60), 1136, 1, `<path d="M-190 0 V-74 H190 V0" fill="#b5803f"/><path d="M-196 -70 Q0 -108 196 -70 V-36 H-196Z" fill="#fbf3e0"/><path d="M-196 -92 Q-150 -128 -96 -84" fill="#e9d3a8"/>`) + (o.atras ?? "") }) + cam(c, feixe(vG(790, 920), 560, vG(520, 600), 1290, 90, 340, 0.75) + clarao(vG(560, 640), 1040, 480, 0.4)) + poG(t, 14, { x: vG(640, 740), w: 520 });
const QUA = comG(quartoJoseG);
const flamulaG = (t, x, y, cor, k = 0) => `<path d="M${x - 44} ${y} H${x + 44} L${n1(x + 36 + S(t * 2 + k) * 7)} ${y + 200} L${n1(x + S(t * 2 + k) * 9)} ${y + 160} L${n1(x - 36 + S(t * 2 + k) * 7)} ${y + 200}Z" fill="${cor}"/><path d="M${x - 40} ${y + 24} H${x + 40}" stroke="#f6cf6a" stroke-width="10"/>`;
const salaoG = (c, t, o = {}) => salaEgG(c, t, { h: 0.5, parede: "#d2856a", chao: "#9c5f44", friso: 240, ...o, atras: (o.festa === 0 ? "" : guirlandaG(vG(330, 330), 9, 1) + [-330, -40, 1120, 1410].map((x, i) => flamulaG(t, x, 420, i % 2 ? "#2f8f8a" : "#6f5a9a", i)).join("")) + (o.atras ?? "") });
const SAL = comG(salaoG);

// a sala que se abre para o jardim
const JAR = comG((c, t, o) => patioEgG(c, t, { h: 0.55, tanque: 0, ...o }) + cam(c, guirlandaG(vG(400, 420), 9, 1)));

// ---- a mesa posta, os pratos e as porções ----
const mesaPostaG = (x, y, w, dentro = "", o = {}) => g(x, y, 1, `<ellipse cy="10" rx="${w + 30}" ry="20" fill="#000" opacity=".2"/><path d="M${-w} -100 H${w} L${w - 8} 8 H${-w + 8}Z" fill="${o.pano ?? "#f7ecd0"}"/><path d="M${-w} -76 H${w}" stroke="${o.cor ?? "#2f8f8a"}" stroke-width="13"/><path d="M${-w} -58 H${w}" stroke="#e9b93f" stroke-width="6"/><rect x="${-w - 18}" y="-126" width="${2 * w + 36}" height="32" rx="12" fill="#9a6538"/>${dentro}`);
const pratoG43 = (i = 0) => `<ellipse rx="62" ry="15" fill="#b5763f"/><ellipse cy="-5" rx="52" ry="10" fill="#e9c48a"/>` + g(-20, -24, 0.7, massaG(i)) + g(22, -20, 0.62, massaG(i + 2)) + `<circle cx="2" cy="-40" r="12" fill="#8f4a78"/><circle cx="-10" cy="-48" r="10" fill="#7a3f96"/><circle cx="14" cy="-50" r="10" fill="#a85a8a"/>`;
const cincoG = (t, u = 5) => vezes(5, (i) => { const q = pop(u, i * 0.5, 0.8); return q <= 0 ? "" : g([-96, 96, -50, 52, 0][i], [0, 0, -78, -78, -158][i] - (1 - Math.min(1, q)) * 60, 0.98 * Math.min(1.05, q), pratoG43(i)); });
const bandejaG = (d = "") => `${d}<path d="M-96 -8 H96 L76 14 H-76Z" fill="#c98a3a"/><path d="M-100 -8 H100" stroke="#f0c763" stroke-width="10" stroke-linecap="round"/>`;
const cheiroG = (t, x, y, n = 4) => vezes(n, (i) => { const u = (t * 0.45 + i / n) % 1; return `<path d="M${n1(x + (i - n / 2) * 26)} ${n1(y - 190 * u)} q18 -22 0 -44 q-18 -22 0 -44" stroke="#fff3d8" stroke-width="8" fill="none" stroke-linecap="round" opacity="${n1(S(PI * u) * 7) / 10}"/>`; });
const taca43 = (s = 1) => tacaG(s, 1).replace(/#e9bd4a/g, "#d9ab6a").replace(/#c8942a/g, "#a87a3f").replace(/#ffdf7e/g, "#f0cf96");

// ---- água, feno, sacos vazios, balança ----
const baciaG = (t, o = {}) => `<ellipse cy="10" rx="120" ry="16" fill="#000" opacity=".16"/><path d="M-116 -50 Q-104 8 0 14 Q104 8 116 -50Z" fill="${o.cor ?? "#c98a55"}"/><path d="M-108 -34 Q0 -8 108 -34" stroke="#2f8f8a" stroke-width="10" fill="none"/><ellipse cy="-50" rx="116" ry="25" fill="#e2ab74"/><ellipse cy="-49" rx="102" ry="19" fill="#6fc0dc"/>${vezes(3, (i) => { const u = (t * 0.8 + i / 3) % 1; return `<ellipse cy="-49" rx="${n1(96 * u)}" ry="${n1(18 * u)}" fill="none" stroke="#fff" stroke-width="5" opacity="${n1((1 - u) * 8) / 10}"/>`; })}`;
const fioAguaG = (t, x0, y0, x1, y1) => `<path d="M${x0} ${y0} Q${n1(x1 + S(t * 9) * 3)} ${n1(lerp(y0, y1, 0.3))} ${x1} ${y1}" stroke="#8fd4ea" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M${x0 + 2} ${y0} Q${n1(x1 + 3)} ${n1(lerp(y0, y1, 0.3))} ${x1 + 3} ${y1}" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none"/>${vezes(5, (i) => `<circle cx="${n1(x1 + S(i * 2.4) * 40)}" cy="${n1(y1 - Math.abs(S(t * 8 + i * 2)) * 34)}" r="6" fill="#cfeefa"/>`)}`;
const fenoG = (t) => `<ellipse cy="6" rx="130" ry="14" fill="#000" opacity=".14"/><path d="M-120 6 Q-100 -70 -30 -92 Q50 -100 104 -40 Q128 -10 122 6Z" fill="#d9b04e"/>${vezes(20, (i) => `<path d="M${n1(-104 + i * 11)} ${n1(-8 - S((i / 20) * PI) * 62)} l${n1(-24 + sem(i) * 50)} ${n1(-20 - sem(i + 3) * 22)}" stroke="${i % 2 ? "#f0d07a" : "#b98f3a"}" stroke-width="6" stroke-linecap="round"/>`)}`;
const sacoVazioG = (cor = "#d6b98a", r = 0) => `<g transform="rotate(${r})"><path d="M-84 4 Q-96 -26 -40 -34 Q10 -48 60 -30 Q104 -22 88 4 Q0 18 -84 4Z" fill="${cor}"/><path d="M-60 -10 Q-20 -26 10 -8 M20 -20 Q50 -22 70 -8" stroke="#000" stroke-opacity=".14" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-84 4 Q-70 -14 -58 6" stroke="#8f5a34" stroke-width="8" fill="none"/></g>`;
const balancaG43 = (t, u = 1) => { const r = S(t * 3) * 12 * (1 - u); return `<path d="M0 6 V-330 M-70 6 H70" stroke="#8a5a2a" stroke-width="18" stroke-linecap="round"/><g transform="translate(0 -320) rotate(${n1(r)})"><path d="M-190 0 H190" stroke="#c98a3a" stroke-width="15" stroke-linecap="round"/>${[-1, 1].map((l) => `<g transform="translate(${l * 180} 0) rotate(${n1(-r)})"><path d="M0 0 L-56 130 M0 0 L56 130" stroke="#8a5a2a" stroke-width="5"/><path d="M-72 130 H72 Q50 168 0 170 Q-50 168 -72 130Z" fill="#c98a3a"/>${g(0, 96, 0.86, pratinhasG())}</g>`).join("")}</g><circle cy="-322" r="15" fill="#e9b93f"/>`; };
// cavalete de madeira, cama de feno e mais bichos do curral
const cercaG = (x0, x1, y) => vezes(Math.round((x1 - x0) / 120) + 1, (i) => `<path d="M${x0 + i * 120} ${y + 8} V${y - 130}" stroke="#8a5a34" stroke-width="18" stroke-linecap="round"/>`) + `<path d="M${x0 - 40} ${y - 100} H${x1 + 40} M${x0 - 40} ${y - 46} H${x1 + 40}" stroke="#a8744a" stroke-width="15" stroke-linecap="round"/>`;
const pegadasG = (n, x0, y0, x1, y1, u = 1) => vezes(n, (i) => { const q = i / n; return q > u ? "" : `<ellipse cx="${n1(lerp(x0, x1, q) + S(q * 7) * 40)}" cy="${n1(lerp(y0, y1, q) + (i % 2) * 14)}" rx="${n1(lerp(15, 6, q))}" ry="${n1(lerp(8, 3, q))}" fill="#a87a46" opacity=".7"/>`; });
// sombras compridas na parede: o que eles imaginam
const naParedeG = (svg, o = 0.42) => op(o, sombraG(svg, "#5a3324"));
const assustadoG = (x, y, s, t, k = 0) => g(x, y, s, jumentoTrigoG(t * 1.6, { vazio: 1, k }) + `<circle cx="104" cy="-176" r="0" fill="#fff"/>`);
Object.assign(POSES, {
  maoOmbroG: (t) => ({ d: [94, -132 + S(t * 2) * 3], e: [-60, -80] }),
  despenteiaG: (t) => ({ d: [48, -276 + S(t * 6) * 4], e: [-58, -84] }),
  lavaG43: (t) => ({ d: [30 + S(t * 9) * 5, -206 + S(t * 11) * 6], e: [-30 - S(t * 9) * 5, -206 + S(t * 11 + 1) * 6], frente: 1 }),
  brindaG: (t) => ({ d: [96, -236 + S(t * 3) * 7], e: [-58, -92] }),
  dedosG: (t) => ({ d: [66, -190 + S(t * 7) * 6], e: [40, -170], frente: 1 }),
});
const vezesA = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const ovelhaP = (t) => g(vG(180, 120), 1246, 1.05, ovelha(t, 1));
const planos = [];
