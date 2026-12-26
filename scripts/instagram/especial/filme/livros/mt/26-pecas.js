// inclui: ../ss/quinta-pecas.js
// peças do capítulo 26: a maior parte vem da Quarta, da Quinta e da Sexta-feira Santa e do capítulo 14 de Marcos
const M26 = (f, v, t, d, o = {}) => ({ f, ref: `Mt 26,${v}`, t, d, ...o });
const judas26 = (x, y, s, t, o = {}) => ap("judas", x, y, s, t, { cara: "triste", ...o });
const casa26 = (c, t) => cam(c, `<rect x="-900" y="-500" width="2900" height="1650" fill="#e6bd86"/>${vezes(26, (i) => `<rect x="${-760 + (i % 7) * 390 + (Math.floor(i / 7) % 2) * 180}" y="${190 + Math.floor(i / 7) * 220}" width="230" height="90" rx="14" fill="#000" opacity=".05"/>`)}<path d="M650 700 V470 Q770 330 890 470 V700Z" fill="#a9dcf5" stroke="#a5703f" stroke-width="26"/><path d="M-900 1140 H2000 V2500 H-900Z" fill="#8a5236"/><path d="M-60 1230 H1140 L1330 1700 H-250Z" fill="#b5483c"/>`);
POSES.jura26 = (t) => ({ d: [72, -246 + S(t * 4) * 5], e: [-22, -120], frente: 1 });
POSES.ouve26 = (t) => ({ d: [84, -214 + S(t * 5) * 3], e: [-60, -84], frente: 1 });
POSES.guarda26 = (t) => ({ d: [104, -160 + S(t * 2) * 3], e: [-60, -84], frente: 1 });
// anjos ao longe, em fileiras
const anjinho26 = (x, y, s, t, k) => g(x, y + S(t * 1.6 + k) * 7, s, `<circle cy="-34" r="86" fill="url(#clarao)" opacity=".55"/><path d="M-12 -30 Q-74 -92 -88 -30 Q-66 14 -12 4Z M12 -30 Q74 -92 88 -30 Q66 14 12 4Z" fill="#fff" opacity=".95"/><path d="M-24 40 Q-22 -36 0 -40 Q22 -36 24 40Z" fill="#fffdf2"/><circle cy="-62" r="21" fill="#f3d2b0"/><path d="M-22 -62 Q-20 -88 0 -88 Q20 -88 22 -62 Q0 -76 -22 -62Z" fill="#e0b257"/><ellipse cy="-98" rx="20" ry="6" fill="none" stroke="${OURO}" stroke-width="5"/>`);
const legioes26 = (t, u = 1, y0 = 170) => vezes(5, (f) => vezes(9 + f, (i) => { const n = 9 + f, s = 0.55 + f * 0.17, p = ease((u * 1.8 - f * 0.18 - sem(i + f * 9) * 0.3) / 0.5); return p <= 0 ? "" : op(p, anjinho26(540 + (i - (n - 1) / 2) * (170 + f * 8), y0 + f * 128 - 60 * (1 - p), s, t, i * 1.3 + f)); }));
const planos = [];
