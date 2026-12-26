// inclui: ../mc/11-pecas.js
// peças do capítulo 10 de João: o rebanho, o aprisco, o pastor e o alpendre de Salomão
const EM_PE = VISTA[0] === 0;
const cena = (v, f, t, d, o = {}) => ({ f, ref: `Jo 10,${v}`, t, d, ...o });
const J = (x, y, s, t, o = {}) => P("jesus", x, y, s, t, { cara: "feliz", ...o });
const zum = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
const lembranca = (c, f = 0.85) => c + `<radialGradient id="lemb-g" cx=".5" cy=".42" r=".74"><stop offset=".45" stop-color="#ffe9b8" stop-opacity="0"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="${f}"/></radialGradient><rect ${QUADRO} fill="url(#lemb-g)"/>`;
const jarro = (cor = "#d98a4a", s = 1) => g(0, 0, s, `<path d="M-22 -64 H22 V-44 Q54 -26 46 14 Q40 46 0 46 Q-40 46 -46 14 Q-54 -26 -22 -44Z" fill="${cor}"/><ellipse cy="-64" rx="24" ry="8" fill="#fff" opacity=".5"/><path d="M-45 2 H45" stroke="${OURO}" stroke-width="9"/><path d="M-34 -22 q-4 20 4 38" stroke="#fff" stroke-opacity=".45" stroke-width="7" fill="none" stroke-linecap="round"/>`);
const copo = (s = 1) => g(0, 0, s, `<path d="M-24 -44 H24 L16 0 H-16Z" fill="#b5703f"/><ellipse cy="-44" rx="24" ry="7" fill="#7a1a2c"/><path d="M-22 -30 H22" stroke="#e8b880" stroke-width="5"/>`);
const ondas = (x, y, t, n = 4, l = 1, cor = "#fff1c8") => vezes(n, (i) => { const u = (t * 0.55 + i / n) % 1, r = 60 + 260 * u; return `<path d="M${n1(x + l * r * 0.72)} ${n1(y - r * 0.7)} Q${n1(x + l * r * 1.25)} ${n1(y)} ${n1(x + l * r * 0.72)} ${n1(y + r * 0.45)}" stroke="${cor}" stroke-width="${n1(9 * (1 - u) + 2)}" fill="none" stroke-linecap="round" opacity="${(0.75 * S(u * PI)).toFixed(2)}"/>`; });
const sepulcro = (x, y, s, u, t, luz = 0) => g(x, y, s, `<path d="M-440 20 Q-430 -330 -140 -410 Q170 -450 350 -270 Q470 -120 460 20Z" fill="#a8949a"/><path d="M-300 -330 Q-120 -470 80 -426 Q240 -420 330 -290 Q200 -350 60 -352 Q-120 -350 -300 -330Z" fill="#7fae5f"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10Z" fill="${luz > 0.1 ? "#fff3c0" : "#2a2238"}"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10" fill="none" stroke="#85727c" stroke-width="16"/>`) + (luz > 0 ? clarao(x - 20 * s, y - 130 * s, 620 * luz * s, 1) + raios(x - 20 * s, y - 130 * s, 800 * luz * s, t, 24, 0.55 * luz) : "") + g(x + (-20 + 310 * u) * s, y - 126 * s, s, `<circle r="146" fill="#c9b7b0"/><circle r="146" fill="none" stroke="#9c8a88" stroke-width="12"/><circle cx="-60" cy="-40" r="22" fill="#b5a39e"/><circle cx="50" cy="60" r="30" fill="#b5a39e"/>`, 200 * u);
const recorte = (c, cor = "#1d2547") => `<filter id="m14${cor.slice(1)}" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/></filter><g filter="url(#m14${cor.slice(1)})">${c}</g>`;
const lua = (x, y, r = 80, o = 0.5) => clarao(x, y, r * 5.5, o) + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="#fdf3cf"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y - r * 0.2)}" r="${r * 0.2}" fill="#efe0b0"/><circle cx="${n1(x + r * 0.32)}" cy="${n1(y + r * 0.3)}" r="${r * 0.14}" fill="#efe0b0"/>`;
const petalas = (t, n = 14, cor = "#c9a6e0") => vezes(n, (i) => { const u = (t * (0.16 + sem(i) * 0.12) + sem(i + 5)) % 1; return `<ellipse cx="${n1(-440 + sem(i + 2) * 1960 + S(t * 1.6 + i) * 40)}" cy="${n1(120 + 1050 * u)}" rx="11" ry="6" fill="${cor}" opacity="${(0.85 * S(u * PI)).toFixed(2)}" transform="rotate(${n1(t * 90 + i * 50)} ${n1(-440 + sem(i + 2) * 1960 + S(t * 1.6 + i) * 40)} ${n1(120 + 1050 * u)})"/>`; });

