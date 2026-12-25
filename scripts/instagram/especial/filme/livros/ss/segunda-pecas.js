// inclui: ../mc/14-betania.js
// peças da Segunda-feira Santa: a casa de Betânia, os três irmãos e os pés de Jesus
Object.assign(DOZE.judas[1], { pele: 0 });
const LARGO = VISTA[0] !== 0;
const cena = (ref, f, t, d, o = {}) => ({ f, ref, t, d, ...o });
const LAZARO = { tunica: "#e6d3a6", manto: "#5f8f7a", pele: 3, cabelo: "#5a3520", barba: 1, faixa: "#8a5a2e" };
const lazaro = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 6.3, ...o, roupa: LAZARO });
const MARTA = { tunica: "#f0c98a", manto: "#b5603f", veu: "#f3e3c3", faixa: "#8a4a2a", pele: 3, cabelo: "#4a2c18" };
const marta = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 4.9, ...o, roupa: MARTA });
const mariaSolta = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 2.7, ...o, roupa: { ...MULHER, veu: 0, longo: 1 } });
const cchefe = (i, x, y, s, t, o = {}) => chefe(i, x, y, s, t, { ...o, roupa: { pele: [0, 0, 3, 0, 3, 0, 0][i % 7] } });

// Lázaro com as ataduras e o lenço
const FAIXA = "#f4eedd", RISCO = "#cfc3a4";
const ataduras = `<path d="M-46 -160 Q-70 -90 -64 -14 Q0 6 64 -14 Q70 -90 46 -160 Q0 -178 -46 -160Z" fill="${FAIXA}"/>${vezes(7, (i) => `<path d="M${-52 - i * 2} ${-146 + i * 21} Q0 ${-126 + i * 21} ${52 + i * 2} ${-150 + i * 21}" stroke="${RISCO}" stroke-width="5" fill="none"/>`)}<path d="M-34 -112 Q0 -96 36 -114 L34 -84 Q0 -68 -34 -86Z" fill="#fffaf0" stroke="${RISCO}" stroke-width="4"/>`;
const lencoNoRosto = `<path fill-rule="evenodd" d="M-66 6 Q-76 -76 0 -76 Q76 -76 66 6 Q62 74 0 76 Q-62 74 -66 6Z M-42 -20 Q0 -36 43 -20 Q52 0 43 11 Q0 21 -43 11 Q-52 0 -43 -20Z" fill="${FAIXA}"/><path d="M-62 -26 Q0 -62 62 -26 M-60 38 Q0 62 60 38 M-46 60 Q0 78 46 60" stroke="${RISCO}" stroke-width="5" fill="none"/>`;
const enfaixado = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 6.3, cara: "surpresa", pose: "presas", ...o, roupa: { ...LAZARO, barba: 0, tunica: FAIXA, manto: FAIXA } }) + g(x, y, s, `<g transform="rotate(${n1((o.tomba ?? 0) + S(t * 1.5 + 6.3) * 1.1)})">${ataduras}${g(0, -218 + S(t * 2.6 + 6.3), 1, lencoNoRosto, S(t * 1.9 + 6.3) * 2 + (typeof o.olhar === "number" ? o.olhar * 3 : 0))}</g>`);
const jardimDoTumulo = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-160 + t * 10, 300, 1, 0.9) + nuvem(820 + t * 8, 220, 0.8, 0.9), 0.2) + cam(c, monte(960, 60, 1, n === "ouro" ? "#d9b06a" : "#a87a7a"), 0.35) + cam(c, `<path d="M-1200 1110 Q540 1070 2300 1110 V2400 H-1200Z" fill="${n === "ouro" ? "#b5b56a" : "#8a9468"}"/><path d="M-1200 1190 Q540 1150 2300 1190 V1330 Q540 1290 -1200 1330Z" fill="${n === "ouro" ? "#e6d39a" : "#b9a27c"}"/>`);
const lembranca = (c, f = 0.85) => c + `<radialGradient id="lemb-g" cx=".5" cy=".42" r=".74"><stop offset=".45" stop-color="#ffe9b8" stop-opacity="0"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="${f}"/></radialGradient><rect ${QUADRO} fill="url(#lemb-g)"/>`;

