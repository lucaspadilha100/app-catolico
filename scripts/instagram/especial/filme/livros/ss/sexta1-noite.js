// inclui: ../mc/14-pecas.js
// a noite na casa do sumo sacerdote: peças de sexta1-casa e sexta1-pedro
const S1 = (n, f, ref, t, d, o = {}) => ({ n, f: `s${f}`, ref, t, d, ...o });
const calmo = (c) => c.replace("M-10 22 Q0 29 10 22", "M-10 24 Q0 25.500 10 24");
const JC = (x, y, s, t, o = {}) => calmo(J(x, y, s, t, { cara: "sereno", ...o }));
const PR = (x, y, s, t, o = {}) => calmo(preso(x, y, s, t, { cara: "sereno", ...o }));
const contra = (o = 0.35) => multiplica("#6a62a0", o);
const ESCURO1 = "#231d3a";
const testemunhas = [["homem2", { tunica: "#8a8f7a", manto: "#6b5a7a", pele: 0, cabelo: "#7a4a22" }], ["idoso", { tunica: "#b59a7a", manto: "#6b5140", faixa: "#4a3a2c" }], ["homem", { tunica: "#5f7f8a", manto: "#8a6a4a", pele: 0, cabelo: "#54361d" }], ["homem", { tunica: "#9a6a5a", manto: "#4f5f6a", pele: 1, cabelo: "#2a1a0e" }]];
const teste = (i, x, y, s, t, o = {}) => P(testemunhas[i % 4][0], x, y, s, t, { k: i * 2.3 + 1, ...o, roupa: { ...testemunhas[i % 4][1] } });
const sessao = (t, c, f, o = {}) => conselho(c, t) + cam(c, assembleia(t, f, o));
const paredeDeSombra = (t, luz = 0.75) => ret("#4a4266") + clarao(540, 760, 900, luz) + vezes(6, (i) => `<rect x="${-380 + i * 330}" y="-100" width="60" height="1300" fill="#000" opacity=".06"/>`) + `<rect x="-900" y="1150" width="2900" height="1300" fill="#2f2946"/>`;
const sombras = (t, l, y, s, o = 0.5) => op(o, recorte(l.map(([x, dir, pose], i) => P("homem", x, y, s, t, { k: i * 2, dir, pose, roupa: { turbante: "#fff" } })).join(""), ESCURO1));
const luzDele = (x, y, s, t, o = {}) => clarao(x, y - 170 * s, 300 * s, 0.95) + vulto(x, y, s, t, { pose: "presas", cor: "#4a3350", ...o });
const brasa = (t, x = 540, y = 1000, o = 0.6, r = 760) => clarao(x, y, r, o + 0.05 * S(t * 11));
const GLORIA = { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" };

const casarao = (c, t, o = {}) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.1) + cam(c, lua(...(o.lua ?? [830, 300, 66])), 0.12) + cam(c, vezes(8, (i) => g(-520 + i * 290, 1000, 0.9, casa(220, 300 + (i % 3) * 70, "#3f4474", { luz: i % 3 === 1 ? 0.7 : 0 }))), 0.5) + cam(c, `<rect x="40" y="430" width="1000" height="690" fill="#575a8a"/><rect x="10" y="400" width="1060" height="40" rx="8" fill="#6d70a2"/><rect x="330" y="290" width="420" height="120" fill="#575a8a"/><rect x="306" y="268" width="468" height="32" rx="8" fill="#6d70a2"/>${[170, 355, 725, 910].map((x) => `<path d="M${x - 46} 680 V560 Q${x} 490 ${x + 46} 560 V680Z" fill="#ffd27a"/>${clarao(x, 600, 150, 0.45)}`).join("")}<path d="M400 1120 V820 Q540 650 680 820 V1120Z" fill="#ffd89a"/><path d="M400 1120 V820 Q540 650 680 820 V1120" fill="none" stroke="#7d80b2" stroke-width="22"/>${clarao(540, 960, 330, 0.6)}<rect x="-900" y="880" width="940" height="250" fill="#4a4d7c"/><rect x="1040" y="880" width="960" height="250" fill="#4a4d7c"/><path d="M-900 1112 H2100 V2400 H-900Z" fill="#3b4270"/><path d="M400 1112 H680 L900 2300 H180Z" fill="#59608f" opacity=".7"/>`);