POSES.coca = (t) => ({ d: [44 + S(t * 13) * 10, -272], e: [-60, -84], frente: 1 });
POSES.alto = (t) => ({ d: [104, -262 + S(t * 4) * 6], e: [-62, -80] });
POSES.junto = (t) => ({ d: [40, -112 + S(t * 2) * 2], e: [-40, -112 + S(t * 2) * 2], frente: 1 });
POSES.cajado = (t) => ({ d: [92, -150 + S(t * 2.4) * 3], e: [-60, -80] });
POSES.cajadoAbre = (t) => ({ d: [96, -152 + S(t * 2) * 3], e: [-138, -150 + S(t * 2) * 5] });
POSES.acolhe = (t) => ({ d: [122, -128 + S(t * 2) * 4], e: [-122, -128 + S(t * 2) * 4] });
POSES.colo = (t) => ({ d: [-34, -100 + S(t * 2) * 1.5], e: [40, -92 + S(t * 2) * 1.5], frente: 1 });
POSES.nasPontas = (t) => ({ d: [74 + S(t * 7) * 5, -190], e: [-74 - S(t * 7) * 5, -190], frente: 1 });
POSES.puxaLado = (t) => ({ d: [120 + S(t * 8) * 8, -128], e: [-56, -84] });
POSES.pedraNaMao = (t) => ({ d: [44, -112 + S(t * 3) * 3], e: [-58, -82], frente: 1 });
POSES.tapa10 = () => ({ d: [66, -214], e: [-66, -214], frente: 1 });
POSES.afagaBaixo = (t) => ({ d: [104, -74 + S(t * 4) * 6], e: [58, -84], frente: 1 });

const CAJADO = `<path d="M0 158 V-128 Q0 -186 48 -176 Q84 -162 64 -122" stroke="#7d5230" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-3 150 V-120" stroke="#a87642" stroke-width="5" fill="none" stroke-linecap="round"/>`;

