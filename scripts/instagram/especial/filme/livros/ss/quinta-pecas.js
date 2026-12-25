// inclui: ../mc/14-ceia.js
const L = (f, ref, t, d, o = {}) => ({ f, ref, t, d, ...o });
const calado = (mudo, d, o = {}) => ({ mudo, d, ...o });
Object.assign(DOZE.judas[1], { pele: 0 });
[{ pele: 1 }, { pele: 3 }, { pele: 0 }, { pele: 3 }, { pele: 1 }].forEach((o, i) => Object.assign(GUARDAS[i], o));

POSES.lavaPe = (t) => ({ d: [116 + S(t * 4.2) * 7, -112 + C(t * 4.2) * 5], e: [88 - S(t * 4.2) * 7, -104 - C(t * 4.2) * 5], frente: 1 });
POSES.enxuga = (t) => ({ d: [112, -112 + S(t * 6) * 8], e: [84, -106 - S(t * 6) * 8], frente: 1 });
POSES.colo = (t) => ({ d: [36, -88 + S(t * 2) * 2], e: [-36, -88 + S(t * 2) * 2], frente: 1 });
POSES.amarra = (t) => ({ d: [26 + S(t * 6) * 9, -84], e: [-26 - S(t * 6) * 9, -84], frente: 1 });
POSES.recua = (t) => ({ d: [112 + S(t * 14) * 6, -140], e: [78 + S(t * 14) * 6, -146], frente: 1 });
POSES.ombro = (t) => ({ d: [134, -128 + S(t * 2) * 2], e: [-58, -80] });
POSES.acorda = (t) => ({ d: [100 + S(t * 9) * 4, -58], e: [-34, -84] });
POSES.recebe = (t) => ({ d: [13, -158 + S(t * 2) * 2], e: [-13, -158 + S(t * 2) * 2], frente: 1 });
POSES.puxa = (t) => ({ d: [-44, -92 + S(t * 3) * 2], e: [-70, -86 + S(t * 3) * 2], frente: 1 });

