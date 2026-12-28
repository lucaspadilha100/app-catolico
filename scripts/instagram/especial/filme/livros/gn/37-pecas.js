// inclui: elenco-jose.js
// Gênesis 37: os sonhos, a cisterna, a venda e o luto
const V37 = planosG(37);
const f37 = (v, t, d, o = {}) => V37(v, "", t, d, o);
const pG = pessoaJG;
const TENDAS_37 = [[90, 1096, 0.95, {}], [930, 1090, 0.85, { cor: "#9a6f4a" }], [-360, 1092, 1, { cor: "#7a5240" }], [1390, 1096, 1, {}]];
const hebronG = (o = {}) => (c, t, d, h) => canaaG(c, t, { h, tendas: TENDAS_37, ...o });
// Siquém, entre os dois montes; Dotain, mais seca
const montesG = `<path d="M-700 1010 Q-300 600 60 640 Q360 700 520 1010Z" fill="#a9c796"/><path d="M-60 640 Q300 690 520 1010 H200 Q160 780 -60 640Z" fill="#8fb27f"/><path d="M560 1010 Q760 640 1080 620 Q1500 680 1800 1010Z" fill="#b5cf9c"/><path d="M1080 620 Q1500 680 1800 1010 H1440 Q1360 760 1080 620Z" fill="#99b986"/>`;
const siquemG = (o = {}) => (c, t, d, h) => canaaG(c, t, { h, seco: 0.15, longe: montesG, ...o });
const dotainG = (o = {}) => (c, t, d, h) => canaaG(c, t, { h, seco: 0.8, flor: 0, ...o });
const cordeiroG = (t, x, y, s = 0.8, d = 1, anda = 0) => g(x, y + (anda ? -Math.abs(S(t * 9)) * 26 * s : 0), [s * d, s], ovelha(t * (anda ? 2 : 1), 2.2));
// a sombra que cai sobre os irmãos quando a inveja cresce
const invejaG = (o = 0.5) => multiplica("#8f86b8", o);
const pontinhoG = (t, x, y, s) => pG("jose", x, y, s, t, { anda: "anda", cara: "feliz" });
const estrelasSonhoG = (t, x, y, rx, ry, r, u = 1, incl = 0) => vezes(11, (i) => { const a = PI * (1.06 + i * 0.088), q = pop(u * 2.2 - i * 0.11, 0, 0.5); return q <= 0 ? "" : g(x + C(a) * rx, y + S(a) * ry, 1, estrela5G(0, 0, r * q, t, i), incl * (i - 5) * 9); });
const solSonhoG = (x, y, r, t) => clarao(x, y, r * 4, 0.9) + raios(x, y, r * 3.4, t, 18, 0.5) + `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd75e" stroke="#fff3c0" stroke-width="7"/>`;
const luaSonhoG = (x, y, r, t) => clarao(x, y, r * 3, 0.6) + `<path transform="translate(${x} ${y}) rotate(${n1(-14 + S(t * 1.4) * 5)})" d="M${n1(r * 0.5)} ${n1(-r * 0.866)} A${r} ${r} 0 1 0 ${n1(r * 0.5)} ${n1(r * 0.866)} A${n1(r * 0.98)} ${n1(r * 0.98)} 0 0 1 ${n1(r * 0.5)} ${n1(-r * 0.866)}Z" fill="#e9ecff" stroke="#fff" stroke-width="5"/>`;
const pensaG = (t, x, y, s, c, ini = 0.2, lado = 1) => { const u = pop(t, ini, 0.5); return u <= 0 ? "" : g(x, y + S(t * 1.6) * 6, s * u, `<g fill="#fff8ea"><circle cx="${-150 * lado}" cy="190" r="18"/><circle cx="${-112 * lado}" cy="150" r="30"/><path d="M-190 20 Q-230 -60 -160 -110 Q-140 -190 -40 -172 Q30 -220 110 -164 Q210 -160 200 -70 Q250 10 170 60 Q130 130 30 104 Q-60 140 -120 90 Q-190 90 -190 20Z"/></g>` + c); };
const cordaRoloG = g(0, 14, 1, `<ellipse rx="34" ry="44" fill="none" stroke="#c9a062" stroke-width="17"/><ellipse rx="34" ry="44" fill="none" stroke="#8a6a3a" stroke-width="17" stroke-dasharray="5 12"/>`);
const planos = [];