// ---- o rebanho: cada ovelha tem o seu jeito ----
const LAS = {
  mel: { la: "#fdf6e6", som: "#e8dcc2", rosto: "#f3cfa8", enfeite: "flor" },
  topete: { la: "#ffffff", som: "#dde4ec", rosto: "#4a3a34", enfeite: "topete" },
  carvao: { la: "#6a5852", som: "#51423e", rosto: "#332626" },
  canela: { la: "#d3a070", som: "#b5814f", rosto: "#7a4e30" },
  malha: { la: "#fdf8ec", som: "#e4dac8", rosto: "#5a4238", manchas: "#a87a55" },
  vovo: { la: "#ebe4d6", som: "#cfc6b4", rosto: "#a08c7c", enfeite: "sobra" },
  pingo: { la: "#fffdf4", som: "#ebe2cd", rosto: "#f7dcc0", cordeiro: 1 },
  pinga: { la: "#f1dcbf", som: "#d9bd97", rosto: "#8a6248", cordeiro: 1 },
};
const NLAS = Object.keys(LAS);
const ov = (n, x, y, s, t, o = {}) => {
  const L = LAS[n], k = o.k ?? NLAS.indexOf(n) * 1.7 + 0.6, e = o.dir ?? 1, corre = o.anda === "corre", f = t * (corre ? 17 : 9.5) + k, a = o.anda && !o.deita ? 1 : 0, q = L.cordeiro ? 0.7 : 1;
  const cara = noTempo(o.cara ?? "feliz", t), olhar = suave(o.olhar, t), baixa = suave(o.baixa, t), orelha = suave(o.orelha, t), fala = noTempo(o.fala ?? 0, t);
  const pulo = a ? -Math.abs(S(f)) * (corre ? 17 : 7) : 0, resp = 1 + 0.02 * S(t * 2.6 + k);
  const pata = ([px, p]) => { const dx = a ? S(f + p) * (corre ? 24 : 15) : 0, dy = a ? -Math.max(0, C(f + p)) * (corre ? 16 : 9) : 0; return `<path d="M${px} -34 L${n1(px + dx)} ${n1(-6 + dy)}" stroke="${L.rosto}" stroke-width="13" stroke-linecap="round"/>`; };
  const la = (l, cor) => l.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor}"/>`).join("");
  const pisc = ((t + sem(k) * 3) % (2.3 + sem(k + 4) * 1.5)) < 0.12, fecha = cara === "dorme" || cara === "reza" || pisc, sus = cara === "susto" ? 1 : 0;
  const ox = olhar * 6, hb = L.cordeiro ? 1.32 : 1.08;
  const olho = (cx) => fecha ? `<path d="M${cx - 8} -7 q8 ${cara === "reza" ? -8 : 7} 16 0" stroke="${TINTA}" stroke-width="4.500" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${cx}" cy="-8" rx="${10 + sus * 2}" ry="${11 + sus * 3}" fill="#fff"/><circle cx="${n1(cx + 1 + ox * 0.6)}" cy="${n1(-7 - suave(o.cima, t) * 4)}" r="${7 - sus * 1.5}" fill="${TINTA}"/><circle cx="${n1(cx + 3 + ox * 0.6)}" cy="${n1(-10 - suave(o.cima, t) * 4)}" r="2.400" fill="#fff"/>`;
  const ore = (l) => `<g transform="translate(${l * 30} -14) rotate(${n1(l * (34 - orelha * 62 + sus * -30 + S(t * 2.4 + k + l) * 5))})"><ellipse cx="${l * 19}" cy="2" rx="22" ry="10" fill="${L.rosto}"/><ellipse cx="${l * 19}" cy="3" rx="13" ry="5" fill="#f0a9a0" opacity=".6"/></g>`;
  const ab = fala ? Math.abs(S(t * 11 + k)) : 0;
  const boca = fala ? `<ellipse cx="${n1(8 + ox)}" cy="21" rx="8" ry="${n1(4 + 7 * ab)}" fill="#7a2418"/>` : { triste: `<path d="M${n1(1 + ox)} 24 q7 -7 14 0" stroke="${TINTA}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`, susto: `<ellipse cx="${n1(8 + ox)}" cy="22" rx="5" ry="6" fill="#7a2418"/>`, riso: `<path d="M${n1(-3 + ox)} 17 q11 4 22 0 q-2 14 -11 14 q-9 0 -11 -14Z" fill="#7a2418"/>` }[cara] ?? `<path d="M${n1(-1 + ox)} 18 q9 9 18 0" stroke="${TINTA}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  const enf = L.enfeite === "flor" ? g(-28, -40, 0.62, vezes(6, (i) => `<ellipse cx="0" cy="-17" rx="11" ry="17" fill="#ff8fa6" transform="rotate(${i * 60})"/>`) + `<circle r="11" fill="${OURO}"/>`, S(t * 2 + k) * 8)
    : L.enfeite === "topete" ? la([[-8, -48, 18], [12, -58, 20], [26, -42, 16]], L.la) + `<path d="M2 -72 q14 -18 26 -4" stroke="${L.la}" stroke-width="13" fill="none" stroke-linecap="round"/>`
    : L.enfeite === "sobra" ? `<path d="M-14 -22 q8 -12 18 -3 M12 -25 q12 -8 19 5" stroke="#fffaf0" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-6 30 q12 24 24 0" fill="#fffaf0"/>` : "";
  const cab = g(56, L.cordeiro ? -88 : -80, hb, `${ore(-1)}${ore(1)}<ellipse rx="33" ry="32" fill="${L.rosto}"/><ellipse cx="${n1(8 + ox)}" cy="14" rx="20" ry="16" fill="#fff" opacity=".28"/>${la([[-20, -28, 15], [-2, -35, 17], [17, -29, 14]], L.la)}<circle cx="-16" cy="9" r="7" fill="#f0706a" opacity=".35"/><circle cx="29" cy="8" r="6" fill="#f0706a" opacity=".35"/>${olho(-9 + ox * 0.6)}${olho(17 + ox * 0.6)}<path d="M${n1(3 + ox)} 9 h10 l-5 6Z" fill="${TINTA}"/>${boca}${cara === "triste" && o.lagrima ? `<ellipse cx="-10" cy="${n1(8 + ((t * 40) % 26))}" rx="4" ry="6" fill="#8fd4f5"/>` : ""}${enf}`, S(t * 1.9 + k) * 4 + baixa);
  const d = o.deita ? 26 : 0;
  return g(x, y, [e * s * q, s * q], `${o.semSombra ? "" : `<ellipse rx="76" ry="11" fill="#000" opacity=".16"/>`}<g transform="translate(0 ${n1(pulo + d)}) rotate(${n1(suave(o.tomba, t))}) scale(1 ${resp.toFixed(4)})">${o.deita ? "" : pata([-36, PI]) + pata([26, 0])}<circle cx="-72" cy="${n1(-66 + S(t * 7 + k) * 5)}" r="15" fill="${L.som}"/>${la([[-46, -46, 31], [-14, -36, 35], [24, -38, 33], [46, -52, 26]], L.som)}${o.deita ? "" : pata([-46, 0]) + pata([38, PI])}${la([[-46, -58, 31], [-20, -76, 34], [14, -78, 33], [40, -62, 30], [-4, -54, 38]], L.la)}${L.manchas ? `<ellipse cx="-30" cy="-72" rx="22" ry="17" fill="${L.manchas}"/><ellipse cx="14" cy="-56" rx="17" ry="13" fill="${L.manchas}"/>` : ""}<path d="M-50 -64 q10 -12 20 -2 M-22 -46 q10 -12 20 -2 M0 -82 q10 -12 20 -2" stroke="${L.som}" stroke-width="5" fill="none" stroke-linecap="round"/>${cab}</g>`);
};
// lista de ovelhas: [nome, x, y, s, opções], a de trás primeiro
const rebanho = (t, l, o = {}) => l.map((q, i) => [q[2], ov(q[0], q[1], q[2], q[3], t, { ...(typeof o === "function" ? o(i, q) : o), ...(q[4] ?? {}) })]).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join("");
const comCordeiro = (x, y, s, t, o = {}, b = {}) => { const L = o.lado ?? 1; return J(x, y, s, t, { pose: "colo", ...o }) + ov("pingo", x + 4 * s, y - 72 * s, 0.98 * s, t, { deita: 1, semSombra: 1, dir: L, ...b }) + `<circle cx="${n1(x - 30 * s)}" cy="${n1(y - 80 * s)}" r="${n1(15 * s)}" fill="${PELE[0]}"/><circle cx="${n1(x + 38 * s)}" cy="${n1(y - 66 * s)}" r="${n1(15 * s)}" fill="${PELE[0]}"/>`; };
const pastor = (x, y, s, t, o = {}) => P("pastor", x, y, s, t, { pose: "cajado", cara: "feliz", mao: CAJADO, k: 2.4, ...o });
const jp = (x, y, s, t, o = {}) => J(x, y, s, t, { pose: "cajado", mao: CAJADO, ...o });
const PORTEIRO = { tunica: "#6f9a7a", manto: "#c9803f", faixa: "#5f3c20", pele: 3, cabelo: "#8a8278", barba: 1 };
const porteiro = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 3.6, ...o, roupa: PORTEIRO });
const LADRAO = { tunica: "#5a5068", manto: "#3d3550", veu: "#3d3550", faixa: "#2a2438", pele: 0, cabelo: "#2a1a0c", barba: 1 };
const ladrao = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 5.4, cara: "serio", ...o, roupa: LADRAO });
const MERC = { tunica: "#d9b04a", manto: "#8a5f8f", faixa: "#5a3a5f", pele: 1, cabelo: "#54361d", turbante: "#f0dca8" };
const merc = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 4.1, ...o, roupa: MERC });
const lobo = (t, k = 0, o = {}) => { const f = t * 16 + k, a = o.anda ? 1 : 0; return `<g transform="translate(0 ${n1(a ? -Math.abs(S(f)) * 16 : 0)})"><path d="M-96 -66 Q-160 ${n1((o.manso ? -40 : -90) + S(t * 6 + k) * 16)} -164 ${o.manso ? 6 : -30} Q-130 -34 -84 -40Z" fill="#6f7a92"/>${[[-66, 0], [-38, PI], [40, 0.4], [66, PI + 0.4]].map(([x, p]) => `<path d="M${x} -54 L${n1(x + (a ? S(f + p) * 34 : 0))} ${n1(-(a ? Math.max(0, C(f + p)) * 18 : 0) - 8)}" stroke="#6f7a92" stroke-width="22" stroke-linecap="round"/>`).join("")}<ellipse cx="-6" cy="-76" rx="96" ry="46" fill="#8993ab"/><ellipse cx="50" cy="-66" rx="44" ry="36" fill="#d9deea"/>${g(76, -124 + (o.manso ? 30 : 0), 1, `<path d="M-44 -26 L${o.manso ? -78 : -46} ${o.manso ? -44 : -92} L-4 -48Z M12 -50 L46 ${o.manso ? -74 : -92} L46 -24Z" fill="#6f7a92"/><ellipse rx="54" ry="48" fill="#8993ab"/><path d="M-8 -4 Q30 -14 74 8 Q80 30 40 40 Q0 44 -20 26Z" fill="#d9deea"/><ellipse cx="72" cy="8" rx="13" ry="10" fill="${TINTA}"/><path d="M4 28 Q40 ${o.manso ? 24 : 38} 66 24" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-10" cy="-12" r="12" fill="#ffe9a0"/><circle cx="28" cy="-14" r="12" fill="#ffe9a0"/><circle cx="-7" cy="-11" r="6.500" fill="${TINTA}"/><circle cx="31" cy="-13" r="6.500" fill="${TINTA}"/><path d="M-26 ${o.manso ? -28 : -36} L0 ${o.manso ? -36 : -26} M44 ${o.manso ? -28 : -38} L20 ${o.manso ? -38 : -28}" stroke="#4d566b" stroke-width="7" stroke-linecap="round"/>`, S(t * 2 + k) * 4 + (o.vira ?? 0))}</g>`; };

// ---- o campo e o aprisco ----
const PASTO = {
  dia: ["#b9dba0", "#93c97e", "#72b45f", "#efdcaa", "#5a9a4c"], ouro: ["#e3c27a", "#cbbd6a", "#a9b25a", "#f6e0a6", "#87933f"], tarde: ["#c98a66", "#b08a56", "#8f8a4c", "#e6bb84", "#70703a"],
  noite: ["#26335f", "#2c4068", "#33506e", "#566590", "#27405c"], madrugada: ["#a58fa6", "#93a08c", "#7da07a", "#ecd0b0", "#64866a"], tempestade: ["#4f5a6a", "#4a6260", "#48655a", "#7f8272", "#394f48"],
};
const pasto = (c, t, n = "dia", o = {}) => { const q = PASTO[n]; return cam(c, o.ceu ?? ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 90, 900), 0.1) : cam(c, nuvem(-180 + t * 14, 320, 1, 0.9, n === "tempestade" ? "#5a6478" : "#fff") + nuvem(820 + t * 9, 225, 0.85, 0.9, n === "tempestade" ? "#4a5368" : "#fff"), 0.2)) + (o.fundo ?? "") + cam(c, monte(890, 74, 0.9, q[0]), 0.35) + cam(c, monte(985, 42, 2.7, q[1]) + (o.semArvore ? "" : g(-230, 990, 0.95, arvore(t, 1, q[2], q[4])) + g(60, 975, 0.6, arvore(t, 4, q[2], q[4])) + g(1240, 985, 1.05, arvore(t, 3, q[2], q[4]))), 0.65) + (o.meio ?? "")
  + cam(c, `<path d="M-1200 1070 Q300 1026 2300 1076 V2400 H-1200Z" fill="${q[2]}"/>` + (o.caminho ? `<path d="M-1200 1160 Q300 1120 2300 1160 V1300 Q800 1268 -1200 1310Z" fill="${q[3]}"/>` : "") + (o.riacho ? `<path d="M-1200 1120 Q200 1090 900 1130 T2300 1110 V1172 Q1500 1190 800 1190 T-1200 1190Z" fill="#6fc0e2"/>${vezes(16, (i) => `<path d="M${n1(((sem(i) * 2600 + t * 120) % 2600) - 800)} ${n1(1128 + sem(i + 4) * 44)} q26 -8 52 0" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>`)}` : "") + vezes(16, (i) => { const x = -640 + i * 160 + sem(i) * 70, y = 1106 + sem(i + 5) * 270; return i % 2 && !o.semFlor && n !== "tempestade" && n !== "noite" ? g(x, y, 0.62, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0", "#b9a2ff"][i % 4])) : `<path d="M${n1(x)} ${n1(y)} q-6 -26 -16 -34 M${n1(x + 5)} ${n1(y)} q2 -30 4 -44 M${n1(x + 10)} ${n1(y)} q8 -22 20 -30" stroke="${q[4]}" stroke-width="7" fill="none" stroke-linecap="round"/>`; })); };
const PEDRAS = { dia: ["#c9b79a", "#b5a284", "#d9c9ac", "#9a886c"], ouro: ["#e0bd84", "#cda66c", "#ecce9a", "#ab8450"], tarde: ["#bd8a68", "#a87656", "#cf9c78", "#8a5f46"], noite: ["#5c648c", "#50587e", "#6a7299", "#3d4468"], madrugada: ["#b9a3a0", "#a5908e", "#cab5ae", "#87736f"], tempestade: ["#7a7a7e", "#6c6c72", "#88888c", "#55555c"] };
// muro de pedras soltas, com espinheiro em cima; base em y
const cerca = (x0, x1, y, h, n = "dia", k = 0) => { const q = PEDRAS[n], fil = Math.round(h / 40), a = h / fil; let s = `<rect x="${x0}" y="${n1(y - h)}" width="${x1 - x0}" height="${n1(h + 6)}" fill="${q[3]}"/>`; for (let r = 0; r < fil; r++) { let x = x0 - (r % 2 ? 34 : 0); let i = 0; while (x < x1) { const w = 58 + sem(i * 3.1 + r * 17 + k) * 44, xa = Math.max(x0, x), xb = Math.min(x1, x + w); if (xb - xa > 14) s += `<rect x="${n1(xa + 2)}" y="${n1(y - h + r * a + 2)}" width="${n1(xb - xa - 4)}" height="${n1(a - 4)}" rx="13" fill="${q[Math.floor(sem(i + r * 7 + k) * 3)]}"/>`; x += w; i++; } } return s + vezes(Math.floor((x1 - x0) / 46), (i) => `<path d="M${x0 + 6 + i * 46} ${n1(y - h + 4)} q14 -26 34 -4 M${x0 + 18 + i * 46} ${n1(y - h - 8)} l-8 -14 M${x0 + 30 + i * 46} ${n1(y - h - 10)} l7 -15" stroke="${n === "noite" ? "#39476a" : "#8a7a4e"}" stroke-width="6" fill="none" stroke-linecap="round"/>`); };
const portao = (u, n = "dia") => { const [a, b] = n === "noite" ? ["#6a5a72", "#54465e"] : ["#a87442", "#87582f"]; return `<g transform="translate(404 1188) skewY(${n1(16 * u)}) scale(${(1 - 0.72 * u).toFixed(3)} 1)">${[0, 46, 92, 138, 184, 230].map((x) => `<rect x="${x}" y="-150" width="40" height="150" rx="7" fill="${x % 92 ? b : a}"/>`).join("")}<path d="M0 -118 H270 M0 -40 H270 M6 -44 L262 -114" stroke="${n === "noite" ? "#43374e" : "#6b4426"}" stroke-width="16" stroke-linecap="round"/></g>`; };
// aprisco: muro ao fundo, chão de palha, ovelhas dentro, muro da frente com a porta entre x = 400 e 680. o: dentro, abre (0..1), vao (sem portão), frente
const aprisco = (c, t, n = "dia", o = {}) => { const q = PEDRAS[n]; return pasto(c, t, n, { semFlor: 1, ...(o.campo ?? {}) }) + cam(c, cerca(-760, 1860, 1010, 96, n, 3) + `<path d="M-760 1006 H1860 V1210 H-760Z" fill="${{ noite: "#4d5678", dia: "#e3cd92", ouro: "#ecca82", tarde: "#c9a068", madrugada: "#d9bd9c", tempestade: "#8a8674" }[n]}"/>${vezes(26, (i) => `<path d="M${n1(-700 + i * 98)} ${n1(1050 + sem(i) * 130)} l${n1(22 - sem(i + 2) * 44)} -10" stroke="#fff" stroke-opacity=".3" stroke-width="6" stroke-linecap="round"/>`)}` + (o.dentro ?? "") + cerca(-760, 400, 1194, 150, n, 1) + cerca(680, 1860, 1194, 150, n, 9) + (o.vao ? "" : portao(o.abre ?? 0, n)) + [388, 692].map((x) => `<rect x="${x - 24}" y="980" width="48" height="220" rx="10" fill="${q[1]}"/><rect x="${x - 32}" y="962" width="64" height="30" rx="10" fill="${q[2]}"/>`).join("") + (o.frente ?? "")); };
// o chão do aprisco visto de dentro, com o muro atrás
const PALHA = { noite: "#4d5678", dia: "#e3cd92", ouro: "#ecca82", tarde: "#c9a068", madrugada: "#d9bd9c", tempestade: "#8a8674" };
const dentroDoMuro = (n = "dia", y = 1010) => cerca(-760, 1860, y, 120, n, 3) + `<path d="M-1200 ${y - 2} H2300 V2400 H-1200Z" fill="${PALHA[n]}"/>${vezes(30, (i) => `<path d="M${n1(-700 + i * 86)} ${n1(y + 30 + sem(i) * 280)} l${n1(24 - sem(i + 2) * 48)} -11" stroke="#fff" stroke-opacity=".28" stroke-width="6" stroke-linecap="round"/>`)}`;
const luaCheia = (c, x, y, r = 74) => cam(c, clarao(x, y, r * 5.5, 0.5) + `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdf3cf"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y - r * 0.2)}" r="${n1(r * 0.2)}" fill="#efe0b0"/><circle cx="${n1(x + r * 0.32)}" cy="${n1(y + r * 0.3)}" r="${n1(r * 0.14)}" fill="#efe0b0"/>`, 0.14);
const zzz = (x, y, t, n = 3, s = 0.7) => vezes(n, (i) => { const u = (t * 0.6 + i / n) % 1; return g(x + u * 90 + S(u * 9) * 12, y - u * 170, s * (0.5 + u * 0.7), `<text font-family="Literata" font-weight="700" font-size="90" fill="#fff" stroke="#2a1608" stroke-width="8" paint-order="stroke" opacity="${(1 - u).toFixed(2)}">z</text>`); });
const sacoVazio = `<path d="M-40 -18 Q-56 60 -34 110 Q0 126 38 108 Q56 56 40 -18Z" fill="#7a6a58"/><path d="M-42 -14 Q0 2 42 -14" stroke="#4f4338" stroke-width="10" fill="none"/>`;
const cruzLonge = (x, y, s, cor = "#6b4a34") => g(x, y, s, `<rect x="-13" y="-250" width="26" height="256" rx="5" fill="${cor}"/><rect x="-78" y="-198" width="156" height="25" rx="5" fill="${cor}"/>`);

// ---- gente ----
// o cego de nascença curado, da história que vem logo antes
const CURADO = { tunica: "#e3b96a", manto: "#5a8a8f", faixa: "#7a4a2a", pele: 1, cabelo: "#3a2413", barba: 0 };
const curado = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 7.7, cara: "riso", ...o, roupa: CURADO });
const PARALITICO = { tunica: "#a9c4a0", manto: "#8a6a9a", faixa: "#5a4468", pele: 3, cabelo: "#9a9288", barba: 1 };
const paralitico = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 8.8, cara: "riso", ...o, roupa: PARALITICO });
const esteira = (s = 1, r = 0) => g(0, 0, s, `<rect x="-120" y="-26" width="240" height="52" rx="26" fill="#c9a062"/><path d="M-76 -26 V26 M-20 -26 V26 M36 -26 V26 M84 -26 V26" stroke="#8a6434" stroke-width="7"/><circle cx="-108" r="17" fill="#a87f44"/>`, r);
const talha = (s = 1) => g(0, 0, s, `<path d="M-40 -130 H40 L32 -104 Q78 -70 66 -20 Q58 6 36 8 H-36 Q-58 6 -66 -20 Q-78 -70 -32 -104Z" fill="#b8a690"/><ellipse cy="-130" rx="40" ry="11" fill="#7a1a2c"/><path d="M-66 -52 Q0 -34 67 -52" stroke="#8f7d68" stroke-width="8" fill="none"/>`);
const seixo = (s = 1) => g(0, 0, s, `<path d="M-34 8 Q-40 -24 -10 -32 Q26 -36 36 -8 Q38 14 14 18 Q-22 22 -34 8Z" fill="#a3978c"/><path d="M-10 -32 Q26 -36 36 -8 Q14 -20 -10 -32Z" fill="#c9beb2"/>`);
// lâmpadas da Dedicação: u acende uma a uma
const luzes = (x, y, s, t, n = 8, u = 1) => g(x, y, s, `<rect x="${-n * 29 - 14}" y="6" width="${n * 58 + 28}" height="22" rx="8" fill="#a8743f"/>` + vezes(n, (i) => g(-n * 29 + 29 + i * 58, 0, 0.62, lamparina(t + i * 0.4, 0.75 * cl(u * n - i)))));
const flocos = (t, n = 40, o = 0.85) => vezes(n, (i) => { const y = (sem(i + 7) * 1500 + t * (90 + sem(i) * 90)) % 1500 - 40, x = -480 + ((sem(i) * 2040 + S(t * 1.2 + i) * 50 + t * 40) % 2040); return `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(4 + sem(i + 3) * 6)}" fill="#fff" opacity="${(o * (0.4 + 0.6 * sem(i + 9))).toFixed(2)}"/>`; });
const bafo = (x, y, t, l = 1) => vezes(3, (i) => { const u = (t * 0.8 + i / 3) % 1; return `<ellipse cx="${n1(x + l * 90 * u)}" cy="${n1(y - 26 * u)}" rx="${n1(14 + 34 * u)}" ry="${n1(9 + 20 * u)}" fill="#fff" opacity="${(0.5 * (1 - u)).toFixed(2)}"/>`; });
// alpendre de Salomão no frio: luz clara e colunas
const alpendre = (c, t, o = {}) => galeria(c, t, o.n ?? "dia", { semLuz: 1 }) + multiplica("#b9c4dc", o.frio ?? 0.38) + (o.luz === 0 ? "" : cam(c, feixe(300, 200, 120, 1300, 60, 150, 0.2) + feixe(980, 200, 800, 1300, 60, 150, 0.2)));
const praca10 = (c, t, n = "dia") => vila(c, t, n, { casas: [-560, -240, 80, 1000, 1310, 1620] });
const planos = [];