// ---- lava-pés ----
const SERVO = { tunica: "#ecdcbc", manto: "#ecdcbc", faixa: "#ffffff" };
const PANO = "#ffffff", LISTRA = "#4f8fa8";
const toalhaPosta = `<path d="M-57 -92 Q0 -76 57 -92 L59 -70 Q0 -52 -59 -70Z" fill="${PANO}" stroke="#c9cfd2" stroke-width="3"/><path d="M-36 -72 L-46 -8 Q-22 -2 4 -8 L-2 -66Z" fill="${PANO}" stroke="#c9cfd2" stroke-width="3" stroke-linejoin="round"/><path d="M-44 -22 Q-20 -16 3 -22 M-43 -32 Q-20 -26 2 -32" stroke="${LISTRA}" stroke-width="5" fill="none"/>`;
const servo = (x, y, s, t, o = {}) => J(x, y, s, t, { ...o, roupa: SERVO }) + g(x, y, [(o.dir ?? 1) * s, s], toalhaPosta, o.tomba ?? 0);
// de joelhos no chão: y é o chão
const joelho = (x, y, s, dir, cor, pele, desenho, depois = "") => g(x, y, s, `<ellipse cx="${-30 * dir}" cy="4" rx="128" ry="15" fill="#000" opacity=".2"/><g transform="scale(${dir} 1)"><ellipse cx="-140" cy="-8" rx="22" ry="12" fill="${pele}"/><path d="M-40 -70 Q-128 -46 -138 -4 Q-70 12 60 5 Q74 -20 58 -52Z" fill="${cor}"/><path d="M-96 -34 Q-60 -26 -50 2" stroke="#000" stroke-opacity=".1" stroke-width="6" fill="none"/></g><clipPath id="noChao"><rect x="-500" y="-600" width="1000" height="605"/></clipPath><g clip-path="url(#noChao)">${desenho}</g><g transform="scale(${dir} 1)">${depois}</g>`);
const servoDeJoelhos = (x, y, s, t, o = {}) => joelho(x, y, s, o.dir ?? 1, SERVO.tunica, PELE[0], P("jesus", 0, 0, 1, t, { cara: "feliz", pose: "lavaPe", ...o, ajoelha: 1, roupa: SERVO }), `<g transform="rotate(${n1(o.tomba ?? 0)})"><path d="M-56 -30 Q0 -14 57 -30 L60 -10 Q0 8 -60 -10Z" fill="${PANO}" stroke="#c9cfd2" stroke-width="3"/>${o.semPonta ? "" : `<path d="M20 -16 L10 4 H64 L58 -22Z" fill="${PANO}" stroke="#c9cfd2" stroke-width="3"/><path d="M14 -4 H62" stroke="${LISTRA}" stroke-width="5"/>`}</g>`);
const apDeJoelhos = (n, x, y, s, t, o = {}) => { const T = { ...TIPOS[DOZE[n][0]], ...DOZE[n][1] }; return joelho(x, y, s, o.dir ?? 1, T.tunica, PELE[T.pele], ap(n, 0, 0, 1, t, { pose: "lavaPe", ...o, ajoelha: 1 })); };
const pe = (pele, l = 1) => `<path d="M0 -66 V-12" stroke="${pele}" stroke-width="25" stroke-linecap="round"/><path d="M-13 -20 Q-20 2 ${-14 + 2 * l} 6 Q2 12 ${16 + 4 * l} 5 Q19 -4 13 -20Z" fill="${pele}"/>${vezes(5, (i) => `<circle cx="${n1((-13 + i * 7.2) * l + 2 * l)}" cy="${n1(5 + S(i * 0.8) * 2.4)}" r="${n1(5.6 - i * 0.5)}" fill="${pele}"/>`)}<path d="M-9 3 l0 5 M-2 4 l0 5 M5 4 l0 5" stroke="#000" stroke-opacity=".14" stroke-width="1.600" stroke-linecap="round"/><path d="M-11 -24 q11 7 22 0" stroke="#000" stroke-opacity=".1" stroke-width="3" fill="none"/>`;
const anel = (t, i, rx, ry) => { const u = (t * 0.7 + i / 3) % 1; return `<ellipse cy="-55" rx="${n1(rx * (0.25 + 0.75 * u))}" ry="${n1(ry * (0.25 + 0.75 * u))}" fill="none" stroke="#fff" stroke-width="3" opacity="${(0.7 * (1 - u)).toFixed(2)}"/>`; };
const baciaAtras = (t, agua = 1) => `<ellipse cy="12" rx="104" ry="14" fill="#000" opacity=".2"/><ellipse cy="-62" rx="122" ry="31" fill="#7a4526"/>${agua > 0 ? `<g opacity="${cl(agua).toFixed(2)}"><ellipse cy="-54" rx="108" ry="24" fill="#6fb4d6"/><ellipse cy="-57" rx="96" ry="19" fill="#a9dcf0"/>${vezes(3, (i) => anel(t, i, 98, 20))}</g>` : ""}`;
const baciaFrente = `<path d="M-122 -62 A122 31 0 0 0 122 -62 Q114 6 60 13 H-60 Q-114 6 -122 -62Z" fill="#c07f45"/><path d="M-122 -62 A122 31 0 0 0 122 -62" stroke="#e3a865" stroke-width="9" fill="none"/><path d="M-102 -14 Q0 26 102 -14" stroke="#8a532c" stroke-width="7" fill="none"/><path d="M-96 -34 q8 22 24 32" stroke="#fff" stroke-opacity=".35" stroke-width="8" fill="none" stroke-linecap="round"/>`;
const bacia = (t, s = 1, dentro = "", agua = 1) => g(0, 0, s, baciaAtras(t, agua) + dentro + baciaFrente);
const pesNaBacia = (t, s, pele, o = {}) => bacia(t, s, [-1, 1].map((l) => g(l * 34, -46 + (o.sobe ?? 0) + S(t * 3 + l) * 1.5, 1.35, pe(pele, l))).join("") + `<ellipse cy="-44" rx="92" ry="12" fill="#a9dcf0" opacity=".5"/>`);
// sentado num banco, pés à mostra: y é o chão. o.bacia põe os pés na água
const sentado = (n, x, y, s, t, o = {}) => {
  const T = { ...TIPOS[DOZE[n]?.[0] ?? n], ...(DOZE[n]?.[1] ?? {}) }, pele = PELE[T.pele], e = o.dir ?? 1, q = o.pes ?? 0;
  const pernas = [-1, 1].map((l) => g(l * 24 + (o.pesX ?? 0) * e, -2 - q + S(t * 1.6 + l) * 0.8, 1, pe(pele, l))).join("");
  return g(x, y, s, `<ellipse cy="4" rx="92" ry="13" fill="#000" opacity=".2"/><path d="M-70 -46 V2 M70 -46 V2" stroke="#4a2c20" stroke-width="15" stroke-linecap="round"/><rect x="-96" y="-62" width="192" height="20" rx="8" fill="#7d4f2a"/>`)
    + g(x, y, s, o.bacia ? g(0, 30, 0.78, baciaAtras(t)) + pernas + `<ellipse cy="-14" rx="72" ry="9" fill="#a9dcf0" opacity=".5"/>` : pernas)
    + ap(n, x, y - 126 * s, s, t, { pose: "colo", ...o, ajoelha: 1 })
    + g(x, y, [s * e, s], `<path d="M-60 -112 Q-86 -84 -78 -42 Q-40 -24 0 -30 Q40 -24 78 -42 Q86 -84 60 -112 Q0 -92 -60 -112Z" fill="${T.tunica}"/><path d="M-60 -112 Q-86 -84 -78 -42 Q-52 -30 -22 -30 Q-14 -70 -20 -102 Q-40 -104 -60 -112Z" fill="${T.manto}"/><path d="M-2 -88 Q-6 -56 0 -30" stroke="#000" stroke-opacity=".13" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-50 -88 Q-40 -74 -24 -78 M26 -78 Q42 -74 52 -88" stroke="#000" stroke-opacity=".08" stroke-width="6" fill="none" stroke-linecap="round"/>`)
    + (o.bacia ? g(x, y + 30 * s, 0.78 * s, baciaFrente) : "");
};
const banquinho = (x, y, s) => g(x, y, s, `<ellipse cy="4" rx="100" ry="13" fill="#000" opacity=".2"/><path d="M-70 -46 V2 M70 -46 V2" stroke="#4a2c20" stroke-width="15" stroke-linecap="round"/><rect x="-96" y="-62" width="192" height="20" rx="8" fill="#7d4f2a"/>`);
const mantoNoBanco = `<path d="M-84 -66 Q-60 -104 10 -98 Q80 -100 88 -62 L84 -16 Q40 -6 30 -40 Q-10 -30 -30 -8 Q-70 -4 -84 -66Z" fill="#b5332f"/><path d="M-60 -70 Q-10 -60 70 -72 M-40 -56 Q-34 -30 -40 -14" stroke="#7d211b" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/><path d="M-20 -98 Q30 -116 70 -94 Q40 -82 -20 -98Z" fill="#f7f1e6"/>`;
// a sala com a câmera baixa: o chão aparece acima da legenda, nos dois formatos
const chao = (t, d, a = 1, b = 1.06, x = 540, x2 = x) => [lerp(x, x2, ease(t / d)), 920, lerp(a, b, ease(t / d))];
const sala = (c, t, o = {}) => cenaculo(c, t, { alto: 430, luz: 0.5, ...o }) + (o.semMesa ? "" : cam(c, toalha(985, servida(t, 985))));
const salaPerto = (t, o = {}) => cenaculo([540, 720, 1.38], t, { semLampada: 1, luz: 0.6, ...o });
const respingos = (x, y, t, ini, n = 12, r = 120) => { const u = (t - ini) / 0.8; return u <= 0 || u >= 1 ? "" : vezes(n, (i) => { const a = -PI * (0.12 + 0.76 * (i / (n - 1))), l = r * u * (0.6 + sem(i) * 0.7); return `<ellipse cx="${n1(x + C(a) * l)}" cy="${n1(y + S(a) * l * 1.3 + 220 * u * u)}" rx="6" ry="10" fill="#c5eafa" opacity="${(1 - u).toFixed(2)}"/>`; }); };
const pano = (x, y, s, t, r = 0) => g(x, y, s, `<path d="M-120 -40 Q-60 -62 0 -44 Q70 -62 124 -36 Q134 20 108 74 Q50 60 6 78 Q-60 62 -112 72 Q-134 14 -120 -40Z" fill="${PANO}" stroke="#d4d9db" stroke-width="4"/><path d="M-112 46 Q-56 40 6 54 Q56 38 114 50 M-114 32 Q-56 26 6 40 Q56 24 118 34" stroke="${LISTRA}" stroke-width="7" fill="none"/><path d="M-60 -48 Q-46 0 -56 24 M52 -48 Q40 -6 54 20" stroke="#dfe3e4" stroke-width="8" fill="none" stroke-linecap="round"/>`, r);

