// inclui: ../mc/15-pecas.js
// as mesmas profecias da Quarta e da Sexta: o pergaminho na noite, o desenho em tinta e só Jesus em cor
const EM_PE = VISTA[0] === 0;
const ROLO = EM_PE ? [34, 1046, 196, 1246] : [-396, 1476, 214, 1092];
const QUEM = {
  isaias: { nome: "Isaías", tipo: "simeao", roupa: { tunica: "#efe0bd", manto: "#8f4a2c", faixa: "#d9a94a", pele: 1, cabelo: "#ece6d8", longo: 1, barba: 2 } },
  davi: { nome: "Davi", tipo: "rei", roupa: { tunica: "#4a6aa6", manto: "#8f2f3f", faixa: OURO, pele: 0, cabelo: "#7a4322", longo: 1, barba: 1, coroa: 1 } },
  zacarias: { nome: "Zacarias", tipo: "idoso", roupa: { tunica: "#d9c9a0", manto: "#4f7358", faixa: "#d9a94a", pele: 1, cabelo: "#b9b0a0", calvo: 0, turbante: "#f1e6cc", barba: 2 } },
  sabedoria: { nome: "Sabedoria", tipo: "idoso", roupa: { tunica: "#e6dcc6", manto: "#5f5288", faixa: "#d9a94a", pele: 0, cabelo: "#f3f0e8", calvo: 0, turbante: "#d9c4ea", barba: 2 } },
  pedro: { nome: "Pedro", tipo: "pedro", roupa: {} },
  paulo: { nome: "Paulo", tipo: "idoso", roupa: { tunica: "#7a4a3a", manto: "#4f7f6a", faixa: "#d9b98a", pele: 0, cabelo: "#4a2e1a", calvo: 1, barba: 2 } },
};
const autor = (q, x, y, s, t, o = {}) => P(QUEM[q].tipo, x, y, s, t, { k: 3.7, cara: "sereno", ...o, roupa: { ...QUEM[q].roupa, ...(o.roupa ?? {}) } });

const CEU_ANTIGO = `<linearGradient id="ceu-antigo" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1200"><stop offset="0" stop-color="#080d2b"/><stop offset=".55" stop-color="#1d2560"/><stop offset="1" stop-color="#4d4486"/></linearGradient>`;
const viaLactea = (t) => g(540, 520, 1, `<radialGradient id="via-s"><stop offset="0" stop-color="#cfc6ff" stop-opacity=".30"/><stop offset=".5" stop-color="#9aa0ff" stop-opacity=".12"/><stop offset="1" stop-color="#9aa0ff" stop-opacity="0"/></radialGradient><ellipse rx="1500" ry="260" fill="url(#via-s)"/>${vezes(70, (i) => `<circle cx="${n1(-1300 + sem(i + 300) * 2600)}" cy="${n1((sem(i + 340) - 0.5) * 230)}" r="${n1(1 + sem(i + 9) * 2.4)}" fill="#fff" opacity="${(0.25 + 0.6 * Math.abs(S(t * (0.5 + sem(i)) + i))).toFixed(2)}"/>`)}`, -24);
const noiteAntiga = (c, t, o = {}) => CEU_ANTIGO + cam(c, `<rect x="-1500" y="-900" width="4080" height="3600" fill="url(#ceu-antigo)"/>` + viaLactea(t), 0.06) + cam(c, estrelas(t, 110, 1000, 40), 0.1) + (o.estrela ? cam(c, clarao(o.estrela[0], o.estrela[1], 260, 0.9) + estrelinha(o.estrela[0], o.estrela[1], 2.6 + 0.2 * S(t * 3), t * 6), 0.1) : "") + (o.semChao ? "" : cam(c, monte(1000, 60, 1.6, "#2a2a63"), 0.4) + cam(c, `<path d="M-1200 1150 Q300 1080 2300 1160 V2400 H-1200Z" fill="#1b1d49"/>${vezes(10, (i) => g(-420 + i * 215, 1185 + (i % 3) * 30, 0.16 + sem(i) * 0.16, pedra()))}` + (o.semArvore ? "" : g(-250, 1170, 2, oliveira15(t, 1, ["#2f3a66", "#3a4676", "#4c598a"])) + g(1330, 1170, 2.1, oliveira15(t, 2, ["#2f3a66", "#3a4676", "#4c598a"])))));

