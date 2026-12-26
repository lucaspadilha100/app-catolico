// inclui: pecas-especiais-abril.js
// peças dos vídeos das datas grandes de maio: Ascensão, Fátima e Pentecostes
// Matias entra no lugar de Judas (At 1,26): só os vídeos depois da escolha usam o índice 11
ONZE.push(["homem2", { tunica: "#9fb59a", manto: "#a8683f", pele: 1, cabelo: "#3a2413", barba: 1 }]);
POSES.eleva = (t) => ({ d: [116, -262 + S(t * 2) * 4], e: [-116, -262 + S(t * 2) * 4] });
const fila = (t, ids, x0, x1, y, s, f = () => ({})) => ids.map((i, k) => { const x = ids.length > 1 ? lerp(x0, x1, k / (ids.length - 1)) : x0; return apostolo(i, x, y + (k % 2) * 12, s, t, { dir: x > 540 ? -1 : 1, cara: "feliz", ...f(k, i) }); }).join("");
const osOnze = (t, f, y = 1300) => fila(t, [4, 5, 6, 7, 8, 9], 90, 990, y - 105, 1.1, f) + fila(t, [0, 1, 3, 2, 10], 120, 960, y, 1.45, f);
const oliveira = (t, k = 0) => arvore(t, k, "#8fa67a", "#74895f");
const olivais = (n = "ouro") => (c, t) => colinas(c, t, n) + cam(c, g(70, 1130, 0.9, oliveira(t)) + g(1010, 1130, 1, oliveira(t, 2)));
const nuvens = (x, y, s, o = 1) => op(o, clarao(x, y, 360 * s, 0.9) + nuvem(x - 250 * s, y + 20 * s, 1.1 * s, 1, "#fff6e2") + nuvem(x + 40 * s, y + 24 * s, 1.1 * s, 1, "#fff6e2") + nuvem(x - 130 * s, y + 60 * s, 1.35 * s, 1, "#fffdf6"));
const sobeAoCeu = (t, x, y0, y1, s, d = 3, o = {}) => vivo(x, lerp(y0, y1, ease(t / d)), s, t, { voa: 1, cima: -0.4, ...o });
const casario = (n = "dia", o = {}) => (c, t) => colinas(c, t, n) + cam(c, vezes(9, (i) => g(-420 + i * 235, 1060 + (i % 2) * 16, 0.9, casa(230, 270 + ((i * 53) % 90), ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))), 0.85) + cam(c, `<path d="M-900 1070 Q540 1030 2000 1070 V2400 H-900Z" fill="${o.chao ?? "#e2c793"}"/>`);