// ---- luz, cruz, pão ----
const LUZ = "#ffe9b0";
const sombraDaCruz = (x, y, s, o) => op(o, g(x, y, s, `<rect x="-22" y="-420" width="44" height="640" rx="10" fill="#3a1f18"/><rect x="-190" y="-292" width="380" height="42" rx="10" fill="#3a1f18"/>`));
const santo = (t, x, y, r = 480, o = 1) => clarao(x, y, r, o) + raios(x, y, r * 1.3, t, 30, 0.5 * o);
const paoSanto = (t, x, y, s) => clarao(x, y, 260 * s, 0.9) + raios(x, y, 330 * s, t, 26, 0.45) + g(x, y, s, azimo());
const calizSanto = (t, x, y, s) => clarao(x, y - 70 * s, 220 * s, 0.75) + raios(x, y - 80 * s, 300 * s, t, 26, 0.4) + g(x, y, s, calice());
const onze = (t, f = () => ({}), o = {}) => doze(t, f, { sem: ["judas"], ...o });
const ceia11 = (t, c, j, f, o = {}) => ceia(t, c, j, f, { sem: ["judas"], ...o });
const devotos = (n, i) => ({ cara: i % 3 === 1 ? "reza" : "feliz", pose: ["ora", "peito", "maos"][i % 3], olhar: 0.8, cima: 0.35 });
const VESTE = { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" };
const pombaBranca = (t, x, y, s) => g(x, y, s, ave(t, "#fff"));

// ---- Escritura antiga: noite de estrelas, o rolo e quem escreveu ----
const PROFETA = { tunica: "#a9855a", manto: "#5a6f8f", cabelo: "#e9e4d8", barba: 2, longo: 1, pele: 1, faixa: "#54361d" };
const escritura = (t, d, id, conteudo, o = {}) => {
  const u = sai(t / 0.7), s = lerp(1.62, 1.75, ease(t / d));
  return cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 120, 1500) + clarao(540, 700, 1000, 0.75) + raios(540, 700, 1300, t, 28, 0.3)
    + g(540, 720, s, `<g transform="scale(${n1(lerp(0.15, 1, u) * 100) / 100} 1)"><rect x="-270" y="-215" width="540" height="430" fill="#f8ecc9"/><clipPath id="${id}"><rect x="-250" y="-200" width="500" height="400" rx="16"/></clipPath><g clip-path="url(#${id})">${conteudo}</g><rect x="-250" y="-200" width="500" height="400" rx="16" fill="none" stroke="#c9a062" stroke-width="8"/></g>${[-1, 1].map((l) => `<rect x="${n1(l * 278 * lerp(0.15, 1, u) - 20)}" y="-246" width="40" height="492" rx="18" fill="#c9a062"/><circle cx="${n1(l * 278 * lerp(0.15, 1, u))}" cy="-252" r="18" fill="#8a5a2e"/><circle cx="${n1(l * 278 * lerp(0.15, 1, u))}" cy="252" r="18" fill="#8a5a2e"/>`).join("")}`)
    + (o.frente ?? "") + poeira(t, 20);
};
const recortado = (x, y, s, id, w, h, conteudo) => g(x, y, s, `<clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="60"/></clipPath><g clip-path="url(#${id})">${conteudo}</g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="60" fill="none" stroke="${LUZ}" stroke-width="10"/>`);

