// inclui: 3-pecas.js
// peças do capítulo 12: os ramos, os gentios, a hora, a luz e as trevas, Isaías
const Q12 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 12,${v}`, t, d, ...o });
const outra = (d0, o = {}) => (t, d) => { const [a, b] = Array.isArray(o.z) ? o.z : [o.z ?? 1.15, (o.z ?? 1.15) + 0.06], z = lerp(a, b, ease(t / d)), [x, y] = o.em ?? [540, 800], [X, Y] = o.vai ?? [540, y], l = o.igual ? 1 : -1; return `<g transform="translate(${X} ${Y}) scale(${n1(l * z * 1000) / 1000} ${n1(z * 1000) / 1000}) translate(${-x} ${-y})">${d0(t, d)}</g>`; };
const de = (f, v, t, nome, i, como, o = {}) => ({ f, ref: `Jo 12,${v}`, t, de: [nome, i], como, d: () => ret("#444"), ...o });
const zum = (t, d, a, b, x = 540, y = 790) => [x, y, lerp(a, b, ease(t / d))];
const plateia = (t, y0, y1, n, s0, s1, o = {}) => povo(t, y0, y1, n, s0, s1, { ...LADOS, bracos: 1, pula: 14, ...o });
const comRamo = (n, x, y, s, t, o = {}) => P(n, x, y, s, t, { pose: "balancaRamo", cara: "riso", olhar: 0.6, cima: 0.2, mao: g(0, 0, 0.72, palma(1, -24 + S(t * 8 + (o.k ?? 0)) * 16)), ...o });
POSES.passa = (t) => ({ d: [126, -118 + S(t * 3) * 3], e: [-58, -80] });
POSES.acolhe = (t) => ({ d: [116, -106 + S(t * 2) * 4], e: [-116, -106 + S(t * 2) * 4] });
POSES.junto = (t) => ({ d: [40, -112 + S(t * 2) * 2], e: [-40, -112 + S(t * 2) * 2], frente: 1 });
POSES.erguido = (t) => ({ d: [96, -262 + S(t * 2) * 5], e: [-96, -262 + S(t * 2) * 5] });
POSES.tateia = (t) => ({ d: [128 + S(t * 3) * 10, -150 + S(t * 2) * 12], e: [84 + S(t * 2.6) * 10, -128], frente: 1 });
POSES.mostraGrao = (t) => ({ d: [106, -176 + S(t * 2) * 2], e: [30, -112], frente: 1 });
POSES.tapa12 = () => ({ d: [66, -216], e: [-66, -216], frente: 1 });
POSES.tapaOlhos = () => ({ d: [27, -214], e: [-27, -214], frente: 1 });
POSES.calada12 = (t) => ({ d: [8, -186 + S(t * 3) * 2], e: [-50, -96], frente: 1 });
POSES.tapaLuz = (t) => ({ d: [62, -262 + S(t * 3) * 3], e: [-60, -100], frente: 1 });
const LAZARO = { tunica: "#e6d3a6", manto: "#5f8f7a", pele: 3, cabelo: "#5a3520", barba: 1, faixa: "#8a5a2e" };
const lazaro = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 6.3, cara: "riso", ...o, roupa: LAZARO });
const GREGOS = [["homem2", { tunica: "#f4f0e4", manto: "#4f7fb5", faixa: "#2f5a8a", pele: 0, cabelo: "#c98f4a" }], ["mulher", { tunica: "#f4e8dc", manto: "#d9825a", veu: 0, coque: 1, faixa: "#b5553a", pele: 3, cabelo: "#6b3f22" }], ["homem", { tunica: "#f4f0e4", manto: "#6a9a7a", faixa: "#3f6a4f", pele: 4, cabelo: "#17100a" }]];
const grego = (i, x, y, s, t, o = {}) => P(GREGOS[i][0], x, y, s, t, { k: i * 2.1 + 2, ...o, roupa: { ...GREGOS[i][1], barba: i === 2 ? 1 : 0 } });
const FARISEUS = [
  { tunica: "#efe3c8", manto: "#46588a", turbante: "#f7efdc", faixa: "#46588a", cabelo: "#6b5a4a", pele: 0, barba: 2 },
  { tunica: "#dccfa6", manto: "#6a4f7a", turbante: "#efe6d0", faixa: "#6a4f7a", cabelo: "#2a1a0c", pele: 3, barba: 1 },
  { tunica: "#d8d2e0", manto: "#4f6f62", turbante: "#e9dcc0", faixa: "#4f6f62", cabelo: "#d9d2c4", pele: 0, barba: 2 },
];
const fari = (i, x, y, s, t, o = {}) => P("fariseu", x, y, s, t, { k: i * 2.3 + 1, cara: "sereno", ...o, roupa: FARISEUS[i % 3] });
const chefeC = (i, x, y, s, t, o = {}) => chefe(i, x, y, s, t, { cara: "sereno", ...o, roupa: { pele: i % 2 ? 3 : 0 } });
const ISAIAS = { tunica: "#efe0bd", manto: "#8f4a2c", faixa: "#d9a94a", pele: 1, cabelo: "#ece6d8", longo: 1, barba: 2 };
const isaias = (x, y, s, t, o = {}) => P("simeao", x, y, s, t, { k: 3.7, cara: "sereno", ...o, roupa: { ...ISAIAS, aureola: 0 } });
const GENTE = ["mulher", "homem", "idoso", "mulher2", "homem2", "idosa", "menina", "menino2", "menino", "menina2"];
// [quem, x, y, escala, opções]: quem está à direita do meio olha para a esquerda
const turma = (t, l, o = {}) => l.map(([n, x, y, s, q], i) => { const p = { dir: x < 540 ? 1 : -1, olhar: 0.7, cara: "feliz", pose: i % 2 ? "peito" : "maos", k: i * 1.7 + 1, ...o, ...(q ?? {}) }; return n === "jesus" ? J3(x, y, s, t, p) : DOZE[n] ? ap(n, x, y, s, t, p) : P(n, x, y, s, t, p); }).join("");
// o chão e o céu lisos, para as visões
const chao12 = (c, t, n, cor, cor2, y = 1120) => cam(c, ceu(n), 0.08) + (n === "noite" || n === "breu" ? cam(c, estrelas(t, 90, 950), 0.12) : cam(c, nuvem(-160 + t * 12, 330, 1, 0.85) + nuvem(780 + t * 9, 270, 0.9, 0.85), 0.2)) + cam(c, monte(y - 90, 44, 1.2, cor2), 0.4) + cam(c, `<path d="M-1300 ${y} Q500 ${y - 34} 2400 ${y} V2500 H-1300Z" fill="${cor}"/>`);
const escuro = (x, y, r, o = 0.85, cor = "#0b0a22") => `<radialGradient id="esc12" gradientUnits="userSpaceOnUse" cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(1, r))}"><stop offset=".25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${o}"/></radialGradient><rect x="-1500" y="-1500" width="4080" height="4920" fill="url(#esc12)"/>`;
// a treva: fumaça escura que chega pelo chão e pelos lados
const treva = (t, u, l = 1, cor = "#1a1638") => `<radialGradient id="tv${cor.slice(1)}"><stop offset=".35" stop-color="${cor}"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient>` + vezes(16, (i) => { const x = 540 + l * lerp(1500, -200 + (i % 7) * 150, u) + S(t * 0.8 + i) * 26, y = 360 + ((i * 197) % 900); return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(430 + sem(i) * 200)}" ry="${n1(190 + sem(i + 4) * 90)}" fill="url(#tv${cor.slice(1)})" opacity=".8"/>`; });
const nuvensO = (t, y, n = 9, cor = "#fff6dc") => vezes(n, (i) => nuvem(-640 + i * 290 + S(t * 0.6 + i) * 20, y + (i % 2) * 46, 1.7, 1, i % 3 ? cor : "#ffeab8"));
const ondasDeVoz = (x, y, t, cor = "#fff") => vezes(6, (i) => { const v = (t * 0.5 + i / 6) % 1; return `<circle cx="${x}" cy="${y}" r="${n1(90 + 900 * v)}" fill="none" stroke="${cor}" stroke-width="${n1(14 * (1 - v) + 2)}" opacity="${(0.6 * S(v * PI)).toFixed(2)}"/>`; });
const ceuAberto = (t, x = 540, y = 360, u = 1) => clarao(x, y, 1000 * u, 1) + raios(x, y, 1500 * u, t, 34, 0.5) + vezes(8, (i) => { const l = i % 2 ? 1 : -1; return nuvem(x + l * (150 + (i >> 1) * 170 + 130 * u) - 90, y + 20 + ((i * 53) % 130), 1.6, 1, i % 3 ? "#fff1d8" : "#ffdca8"); });
const grao = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 -40 Q26 -16 18 20 Q10 42 0 42 Q-10 42 -18 20 Q-26 -16 0 -40Z" fill="#e8b04a"/><path d="M0 -36 V34" stroke="#a8702a" stroke-width="5" stroke-linecap="round"/><path d="M-10 -14 q-6 18 0 32" stroke="#fff3cf" stroke-width="5" fill="none" stroke-linecap="round"/>`, r);
const espiga = (t, k = 0, s = 1) => g(0, 0, s, `<path d="M0 0 Q${n1(S(t * 1.6 + k) * 8)} -110 ${n1(S(t * 1.6 + k) * 22)} -230" stroke="#c9963a" stroke-width="8" fill="none"/><path d="M0 -60 q40 -40 66 -14" stroke="#b5a04a" stroke-width="8" fill="none" stroke-linecap="round"/>${g(S(t * 1.6 + k) * 22, -230, 1, vezes(9, (i) => `<ellipse cx="${i % 2 ? 11 : -11}" cy="${-i * 14}" rx="10" ry="16" fill="${i % 3 ? "#f0bd52" : "#ffd97a"}" transform="rotate(${i % 2 ? 26 : -26} ${i % 2 ? 11 : -11} ${-i * 14})"/>`), S(t * 1.6 + k) * 7)}`);
const cruz12 = (s = 1, a = "#9a6538", b = "#7d4f2a") => g(0, 0, s, `<rect x="-17" y="-330" width="34" height="334" rx="6" fill="${a}"/><rect x="-104" y="-262" width="208" height="33" rx="6" fill="${a}"/><path d="M6 -330 H17 V4 H6Z M-104 -238 H104 V-229 H-104Z" fill="${b}"/>`);
// coração de pedra: u vai de 0 (vivo) a 1 (pedra)
const coracao12 = (t, u = 1, s = 1) => g(0, 0, s * (1 + 0.03 * S(t * 5) * (1 - u)), `<path d="M0 120 C-190 0 -170 -130 -80 -130 Q-24 -130 0 -78 Q24 -130 80 -130 C170 -130 190 0 0 120Z" fill="#d9584a"/><path d="M-98 -84 Q-120 -40 -96 0" stroke="#fff" stroke-opacity=".5" stroke-width="16" fill="none" stroke-linecap="round"/>` + op(u, `<path d="M0 120 C-190 0 -170 -130 -80 -130 Q-24 -130 0 -78 Q24 -130 80 -130 C170 -130 190 0 0 120Z" fill="#8d8a94"/><path d="M0 120 C120 40 164 -30 150 -84 Q130 -20 40 40 Q10 60 0 120Z" fill="#6f6c78"/><path d="M-90 -90 l34 30 l-14 34 l40 26 M60 -110 l-18 40 l30 24 M-30 40 l30 -14 l26 26" stroke="#5a5764" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`));
// lampadinhas de barro na mão
const comLuz = (n, x, y, s, t, o = {}) => clarao(x + (o.dir ?? 1) * 60 * s, y - 120 * s, 190 * s, 0.8) + P(n, x, y, s, t, { pose: "lampada", cara: "riso", olhar: 0.4, ...o, mao: g(-6, -10, 0.8, lamparina(t + (o.k ?? 0))) });
const mold12 = (id, x, y, r, c, cor = "#ffe9b0") => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${n1(Math.max(0.1, r))}"/></clipPath>${clarao(x, y, r * 1.5, 0.6)}<g clip-path="url(#${id})">${c}</g><circle cx="${x}" cy="${y}" r="${n1(r)}" fill="none" stroke="${cor}" stroke-width="12"/>`;
const salaSin = (c, t, o = {}) => galeria(c, t, "noite", o);
const planos = [];