// os pés de Jesus, sentado num banco baixo: y é o chão
const peDele = (l = 1) => `<path d="M0 -66 V-12" stroke="${PM}" stroke-width="25" stroke-linecap="round"/><path d="M-13 -20 Q-20 2 ${-14 + 2 * l} 6 Q2 12 ${16 + 4 * l} 5 Q19 -4 13 -20Z" fill="${PM}"/>${vezes(5, (i) => `<circle cx="${n1((-13 + i * 7.2) * l + 2 * l)}" cy="${n1(5 + S(i * 0.8) * 2.4)}" r="${n1(5.6 - i * 0.5)}" fill="${PM}"/>`)}<path d="M-9 3 l0 5 M-2 4 l0 5 M5 4 l0 5" stroke="#000" stroke-opacity=".14" stroke-width="1.600" stroke-linecap="round"/><path d="M-11 -24 q11 7 22 0" stroke="#000" stroke-opacity=".1" stroke-width="3" fill="none"/>`;
const jesusSentado = (x, y, s, t, o = {}) => { const e = o.dir ?? 1; return g(x, y, s, `<ellipse cy="4" rx="100" ry="13" fill="#000" opacity=".2"/><path d="M-70 -46 V2 M70 -46 V2" stroke="#6b4426" stroke-width="15" stroke-linecap="round"/><rect x="-100" y="-64" width="200" height="22" rx="9" fill="#a56d3f"/><path d="M-100 -64 Q0 -84 100 -64 L96 -48 H-96Z" fill="#c8553c"/>`) + g(x, y, s, [-1, 1].map((l) => g(l * 24 + 16 * e, -2 - (o.pes ?? 0), 1, peDele(l))).join("")) + J(x, y - 126 * s, s, t, { pose: "maos", ...o, ajoelha: 1 })
  + g(x, y, [s * e, s], `<path d="M-60 -112 Q-86 -84 -78 -42 Q-40 -24 0 -30 Q40 -24 78 -42 Q86 -84 60 -112 Q0 -92 -60 -112Z" fill="#f7f1e6"/><path d="M-60 -112 Q-86 -84 -78 -42 Q-52 -30 -22 -30 Q-14 -70 -20 -102 Q-40 -104 -60 -112Z" fill="#b5332f"/><path d="M-2 -88 Q-6 -56 0 -30" stroke="#000" stroke-opacity=".12" stroke-width="7" fill="none" stroke-linecap="round"/>`); };
const ajoelhada = (x, y, s, dir, desenho, cor = MULHER.tunica) => g(x, y, s, `<ellipse cx="${-30 * dir}" cy="4" rx="128" ry="15" fill="#000" opacity=".2"/><g transform="scale(${dir} 1)"><path d="M-40 -70 Q-128 -46 -138 -4 Q-70 12 60 5 Q74 -20 58 -52Z" fill="${cor}"/><path d="M-40 -70 Q-128 -46 -138 -4 Q-100 6 -60 7 Q-20 -40 -10 -72Z" fill="${MULHER.manto}"/></g><clipPath id="chaoM"><rect x="-500" y="-600" width="1000" height="605"/></clipPath><g clip-path="url(#chaoM)">${desenho}</g>`);
const gotas = (x, y, t, n = 5, dy = 90) => vezes(n, (i) => { const v = (t * 1.1 + i / n) % 1; return `<ellipse cx="${n1(x + S(i * 2.3) * 16)}" cy="${n1(y + dy * v)}" rx="7" ry="11" fill="#f6cf6a" opacity="${(1 - v * 0.7).toFixed(2)}"/>`; });
const casa1 = (c, t, o = {}) => casaDentro(c, t, { noite: 1, ...o });

const desce = (c) => LARGO ? c : [c[0], c[1] - 160, c[2] * 1.14];
POSES.aponta = (t) => ({ d: [112, -112 + S(t * 3) * 3], e: [-58, -80] });
POSES.puxaFaixa = (t) => ({ d: [122 + S(t * 6) * 10, -140], e: [84 - S(t * 6) * 10, -118], frente: 1 });
POSES.derrama = (t) => ({ d: [112, -150 + S(t * 3) * 2], e: [74, -132 + S(t * 3) * 2], frente: 1 });
POSES.esconde = (t) => ({ d: [-30, -104 + S(t * 2) * 1.5], e: [26, -90 + S(t * 2) * 1.5], frente: 1 });
POSES.estica = (t) => ({ d: [150, -176 + S(t * 3) * 3], e: [-58, -80] });
POSES.poeOmbro = (t) => ({ d: [112, -138 + S(t * 2) * 2], e: [-58, -80] });
POSES.ampara = (t) => ({ d: [118, -112 + S(t * 2) * 2], e: [92, -96 + S(t * 2) * 2], frente: 1 });
