// inclui: elenco-11.js
// Êxodo 31, 35 e 36 (serve também para 37 a 40): Beseleel e Ooliab, o sopro de luz que enche as mãos, as ofertas do povo e a obra que cresce. Nome de peça termina em Ex12

// ---- Beseleel, da tribo de Judá (ouro, madeira e pedra), e Ooliab, da tribo de Dã (fio, tear e bordado) ----
const crescidoEx12 = (c) => (t) => g(0, 70, 0.76, c);
const lascaEx12 = `<g transform="translate(57 2) rotate(-68)"><rect x="-6" y="-5" width="50" height="10" rx="4" fill="#e0b070"/><rect x="34" y="-5" width="12" height="10" rx="3" fill="#8f3f2c"/></g>`;
const avTecEx12 = () => `<path d="M-34 -122 H34 L46 -22 Q0 -10 -46 -22Z" fill="#efe0bd"/><path d="M-22 -122 L-16 -160 M22 -122 L16 -160" stroke="#efe0bd" stroke-width="9"/>${[[J10, -50], [P10, -40], [E10, -30]].map(([c, y]) => `<path d="M-43 ${y} Q0 ${y + 10} 43 ${y}" stroke="${c}" stroke-width="7" fill="none"/>`).join("")}<path d="M-20 -92 H20" stroke="#b79f6e" stroke-width="5"/>${[[J10, -14], [E10, 0], [P10, 14]].map(([c, x]) => `<path d="M${x} -92 v18" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`).join("")}`;
const fitaTecEx12 = `<path d="M-61 -24 Q0 -58 61 -24" stroke="#f0dcae" stroke-width="17" fill="none"/>${vezes(7, (i) => { const x = -48 + i * 16; return `<circle cx="${x}" cy="${n1(-41 + x * x * 0.0062)}" r="4.6" fill="${[J10, E10, P10][i % 3]}"/>`; })}`;
Object.assign(GENTE_JG, {
  beseleelEx12: { tipo: "homem", k: 263.9, roupa: { tunica: "#e2a23a", manto: "#9c4b34", faixa: "#4a2416", pele: 1, cabelo: "#20130b", barba: 1 }, cabeca: () => cacheadoEx("#20130b", "#3b2517") + lascaEx12, tronco: aventalEx10("#8a5a36", "#5f3d26") },
  ooliabEx12: { tipo: "homem", k: 266.3, roupa: { tunica: "#74a89c", manto: "#3f6f68", faixa: "#b8442f", pele: 3, cabelo: "#17100a", barba: 0 }, cabeca: () => fitaTecEx12, tronco: avTecEx12 },
  uriEx12: { tipo: "homem", k: 269.1, roupa: { tunica: "#c98f52", manto: "#7d443a", faixa: "#4a2820", pele: 1, cabelo: "#7a6a5a", barba: 1 } },
  aquisamecEx12: { tipo: "idoso", k: 271.7, roupa: { tunica: "#9db08a", manto: "#5b7160", faixa: "#8a4a34", pele: 3, cabelo: "#e9e4da" } },
  beseleelMeninoEx12: { tipo: "menino", k: 263.2, roupa: { tunica: "#e2a23a", manto: "#e2a23a", faixa: "#9c4b34", pele: 1, cabelo: "#20130b" }, cabeca: crescidoEx12(cacheadoEx("#20130b", "#3b2517")) },
  // os aprendizes, que estão em todo canto da obra
  aprendizEx12: { tipo: "menina", k: 273.8, roupa: { tunica: "#d9825a", manto: "#d9825a", faixa: "#7a3f5a", pele: 2, cabelo: "#22150c" } },
  // o velho que ainda serra direito e a mulher do turbante de lã
  serradorEx12: { tipo: "idoso", k: 275.4, roupa: { tunica: "#b7a58c", manto: "#7a6552", faixa: "#4a3a2c", pele: 2, cabelo: "#ece6da" }, tronco: aventalEx10("#7d5a3e", "#59402c") },
  cabreiraEx12: { tipo: "mulher", k: 277.6, roupa: { tunica: "#b8805a", manto: "#6f4a38", veu: "#8fa07a", faixa: "#4a2e22", pele: 2, cabelo: "#20140c" } },
});
const BE12 = "beseleelEx12", OO12 = "ooliabEx12";
Object.assign(POSES, {
  cheiasEx12: (t) => ({ d: [66, -146 + S(t * 2) * 3], e: [-66, -146 + S(t * 2) * 3], frente: 1 }),
  puxaBaixoEx12: (t) => ({ d: [72, -232 + S(t * 4) * 26], e: [44, -196 + S(t * 4) * 26], frente: 1 }),
  seguraAltoEx12: (t) => ({ d: [92, -262 + S(t * 3) * 3], e: [66, -214 + S(t * 3) * 3], frente: 1 }),
  queixoEx12: (t) => ({ d: [28, -186 + S(t * 2) * 3], e: [-24, -104], frente: 1 }),
  espreguica12: (t) => ({ d: [lerp(60, 110, cl(t / 1.2)), lerp(-140, -290, cl(t / 1.2)) + S(t * 3) * 4], e: [-lerp(60, 110, cl(t / 1.2)), lerp(-140, -290, cl(t / 1.2)) + S(t * 3 + 1) * 4] }),
  olhaLongeEx12: (t) => ({ d: [40, -262 + S(t * 2) * 2], e: [-46, -84], frente: 1 }),
  enxugaEx12: (t) => ({ d: [34 + S(t * 4) * 20, -268], e: [-46, -84], frente: 1 }),
  abracaEx12: (t) => ({ d: [118, -150 + S(t * 3) * 3], e: [96, -96 + S(t * 3) * 3], frente: 1 }),
  bebeEx12: (t) => ({ d: [96, -164 + S(t * 2) * 3], e: [22, -170], frente: 1 }),
  exageroEx12: (t) => ({ d: [128 + S(t * 5) * 12, -214 + S(t * 5) * 10], e: [-128 - S(t * 5) * 12, -214 + S(t * 5) * 10] }),
});