const TINTA_F = `<filter id="tinta-s" filterUnits="userSpaceOnUse" x="-700" y="-100" width="2500" height="1700" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".28 .55 .10 0 .06 .28 .55 .10 0 .06 .28 .55 .10 0 .06 0 0 0 1 0"/><feComponentTransfer><feFuncR type="gamma" exponent=".62"/><feFuncG type="gamma" exponent="1.02"/><feFuncB type="gamma" exponent="1.75"/></feComponentTransfer></filter>`;
const emTinta = (c) => `${TINTA_F}<g style="mix-blend-mode:multiply"><g filter="url(#tinta-s)">${c}</g></g>`;
const medalhao = (q, t, o = {}) => { const [x, y, s] = o.lugar ?? (EM_PE ? [176, 352, 1] : [-248, 372, 1]); return g(x, y, s * (o.s ?? 1), `<circle r="112" fill="#7d4f1e" opacity=".25" cy="6"/><circle r="106" fill="#141a48"/><clipPath id="med-s"><circle r="100"/></clipPath><g clip-path="url(#med-s)">${vezes(14, (i) => `<circle cx="${n1(-96 + sem(i + 7) * 192)}" cy="${n1(-96 + sem(i + 31) * 150)}" r="${n1(1.4 + sem(i) * 2.2)}" fill="#fff5d6" opacity="${(0.4 + 0.6 * Math.abs(S(t * 1.4 + i))).toFixed(2)}"/>`)}${autor(q, 0, 230, 0.98, t, { olhar: 0.35, cima: -0.15, ...(o.gesto ?? {}) })}</g><circle r="103" fill="none" stroke="${OURO}" stroke-width="10"/><circle r="92" fill="none" stroke="#fff3cf" stroke-opacity=".35" stroke-width="3"/><text y="152" text-anchor="middle" font-family="Literata" font-weight="700" font-size="44" fill="#5a3413">${QUEM[q].nome}</text>`); };
const profecia = (q, dentro, o = {}) => (t, d) => {
  const [a, b, y0, y1] = ROLO, m = (a + b) / 2, u = o.abre ? 0.16 + 0.84 * ease((t + 0.05) / 0.9) : 1, xa = lerp(m, a, u), xb = lerp(m, b, u), [ink, cor] = dentro(t, d);
  const onda = (x) => S(t * 0.9 + x / 210) * 5;
  let cima = "", baixo = "";
  for (let i = 0; i <= 12; i++) { const x = lerp(xa, xb, i / 12); cima += `${i ? "L" : "M"}${n1(x)} ${n1(y0 + onda(x) + (i % 2) * 4)} `; baixo = `L${n1(x)} ${n1(y1 + onda(x + 90) - (i % 3) * 4)} ` + baixo; }
  const folha = cima + baixo + "Z", rolinhoS = (x) => `<g transform="translate(${n1(x)} 0)"><rect x="-13" y="${y0 - 66}" width="26" height="${y1 - y0 + 132}" rx="12" fill="#6b3f1c"/><circle cy="${y0 - 70}" r="22" fill="${OURO}"/><circle cy="${y1 + 70}" r="22" fill="${OURO}"/><rect x="-30" y="${y0 - 16}" width="60" height="${y1 - y0 + 32}" rx="20" fill="#e4c98f"/><rect x="4" y="${y0 - 16}" width="26" height="${y1 - y0 + 32}" rx="14" fill="#a87b3c" opacity=".45"/><path d="M-12 ${y0} V${y1}" stroke="#fff6da" stroke-width="7" opacity=".7"/></g>`;
  return noiteAntiga([540, 760, lerp(1, 1.05, t / d)], t, { semChao: 1 }) + clarao(540, 700, 1150, 0.5) + `<clipPath id="folha-s"><path d="${folha}"/></clipPath><path d="${folha}" fill="#f4e2b6"/><g clip-path="url(#folha-s)">${vezes(16, (i) => `<ellipse cx="${n1(-420 + sem(i + 60) * 1960)}" cy="${n1(220 + sem(i + 71) * 980)}" rx="${n1(60 + sem(i) * 170)}" ry="${n1(20 + sem(i + 5) * 60)}" fill="${i % 2 ? "#dcbf83" : "#fff3d2"}" opacity=".16"/>`)}${emTinta(ink ?? "")}<path d="${folha}" fill="none" stroke="#8a5a26" stroke-opacity=".30" stroke-width="46"/>${cor ?? ""}</g>${rolinhoS(xa)}${rolinhoS(xb)}` + (o.semMedalhao ? "" : g(0, 0, 1, op(o.abre ? (t - 0.75) / 0.4 : 1, medalhao(q, t, o)))) + (o.luz ? clarao(...o.luz) : "") + poeira(t, 14, "#ffe9ae");
};
const fioDeLuz = (x1, y1, x2, y2, u, t, arco = 160) => { let p = ""; const n = 26, pt = (q) => [lerp(x1, x2, q), lerp(y1, y2, q) - arco * 4 * q * (1 - q) + S(q * 9 + t * 2) * 9]; for (let i = 0; i <= n * cl(u); i++) p += `${i ? "L" : "M"}${pt(i / n).map(n1).join(" ")} `; const [a, b] = pt(cl(u)); return u <= 0 ? "" : `<path d="${p}" stroke="${OURO}" stroke-width="16" stroke-opacity=".28" fill="none" stroke-linecap="round"/><path d="${p}" stroke="#fff3c4" stroke-width="6" fill="none" stroke-linecap="round"/>` + clarao(a, b, 90, 0.95) + vezes(7, (i) => { const q = (i / 7 + t * 0.35) % 1; return q > u ? "" : estrelinha(pt(q)[0], pt(q)[1], 0.55, t * 60 + i * 40, 0.9); }); };
const harpa = (s = 1) => g(0, 0, s, `<path d="M-46 70 Q-80 -60 -30 -110 Q10 -70 66 -96 Q74 10 10 70Z" fill="none" stroke="#a86f2e" stroke-width="17" stroke-linejoin="round"/>${vezes(6, (i) => `<path d="M${-36 + i * 15} ${-82 + (i > 2 ? (i - 2) * 6 - 10 : i * 4)} L${-34 + i * 9} 62" stroke="#fff3c4" stroke-width="3.500"/>`)}<circle cx="-30" cy="-112" r="12" fill="${OURO}"/>`);
const cena = (ref, f, t, d, o = {}) => ({ f, ref, t, d, ...o });
const zum = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
const placa = (txt, x, y, t, ini = 0.2, tam = 110) => letreiro(txt, x, y, tam, t, ini, "#fff");
const virado = (c, l = -1) => `<g transform="scale(${l} 1)">${c}</g>`;
const terraNua = (y = 1130) => `<path d="M-900 ${y} Q540 ${y - 30} 2000 ${y} V1700 H-900Z" fill="#b8a27a"/>`;
const harpista = (x, y, s, t, o = {}) => autor("davi", x, y, s, t, { pose: "carrega", ...o }) + g(x + 34 * s, y - 92 * s, 0.86 * s, harpa(1)) + `<circle cx="${n1(x + (58 + 10 * S(t * 3.2)) * s)}" cy="${n1(y - (96 + 14 * C(t * 3.2)) * s)}" r="${n1(15 * s)}" fill="${PELE[0]}"/>`;
const notas = (x, y, t, n = 4) => vezes(n, (i) => { const v = (t * 0.32 + i / n) % 1; return op(S(v * PI) * 0.9, g(x + v * 210 + S(v * 7) * 22, y - 260 * v, 0.8, `<ellipse cx="-12" cy="16" rx="17" ry="12" fill="#ffe9ae"/><path d="M3 16 V-42 Q26 -34 30 -12" stroke="#ffe9ae" stroke-width="7" fill="none"/>`)); });

POSES.segura = (t) => ({ d: [112, -120 + S(t * 2) * 2], e: [-112, -120 + S(t * 2) * 2], frente: 1 });
POSES.toca = (t) => ({ d: [74 + S(t * 8) * 16, -128 + C(t * 8) * 14], e: [-10, -126], frente: 1 });
POSES.ouvido = (t) => ({ d: [74, -226 + S(t * 6) * 3], e: [-62, -76], frente: 1 });
POSES.abraca = (t) => ({ d: [92, -122 + S(t * 3) * 3], e: [58, -108 + S(t * 3) * 3], frente: 1 });
POSES.acolhe = (t) => ({ d: [116, -106 + S(t * 2) * 4], e: [-116, -106 + S(t * 2) * 4] });
POSES.maos = POSES.maos ?? ((t) => ({ d: [66, -98 + S(t * 4) * 3], e: [-26, -104 + S(t * 4) * 3], frente: 1 }));