// ---- jardim ----
const noJardim = (c, t, o = {}) => getsemani(c, t, { semArvore: 1, ...o }) + luar(o.luar ?? 0.28);
const rezando = (x, y, s, t, o = {}) => joelho(x, y, s, o.dir ?? 1, "#f7f1e6", PELE[0], P("jesus", 0, 0, 1, t, { pose: "ora", cara: "reza", ...o, ajoelha: 1 }), "");
const curvado = (x, y, s, t, o = {}) => { const e = o.dir ?? 1; return g(x, y, [e * s, s], `<ellipse cx="20" cy="4" rx="190" ry="17" fill="#000" opacity=".25"/><ellipse cx="-128" cy="-10" rx="24" ry="13" fill="${PELE[0]}"/><path d="M-136 -4 Q-140 -86 -70 -118 Q10 -146 74 -92 Q96 -60 92 -2 Q-20 10 -136 -4Z" fill="#f7f1e6"/><path d="M-136 -4 Q-140 -86 -70 -118 Q-10 -138 40 -118 Q-30 -86 -44 0 Q-90 2 -136 -4Z" fill="#b5332f"/><path d="M-70 -116 Q-96 -60 -88 -4" stroke="#7d211b" stroke-width="7" fill="none" opacity=".45"/>`)
  + g(x + e * 104 * s, y - (66 - S(t * 2) * 2) * s, [e * s, s], `<g transform="rotate(${n1(38 + S(t * 1.6) * 2)})"><circle r="88" fill="url(#clarao)" opacity=".7"/><circle r="80" fill="none" stroke="${OURO}" stroke-width="6"/><path d="M-60 -14 Q-72 44 -52 76 Q0 92 50 76 Q72 44 60 -14Z" fill="#5c3a1f"/><ellipse rx="59" ry="57" fill="${PELE[0]}"/><path d="M-57 2 Q-60 66 6 76 Q60 66 57 2 Q44 18 30 12 Q8 6 -18 12 Q-44 18 -57 2Z" fill="#5c3a1f"/><path d="M-20 -2 q9 8 18 0 M20 -2 q9 8 18 0" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-22 -26 L0 -22 M40 -26 L18 -22" stroke="#5c3a1f" stroke-width="5.500" stroke-linecap="round"/><circle cx="-24" cy="14" r="11" fill="#f0706a" opacity=".3"/><circle cx="42" cy="14" r="11" fill="#f0706a" opacity=".3"/><path d="M-61 2 Q-70 -68 0 -69 Q70 -68 61 2 Q56 -26 40 -34 Q14 -20 -12 -38 Q-50 -30 -61 2Z" fill="#5c3a1f"/></g>`)
  + g(x, y, [e * s, s], `<path d="M44 -84 Q96 -64 150 -20" stroke="#f7f1e6" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M146 -22 L186 -6" stroke="${PELE[0]}" stroke-width="21" stroke-linecap="round"/><circle cx="190" cy="-6" r="15" fill="${PELE[0]}"/><circle cx="166" cy="0" r="14" fill="${PELE[0]}"/>`); };