// ---- os quadros ----
const Z12 = [1.0, 1.06, 540, 860], ZP12 = [1.08, 1.16, 540, 820], ZA12 = [1.1, 1.0, 540, 860];
// sobre a mesa ou o chão, visto de cima: pertoEx12(desenho, {z, F, fo, h: penumbra de noite})
const pertoEx12 = (svg, o = {}) => (t, d) => { const k = [540, 860, (o.z0 ?? 1) + (o.z ?? 0.06) * t / d]; return (o.F ?? TRAB10)(o.fo ?? {})(k, t) + cam(k, DEFS_EX10 + svg(t, d)) + (o.h ? luzG(o.h) : ""); };
const visEx12 = (svg, fo = {}, z = 0.06) => (t, d) => { const k = [540, 860, 1 + z * t / d]; return VIS10(fo)(k, t) + cam(k, DEFS_EX10 + svg(t, d)); };

// ---- o Espírito de Deus: só sopro e luz, nunca figura; desce e enche as mãos ----
const soproEx12 = (t, x, y, o = {}) => { const u = cl(o.u ?? t / 1.3), H = o.H ?? 980; return `<g style="mix-blend-mode:screen">` + [-1, 0, 1].map((a, i) => { const d = `M${n1(x + a * 250 + S(t * 0.7 + i) * 46)} ${n1(y - H)} C${n1(x + a * 190 + S(t * 1.1 + i * 2) * 150)} ${n1(y - H * 0.66)} ${n1(x - a * 210 + C(t * 0.9 + i) * 70)} ${n1(y - H * 0.34)} ${n1(x + a * 20)} ${n1(y)}`; return tracoEx10(d, u, { cor: "#fff0b8", w: 46, o: 0.15 }) + tracoEx10(d, u, { cor: "#fff3c8", w: 18, o: 0.28 }) + tracoEx10(d, u, { cor: "#fffbe6", w: 5, o: 0.75 }); }).join("") + `</g>` + vezes(16, (i) => { const v = (t * 0.45 + i / 16) % 1; return `<circle cx="${n1(x + S(v * 7 + i * 2.1) * 190 * (1 - v))}" cy="${n1(y - H * (1 - v))}" r="${n1(4 + sem(i) * 6)}" fill="#fff3c0" opacity="${n1(S(PI * v) * u * 90) / 100}"/>`; }) + clarao(x, y, (o.r ?? 230) * (1 + 0.07 * S(t * 4)), 0.9 * u); };
// a luz pousada nas duas mãos de quem está na pose cheiasEx12
const luzNasMaosEx12 = (t, x, y, s, u = 1) => [-1, 1].map((l) => clarao(x + l * 66 * s, y - 152 * s, 120 * s * u, 0.9 * u) + g(x + l * 66 * s, y - 158 * s, s * u, estrelinha(0, S(t * 3 + l) * 5, 0.8 + 0.25 * S(t * 5 + l), t * 40))).join("");
// duas mãos grandes, de perto, que sobem de baixo com a palma para cima; luz: 0 a 1; dentro: o que elas seguram, com a origem entre elas
const maosGrandesEx12 = (t, x, y, o = {}) => { const b = S(t * 1.8) * 6, a = o.abre ?? 130; return (o.luz ? clarao(x, y - 50, 420 * o.luz, 0.8 * o.luz) : "") + bracoEx(x - a - 190, 1660, x - a, y + 40 + b, { w: 134, cor: o.cor ?? "#e2a23a", pele: o.pele ?? 1, s: 1.5 }) + g(2 * x, 0, [-1, 1], bracoEx(x - a - 190, 1660, x - a, y + 40 - b, { w: 134, cor: o.cor2 ?? o.cor ?? "#e2a23a", pele: o.pele ?? 1, s: 1.5 })) + g(x, y - 20 + b * 0.5, 1, o.dentro ?? "") + (o.luz ? clarao(x, y - 60, 210 * o.luz, 0.8 * o.luz) : ""); };
// a mão que entra pelo lado: maoLadoEx12(t, x, y, {cor, pele, da: 1 vem da direita, de: altura de onde vem, fecha})
const maoLadoEx12 = (x, y, o = {}) => { const b = bracoEx(vG(-190, -590), o.de ?? y + 260, o.da ? 1080 - x : x, y, { w: o.w ?? 122, cor: o.cor ?? "#e2a23a", pele: o.pele ?? 1, fecha: o.fecha, s: o.s ?? 1.25 }); return o.da ? g(1080, 0, [-1, 1], b) : b; };
const COR12 = { be: { cor: "#e2a23a", pele: 1 }, oo: { cor: "#74a89c", pele: 3 }, velha: { cor: "#ab8fb8", pele: 1 }, moca: { cor: "#c9748a", pele: 1 }, verde: { cor: "#7fa58a", pele: 3 }, tinta: { cor: "#e0b05a", pele: 4 }, fund: { cor: "#c9b48c", pele: 4 }, carp: { cor: "#a9b06a", pele: 2 }, cri: { cor: "#d9825a", pele: 2, w: 92, s: 0.95 }, medi: { cor: "#e3a53a", pele: 1, w: 92, s: 0.95 } };
// gotas de suor de quem trabalha
const suorEx12 = (t, x, y, s = 1) => vezes(4, (i) => { const u = (t * 0.9 + i / 4) % 1, l = i % 2 ? 1 : -1; return `<path transform="translate(${n1(x + l * (52 + u * 34) * s)} ${n1(y + (-40 + u * u * 90 - u * 40) * s)}) scale(${n1(s * 10) / 10})" d="M0 -11 Q9 2 0 7 Q-9 2 0 -11Z" fill="#bfe4f2" opacity="${n1((1 - u) * 90) / 100}"/>`; });
// lascas e pó de madeira que voam
const lascasEx12 = (t, x, y, n = 9, l = 1) => vezes(n, (i) => { const u = (t * 1.2 + i / n) % 1; return `<path transform="translate(${n1(x + l * (30 + sem(i) * 130) * u)} ${n1(y - 70 * S(PI * u) + 100 * u * u)}) rotate(${n1(t * 200 + i * 50)})" d="M-12 0 Q0 -12 12 0" stroke="#f0cf9a" stroke-width="6" fill="none" stroke-linecap="round" opacity="${n1((1 - u) * 10) / 10}"/>`; });

