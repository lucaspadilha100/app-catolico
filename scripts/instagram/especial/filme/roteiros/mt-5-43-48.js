// inclui: mt-25-31-46.js
const TITULO = "Amai os inimigos";
const boa = (x, y, s, t, o = {}) => P("mulher2", x, y, s, t, { k: 6, ...o });
const zangado = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 3, ...o, roupa: { turbante: "#c2413a", tunica: "#4f6f9a", manto: "#8a5a34", faixa: "#e0a33a", ...(o.roupa ?? {}) } });
const muro = (h = 5, q = 0) => vezes(h, (l) => vezes(2, (i) => g(-46 + i * 92 + (l % 2 ? 20 : -20) + q * (sem(l * 2 + i) - 0.5) * 900, -34 - l * 64 + q * (l * 64), 1, `<rect x="-46" y="-32" width="90" height="62" rx="16" fill="${["#b8a98c", "#a89878", "#c7b99c"][(l + i) % 3]}"/><path d="M-32 -20 h50" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".25"/>`, q * (sem(l + i * 5) - 0.5) * 120)));
const sol = (t, s = 1, cara = 0) => g(0, 0, s, `<circle r="330" fill="url(#clarao)" opacity=".9"/>${vezes(12, (i) => `<path d="M-16 -128 L0 -186 L16 -128Z" fill="${OURO}" transform="rotate(${n1(i * 30 + t * 14)})"/>`)}<circle r="112" fill="#ffd45e"/><circle r="112" fill="none" stroke="#f0a93a" stroke-width="8"/><circle cx="-34" cy="-36" r="34" fill="#fff" opacity=".3"/>`);
const horta = (t, n, u, cor = "#ff8fa6") => vezes(n, (i) => g((i - (n - 1) / 2) * 86, 0, Math.max(0.01, u), flor(t, i, [cor, "#fff1a0", "#b9a2ff"][i % 3], 1.4)));
const tristonha = (x, y, s, t) => g(x + S(t * 5) * 8, y, s, `<path d="M-90 30 q-44 -8 -34 -48 q8 -34 44 -28 q14 -46 62 -34 q46 -26 76 12 q50 -4 48 42 q0 46 -46 54Z" fill="#6a6480"/><path d="M12 34 L-14 78 H8 L-8 118 L38 62 H14 L30 34Z" fill="${OURO}" opacity="${S(t * 18) > 0 ? 1 : 0.35}"/>`);
const arco = (o = 1) => `<g fill="none" stroke-width="30" opacity="${o}">${["#e2583e", "#f0a93a", "#f6dd6a", "#6fbf6a", "#5aa5d9", "#8a6fc4"].map((c, i) => `<path d="M${-40 + i * 30} 1000 A${580 - i * 30} ${560 - i * 30} 0 0 1 ${1120 - i * 30} 1000" stroke="${c}"/>`).join("")}</g>`;
const bau = (u, dentro = "") => `<path d="M-170 0 V-130 H170 V0Z" fill="#8a5a34"/><g transform="translate(0 -130) scale(1 ${n1(lerp(1, -0.9, u))})"><path d="M-176 0 V-40 Q-170 -100 0 -100 Q170 -100 176 -40 V0Z" fill="${u > 0.5 ? "#6b4226" : "#a56d3f"}"/><path d="M-176 -8 H176" stroke="${OURO}" stroke-width="14"/></g>${dentro}<path d="M-170 -124 H170 M-120 0 V-126 M120 0 V-126" stroke="${OURO}" stroke-width="14"/><rect x="-24" y="-118" width="48" height="52" rx="8" fill="${OURO}"/>`;