// Fátima
const LUCIA = { tunica: "#7a5a7f", manto: "#b98a5a", veu: "#e6c98e", pele: 1, cabelo: "#2a1a10", trancas: 0, faixa: "#4f3a55" };
const FRANCISCO = { tunica: "#a9825a", manto: "#6f7f5a", turbante: "#55705f", pele: 1, cabelo: "#2a1a10", faixa: "#5a4327", aureola: 1 };
const JACINTA = { tunica: "#c9705a", manto: "#d9a06a", veu: "#f0e2c6", pele: 0, cabelo: "#4a2e18", trancas: 0, faixa: "#8a3f30", aureola: 1 };
const lucia = (x, y, s, t, o = {}) => P("menina", x, y, s * 1.06, t, { k: 1.4, cara: "feliz", ...o, roupa: LUCIA });
const francisco = (x, y, s, t, o = {}) => P("menino", x, y, s, t, { k: 3.1, cara: "feliz", ...o, roupa: FRANCISCO });
const jacinta = (x, y, s, t, o = {}) => P("menina2", x, y, s * 0.88, t, { k: 5.2, cara: "feliz", ...o, roupa: JACINTA });
const pastorinhos = (t, l, s, f = () => ({}), y = 1290) => lucia(l[0], y, s, t, f(0)) + francisco(l[1], y + 14, s, t, f(1)) + jacinta(l[2], y, s, t, f(2));
const deJoelhos = (t, l, s, f = () => ({}), y = 1300) => [["menina", LUCIA, 1.06], ["menino", FRANCISCO, 1], ["menina2", JACINTA, 0.88]].map(([p, r, e], i) => ajoelhado(p, l[i], y, s * e, t, { roupa: r, k: i * 1.9 + 1, cara: "feliz", ...f(i) })).join("");
const tercoBranco = (s = 1) => g(0, 0, s, `<path d="M0 60 Q-74 20 -62 -44 Q-40 -96 0 -96 Q40 -96 62 -44 Q74 20 0 60 V112" stroke="#d9c48a" stroke-width="5" fill="none"/>${vezes(20, (i) => { const a = (i / 20) * 2 * PI + 0.16; return `<circle cx="${n1(S(a) * 63)}" cy="${n1(-18 + C(a) * 78)}" r="10" fill="${i % 5 ? "#fff" : OURO}" stroke="#d9c48a" stroke-width="2"/>`; })}<path d="M0 104 V166 M-20 124 H20" stroke="${OURO}" stroke-width="12" stroke-linecap="round"/>`);
const coracaoDela = (t) => clarao(0, 0, 60, 0.9) + g(0, 0, 0.42 * (1 + 0.05 * S(t * 5)), `<path d="M0 44 C-70 0 -56 -58 0 -30 C56 -58 70 0 0 44Z" fill="#d9574f" stroke="${OURO}" stroke-width="8"/>`);
// branca, manto com borda dourada, cordão de ouro e terço branco nas mãos
const senhoraDeFatima = (x, y, s, t, o = {}) => {
  const k = 2.3, q = { k, cara: "feliz", pose: "ora", ...o, roupa: { tunica: "#ffffff", manto: "#f7f4ea", veu: "#fffdf4", faixa: "#ffffff" } }, sw = S(t * 1.7 + k) * 3;
  return clarao(x, y - 150 * s, 400 * s, 0.95) + raios(x, y - 160 * s, 350 * s, t, 22, 0.4) + P("maria", x, y, s, t, q)
    + junto("maria", x, y + (o.voa ? S(t * 2.2 + k) * 12 : 0), s, t, q, `<path d="M-16 -160 Q-8 -96 ${n1(-16 + sw)} -8 Q-44 -6 ${n1(-63 + sw)} -15" stroke="${OURO}" stroke-width="6" fill="none"/><path d="M8 -112 Q24 -96 26 -62" stroke="${OURO}" stroke-width="4" fill="none"/><circle cx="26" cy="-54" r="9" fill="${OURO}"/>`
      + (q.pose === "ora" || q.pose === "maos" ? g(q.pose === "ora" ? -4 : 44, -74, 0.44, tercoBranco()) : "")
      + (o.coracao ? g(30, -150, 1, coracaoDela(t)) : "")
      + g(0, -218 + S(t * 2.6 + k), 1, `<path d="M-62 28 Q-56 -34 ${n1((q.olhar ?? 0) * 9.5)} -40 Q56 -34 62 28" stroke="${OURO}" stroke-width="6" fill="none"/>`, S(t * 1.9 + k) * 2 + (q.olhar ?? 0) * 3));
};
const azinheira = (t, s = 1) => g(0, 0, s, `<ellipse cy="6" rx="120" ry="16" fill="#000" opacity=".14"/><path d="M-12 4 Q-4 -50 -30 -96 M8 4 Q6 -60 34 -100" stroke="#6b4a2e" stroke-width="20" fill="none" stroke-linecap="round"/>` + g(0, -110, 1, `<circle cx="-70" cy="0" r="56" fill="#4f7a4a"/><circle cx="70" cy="0" r="58" fill="#4f7a4a"/><circle cy="-22" r="70" fill="#5f8f56"/><circle cx="-34" cy="16" r="48" fill="#5f8f56"/><circle cx="38" cy="18" r="46" fill="#568550"/>`, S(t * 1.5) * 2));
const naAzinheira = (x, y, s, t, o = {}) => senhoraDeFatima(x, y - 214 * s * 0.62, s, t, o) + g(x, y, s * 0.62, azinheira(t)) + nuvem(x - 92 * s * 0.56, y - 184 * s * 0.62, 0.56 * s, 1);
const cova = (n = "dia") => (c, t) => colinas(c, t, n) + cam(c, g(-40, 1140, 0.8, arvore(t, 1, "#6f8f56", "#587546")) + g(1130, 1140, 0.8, arvore(t, 3, "#6f8f56", "#587546")));
const aldeia = (t) => [[130, 1130, 0.8], [360, 1110, 0.7], [860, 1112, 0.75], [1030, 1135, 0.8]].map(([x, y, s], i) => g(x, y, s, casaDeTelha(250, 210 + (i % 2) * 26, "#fbf6ea"))).join("");
const igrejinhaBranca = (s = 1) => g(0, 0, s, `<rect x="-170" y="-300" width="340" height="302" fill="#fffaf0"/><path d="M-200 -292 L0 -430 L200 -292Z" fill="#b5553a"/><rect x="-52" y="-520" width="104" height="180" fill="#fffaf0"/><path d="M-66 -516 L0 -610 L66 -516Z" fill="#b5553a"/><path d="M0 -606 V-664 M-20 -644 H20" stroke="${OURO}" stroke-width="11" stroke-linecap="round"/><path d="M-26 -400 V-456 Q0 -492 26 -456 V-400Z" fill="#7d8fa0"/><path d="M-44 0 V-130 Q0 -190 44 -130 V0Z" fill="#8a5a34"/><circle cy="-240" r="28" fill="#8fc7de"/>`);

// Pentecostes
const lingua = (t, k = 0, s = 1) => g(0, 0, s, `<circle cy="-30" r="78" fill="url(#clarao)" opacity=".8"/><path d="M-19 0 Q-32 -38 ${n1(S(t * 9 + k) * 7)} ${n1(-84 - S(t * 13 + k) * 7)} Q32 -38 19 0 Q0 13 -19 0Z" fill="#f2632e"/><path d="M-12 0 Q-19 -26 ${n1(S(t * 9 + k) * 4)} ${n1(-54 - S(t * 13 + k) * 5)} Q19 -26 12 0 Q0 9 -12 0Z" fill="#ffb03a"/><path d="M-5 0 Q-8 -14 0 -26 Q8 -14 5 0Z" fill="#fff3c0"/>`);
const sobre = (x, y, s, t, k, u = 1, alto = 306) => u <= 0 ? "" : op(Math.min(1, u * 2), g(x, y - alto * s - 260 * (1 - ease(u)), 0.95 * s, lingua(t, k)));
const VAGAS = [...[4, 5, 6, 7, 8, 9, 10, 11].map((i, k) => [i, 72 + k * 134, 1000 + (k % 2) * 10, 1.06]), [1, 118, 1262, 1.5], [0, 318, 1285, 1.55], [3, 762, 1285, 1.55], [2, 962, 1262, 1.5]];
// os Doze com Maria no meio; fogo = instante em que as línguas começam a pousar
const reunidos = (t, o = {}) => { const f = o.f ?? (() => ({})), u = (k) => o.fogo === undefined ? 0 : cl((t - o.fogo - k * 0.04) / 0.6);
  const um = ([i, x, y, s], k) => apostolo(i, x, y, s, t, { dir: x > 540 ? -1 : 1, cara: "reza", pose: "ora", olhar: 0.2, cima: 0.2, ...f(k, i) }) + sobre(x, y, s, t, k, u(k), 286);
  return VAGAS.slice(0, 8).map(um).join("") + `<rect x="-300" y="1000" width="1700" height="150" fill="#b98352"/><path d="M-300 1012 H1400" stroke="#d9a878" stroke-width="16"/>` + VAGAS.slice(8).map((v, k) => um(v, k + 8)).join("") + P("maria", 540, 1290, 1.75, t, { k: 2.3, cara: "reza", pose: "ora", cima: 0.2, ...(o.maria ?? {}) }) + sobre(540, 1290, 1.75, t, 20, u(5), 322); };
const ventania = (t, n = 11, cor = "#fffdf0") => vezes(n, (i) => { const u = (t * (0.75 + sem(i) * 0.4) + sem(i + 9)) % 1, y = 360 + (i / n) * 820, x = -500 + u * 1900; return `<path d="M${n1(x)} ${n1(y + S(u * 7 + i) * 26)} q90 -40 180 0 t180 0 q70 -26 60 -62 q-14 -30 -44 -10" stroke="${cor}" stroke-width="${10 - (i % 3) * 2}" fill="none" stroke-linecap="round" opacity="${(0.85 * S(u * PI)).toFixed(2)}"/>`; });
const folhasAoVento = (t, n = 14) => vezes(n, (i) => { const u = (t * 0.6 + sem(i)) % 1; return g(-100 + u * 1300, 420 + sem(i + 4) * 760 + S(u * 9 + i) * 50, 1, `<path d="M-18 0 Q0 -16 20 0 Q0 14 -18 0Z" fill="${["#d9a04a", "#8fb878", "#c9705a"][i % 3]}"/>`, u * 700 + i * 40); });
// quem veio de longe (At 2,9-11), todos com respeito e roupa do seu lugar
const POVOS = [["homem", { tunica: "#c9553f", manto: "#e8c46a", turbante: "#f1e8d2", pele: 1, barba: 2 }], ["mulher", { tunica: "#e0c07a", manto: "#3f8f8a", veu: "#3f8f8a", pele: 3 }], ["homem2", { tunica: "#f3ead2", manto: "#c98a3a", pele: 4 }], ["homem", { tunica: "#d9d2c0", manto: "#7a5a9a", pele: 0, cabelo: "#8a5527", barba: 0 }], ["mulher2", { tunica: "#d9663a", manto: "#8a4a7a" }], ["homem", { tunica: "#7fa06a", manto: "#efe0b8", turbante: "#c9705a", pele: 2 }], ["idoso", { tunica: "#a8c0b0", manto: "#6a7f9a" }], ["mulher", { tunica: "#d98aa0", manto: "#e8d2a0", veu: "#e8d2a0", pele: 1 }]];
const deLonge = (i, x, y, s, t, o = {}) => P(POVOS[i][0], x, y, s, t, { k: i * 2.1 + 1, dir: x > 540 ? -1 : 1, cara: "surpresa", ...o, roupa: POVOS[i][1] });
const gente = (t, l, f = () => ({})) => l.map(([i, x, y, s], k) => deLonge(i, x, y, s, t, f(k, i))).join("");