// ---- as joias e os presentes do povo ----
const aroEx12 = (rx, ry, w, x = "") => `<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#8a5614" stroke-width="${w + 7}"/><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#f0bf48" stroke-width="${w}"/><path d="M${n1(-rx * 0.8)} ${n1(-ry * 0.62)} Q0 ${n1(-ry * 1.28)} ${n1(rx * 0.6)} ${n1(-ry * 0.78)}" stroke="#fff3bd" stroke-width="${n1(w * 0.3)}" fill="none" stroke-linecap="round"/>${x}`;
const braceleteEx12 = (s = 1, k = 0) => g(0, 0, s, aroEx12(56, 44, 20, k % 2 ? vezes(5, (i) => { const a = PI * (0.18 + i * 0.16); return `<circle cx="${n1(-C(a) * 56)}" cy="${n1(S(a) * 44)}" r="6" fill="#8a5614"/>`; }) : vezes(3, (i) => { const a = PI * (0.3 + i * 0.2); return `<circle cx="${n1(-C(a) * 56)}" cy="${n1(S(a) * 44)}" r="9" fill="${["#c8462c", "#2f9a6a", "#3f8fb0"][i]}" stroke="#8a5614" stroke-width="3"/>`; })));
const espiralEx12 = (s = 1) => g(0, 0, s, vezes(3, (i) => g(0, -26 + i * 26, 1, aroEx12(62, 22, 13))) + `<path d="M58 34 q24 8 18 28 q-16 6 -26 -8Z" fill="#f0bf48" stroke="#8a5614" stroke-width="4"/>`);
const brincoOuroEx12 = (s = 1, t = 0) => g(0, 0, s, `<g transform="rotate(${n1(S(t * 3) * 6)})"><path d="M0 0 Q-26 -16 -14 -44 Q6 -62 18 -36" stroke="#8a5614" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M0 0 Q-26 -16 -14 -44 Q6 -62 18 -36" stroke="#f0bf48" stroke-width="7" fill="none" stroke-linecap="round"/>${g(0, 40, 1, aroEx12(34, 38, 12))}<circle cy="86" r="10" fill="#f0bf48" stroke="#8a5614" stroke-width="4"/></g>`);
const anelEx12 = (s = 1, cor = "#3f8fb0") => g(0, 0, s, aroEx12(36, 38, 11) + `<path d="M-20 -48 H20 L28 -30 L0 -18 L-28 -30Z" fill="${cor}" stroke="#8a5614" stroke-width="5"/><path d="M-10 -44 H8 L2 -30Z" fill="#fff" opacity=".5"/>`);
const dobradoEx12 = (cs, s = 1) => g(0, 0, s, `<ellipse cy="3" rx="78" ry="9" fill="#000" opacity=".14"/>` + cs.map((c, i) => `<rect x="-70" y="${-22 - i * 21}" width="140" height="22" rx="10" fill="${c}"/><path d="M-60 ${-6 - i * 21} H62" stroke="#000" stroke-opacity=".13" stroke-width="4"/>`).join(""));
const rolinhoCouroEx12 = (c, s = 1) => g(0, 0, s, `<ellipse cy="3" rx="84" ry="9" fill="#000" opacity=".14"/><rect x="-80" y="-52" width="160" height="54" rx="26" fill="${c}"/><path d="M-66 -38 H60" stroke="#fff" stroke-opacity=".22" stroke-width="6" stroke-linecap="round"/><ellipse cx="68" cy="-25" rx="12" ry="25" fill="${mixG(c, "#20100a", 0.35)}"/><path d="M-26 -54 V2 M22 -54 V2" stroke="#e8d3a0" stroke-width="7"/>`);
const feixeMadEx12 = (s = 1) => g(0, 0, s, `<ellipse cy="3" rx="112" ry="9" fill="#000" opacity=".14"/>` + [[0, -14], [-6, -36], [4, -58]].map(([x, y]) => `<rect x="${-108 + x}" y="${y - 11}" width="214" height="22" rx="9" fill="${ST10}"/><ellipse cx="${106 + x}" cy="${y}" rx="7" ry="11" fill="#f0cf9a"/>`).join("") + `<path d="M-56 -70 V-2 M52 -70 V-2" stroke="#e8d3a0" stroke-width="8"/>`);
const vasoMetalEx12 = (met = "bronze", s = 1) => g(0, 0, s, `<ellipse cy="3" rx="46" ry="8" fill="#000" opacity=".14"/><path d="M-22 -112 H22 L18 -94 Q54 -60 26 0 H-26 Q-54 -60 -18 -94Z" fill="url(#${met}V10)"/><path d="M-28 -114 H28" stroke="${met === "prata" ? "#8494a4" : "#7a401e"}" stroke-width="9" stroke-linecap="round"/><path d="M-36 -52 Q0 -40 36 -52" stroke="#fff" stroke-opacity=".4" stroke-width="5" fill="none"/>`);
const bolsaGemasEx12 = (s = 1) => g(0, 0, s, `<ellipse cy="3" rx="62" ry="8" fill="#000" opacity=".14"/><path d="M-50 -34 Q-66 2 0 2 Q66 2 50 -34 Q0 -56 -50 -34Z" fill="#7a4a5a"/>${[[-26, -44, 0], [4, -54, 2], [28, -42, 1], [2, -36, 8]].map(([x, y, k], i) => g(x, y, 0.55, gemaEx10(GEMAS10[k], 1, i))).join("")}<path d="M-54 -30 Q0 -8 54 -30" stroke="#e8d3a0" stroke-width="6" fill="none"/>`);
const pratoAromaEx12 = (k = 0, s = 1) => g(0, 0, s, `<ellipse cy="3" rx="56" ry="8" fill="#000" opacity=".14"/><path d="M-52 -34 Q0 -92 52 -34Z" fill="${["#b5803f", "#d9b45a", "#8f9a5a"][k % 3]}"/><path d="M-60 -36 H60 Q50 0 0 4 Q-50 0 -60 -36Z" fill="#a8683f"/>`);
const PRENDAS12 = {
  ouro: () => barraEx10("ouro"), prata: () => barraEx10("prata"), bronze: () => vasoMetalEx12("bronze", 0.86), joia: () => g(0, -34, 0.8, braceleteEx12()), jacinto: () => g(0, -34, 0.95, noveloEx10(J10)), purpura: () => g(0, -34, 0.95, noveloEx10(P10)), escarlate: () => g(0, -34, 0.95, noveloEx10(E10)), linho: () => dobradoEx12(["#f6edd6", "#efe2c2", "#f9f2de"], 0.86), cabra: () => dobradoEx12(["#6a5648", "#8a7462"], 0.9), couro: () => rolinhoCouroEx12("#a8352c", 0.8), roxo: () => rolinhoCouroEx12("#6f4480", 0.8), madeira: () => feixeMadEx12(0.86), azeite: () => jarraBarroEx(0.74, "#c98a5a"), aroma: () => pratoAromaEx12(1), pedras: () => bolsaGemasEx12(1),
};
const NOMES_PR12 = Object.keys(PRENDAS12);
const prendaEx12 = (n) => PRENDAS12[typeof n === "number" ? NOMES_PR12[n % NOMES_PR12.length] : n]();
// quem traz o presente nas mãos: levaEx12(t, nome, x, y, s, prenda, opções do kG)
const levaEx12 = (t, nome, x, y, s, n, o = {}) => { const cr = TIPOS[GENTE_JG[nome].tipo].crianca; return DEFS_EX10 + kG(nome, x, y, s, t, { pose: "oferece", cara: "feliz", olhar: 0.5, mao: g(-22, 4, cr ? (o.p ?? 1) * 1.15 : o.p ?? 1, prendaEx12(n)), ...o }); };
const filaEx12 = (t, l, x0, passo, y, s, o = {}) => l.map(([n, p], i) => levaEx12(t + i * 0.27, n, x0 + (o.dir ?? 1) * t * (o.v ?? 34) + i * passo, y + (i % 2) * (o.dy ?? 14), s, p, { anda: "anda", dir: o.dir ?? 1, ...(o.f ? o.f(i, n) : {}) })).join("");
// o monte de ofertas, que cresce: monteEx12(t, n: quantas peças de 0 a 36, s); o pé em (0, 0), até 560 de altura
const LUG12 = (() => { const l = []; [8, 7, 6, 5, 4, 3, 2, 1].forEach((n, r) => { for (let i = 0; i < n; i++) l.push([(i - (n - 1) / 2) * 112 + (sem(r * 9 + i) - 0.5) * 16, -r * 66, r]); }); return l; })();
const monteEx12 = (t, n = 36, s = 1) => DEFS_EX10 + g(0, 0, s, `<ellipse cy="8" rx="${n > 8 ? 500 : 460}" ry="22" fill="#000" opacity=".17"/>` + LUG12.map(([x, y], i) => { const u = pop(n - i, 0, 1); return u <= 0 ? "" : g(x, y, u * 1.02, prendaEx12((i * 7 + 3) % 15)); }).join(""));