// o pátio de baixo com a galeria no alto: é de lá que Jesus vai olhar. o: claro (0 a 1, a aurora), dentro (a cena na galeria)
const GAL = [720, 640];
const patio1 = (c, t, o = {}) => { const a = o.claro ?? 0; return cam(c, ceu("noite"), 0.08) + op(1 - a, cam(c, estrelas(t, 90, 520), 0.1)) + op(a, cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(260, 420, 760, 0.8), 0.15)) + (o.lua ? cam(c, lua(...o.lua), 0.12) : "")
  + cam(c, `<rect x="-900" y="350" width="2900" height="800" fill="#4c4f7c"/><rect x="-900" y="322" width="2900" height="42" fill="#63659a"/>${vezes(13, (i) => { const x = -720 + i * 180, k = i === 8; return `<path d="M${x - 66} 652 V476 Q${x} 396 ${x + 66} 476 V652Z" fill="${k || i === 7 || i === 9 ? "#8a6a5e" : "#33365e"}"/>${k ? clarao(x, 560, 300, 0.75) : ""}`; })}`)
  + cam(c, (o.dentro ?? "") + `<path d="M-900 640 H2000 V690 H-900Z" fill="#6d70a2"/><path d="M-900 690 H2000 V706 H-900Z" fill="#000" opacity=".18"/>${vezes(13, (i) => `<rect x="${-720 + i * 180 - 104}" y="376" width="28" height="270" fill="#7a7db0"/>`)}${vezes(9, (i) => { const x = -560 + i * 270; return `<path d="M${x - 84} 1130 V850 Q${x} 750 ${x + 84} 850 V1130Z" fill="${i % 3 ? "#33365e" : "#6a5560"}"/><path d="M${x - 84} 1130 V850 Q${x} 750 ${x + 84} 850 V1130" fill="none" stroke="#63659a" stroke-width="14"/>`; })}<path d="M-900 1110 H2100 V2400 H-900Z" fill="#474b75"/>${vezes(16, (i) => `<path d="M${-700 + (i % 8) * 300 + (i > 7 ? 150 : 0)} ${i > 7 ? 1250 : 1160} h210" stroke="#575c8a" stroke-width="9" stroke-linecap="round"/>`)}`)
  + (a ? multiplica("#ffd9c4", 0.25 * a) : ""); };
const vultoAlto = (t, x = GAL[0], s = 0.62, o = {}) => halo(x, 652, s, 0.9) + PR(x, 652, s, t, { olhar: -0.3, ...o });
const perto1 = (t, o = {}) => patio1([o.x ?? 540, 860, 1.45], t, o);
const muro = (c, t, o = {}) => cam(c, ceu("madrugada"), 0.08) + op(1 - (o.claro ?? 0), cam(c, estrelas(t, 60, 700), 0.1)) + op(o.claro ?? 0, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(800, 900, 700, 0.8), 0.3) + cam(c, vezes(8, (i) => g(-520 + i * 290, 1010, 0.8, casa(220, 300 + (i % 3) * 70, "#6a5f8a", { luz: i % 4 === 1 ? 0.5 : 0 }))), 0.5) + cam(c, `<rect x="-900" y="1000" width="2900" height="1400" fill="#5c5684"/><rect x="-900" y="976" width="2900" height="40" fill="#8a80ac"/>${vezes(18, (i) => `<rect x="${-860 + (i % 9) * 320 + (i > 8 ? 150 : 0)}" y="${i > 8 ? 1190 : 1070}" width="190" height="64" rx="10" fill="#000" opacity=".09"/>`)}`);

POSES.tapaChoro = (t) => ({ d: [30, -128 + S(t * 5) * 2], e: [-30, -128 + S(t * 5) * 2], frente: 1 });
POSES.ombro = (t) => ({ d: [96, -148 + S(t * 2) * 2], e: [-40, -96], frente: 1 });
const pedro = (x, y, s, t, o = {}) => ap("pedro", x, y, s, t, { cara: "triste", ...o });
const judas = (x, y, s, t, o = {}) => ap("judas", x, y, s, t, { cara: "triste", ...o });
const emDois = (q, a, b) => (t, d) => (t < d * q ? a(t, d * q) : b(t - d * q, d * (1 - q)));
const LEMBRANCA = (t) => `<radialGradient id="mem1" cx=".5" cy=".42" r=".72"><stop offset=".5" stop-color="#fff3d2" stop-opacity="0"/><stop offset="1" stop-color="#fff3d2" stop-opacity=".8"/></radialGradient><rect x="${VISTA[0]}" y="0" width="${VISTA[0] ? 2048 : 1080}" height="1920" fill="url(#mem1)"/>`;