const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus.", limpo: 1, som: [[0.6, "batida"], [2.2, "risada"]], d: abertura("Amai os", "vossos inimigos", (t, d) => {
    const v = t > 1.9, u = cl((t - 1) / 0.9), c = chaves(t, [[0, 540, 780, 1], [d, 540, 850, 1.08]]);
    return colinas(c, t) + cam(c, zangado(250, 1390, 2.3, t, { dir: v ? 1 : -1, pose: v ? "maos" : "peito", cara: v ? "surpresa" : "bravo", olhar: 0.5 }) + boa(840, 1390, 2.3, t, { dir: v ? -1 : 1, pose: v ? "maos" : "peito", cara: v ? "riso" : "bravo", olhar: 0.5 }) + g(545, 1400, 1.15, muro(5)) + g(545, 1050, 1.25, ovelha(t, 2)) + (t > 1 ? g(lerp(840, 330, u), lerp(1080, 1130, u) - 330 * S(PI * u), 1.3, flor(t, 1, "#ff8fa6"), 360 * u) : ""));
  }) },
  { f: 1, ref: "Mt 5,43", t: "“Ouvistes que foi dito:", tr: "desliza", som: [[0.4, "passos"]], d: (t, d) => {
    const u = sai((t - 0.3) / 1), c = chaves(t, [[0, 540, 780, 1], [d, 540, 810, 1.12]]);
    return sinagoga(c, t) + cam(c, P("simeao", 330, 1200, 2.4, t, { pose: "oferece", fala: 1, cara: "feliz", olhar: 0.5, cima: -0.3 }) + `<path d="M430 960 Q470 1220 ${n1(560 + 340 * u)} 1240 L${n1(560 + 340 * u)} 1290 Q400 1280 340 960Z" fill="#f4e4bd"/>${vezes(6, (i) => i / 6 < u ? `<path d="M${500 + i * 56} ${n1(1206 + i * 10 - (i < 1 ? 20 : 0))} v32" stroke="#a5814e" stroke-width="7"/>` : "")}` + g(560 + 340 * u, 1258, 1, `<circle r="44" fill="#e6cf9c"/><circle r="26" fill="none" stroke="#a5814e" stroke-width="7"/><circle r="9" fill="#7d5230"/>`, u * 500) + P("menino", 800, 1200 - 70 * S(PI * cl((t - 0.9) / 0.4)), 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: [[0, 0.5], [0.9, -0.8]] }));
  } },
  { f: 1, ref: "Mt 5,43", t: "Amarás o teu próximo", tr: "desliza", som: [[0.2, "passos"], [0.8, "risada"]], d: (t, d) => {
    const u = sai(t / 0.7), j = t > 0.65, c = chaves(t, [[0, 540, 790, 1.02], [d, 540, 830, 1.18]]);
    return rua(c, t, "dia") + clarao(540, 820, 700 * u, 0.5) + cam(c, boa(lerp(-80, 365, u), 1210, 2.4, t, { anda: j ? 0 : "corre", pose: j ? "estende" : undefined, cara: "riso", olhar: 0.7 }) + P("mulher", lerp(1160, 715, u), 1210, 2.4, t, { dir: -1, anda: j ? 0 : "corre", pose: j ? "estende" : undefined, cara: "riso", olhar: 0.7 }) + P("menina", 540, 1300 + salto(t, 0.7, 50, 0.4), 2, t, { pose: "alegria", cara: "riso", cima: 0.5 })) + coracao(540, 440, 1.5 * pop(t, 0.8), t);
  } },
  { f: 1, ref: "Mt 5,43", t: "e odiarás o teu inimigo.", tr: "desliza", som: [[0.2, "trovao"], [0.9, "batida"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 830, 1.12]]), e = S(t * 5) > 0 ? 1 : -1;
    return colinas(c, t, "tempestade") + cam(c, zangado(240, 1210, 2.4, t, { pose: [[0, "peito"], [0.8, "grita"]], cara: "bravo", olhar: 0.8, tomba: 4 + S(t * 30) }) + boa(845, 1210, 2.4, t, { dir: -1, pose: [[0, "peito"], [1.1, "nega"]], cara: "bravo", olhar: 0.8, tomba: 4 + S(t * 30 + 1) }) + g(545, 1230, 1.15, muro(5)) + g(545, 880, 1.2, `<g transform="scale(${e} 1)">${ovelha(t)}</g>`)) + tristonha(250, 330, 1.2 * pop(t, 0.15), t) + tristonha(820, 330, 1.2 * pop(t, 0.4), t + 0.1);
  } },
  { f: 2, ref: "Mt 5,44", t: "Mas eu vos digo:", tr: "luz", som: [[0.2, "coro"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.05], [d, 540, 760, 1.2]]);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 700, 900, 0.85) + raios(540, 680, 900, t, 22, 0.45) + P("jesus", 540, 1160, 2.7, t, { pose: [[0, "peito"], [0.35, "abre"]], fala: 1, cara: "riso", olhar: [[0, -0.6], [0.6, 0.6], [1.1, 0]] }) + zangado(130, 1260, 1.9, t, { pose: "peito", cara: [[0, "bravo"], [0.7, "surpresa"]], olhar: 0.7, cima: 0.5 }) + boa(950, 1260, 1.9, t, { dir: -1, pose: "maos", cara: [[0, "serio"], [0.8, "surpresa"]], olhar: 0.7, cima: 0.5 }));
  } },
  { f: 2, ref: "Mt 5,44", t: "amai os vossos inimigos,", tr: "desliza", som: [[0.5, "passos"], [1.2, "risada"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.02], [d, 480, 820, 1.18]]);
    return colinas(c, t) + cam(c, zangado(250, 1210, 2.4, t, { pose: [[0, "peito"], [1, "maos"]], cara: [[0, "bravo"], [0.75, "surpresa"], [1.5, "feliz"]], olhar: 0.7 }) + boa(845, 1210, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.4, "estende"]], cara: "riso", olhar: 0.7 }) + g(545, 1230, 1.15, muro(4)) + g(lerp(760, 540, ease((t - 0.3) / 0.4)), 900, 1.7, pratinho5())) + coracao(545, 560, 1.5 * pop(t, 1.05), t);
  } },
  { f: 3, ref: "Mt 5,44", t: "fazei o bem aos que vos odeiam", tr: "desliza", som: [[0.2, "passos"], [1.2, "batida"], [1.4, "risada"]], d: (t, d) => {
    const v = t > 1.15, p = v ? 0 : S(t * 16) * 14, w = v ? sai((t - 1.15) / 0.5) : 0, x = 620 - 60 * w, c = chaves(t, [[0, 550, 780, 0.99], [d, 515, 850, 1.07]]);
    return deserto(c, t, "dia") + cam(c, `<path d="M${n1(330 + p)} 1000 L${n1(x - 150)} 975" stroke="#7d5230" stroke-width="10"/>` + boa(930 - 40 * w, 1215, 2.3, t, { dir: -1, pose: "estende", cara: [[0, "serio"], [1.15, "riso"]], olhar: 0.6, tomba: 5 + p * 0.2 }) + zangado(v ? 235 : 225 + p, 1215, 2.2, t, { pose: v ? "maos" : "estende", ajoelha: v ? 0.8 * ease((t - 1.15) / 0.2) : 0, tomba: v ? -8 : -10, cara: [[0, "bravo"], [1.15, "surpresa"], [1.7, "riso"]], olhar: 0.7 }) + g(x, 1215 - 26 * Math.abs(S(PI * w)), 1.55, `<g transform="scale(-1 1)">${jumento(t, v ? "anda" : 0)}</g><ellipse cx="-34" cy="-160" rx="46" ry="36" fill="#d9b27a"/><ellipse cx="42" cy="-162" rx="46" ry="38" fill="#c99a5a"/><path d="M-70 -138 H80" stroke="#7d5230" stroke-width="9"/>`, v ? 0 : S(t * 16) * 1.5)) + (v ? vezes(6, (i) => { const q = (t - 1.15) * 1.4; return q < 1 ? `<circle cx="${n1(230 + (i - 2.5) * 90 * q)}" cy="${n1(1240 - 130 * q * sem(i + 1))}" r="${n1((16 + 34 * sem(i + 4)) * (0.3 + q))}" fill="#f0dcb0" opacity="${n1(0.8 * (1 - q))}"/>` : ""; }) : "");
  } },
  { f: 3, ref: "Mt 5,44", t: "e orai pelos que vos perseguem e caluniam,", tr: "funde", som: [[0.4, "coro"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 500, 820, 1.12]]);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(330, 860, 460, 0.7) + boa(330, 1230, 2.5, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.3 }) + g(620, 1240, 1.5, lamparina(t)) + g(860, 1270, 1.5, `<g transform="scale(-1 1)">${ovelha(t)}</g>`)) + balao(770, 480, 1.7 * pop(t, 0.4), zangado(0, 88, 0.92, t, { pose: [[0, "grita"], [1.3, "peito"]], cara: [[0, "bravo"], [1.5, "feliz"]], olhar: -0.4 }) + coracao(78, -46, 0.5 * pop(t, 1.4), t));
  } },
  { f: 4, ref: "Mt 5,45", t: "para serdes filhos do vosso Pai", tr: "luz", som: [[0.2, "coro"], [0.8, "risada"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1.15], [d, 540, 760, 1]]);
    return colinas(c, t, "ouro") + clarao(540, 60, 1100, 1) + raios(540, 40, 1500, t, 28, 0.6) + cam(c, [["menino", 150, 1190], ["menina", 410, 1230], ["menino2", 670, 1190], ["menina2", 930, 1230]].map(([q, x, y], i) => P(q, x, y + salto(t, 0.3 + i * 0.18, 60, 0.5), 2.4, t, { pose: i % 2 ? "alegria" : "ergue", cara: "riso", cima: 0.9, k: i * 3 })).join("") + g(540, 1320, 1.4, ovelha(t))) + vezes(12, (i) => { const v = (t * 0.4 + sem(i)) % 1; return estrelinha(80 + ((i * 211) % 940), 80 + 900 * v, 1.1 * S(PI * v), t * 80 + i * 30); });
  } },
  { f: 4, ref: "Mt 5,45", t: "que está nos céus,", tr: "sobe", som: [[0.1, "vento"], [0.7, "passaros"]], d: (t, d) => {
    const u = t / d;
    return ceu("ouro") + clarao(540, 380, 1100, 1) + raios(540, 360, 1500, t, 32, 0.65) + vezes(7, (i) => nuvem(-160 + i * 190 + S(t + i) * 14, lerp(620, 900 + (i % 3) * 90, u), 1.2 + (i % 3) * 0.4, 0.95, "#fff6df")) + vezes(5, (i) => g(lerp(-150, 700, u) + i * 110, lerp(1100, 560, u) + Math.abs(i - 2) * 70, 1.5, ave(t, "#fff", i)));
  } },
  { f: 5, ref: "Mt 5,45", t: "que faz nascer o seu sol", tr: "funde", som: [[0.3, "passaros"], [1, "risada"]], d: (t, d) => {
    const u = cl(t / d), c = chaves(t, [[0, 540, 840, 1.14], [d, 540, 760, 1]]);
    return cam(c, ceu("madrugada"), 0.08) + op(u, ceu("dia")) + g(540, lerp(1120, 470, u), 1.5, sol(t)) + cam(c, monte(880, 40, 2, "#8fcf7a") + monte(1040, 26, 1, "#6fb862")) + multiplica("#7a80b8", 0.5 * (1 - u)) + cam(c, g(330, 1220, 1.45, vaca(t)) + g(660, 1310, 1.5, ovelha(t)) + g(890, 1240 + salto(t, 0.9, 80, 0.5), 1.7, `<g transform="scale(-1 1)">${ovelha(t, 2)}</g>`)) + vezes(3, (i) => g(150 + t * 220 + i * 150, 420 + i * 60, 0.9, ave(t, "#fff", i)));
  } },
  { f: 5, ref: "Mt 5,45", t: "sobre bons e maus", tr: "desliza", som: [[0.4, "porta"], [0.9, "risada"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 820, 1.12]]);
    return colinas(c, t) + g(540, 330, 1.05, sol(t)) + cam(c, clarao(540, 900, 760, 0.4) + boa(270, 1210, 2.4, t, { pose: [[0, "peito"], [0.4, "abre"]], cara: "riso", cima: 0.6, olhar: 0.4 }) + zangado(810, 1210, 2.4, t, { dir: -1, pose: [[0, "peito"], [0.6, "procura"]], cara: [[0, "bravo"], [0.8, "surpresa"], [1.4, "feliz"]], cima: 0.6, olhar: 0.4 }) + g(540, 1230, 1.1, muro(4)));
  } },
  { f: 6, ref: "Mt 5,45", t: "e faz chover", som: [[0.1, "trovao"], [0.4, "agua"]], d: (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, 1.05 + 0.08 * (t / d)];
    return colinas(c, t) + multiplica("#8fa0c8", 0.45 * u) + cam(c, vaca2(t, d)) + vezes(6, (i) => nuvem(lerp(i % 2 ? 1300 : -500, -60 + i * 190, u), 210 + (i % 2) * 90, 1.5, 1, i % 2 ? "#c3cde0" : "#dfe6f2")) + (t > 0.35 ? chuva(t, 70, 0.8) : "");
  } },
  { f: 6, ref: "Mt 5,45", t: "sobre justos e injustos.", tr: "desliza", som: [[0.1, "agua"], [1.1, "risada"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.02], [d, 540, 830, 1.12]]), u = ease((t - 0.5) / 0.9);
    return colinas(c, t) + multiplica("#9fb0d4", 0.35) + cam(c, boa(270, 1200, 2.4, t, { pose: "alegria", cara: "riso", cima: 0.7, tomba: S(t * 6) * 7 }) + zangado(810, 1200, 2.4, t, { dir: -1, pose: [[0, "ergue"]], cara: [[0, "bravo"], [1.1, "surpresa"], [1.7, "riso"]], cima: [[0, 0], [1, -0.7]], olhar: 0.3 }) + g(810, 440, 1.7, `<g transform="scale(1 -1)">${cesto("")}</g>`, S(t * 8) * 3) + g(540, 1220, 1.1, muro(4)) + g(270, 1300, 1, horta(t, 4, u)) + g(810, 1300, 1, horta(t, 4, u, "#ffb04a"))) + vezes(4, (i) => nuvem(-80 + i * 300 + S(t + i) * 14, 170 + (i % 2) * 50, 1.4, 1, "#dfe6f2")) + chuva(t, 60, 0.75);
  } },
  { f: 7, ref: "Mt 5,46", t: "Porque, se amais somente os que vos amam,", tr: "desliza", som: [[0.4, "risada"], [1.4, "risada"]], d: (t, d) => {
    const v = (t * 1.1) % 2, u = v < 1 ? ease(v) : ease(2 - v), c = [540, 800, 1.06];
    return mercado(c, t) + cam(c, P("andre", 200, 1210, 2.4, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + P("mulher", 850, 1210, 2.4, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + P("menino2", 525, 1310, 2.2, t, { pose: "maos", cara: "triste", olhar: lerp(-0.9, 0.9, u), cima: 0.7 })) + coracao(lerp(330, 740, u), 830 - 260 * S(PI * u), 1.5, t);
  } },
  { f: 7, ref: "Mt 5,46", t: "que recompensa tereis?", tr: "desliza", som: [[0.45, "porta"], [0.9, "vento"]], d: (t, d) => {
    const u = ease((t - 0.4) / 0.3), v = cl((t - 0.7) / 1.2), c = chaves(t, [[0, 540, 830, 1.1], [d, 540, 810, 1.1]]);
    return casaDentro(c, t) + cam(c, P("andre", 310, 1210, 2.5, t, { pose: [[0, "maos"], [0.4, "abre"], [1.3, "peito"]], cara: [[0, "riso"], [0.8, "surpresa"], [1.5, "triste"]], olhar: 0.7, cima: [[0, -0.6], [0.8, 0.3], [1.5, -0.6]] }) + g(740, 1230, 1.35, bau(u)) + (t > 0.6 ? g(lerp(740, 620, v) + S(t * 6) * 50, lerp(1010, 560, v), 1.6, borboleta(t)) : ""));
  } },
  { f: 8, ref: "Mt 5,46", t: "Os publicanos não fazem também o mesmo?", tr: "desliza", som: [[0.3, "batida"], [1, "risada"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.02], [d, 540, 830, 1.14]]), v = (t * 0.9) % 2, u = v < 1 ? ease(v) : ease(2 - v), rp = { tunica: "#5b7a3a", manto: "#d9a03a", turbante: "#f4e4bd", faixa: "#8a2f3a" };
    return rua(c, t, "tarde") + cam(c, P("tiago", 250, 1190, 2.4, t, { pose: "oferece", cara: "riso", olhar: 0.7, roupa: rp }) + P("homem2", 830, 1190, 2.4, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, roupa: { ...rp, tunica: "#8a2f3a", faixa: "#5b7a3a" } }) + g(540, 1085, 1.5, mesa(560)) + vezes(9, (i) => `<ellipse cx="${250 + (i % 3) * 8}" cy="${1066 - i * 12}" rx="34" ry="11" fill="${OURO}" stroke="#b5822a" stroke-width="4"/><ellipse cx="${830 - (i % 3) * 8}" cy="${1066 - i * 12}" rx="34" ry="11" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`)) + coracao(lerp(380, 700, u), 800 - 200 * S(PI * u), 1.3, t);
  } },
  { f: 9, ref: "Mt 5,47", t: "E, se saudais somente os vossos irmãos,", tr: "desliza", som: [[0.2, "risada"], [0.8, "passos"]], d: (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.08], [d, 620, 790, 1.08]]);
    return rua(c, t, "dia") + cam(c, P("menino", 90, 1240, 2.2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + P("andre", 400, 1210, 2.4, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 }) + P("mago2", 850, 1210, 2.4, t, { roupa: { coroa: 0, turbante: "#e8c46a" }, dir: -1, pose: [[0, "acena"], [1.9, "peito"]], cara: [[0, "riso"], [1.7, "triste"]], olhar: 0.7 }));
  } },
  { f: 9, ref: "Mt 5,47", t: "que fazeis de especial?", d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 740, 1.08]]);
    return rua(c, t, "ouro") + cam(c, clarao(420, 700, 700, 0.6) + P("jesus", 370, 1430, 3.3, t, { pose: [[0, "peito"], [0.4, "maos"]], fala: 1, cara: "feliz", olhar: [[0, 0], [0.7, 0.7]], cima: [[0, 0], [0.7, -0.2]], tomba: 4 }) + P("andre", 880, 1430, 2.4, t, { dir: -1, pose: [[0, "peito"], [0.7, "cobre"]], cara: [[0, "feliz"], [0.6, "surpresa"]], olhar: 0.6, cima: 0.6 }));
  } },
  { f: 10, ref: "Mt 5,47", t: "Os gentios não fazem também assim?", tr: "desliza", som: [[0.3, "passos"], [1, "risada"]], d: (t, d) => {
    const a = 11 * S(cl((t - 0.3) / 0.7) * PI) + 11 * S(cl((t - 1.2) / 0.7) * PI), c = chaves(t, [[0, 540, 780, 1], [d, 540, 820, 1.1]]);
    return deserto(c, t, "dia") + cam(c, g(400, 1150, 1.9, girafa(t)) + g(980, 1160, 1.7, `<g transform="scale(-1 1)">${elefante(t)}</g>`) + P("mago1", 300, 1220, 2.3, t, { roupa: { coroa: 0, turbante: "#e0b04a" }, pose: "maos", tomba: a, cara: "riso", olhar: 0.7 }) + P("mago3", 790, 1220, 2.3, t, { roupa: { coroa: 0, turbante: "#d98a4a" }, dir: -1, pose: "maos", tomba: a, cara: "riso", olhar: 0.7 }));
  } },
  { f: 11, ref: "Mt 5,48", t: "Sede, portanto, perfeitos,", tr: "luz", som: [[0.4, "explosao"], [1.1, "risada"]], d: (t, d) => {
    const q = sai((t - 0.35) / 0.6), u = ease((t - 0.8) / 0.5), c = chaves(t, [[0, 540, 780, 1], [d, 540, 830, 1.18]]);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 860, 800 * u, 0.9) + zangado(lerp(230, 370, u), 1210, 2.4, t, { pose: [[0, "carrega"], [0.9, "estende"]], cara: [[0, "serio"], [0.8, "riso"]], olhar: 0.7 }) + boa(lerp(850, 715, u), 1210, 2.4, t, { dir: -1, pose: [[0, "carrega"], [0.9, "estende"]], cara: [[0, "serio"], [0.8, "riso"]], olhar: 0.7 }) + op(1.6 - q * 0.6, g(540, 1240, 1.1, muro(4, q)))) + vezes(8, (i) => { const v = (t - 0.35) * 1.3; return v > 0 && v < 1 ? `<circle cx="${n1(540 + (i - 3.5) * 110 * v)}" cy="${n1(1180 - 120 * v * sem(i))}" r="${n1(50 * v)}" fill="#f0e0c0" opacity="${n1(0.7 * (1 - v))}"/>` : ""; }) + coracao(540, 300, 1.6 * pop(t, 1.15), t);
  } },
  { f: 11, ref: "Mt 5,48", t: "como também o vosso Pai celeste é perfeito.”", som: [[0.2, "coro"], [1, "passaros"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.1], [d, 540, 770, 1]]), u = ease(t / 1.4);
    return colinas(c, t) + clarao(540, 60, 1200, u) + raios(540, 40, 1500, t, 30, 0.6 * u) + cam(c, op(0.75 * u, g(0, 60, 1, arco()))) + cam(c, [[() => zangado(130, 1190, 2, t, { pose: "maos", cara: "riso", cima: 0.8 })], [() => boa(400, 1170, 2, t, { pose: "ergue", cara: "riso", cima: 0.8 })], [() => P("mago2", 680, 1170, 2, t, { roupa: { coroa: 0, turbante: "#e8c46a" }, pose: "ergue", cara: "riso", cima: 0.8 })], [() => P("mulher", 950, 1190, 2, t, { pose: "maos", cara: "riso", cima: 0.8 })]].map(([f]) => f()).join("") + P("menino2", 265, 1320, 2, t, { pose: "abre", cara: "riso", cima: 0.8 }) + P("menina", 815, 1320, 2, t, { pose: "abre", cara: "riso", cima: 0.8 }) + g(545, 1330, 1.4, ovelha(t))) + vezes(3, (i) => g(120 + ((t * 200 + i * 340) % 1000), 330 + i * 60 + S(t * 3 + i) * 20, 0.9, ave(t, "#fff", i)));
  } },
  { f: 12, ...fecho((t, d) => {
    const c = [540, 780, 1.05];
    return colinas(c, t, "ouro") + cam(c, clarao(540, 820, 800, 0.8) + P("jesus", 540, 1160, 2.5, t, { pose: "abre", cara: "riso" }) + zangado(180, 1230, 2.1, t, { pose: "peito", cara: "riso", olhar: 0.5 }) + boa(900, 1230, 2.1, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.5 }) + g(540, 1310, 1.6, ovelha(t)));
  }) },
];
function pratinho5() { return `<ellipse rx="62" ry="15" fill="#b5714a"/><ellipse cy="-4" rx="52" ry="10" fill="#e0a57c"/>${g(0, -22, 0.62, pao())}`; }
function vaca2(t, d) { return P("menina2", 300, 1230 + salto((t + 0.2) % 0.6, 0, 60, 0.5), 2.6, t, { pose: "abre", cara: "riso", cima: 0.9 }) + g(700, 1220, 1.9, `<g transform="scale(-1 1)">${ovelha(t * 2)}</g>`) + `<ellipse cx="520" cy="1290" rx="${n1(120 + 60 * (t / d))}" ry="20" fill="#bfe0f4" opacity=".8"/>`; }
