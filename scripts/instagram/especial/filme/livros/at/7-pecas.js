// inclui: elenco.js
// Estêvão diante do conselho e o martírio
const E7 = (n, t, d, o = {}) => ({ f: n.replace(/\d$/, ""), n, ref: `At 7,${parseInt(n)}`, t, d, ...o });
const cenaE7 = (fundo, z, dentro, frente) => (t, d) => { const c = zum(t, d, z[0], z[1], z[2] ?? 540, z[3] ?? 790); return fundo(c, t) + cam(c, dentro(t, d)) + (frente ? frente(t, d) : ""); };
const OUVINTE7 = { tunica: "#d3c9a4", manto: "#5f8f7a", faixa: "#3f5f4f", pele: 1, cabelo: "#6b4a2c", turbante: "#efe6cc", barba: 1 };
const ouvinte7 = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 6.3, ...o, roupa: { ...OUVINTE7, ...(o.roupa ?? {}) } });
const est7 = (x, y, s, t, o = {}) => at("estevao", x, y, s, t, { cara: "feliz", ...o });
POSES.dentes7 = (t) => ({ d: [66, -104 + S(t * 12) * 4], e: [-66, -104 + S(t * 12) * 4], frente: 1 });
POSES.tapados7 = (t) => ({ d: [66, -170 + S(t * 8) * 2], e: [-66, -170 + S(t * 8) * 2], frente: 1 });
POSES.entrega7 = (t) => ({ d: [104, -236 + S(t * 1.6) * 4], e: [-104, -236 + S(t * 1.6) * 4] });
POSES.puxa7e = (t) => ({ d: [112, -130 + S(t * 5) * 4], e: [84, -112 + S(t * 5) * 4], frente: 1 });
POSES.dedo7 = (t) => ({ d: [104, -190 + S(t * 4) * 5], e: [-54, -84] });
POSES.maosA7 = (t) => ({ d: [104, -160 + S(t * 2) * 5], e: [-104, -160 - S(t * 2) * 5] });
const fileira7 = (t, y = 1160, s = 1.7, f = () => ({})) => [-330, -120, 1200, 1410].map((x, i) => chefe(i % 5, x, y + (i % 2) * 14, s, t, { dir: x < 540 ? 1 : -1, olhar: 0.7, k: i * 2.3, ...f(i) })).join("");
const luzAlta7 = (t, x = 540, u = 1) => clarao(x, 60, 980 * u, 0.9 * u) + raios(x, 60, 1350 * u + 1, t, 26, 0.4 * u) + feixe(x, -200, x, 1300, 90, 400, 0.55 * u);
const mantos7 = (t, x, y, s = 1) => g(x, y, s, `<ellipse cy="14" rx="230" ry="22" fill="#000" opacity=".15"/><path d="M-210 10 Q-200 -58 -90 -60 Q0 -78 60 -40 L70 14Z" fill="#8a6a9a"/><path d="M-60 14 Q-40 -92 70 -84 Q190 -80 214 12Z" fill="#c9a062"/><path d="M-120 -36 Q-20 -112 90 -70 L60 -20 Q-40 -40 -110 0Z" fill="#6f8a5a"/><path d="M-150 -10 q60 -30 110 -4 M70 -50 q60 6 90 40" stroke="#000" stroke-opacity=".16" stroke-width="8" fill="none"/>`);
const muros7 = (c, t, n = "tarde") => cam(c, ceu(n), 0.08) + cam(c, nuvens15(t, n === "tarde" ? "#f3c0a0" : "#fff", 0.8, 330), 0.2) + cam(c, monte(980, 46, 1.2, n === "tarde" ? "#b57a68" : "#c9b48c"), 0.4)
  + cam(c, `<path d="M-1200 1130 V690 H330 V1130Z" fill="#d3a878"/>${vezes(13, (i) => `<rect x="${-1190 + i * 118}" y="640" width="72" height="60" fill="#d3a878"/>`)}${vezes(28, (i) => `<rect x="${-1180 + (i % 7) * 214 + (Math.floor(i / 7) % 2) * 90}" y="${724 + Math.floor(i / 7) * 100}" width="170" height="64" rx="8" fill="#000" opacity=".05"/>`)}<path d="M-20 1130 V900 Q90 770 200 900 V1130Z" fill="#5a3f3a"/><path d="M-20 1130 V900 Q90 770 200 900 V1130" fill="none" stroke="#b58a5c" stroke-width="18"/>`, 0.85)
  + cam(c, `<path d="M-1200 1125 Q400 1085 2300 1125 V2600 H-1200Z" fill="${n === "tarde" ? "#c98f66" : "#d9b884"}"/>${vezes(9, (i) => g(-520 + i * 250, 1150 + (i % 3) * 50, 0.24 + (i % 3) * 0.05, pedra()))}` + g(1290, 1130, 1.1, oliveira15(t, 2)) + g(930, 1105, 0.75, oliveira15(t, 5)));
const prof7 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 3.1, ...o, roupa: { tunica: "#d6c08f", manto: "#7a5a8a", pele: 1, cabelo: "#e2dccf", barba: 2, calvo: 0, faixa: "#4f3a5a" } });
const tabuas7 = () => `<path d="M-62 50 V-40 Q-62 -72 -31 -72 Q0 -72 0 -40 V50Z M4 50 V-40 Q4 -72 35 -72 Q66 -72 66 -40 V50Z" fill="#cfc6b8" stroke="#8d8374" stroke-width="5"/>${vezes(4, (i) => `<path d="M-50 ${-34 + i * 20} H-12 M16 ${-34 + i * 20} H54" stroke="#8d8374" stroke-width="5" stroke-linecap="round"/>`)}`;
const deitado7 = (t) => deitado("estevao", t, { cara: "dorme", manta: "#2f8a7c", k: 3.5 });
// os que atiram são só sombra na parede do quadro, ao longe
const sombra7 = (t, c) => op(0.32, cam(c, vulto(P("homem", -260, 1235, 2.3, t, { pose: "grita", k: 2 }) + P("homem2", 1340, 1235, 2.3, t, { dir: -1, pose: "grita", k: 5 }), "#3a2030")));
// lembrança: a tenda, o povo de costas para Moisés
const imagem7 = (t) => clarao(760, 760, 420, 0.7) + g(715, 740, 0.98, `<rect x="-280" y="-240" width="560" height="480" rx="60" fill="#e8c18f"/><rect x="-280" y="-240" width="560" height="480" rx="60" fill="none" stroke="#fff3d2" stroke-width="16"/><path d="M-270 110 Q0 80 270 110 V180 Q270 230 220 230 H-220 Q-270 230 -270 180Z" fill="#d3a066"/>` + P("moises", -150, 200, 1.35, t, { pose: "oferece", cara: "triste", olhar: 0.7, k: 3 }) + P("homem", 50, 200, 1.3, t, { pose: "cruzados", cara: "bravo", olhar: 0.7, k: 2, roupa: { tunica: "#c9a26a", manto: "#8a5a3a", pele: 1 } }) + P("homem2", 190, 200, 1.25, t, { pose: "nega", cara: "bravo", olhar: 0.7, k: 5, roupa: { tunica: "#9fb0b8", manto: "#7a4a3a", pele: 2 } }));
POSES.ouvidoA7 = (t) => ({ d: [78, -176 + S(t * 3) * 2], e: [-54, -86], frente: 1 });
const planos = [];