// ---- o fio ----
const rocaEx12 = (t, cor) => `<path d="M0 0 V-190" stroke="#8a5a34" stroke-width="10" stroke-linecap="round"/><path d="M-30 -110 Q-46 -190 0 -222 Q46 -190 30 -110 Q0 -92 -30 -110Z" fill="${cor}"/><path d="M-26 -140 Q0 -126 28 -142 M-32 -170 Q0 -154 32 -172" stroke="#fff" stroke-opacity=".28" stroke-width="6" fill="none"/>`;
// fiandeiraEx12: a roca do lado, o fuso que gira pendurado da mão
const fiandeiraEx12 = (t, nome, x, y, s, cor, o = {}) => { const d = o.dir ?? 1, z = TIPOS[GENTE_JG[nome].tipo].crianca ? s * 0.68 : s, mx = x + 66 * z * d, my = y - (206 - S(t * 3) * 6) * z, L = (70 + 60 * (0.5 + 0.5 * S(t * 1.4 + x))) * z; return g(x - 74 * z * d, y - 26 * z, z, rocaEx12(t, cor)) + kG(nome, x, y, s, t, { pose: "fiaEx10", cara: "feliz", olhar: 0.4, ...o }) + `<path d="M${n1(x - 60 * z * d)} ${n1(y - 176 * z)} Q${n1(x)} ${n1(y - 180 * z)} ${n1(mx)} ${n1(my)} V${n1(my + L)}" stroke="${mixG(cor, "#ffffff", 0.2)}" stroke-width="${n1(4.5 * z)}" fill="none"/>` + g(mx, my + L, [z * (0.86 + 0.14 * S(t * 16)), z], `<path d="M0 -6 V66" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/><path d="M-17 6 Q0 -8 17 6 L10 34 H-10Z" fill="${cor}"/><ellipse cy="42" rx="24" ry="7" fill="#c99a62"/>`); };

