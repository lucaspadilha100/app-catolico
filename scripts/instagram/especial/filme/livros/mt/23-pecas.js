// inclui: ../lc/20-pecas.js
// peças do capítulo 23 de Mateus: os que dizem e não fazem (rostos de todo tipo, de ontem e de hoje), o escriba bom, a porta, o altar, o espelho
const A23 = (v, t, d, o = {}) => ({ f: o.g ?? v, ref: `Mt 23,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const Q23 = (v, txt, fundo, a, b, dentro, o = {}) => A23(v, txt, (t, d) => { const u = ease(t / d), c = [0, 1, 2].map((i) => lerp(a[i], b[i], u)); return fundo(c, t, d) + cam(c, dentro(t, d)); }, o);
const H23 = [
  ["homem", { tunica: "#e6d3b0", manto: "#7a4a5a", turbante: "#f1e8d2", faixa: "#5a3442", pele: 1, cabelo: "#2a1a10", barba: 1 }],
  ["idoso", { tunica: "#dfe2d0", manto: "#4f6a88", turbante: "#e8dcc0", faixa: "#38506a", pele: 0, cabelo: "#efece4", calvo: 0 }],
  ["homem", { tunica: "#d9c9a4", manto: "#3f6f6a", faixa: "#2c524e", pele: 3, cabelo: "#17100a", barba: 0 }],
  ["homem", { tunica: "#f0dfc0", manto: "#8a5a2e", turbante: "#d9c08a", faixa: "#6b4422", pele: 0, cabelo: "#a5552c", barba: 1 }],
  ["homem2", { tunica: "#d8cfe0", manto: "#6b4a86", faixa: "#4c3462", pele: 4, cabelo: "#17100a", barba: 1 }],
].map(([q, r]) => veste11(q, r));
const bom23 = veste11("fariseu", { tunica: "#efe4cc", manto: "#6f9a72", turbante: "#fbf3df", barba: 1, cabelo: "#8a5a34", pele: 3, faixa: "#4f7a56" });
// gente de hoje: a mesma cabeça, camisa e calça
const hoje23 = (tipo, roupa, calca) => (x, y, s, t, o = {}) => { const k = o.k ?? 1, w = S(t * 1.7 + k) * 3, e = o.dir ?? 1; return P(tipo, x, y, s, t, { ...o, k, roupa }) + (o.ajoelha ? "" : g(x, y, [s * e, s], `<path d="M-60 -84 Q0 -68 60 -84 L${n1(67 + w)} -13 Q36 -4 8 -9 L1 -50 L-6 -9 Q-34 -4 ${n1(-67 + w)} -13Z" fill="${calca}"/><path d="M-60 -84 Q0 -68 60 -84 V-74 Q0 -58 -60 -74Z" fill="#3a2a20"/>`, (o.tomba ?? 0) + S(t * 1.5 + k) * 1.1)); };
const rapaz23 = hoje23("homem", { tunica: "#e8efe9", manto: "#e8efe9", faixa: "#e8efe9", pele: 1, cabelo: "#3b2412", barba: 0 }, "#3f5a80");
const moca23 = hoje23("mulher2", { tunica: "#f0a58a", manto: "#f0a58a", faixa: "#f0a58a", pele: 4, cabelo: "#17100a" }, "#4a4660");
const senhora23 = hoje23("mulher", { tunica: "#b9d6b0", manto: "#b9d6b0", faixa: "#b9d6b0", pele: 0, cabelo: "#b9b0a8", veu: 0, longo: 1 }, "#6a5a4a");
const velho23 = hoje23("idoso", { tunica: "#d9c48a", manto: "#d9c48a", faixa: "#d9c48a", pele: 2, cabelo: "#f3f0e8", barba: 0 }, "#5a5048");
const celular23 = `<rect x="-20" y="-42" width="40" height="74" rx="8" fill="#23252e"/><rect x="-15" y="-34" width="30" height="56" rx="4" fill="#9fd8f5"/>`;
POSES.brochada23 = (t) => ({ d: [118, -190 + S(t * 4) * 46], e: [-58, -84] });
POSES.empurra23 = (t) => ({ d: [104, -152 + S(t * 3) * 3], e: [70, -118 + S(t * 3) * 3] });
POSES.bate23 = (t) => ({ d: [22, -128 + Math.max(0, S(t * 7)) * 16], e: [-52, -84], frente: 1 });
const venda23 = (x, y, s, cor = "#c9566a") => g(x, y, s, `<path d="M-62 -14 Q0 -30 62 -14 V14 Q0 -2 -62 14Z" fill="${cor}"/><path d="M-62 0 l-26 -14 l6 26Z M-60 8 l-22 20 l22 2Z" fill="${cor}"/>`);
// a porta do Reino, cheia de luz; ab = quanto as folhas estão abertas
const portao23 = (t, ab, s = 1) => { const folha = `<path d="M0 0 V-380 Q95 -470 190 -470 V0Z" fill="#a56d3f"/><path d="M64 0 V-430 M128 0 V-458" stroke="#7d4f2a" stroke-width="8"/><path d="M0 -120 H190 M0 -330 H190" stroke="${OURO}" stroke-width="14"/><circle cx="160" cy="-220" r="13" fill="${OURO}"/>`; return clarao(0, -240 * s, 620 * s, 0.9) + g(0, 0, s, `<path d="M-190 0 V-380 Q0 -560 190 -380 V0Z" fill="#fff8e0"/>${raios(0, -240, 230, t, 16, 0.5)}<clipPath id="pt23"><path d="M-190 0 V-380 Q0 -560 190 -380 V0Z"/></clipPath><g clip-path="url(#pt23)"><g transform="translate(-190 0) scale(${n1((1 - ab) * 100) / 100} 1)">${folha}</g><g transform="translate(190 0) scale(${n1(-(1 - ab) * 100) / 100} 1)">${folha}</g></g><path d="M-206 0 V-384 Q0 -580 206 -384 V0" stroke="#f0c964" stroke-width="30" fill="none"/>`); };
const ouroFundo23 = (cor = "#e6cf98", y = 1130) => (c, t) => cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 620, 1100, 0.8), 0.3) + cam(c, `<path d="M-1300 ${y} Q540 ${y - 40} 2400 ${y} V2600 H-1300Z" fill="${cor}"/>`);
const noiteFundo23 = (cor = "#2c3557") => (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 900), 0.12) + cam(c, `<path d="M-1300 1130 Q540 1090 2400 1130 V2600 H-1300Z" fill="${cor}"/>`);
const patio23 = (n = "dia") => (c, t) => atrio(c, t, n);
const arcadas23 = (n = "dia") => (c, t) => galeria(c, t, n);
const rua23 = (n = "dia", luz = 0) => (c, t) => vila(c, t, n, { luz });
const monte23 = (n = "tarde") => (c, t) => campo(c, t, n, { cidade: [660, 960, 1.45], luz: n === "noite" ? 1 : 0 });
const nuvens23 = (t, n = 7, y = 300, o = 1) => op(o, vezes(n, (i) => nuvem(-640 + i * 300 + S(t * 0.6 + i) * 30, y + (i % 3) * 90, 1.9, 0.95, i % 2 ? "#5a5874" : "#6d6a88")));
// o altar dos sacrifícios, aceso
const altar23 = (t, s = 1) => g(0, 0, s, altar7(1)) + [-90, 0, 90].map((x, i) => g(x * s, -232 * s, (i === 1 ? 2.1 : 1.6) * s, chama(t + i * 0.7))).join("") + clarao(0, -300 * s, 300 * s, 0.7);
const oferta23 = (s = 1) => g(0, 0, s, cesto(g(-36, -20, 0.8, pao()) + g(36, -18, 0.8, pao(1)) + g(0, -44, 0.8, pao(2))));
const laco23 = (s = 1, r = 0) => g(0, 0, s, `<path d="M-150 -14 Q0 24 150 -14" stroke="#a5703f" stroke-width="22" fill="none"/><path d="M-6 6 q-70 -70 -86 -14 q12 40 86 14 q70 -70 86 -14 q-12 40 -86 14 M-6 8 l-44 74 M6 8 l44 74" stroke="#8a5a2e" stroke-width="18" fill="none" stroke-linecap="round"/>`, r);
const mosquito23 = (t) => `<ellipse cx="-13" cy="${n1(-22 + S(t * 60) * 5)}" rx="17" ry="9" fill="#dfe8f2" opacity=".85" transform="rotate(34)"/><ellipse cx="13" cy="${n1(-22 - S(t * 60) * 5)}" rx="17" ry="9" fill="#dfe8f2" opacity=".85" transform="rotate(-34)"/><ellipse rx="22" ry="8" fill="#3a3340"/><circle cx="24" cy="-2" r="9" fill="#3a3340"/><path d="M31 0 L50 12 M-8 6 l-8 20 M2 7 l0 20 M12 6 l8 20" stroke="#3a3340" stroke-width="4" stroke-linecap="round"/>`;
const pincel23 = g(14, -10, 0.9, `<rect x="-8" y="-20" width="16" height="96" rx="6" fill="#8a5a34"/><path d="M-34 -20 H34 L28 -74 H-28Z" fill="#fffaf0"/><rect x="-36" y="-26" width="72" height="18" rx="6" fill="#c9973a"/>`, 74);
const balde23 = `<path d="M-52 -70 H52 L40 6 H-40Z" fill="#9a7048"/><ellipse cy="-70" rx="52" ry="13" fill="#fffaf0"/><path d="M-50 -72 Q0 -150 50 -72" stroke="#6b4a2e" stroke-width="8" fill="none"/>`;
const mascara23 = (s = 1, r = 0) => g(0, 0, s, `<ellipse rx="58" ry="66" fill="#fbf3df" stroke="#c9a062" stroke-width="8"/><path d="M-32 -12 q12 -14 24 0 M8 -12 q12 -14 24 0" stroke="${TINTA}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-26 20 Q0 48 26 20" stroke="${TINTA}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-36" cy="12" r="10" fill="#f0a08a"/><circle cx="36" cy="12" r="10" fill="#f0a08a"/>`, r);
// o espelho de pé: cada um se vê nele
const espelho23 = (x, y, s, id, dentro) => g(x, y, s, `<clipPath id="${id}"><path d="M-190 -20 V-470 Q0 -660 190 -470 V-20Z"/></clipPath><path d="M-190 -20 V-470 Q0 -660 190 -470 V-20Z" fill="#cfe4ea"/><g clip-path="url(#${id})">${dentro}<path d="M-190 -200 L60 -640 H140 L-190 -60Z" fill="#fff" opacity=".16"/></g><path d="M-190 -20 V-470 Q0 -660 190 -470 V-20Z" fill="none" stroke="#a5703f" stroke-width="34"/><path d="M-190 -20 V-470 Q0 -660 190 -470 V-20Z" fill="none" stroke="${OURO}" stroke-width="10"/><path d="M-230 14 H-120 M120 14 H230" stroke="#8a5a2e" stroke-width="30" stroke-linecap="round"/>`);
const palma23 = (x, y, s, r, k = 0) => g(x, y, s, ramo7(200, k), r);
const profeta23 = veste11("moises", { tunica: "#e9dcc4", manto: "#8a7048", faixa: "#6b5230", pele: 2, cabelo: "#d9d2c4" });
const sabio23 = veste11("idoso", { tunica: "#f0e2c0", manto: "#9a6a3a", turbante: "#f3e6c8", faixa: "#6b4422", pele: 1, cabelo: "#efece4", calvo: 0 });
const missao23 = veste11("homem", { tunica: "#dfe3c4", manto: "#a8653f", faixa: "#6b3f22", pele: 1, cabelo: "#5a3a22", barba: 1 });
const nacaoG23 = veste11("homem", { tunica: "#f3e6c8", manto: "#2f7f8a", faixa: "#e0a63a", pele: 0, cabelo: "#c98f3f", barba: 1 });
const trono23 = (t) => clarao(0, -260, 760, 1) + raios(0, -260, 900, t, 30, 0.6) + `<path d="M-170 0 V-430 Q0 -620 170 -430 V0Z" fill="#ffe29a"/><path d="M-120 -170 V-410 Q0 -540 120 -410 V-170Z" fill="#fff6d8"/><rect x="-206" y="-190" width="412" height="66" rx="24" fill="#f6c95c"/><path d="M-190 -130 V6 M190 -130 V6" stroke="#f0b840" stroke-width="40" stroke-linecap="round"/>`;
const deserto23 = (n = "tarde") => (c, t) => cam(c, ceu(n), 0.08) + cam(c, monte(960, 90, 0.8, "#c99a6a") + monte(1030, 60, 1.3, "#d9ae78"), 0.4) + cam(c, `<path d="M-1300 1130 Q540 1080 2400 1130 V2600 H-1300Z" fill="#e2bd86"/>`);
const planos = [];