const lanterna = (t, s = 1) => g(0, 0, s, `<path d="M-20 -8 Q0 -44 20 -8" stroke="#8a7a4a" stroke-width="6" fill="none"/><rect x="-30" y="-8" width="60" height="12" rx="4" fill="#6b5a2e"/><path d="M-26 4 H26 L22 66 H-22Z" fill="#ffd27a" opacity=".9"/><path d="M-26 4 L-22 66 M0 4 V66 M26 4 L22 66" stroke="#6b5a2e" stroke-width="6"/><rect x="-30" y="62" width="60" height="12" rx="4" fill="#6b5a2e"/>${g(0, 54, 0.5, chama(t))}`);
const legionario = (i, x, y, s, t, o = {}) => P("soldado", x, y, s, t, { k: i * 1.9 + 4, cara: "serio", ...o, roupa: { pele: [1, 0, 3][i % 3], ...(o.roupa ?? {}) } });
const tropa2 = (t, l, y, s, f = () => ({})) => l.map(([x, a], i) => { const m = a.includes("t") ? g(0, -6, 0.72, tocha(t + i)) : a.includes("l") ? g(0, 0, 0.8, lanterna(t + i)) : a.includes("p") ? g(0, -6, 0.72, pau(1.05)) : a.includes("e") ? g(0, -6, 0.72, espada(1.1)) : ""; const p = { ...(m ? { pose: "alto", mao: m } : { pose: "peito" }), ...f(i, x) }; return [m ? 1 : 0, a.includes("r") ? legionario(i, x, y + (i % 2) * 26, s, t, p) : guarda(i, x, y + (i % 2) * 26, s, t, p)]; }).sort((a, b) => a[0] - b[0]).map((v) => v[1]).join("");
const planos = [];