// ---- a obra: a gente pequena que trabalha em volta, vista de longe ----
const formigasEx12 = (t, l) => l.map(([n, x, y, s, o = {}], i) => kG(n, x, y, s, t + i * 0.37, { pose: "puxaG", cara: "feliz", olhar: 0.4, ...o })).join("");
// a escada encostada na parede, com quem sobe: escadaEx12(x, y, h, giro)
const escadaEx12 = (x, y, h, r = 8) => g(x, y, 1, `<path d="M-34 0 L-26 ${-h} M34 0 L26 ${-h}" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/>${vezes(Math.floor(h / 58), (i) => `<path d="M-32 ${-36 - i * 58} H32" stroke="#a8744a" stroke-width="11" stroke-linecap="round"/>`)}`, r);
// a tábua que sobe puxada por cordas: u de 0 (deitada) a 1 (de pé), pé em (0, 0)
const ergueTabuaEx12 = (u, h = 560, o = {}) => { const a = lerp(82, 0, ease(cl(u))); return g(0, 0, 1, tabuaMoradaEx10(h, { ouro: 0, bases: 0, ...o }), a); };
const pontaTabuaEx12 = (u, h, y = 0.9) => { const a = lerp(82, 0, ease(cl(u))) * PI / 180; return [S(a) * h * y, -C(a) * h * y]; };
// o arauto que anuncia: ondas de voz que saem da boca
const vozAltaEx12 = (t, x, y, l = 1, s = 1) => vezes(4, (i) => { const u = (t * 0.9 + i / 4) % 1, r = (50 + 210 * u) * s; return `<path d="M${n1(x + l * r * 0.7)} ${n1(y - r * 0.7)} Q${n1(x + l * r * 1.25)} ${n1(y)} ${n1(x + l * r * 0.7)} ${n1(y + r * 0.7)}" stroke="#fff3cf" stroke-width="${n1(12 * s)}" fill="none" stroke-linecap="round" opacity="${n1((1 - u) * 80) / 100}"/>`; });
// a sombra que passa e vai embora: quando a lei fala da morte, ninguém aparece ameaçado
const sombraPassaEx12 = (t, ini = 0) => sombraNuvemEx3(t - ini + vG(1.2, 2.4), 640, 0.42);
const luzPassaEx12 = (t, x = 540) => clarao(x, 560, 620, 0.5) + poG(t, 20, { y0: 1180, y1: 300 });
// ---- o desenho riscado na areia com o cajado: RISCOS12[nome] são linhas; riscoEx12(t, nome, x, y, s, u de 0 a 1, {cajado: 1}) ----
const arcoEx12 = (cx, cy, rx, ry, a0, a1, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n) * PI / 180; return [cx + C(a) * rx, cy - S(a) * ry]; });
const RISCOS12 = {
  morada: [[[-300, 60], [170, 130], [170, -90], [-300, -160], [-300, 60]], [[170, 130], [310, 20], [310, -200], [170, -90]], [[-300, -160], [-160, -270], [310, -200]], [[205, 100], [205, -118]], [[240, 74], [240, -146]], [[275, 46], [275, -172]]],
  panos: [[[-300, -150], [300, -150], [300, 150], [-300, 150], [-300, -150]], [[-180, -150], [-180, 150]], [[-60, -150], [-60, 150]], [[60, -150], [60, 150]], [[180, -150], [180, 150]]],
  arca: [[[-210, 130], [-210, -60], [210, -60], [210, 130], [-210, 130]], [[-230, -60], [-230, -100], [230, -100], [230, -60]], arcoEx12(-90, -110, 90, 130, 180, 20), arcoEx12(90, -110, 90, 130, 0, 160), [[-330, 30], [330, 30]]],
  mesa: [[[-230, -60], [230, -60], [230, -10], [-230, -10], [-230, -60]], [[-190, -10], [-190, 150]], [[190, -10], [190, 150]], [[-310, 40], [310, 40]], arcoEx12(-90, -66, 66, 60, 180, 0), arcoEx12(90, -66, 66, 60, 180, 0)],
  candelabro: [[[0, 170], [0, -160]], arcoEx12(0, -160, 240, 250, 180, 360, 18), arcoEx12(0, -160, 160, 170, 180, 360, 16), arcoEx12(0, -160, 80, 90, 180, 360, 12), [[-90, 170], [90, 170]]],
  incenso: [[[-90, 170], [-90, -130], [90, -130], [90, 170], [-90, 170]], [[-90, -130], [-110, -180], [-60, -130]], [[90, -130], [110, -180], [60, -130]], [[-210, -70], [210, -70]], [[0, -150], [-20, -200], [16, -240], [-8, -290]]],
  altar: [[[-220, 150], [-220, -80], [220, -80], [220, 150], [-220, 150]], [[-220, -80], [-240, -140], [-180, -80]], [[220, -80], [240, -140], [180, -80]], [[-220, 40], [220, 40]], [[-110, -80], [-110, 40]], [[0, -80], [0, 40]], [[110, -80], [110, 40]], [[-330, 90], [330, 90]]],
  bacia: [arcoEx12(0, -90, 210, 56, 0, 360, 24), arcoEx12(0, -90, 210, 150, 180, 360, 18), [[-30, 58], [-40, 130], [-120, 160], [120, 160], [40, 130], [30, 58]]],
  atrio: [[[-320, 150], [320, 150]], [[-300, 150], [-300, -150]], [[-150, 150], [-150, -150]], [[0, 150], [0, -150]], [[150, 150], [150, -150]], [[300, 150], [300, -150]], [[-300, -130], [-225, -110], [-150, -130], [-75, -110], [0, -130], [75, -110], [150, -130], [225, -110], [300, -130]]],
  estaca: [[[-40, -160], [40, -160], [26, 60], [0, 170], [-26, 60], [-40, -160]], [[0, -130], [150, -210], [300, -260]], [[-160, 60], [160, 60]]],
  veste: [[[-70, -210], [-210, -60], [-150, -10], [-90, -70], [-130, 190], [130, 190], [90, -70], [150, -10], [210, -60], [70, -210], [-70, -210]], [[-60, -130], [60, -130], [60, -20], [-60, -20], [-60, -130]], [[-104, 20], [104, 20]]],
};
const riscoEx12 = (t, nome, x, y, s, u = 1, o = {}) => { const L = RISCOS12[nome], med = L.map((p) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0)), tot = med.reduce((a, b) => a + b, 0); let r = tot * cl(u), pt = L[0][0], d = ""; for (const p of L) { if (r <= 0) break; d += `M${n1(p[0][0])} ${n1(p[0][1])} `; pt = p[0]; for (let i = 1; i < p.length && r > 0; i++) { const c = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), v = Math.min(1, r / c); pt = [lerp(p[i - 1][0], p[i][0], v), lerp(p[i - 1][1], p[i][1], v)]; d += `L${n1(pt[0])} ${n1(pt[1])} `; r -= c; } } const X = x + pt[0] * s, Y = y + pt[1] * s; return g(x, y, s, `<path d="${d}" transform="translate(5 7)" stroke="#f3d6a2" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#8f6236" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`) + (o.cajado === 0 ? "" : `<path d="M${n1(X + 16)} ${n1(Y + 12)} L${n1(X + 420)} ${n1(Y - 1300)}" stroke="#000" stroke-width="30" opacity=".12" stroke-linecap="round" transform="translate(40 30)"/><path d="M${n1(X)} ${n1(Y)} L${n1(X + 420)} ${n1(Y - 1300)}" stroke="#7a5230" stroke-width="30" stroke-linecap="round"/><path d="M${n1(X + 4)} ${n1(Y - 20)} L${n1(X + 414)} ${n1(Y - 1300)}" stroke="#a87a4c" stroke-width="9" stroke-linecap="round"/>` + vezes(5, (i) => { const v = (t * 1.6 + i / 5) % 1; return `<circle cx="${n1(X + (i - 2) * 16 * (1 + v))}" cy="${n1(Y - 34 * S(PI * v))}" r="6" fill="#e9c78f" opacity="${n1((1 - v) * 10) / 10}"/>`; })); };
// ---- o que há na tenda e o que se dá ----
const arcaRoupaEx12 = (u = 1, dentro = "") => `<ellipse cy="8" rx="190" ry="18" fill="#000" opacity=".18"/>${u > 0.05 ? `<path d="M-160 -120 L${n1(-160 - 20 * u)} ${n1(-120 - 120 * u)} H${n1(160 + 20 * u)} L160 -120Z" fill="#7d5230"/><path d="M-140 -120 H140" stroke="#3a2412" stroke-width="16"/>` : ""}${dentro}<rect x="-170" y="-120" width="340" height="124" rx="10" fill="#a8703f"/><path d="M-170 -78 H170 M-170 -36 H170" stroke="#7d5230" stroke-width="7"/><path d="M-110 -120 V4 M110 -120 V4" stroke="#c99a62" stroke-width="18"/>${u <= 0.05 ? `<rect x="-178" y="-152" width="356" height="40" rx="14" fill="#8a5a34"/>` : ""}`;
const espelhoBronzeEx12 = (t, s = 1) => g(0, 0, s, `<path d="M0 0 V-60" stroke="${B_ESC10}" stroke-width="18" stroke-linecap="round"/><circle cy="-128" r="70" fill="${BR10}" stroke="${B_ESC10}" stroke-width="8"/><circle cy="-128" r="54" fill="#ffe2bd"/><path d="M${n1(-30 + S(t * 2) * 8)} -100 L${n1(6 + S(t * 2) * 8)} -166" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".8"/>`);
const cabraTosadaEx12 = (t, k = 0) => cabraG(t, k).replaceAll("#c08f62", "#e9c3a6").replaceAll("#f0dcc2", "#f6e2d2").replaceAll("#6b4a30", "#a87a5e");
// pano estendido no chão para receber as ofertas, visto de cima
const panoChaoEx12 = (cor = "#efe2c4", y0 = 540, y1 = 1150) => { const a = vG(60, -330), b = vG(1020, 1410); return [["#000", ".12", 'transform="translate(8 16)"'], [cor, "1", ""]].map(([c, o, x]) => `<path d="M${a} ${y0} Q540 ${y0 - 40} ${b} ${y0 + 6} Q${b + 30} ${(y0 + y1) / 2} ${b - 8} ${y1} Q540 ${y1 + 46} ${a + 10} ${y1 - 4} Q${a - 30} ${(y0 + y1) / 2} ${a} ${y0}Z" fill="${c}" opacity="${o}" ${x}/>`).join(""); };
const estEx12 = (t, x, y, s = 0.8, k = 0) => g(x, y, s * (0.75 + 0.35 * S(t * 5 + k)), estrelinha(0, 0, 1, t * 40));
// Moisés que fala, com o rosto ainda claro do encontro com Deus
const falaMoisesEx12 = (t, x, y, s, o = {}, u = 0.55) => rostoLuzEx8(MX7, x, y, s, t, { pose: "contaG", cara: "sereno", fala: 1, olhar: 0.3, ...o }, u);
const medalhaEx12 = (x, y, r, t, ini, dentro) => { const u = pop(t, ini, 0.5); return u <= 0 ? "" : g(x, y, u * r / 170, `<circle r="186" fill="#8a3b2c"/><circle r="172" fill="#e9b93f"/><circle r="156" fill="#f3dfb2"/><clipPath id="me12${Math.round(x)}"><circle r="156"/></clipPath><g clip-path="url(#me12${Math.round(x)})">${dentro}</g>`); };
// ---- a obra: a morada que cresce, de longe, com o povo em volta: obraEx12((t, d) => opções de moradaEx10, {h, gente: (t, d) => ..., y, e}) ----
const dunaEx12 = (y = vG(850, 820)) => `<path d="M-1500 ${y + 60} Q-300 ${y - 30} 540 ${y} T2700 ${y + 20} V2600 H-1500Z" fill="#deb377"/>${vezes(9, (i) => `<path d="M${-900 + i * 340} ${y + 70 + (i * 7 % 5) * 90} q90 30 210 8" stroke="#fbe3b4" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/>`)}`;
const obraEx12 = (op, o = {}) => (t, d) => { const [a, b] = o.z ?? [1.0, 1.06], k = [540, 860, lerp(a, b, cl(t / d))], e = o.e ?? vG(1.16, 1.5), h = o.h ?? 0.4; return DUN({ h, ...(o.fo ?? {}), gh: 0.5 })(k, t) + cam(k, dunaEx12() + (o.atras ? o.atras(t, d) : "") + moradaEx10(t, isoEx10(530, o.y ?? 1040, e), { k: e, ...op(t, d) }) + (o.gente ? o.gente(t, d) : "")) + luzG(o.fo?.gh ?? h) + (o.luzes ? cam(k, o.luzes(t, d)) : ""); };
const CRUA12 = { ...NUA10, ouro: 0, bases: 1 };
// a parede vista de frente, com gente na frente: muroEx12(t, {n, bases, ouro, trav...}, y)
const TC12 = vG(34, 50), muroEx12 = (t, o = {}, y = vG(1170, 1190)) => g(540, y, 1, paredeEx10(t, TC12, { trav: 0, ouro: 0, ...o }));
// a corda esticada, com leve tremor
const cordaEx12 = (t, x0, y0, x1, y1, b = 20) => `<path d="M${n1(x0)} ${n1(y0)} Q${n1((x0 + x1) / 2)} ${n1((y0 + y1) / 2 + b + S(t * 9) * 5)} ${n1(x1)} ${n1(y1)}" stroke="#d9bd84" stroke-width="10" fill="none" stroke-linecap="round"/>`;
// o tecido grande sobre a mesa, com a beira de cima em y0
const tecidoEx12 = (y0, y1, cor = L10, beira = J10) => `<path d="M-900 ${y0} H2000 V${y1} H-900Z" fill="#000" opacity=".12" transform="translate(6 16)"/><rect x="-900" y="${y0}" width="2900" height="${y1 - y0}" fill="${cor}"/><path d="M-900 ${y0 + 26} H2000 M-900 ${y1 - 26} H2000" stroke="${beira}" stroke-width="14"/>`;
const florBordEx12 = (x, y, s, c, u = 1) => u <= 0 ? "" : g(x, y, s * u, vezes(5, (j) => `<ellipse cx="0" cy="-30" rx="17" ry="27" fill="${c}" transform="rotate(${j * 72})"/>`) + `<circle r="13" fill="#e9b93f"/>`);
// a agulha que puxa o fio de (x0, y) a (x1, y) em pontos: costuraEx12(t, x0, x1, y, u, cor)
const linhaEx12 = (t, x0, x1, y, u, cor = "#fff", c = "oo") => { const x = lerp(x0, x1, cl(u)); return `<path d="M${x0} ${y} H${n1(x)}" stroke="${cor}" stroke-width="13" stroke-dasharray="34 18" stroke-linecap="round"/>` + g(x + 10, y - Math.abs(S(t * 8)) * 34, 1.5, agulhaEx11(1)) + maoLadoEx12(x + 96, y - 150 - Math.abs(S(t * 8)) * 34, { ...COR12[c], da: 1, fecha: 1, de: y - 330 }); };
const sagradoEx12 = (t, x, y, r = 300) => clarao(x, y, r, 0.6) + raios(x, y, r * 1.5, t, 16, 0.18);
const beiras12 = (t, k, o = {}) => SOLO10({})(k, t) + cam(k, DEFS_EX10 + beirasEx10(t, o));
// duas tábuas que se encaixam, deitadas: lingueta de um lado, encaixe do outro
const encaixeEx12 = (u, y = 700, h = 330) => { const a = lerp(vG(130, 210), 0, ease(cl(u))), e = 540 - a, d = 540 + a; return `<path d="M${n1(d)} ${y} H2000 V${y + h} H${n1(d)}Z" fill="#c58a50"/>${veiosEx10(d, y, 2000 - d, h, 6)}` + (u < 0.98 ? `<path d="M${n1(d)} ${y + 66} h100 v${h - 132} h-100Z" fill="#4a2a14"/>` : "") + `<path d="M-900 ${y} H${n1(e)} V${y + 70} H${n1(e + 96)} V${y + h - 70} H${n1(e)} V${y + h} H-900Z" fill="${ST10}"/>${veiosEx10(-900, y, 900 + e, h, 6)}<path d="M${n1(e)} ${y} V${y + 70} h96 v${h - 140} h-96 V${y + h}" stroke="#6f4020" stroke-width="6" fill="none"/>`; };
// a tábua que se ergue puxada por uma corda: o.cx, o.cy é a mão de quem puxa; o.l = -1 cai para a esquerda
const erguendoEx12 = (t, u, x, y, h, o = {}) => { const [px, py] = pontaTabuaEx12(u, h, 0.96), l = o.l ?? 1; return DEFS_EX10 + g(x, y, [l, 1], ergueTabuaEx12(u, h, o)) + cordaEx12(t, x + l * px, y + py, o.cx, o.cy, 14); };
const chuvaEx12 = (t, n = 60, o = 0.5, cor = "#cfe0f2") => vezes(n, (i) => { const y = (sem(i + 7) * 2100 + t * (1500 + sem(i) * 500)) % 2100 - 60, x = (sem(i) * 2300 - t * 220 + 9200) % 2300 - 620; return `<path d="M${n1(x)} ${n1(y)} l-10 60" stroke="${cor}" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`; });
// só no quadro deitado, para encher os lados
const DEITADO12 = (fn) => (LARGO_G ? fn() : "");
const planos = [];
