// inclui: mt-25-31-46.js
const TITULO = "Primeiro, a paz";
const caim = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 4, ...o });
const mano = (x, y, s, t, o = {}) => P("tiago", x, y, s, t, { k: 8, ...o });
const reu = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { ...o, roupa: { tunica: "#d9c3a0", manto: "#6f7fa8", faixa: "#4a567a", pele: 0, cabelo: "#4a2f1c", ...(o.roupa ?? {}) } });
const devedor = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { ...o, roupa: { tunica: "#b8d08a", manto: "#7a4a3a", faixa: "#5a3426", pele: 0, cabelo: "#7a4526", ...(o.roupa ?? {}) } });
const juiz = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 3, ...o, roupa: { tunica: "#5b4a8a", manto: "#e8d9b0", turbante: "#e8d9b0", faixa: OURO, ...(o.roupa ?? {}) } });
const altar = (t, brasa = 1) => `<path d="M-170 0 L-150 -190 H150 L170 0Z" fill="#cbb58f"/><path d="M-150 -190 H150 L155 -140 H-155Z" fill="#e3d2ac"/><path d="M-162 -90 H162 M-60 -140 V-90 M50 -140 V-90 M-110 -90 V0 M0 -90 V0 M110 -90 V0" stroke="#a48d66" stroke-width="7"/><path d="M-176 -190 q-6 -44 26 -50 v50Z M176 -190 q6 -44 -26 -50 v50Z" fill="#e3d2ac"/>${brasa ? [-70, 0, 70].map((x, i) => g(x, -192, 1.5 + (i % 2) * 0.5, chama(t + i * 0.3))).join("") : ""}`;
const oferta = (t, o = {}) => cesto(`${g(-34, -44, 0.8, pao())}${g(36, -46, 0.75, `<path d="M-6 30 V-60 M10 30 V-70 M26 30 V-54" stroke="#c9952e" stroke-width="7"/><ellipse cx="-6" cy="-66" rx="9" ry="20" fill="${OURO}"/><ellipse cx="10" cy="-78" rx="9" ry="20" fill="${OURO}"/><ellipse cx="26" cy="-60" rx="9" ry="20" fill="${OURO}"/>`)}`);
const nuvemRaiva = (x, y, s, t) => g(x + S(t * 26) * 5, y, s, `<path d="M-90 30 q-44 -8 -34 -48 q8 -34 44 -28 q14 -46 62 -34 q46 -26 76 12 q50 -4 48 42 q0 46 -46 54Z" fill="#5a4a63"/><path d="M-50 -10 l24 26 l-26 10 M44 -14 l-22 28 l28 8" stroke="#ff8a4a" stroke-width="10" fill="none" stroke-linecap="round"/>`);
const quebrado = (x, y, s, t, u) => `${g(x - 34 * u, y, s, `<path d="M0 44 Q-60 0 -54 -30 Q-44 -62 -14 -46 L4 -30 L-12 -8 L8 8Z" fill="#e2583e"/>`, -14 * u)}${g(x + 34 * u, y, s, `<path d="M0 44 Q60 0 54 -30 Q44 -62 14 -46 L4 -30 L-12 -8 L8 8Z" fill="#e2583e"/>`, 14 * u)}`;
const estrada = (c, t, n = "dia") => colinas(c, t, n) + cam(c, `<path d="M-1400 1130 H2500 V1300 H-1400Z" fill="#e2c493"/>${vezes(22, (i) => `<ellipse cx="${-1300 + i * 170}" cy="${1160 + (i % 3) * 44}" rx="44" ry="9" fill="#000" opacity=".07"/>`)}`);
const reino = (t) => `${clarao(0, -160, 420, 0.9)}<path d="M-230 0 V-170 H-150 V-260 H-60 V-190 H60 V-260 H150 V-170 H230 V0Z" fill="#fff0c4"/><path d="M-60 0 V-90 Q0 -170 60 -90 V0Z" fill="${OURO}"/><path d="M-160 -260 L-105 -340 L-50 -260Z M50 -260 L105 -340 L160 -260Z" fill="#ffd97a"/>`;
const moedinha = (x, y, s = 1, giro = 1) => g(x, y, [s * Math.max(0.12, Math.abs(giro)), s], `<circle r="34" fill="${OURO}" stroke="#b5822a" stroke-width="6"/><circle r="18" fill="none" stroke="#b5822a" stroke-width="5"/>`);
const jaula = (t) => `${vezes(5, (i) => `<rect x="${-148 + i * 270}" y="-20" width="26" height="1960" fill="#3a3444"/><rect x="${-142 + i * 270}" y="-20" width="7" height="1960" fill="#fff" opacity=".12"/>`)}<rect x="-20" y="330" width="1120" height="30" fill="#3a3444"/>`;

const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus.", limpo: 1, som: [[0.5, "passos"], [2.6, "risada"]], d: abertura("Primeiro,", "a paz", (t, d) => {
    const u = sai((t - 0.3) / 2.1), c = chaves(t, [[0, 540, 760, 1], [d, 540, 860, 1.08]]), j = t > 2.35;
    return colinas(c, t, "ouro") + cam(c, clarao(540, 940, 700 * u, 0.8) + caim(lerp(120, 370, u), 1390, 2.3, t, { anda: j ? 0 : "anda", pose: j ? "estende" : undefined, cara: [[0, "serio"], [2.3, "riso"]], olhar: 0.7 }) + mano(lerp(960, 710, u), 1390, 2.3, t, { dir: -1, anda: j ? 0 : "anda", pose: j ? "estende" : undefined, cara: [[0, "serio"], [2.4, "riso"]], olhar: 0.7 }) + g(540, 1480, 1.6, ovelha(t))) + coracao(540, 690, 1.4 * pop(t, 2.6), t);
  }) },
  { f: 1, ref: "Mt 5,20", t: "“Porque eu vos digo:", tr: "desliza", som: [[0.1, "passaros"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 800, 1.2]]);
    return colinas(c, t) + cam(c, g(540, 1180, 1.6, pedra()) + P("jesus", 540, 1060, 2.2, t, { pose: [[0, "peito"], [0.4, "prega"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.8, 0.5]], cima: -0.2 }) + P("menina", 180, 1260, 2.4, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.7 }) + P("menino2", 910, 1260, 2.4, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.7 }));
  } },
  { f: 1, ref: "Mt 5,20", t: "se a vossa justiça não for maior", tr: "desliza", som: [[0.9, "batida"]], d: (t, d) => {
    const r = 15 * S(t * 4), c = chaves(t, [[0, 540, 780, 1], [d, 540, 800, 1.12]]), L = 370, a = (r * PI) / 180, p = (l) => [540 + l * L * C(a), 460 + l * L * S(a)], prato = ([x, y], q) => g(x, y, 1, `<path d="M0 0 L-110 230 M0 0 L110 230" stroke="#b5822a" stroke-width="8"/>${q}<path d="M-140 226 H140 Q110 296 0 296 Q-110 296 -140 226Z" fill="${OURO}"/>`);
    return colinas(c, t, "tarde") + cam(c, caim(540, 1210, 2.2, t, { pose: "ergue", cara: [[0, "serio"], [1, "surpresa"]], olhar: S(t * 4) * 0.9, cima: 0.5, tomba: S(t * 4) * 5 }) + g(540, 460, 1, `<rect x="${-L}" y="-13" width="${L * 2}" height="26" rx="12" fill="#d9a03a"/><circle r="30" fill="${OURO}" stroke="#b5822a" stroke-width="7"/>`, r) + prato(p(-1), coracao(0, 150, 1.1, t)) + prato(p(1), g(0, 226, 1.1, pedra())));
  } },
  { f: 1, ref: "Mt 5,20", t: "e mais perfeita que a dos escribas e dos fariseus,", tr: "desliza", som: [[0.3, "sombra"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 820, 1.14]]);
    return templo(c, t) + cam(c, P("fariseu", 250, 1200, 2.4, t, { pose: "escreve", cara: "serio", olhar: 0.3, cima: -0.5, mao: g(0, 0, 0.55, rolo(t, 0.5, cl(t / 1.2), 5)) }) + P("simeao", 850, 1200, 2.4, t, { dir: -1, pose: [[0, "peito"], [1.2, "maos"]], cara: [[0, "feliz"], [1.4, "riso"]], olhar: 0.6, cima: -0.4, k: 7 }) + P("menina2", 550, 1290, 2.3, t, { pose: [[0, "maos"], [1.4, "alegria"]], cara: [[0, "surpresa"], [1.4, "riso"]], olhar: S(t * 3) * 0.8, cima: 0.6 })) + coracao(550, 700, 1.3 * pop(t, 1.5), t);
  } },
  { f: 1, ref: "Mt 5,20", t: "não entrareis no Reino dos Céus.", tr: "sobe", som: [[0.3, "vento"], [0.9, "coro"]], d: (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 740, u), 1.04];
    return cam(c, ceu("ouro"), 0.08) + cam(c, raios(700, 520, 1000, t, 24, 0.5) + vezes(5, (i) => nuvem(420 + i * 130 + S(t + i) * 10, 690 + (i % 2) * 40, 1.1, 1, "#fff6df")) + g(700, 660, 1.25, reino(t)), 0.7) + cam(c, `<path d="M-300 1210 Q200 1200 420 1080 Q560 1000 660 760 L760 760 Q760 1040 620 1160 Q540 1230 520 1500 H-300Z" fill="#f1dca8"/><path d="M-300 1240 Q700 1180 1500 1260 V2400 H-300Z" fill="#7fae5f"/>` + caim(320, 1240, 2.3, t, { pose: [[0, "procura"], [1.2, "peito"]], cara: "surpresa", olhar: 0.7, cima: 0.7 }) + g(880, 1290, 1.6, `<g transform="scale(-1 1)">${ovelha(t)}</g>`));
  } },
  { f: 2, ref: "Mt 5,21", t: "Ouvistes que foi dito aos antigos:", tr: "funde", som: [[0.3, "vento"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 740, 1], [d, 540, 760, 1.05]]);
    return deserto(c, t, "ouro", ["#a8705a", "#c98a6a", "#e0a878"]) + cam(c, monte(980, 260, 2, "#8a5f55") + clarao(540, 560, 700, 0.8) + raios(540, 540, 800, t, 20, 0.4) + g(540, 1130, 1.8, pedra()) + P("moises", 540, 1040, 2.1, t, { pose: "ergue", cara: "serio", cima: 0.3, mao: g(-62, -52, 0.66, `<path d="M-120 60 V-60 Q-120 -120 -60 -120 Q-2 -120 -2 -60 V60Z M2 60 V-60 Q2 -120 60 -120 Q120 -120 120 -60 V60Z" fill="#b8b0a6"/>${vezes(8, (i) => `<path d="M${i < 4 ? -94 : 26} ${-66 + (i % 4) * 32} h66" stroke="#7a736a" stroke-width="8" stroke-linecap="round"/>`)}`) }) + P("mulher", 170, 1240, 2, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.7 }) + P("idoso", 910, 1240, 2, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7, cima: 0.7 }) + P("menino", 340, 1310, 2, t, { pose: "ergue", cara: "surpresa", olhar: 0.5, cima: 0.9 }));
  } },
  { f: 2, ref: "Mt 5,21", t: "Não matarás;", som: [[0.15, "batida"]], d: (t, d) => {
    const u = ease((t - 0.1) / 0.3), c = [540, 800, 1.05 + 0.08 * (t / d)];
    return colinas(c, t, "tarde") + cam(c, caim(250, 1210, 2.5, t, { pose: [[0, "grita"], [0.25, "cobre"]], cara: [[0, "bravo"], [0.35, "surpresa"]], olhar: 0.7, tomba: -8 * u }) + mano(850, 1210, 2.5, t, { dir: -1, pose: [[0, "cobre"], [0.6, "peito"]], cara: [[0, "surpresa"], [0.7, "feliz"]], olhar: 0.7, tomba: 6 * (1 - u) }) + g(550, lerp(-200, 1130, u), 1.2, `<path d="M-120 60 V-120 Q-120 -190 -60 -190 Q-2 -190 -2 -120 V60Z M2 60 V-120 Q2 -190 60 -190 Q120 -190 120 -120 V60Z" fill="#b8b0a6"/>${vezes(10, (i) => `<path d="M${i < 5 ? -94 : 26} ${-124 + (i % 5) * 36} h66" stroke="#7a736a" stroke-width="8" stroke-linecap="round"/>`)}`) + coracao(550, 760, 1.3 * pop(t, 0.7), t) + vezes(8, (i) => { const v = (t - 0.4) * 1.6; return v > 0 && v < 1 ? `<circle cx="${n1(550 + (i - 3.5) * 90 * v)}" cy="${n1(1190 - 60 * v)}" r="${n1(34 * v)}" fill="#e6cfa8" opacity="${n1(0.7 * (1 - v))}"/>` : ""; }));
  } },
  { f: 2, ref: "Mt 5,21", t: "e quem matar terá de responder em juízo.", som: [[0.3, "batida"], [0.8, "batida"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 800, 1.14]]);
    return palacio(c, t) + multiplica("#8a80b0", 0.4) + cam(c, feixe(540, 200, 540, 1180, 60, 320, 0.4) + g(540, 900, 1.3, trono) + juiz(540, 900, 1.8, t, { pose: [[0, "peito"], [0.4, "nega"]], cara: "serio", cima: -0.4 }) + `<path d="M300 900 H780 V990 H300Z" fill="#7d5230"/><path d="M280 880 H800 V912 H280Z" fill="#a56d3f"/>` + reu(540, 1250, 2, t, { ajoelha: 0.6, pose: "cobre", cara: "triste", cima: 0.2, olhar: S(t * 3) * 0.5 }) + P("soldado", 170, 1210, 2.1, t, { pose: "parado", cara: "serio", olhar: 0.6 }) + P("soldado", 910, 1210, 2.1, t, { dir: -1, pose: "parado", cara: "serio", olhar: 0.6, k: 5 }));
  } },
  { f: 3, ref: "Mt 5,22", t: "Mas eu vos digo:", tr: "luz", som: [[0.1, "coro"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 700, 1.22]]);
    return colinas(c, t, "ouro") + clarao(540, 700, 800, 0.8) + cam(c, P("jesus", 540, 1420, 3.5, t, { pose: [[0, "peito"], [0.3, "apontaAlto"]], fala: 1, cara: "feliz", olhar: [[0, 0.4], [0.6, 0]] }));
  } },
  { f: 3, ref: "Mt 5,22", t: "todo aquele que se irar contra o seu irmão", tr: "desliza", som: [[0.2, "trovao"], [1.2, "batida"]], d: (t, d) => {
    const k = cl(t / 1.6), tr = S(t * 44) * 7 * k, c = chaves(t, [[0, 540, 800, 1.05], [d, 480, 820, 1.18]]);
    return casaDentro(c, t) + multiplica("#ff9a7a", 0.45 * k) + cam(c, caim(330 + tr, 1210, 2.7, t, { pose: [[0, "peito"], [0.8, "grita"]], cara: "bravo", olhar: 0.7, tomba: 5 * k }) + vezes(3, (i) => { const v = (t * 1.5 + i / 3) % 1; return [-1, 1].map((q) => `<circle cx="${n1(330 + tr + q * (170 + 90 * v))}" cy="${n1(600 - 80 * v)}" r="${n1(16 + 26 * v)}" fill="#fff" opacity="${n1(0.75 * (1 - v) * k)}"/>`).join(""); }) + mano(820, 1220, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.8, "cobre"]], cara: [[0, "feliz"], [0.7, "surpresa"]], olhar: 0.7, tomba: -6 * k }) + `<g transform="translate(690 1235)"><path d="M-40 0 l30 -46 l26 40Z M20 6 l34 -34 l22 36Z" fill="#c9784a"/></g>`) + nuvemRaiva(360, 250, 1.3 * pop(t, 0.5), t);
  } },
  { f: 3, ref: "Mt 5,22", t: "terá de responder em juízo.", som: [[0.3, "batida"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.3], [d, 540, 770, 1.04]]);
    return palacio(c, t) + multiplica("#8a80b0", 0.4) + cam(c, feixe(350, 200, 350, 1200, 60, 300, 0.45) + caim(350, 1210, 2.4, t, { pose: [[0, "grita"], [0.4, "cobre"]], cara: [[0, "bravo"], [0.45, "surpresa"], [1.1, "triste"]], olhar: [[0, 0], [0.5, 0.8]], cima: [[0, 0], [0.5, 0.5]] }) + g(880, 1000, 1.2, trono) + juiz(880, 1000, 1.8, t, { dir: -1, pose: "aponta", cara: "serio", olhar: 0.6, cima: -0.3 })) + nuvemRaiva(310, lerp(330, 260, t / d), 1.1 * (1 - ease((t - 0.4) / 0.5)) + 0.01, t);
  } },
  { f: 4, ref: "Mt 5,22", t: "Quem disser a seu irmão ‘Raca’", tr: "desliza", som: [[0.9, "batida"]], d: (t, d) => {
    const v = t > 0.9, u = sai((t - 0.95) / 0.5), c = [540, 790, 1.05];
    return mercado(c, t) + cam(c, caim(230, 1210, 2.5, t, { pose: [[0, "peito"], [0.85, "aponta"]], fala: v ? 2 : 0, cara: "bravo", olhar: 0.7 }) + mano(860 + 30 * u, 1215, 2.4, t, { dir: -1, pose: [[0, "carrega"], [1.1, "cobre"]], cara: [[0, "feliz"], [1.05, "triste"]], olhar: 0.7, lagrima: t > 1.4 ? 1 : 0, tomba: -10 * u })) + (v ? g(lerp(420, 640, u), lerp(760, 640, u), lerp(0.4, 1, u), letreiro("Raca", 0, 0, 170, t, 0.9, "#ffe9d2", 0.03)) : "") + (u > 0.8 ? quebrado(850, 360, 1.4, t, ease((t - 1.35) / 0.3)) : "");
  } },
  { f: 4, ref: "Mt 5,22", t: "terá de responder diante do conselho.", som: [[0.3, "sombra"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.12], [d, 540, 780, 1]]);
    return sinagoga(c, t) + multiplica("#8a80b0", 0.3) + cam(c, [[150, 960, "idoso"], [400, 920, "simeao"], [680, 920, "fariseu"], [930, 960, "idoso"]].map(([x, y, q], i) => P(q, x, y, 1.7, t, { dir: x > 540 ? -1 : 1, pose: ["peito", "nega", "peito", "nega"][i], cara: "serio", olhar: 0.4, cima: -0.5, k: i * 3 })).join("") + `<path d="M-60 960 Q540 900 1140 960 V1040 Q540 980 -60 1040Z" fill="#a56d3f"/>` + caim(540, 1260, 2.1, t, { pose: "cobre", cara: "surpresa", olhar: S(t * 4) * 0.9, cima: 0.5 }));
  } },
  { f: 5, ref: "Mt 5,22", t: "E quem lhe disser ‘És um tolo’", tr: "desliza", som: [[0.8, "batida"]], d: (t, d) => {
    const v = t > 0.8, u = sai((t - 0.85) / 0.4);
    return rua([540, 760, 1.4], t, "tarde") + multiplica("#ffb09a", 0.3) + caim(300, 1480, 3.3, t, { pose: [[0, "maos"], [0.75, "grita"]], fala: v ? 2 : 0, cara: "bravo", olhar: 0.8, tomba: 6 * u }) + mano(860 + 24 * u, 1470, 2.9, t, { dir: -1, pose: [[0, "maos"], [0.95, "peito"]], cara: [[0, "surpresa"], [1, "triste"]], olhar: [[0, 0.7], [1.2, 0]], cima: [[0, 0], [1.2, -0.7]], lagrima: t > 1.3 ? 1 : 0 }) + (v ? letreiro("És um tolo", 560, 430, 130, t, 0.8, "#ffe9d2", 0.02) : "");
  } },
  { f: 5, ref: "Mt 5,22", t: "merecerá o fogo do inferno.", tr: "funde", som: [[0.1, "vento"], [0.6, "sombra"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.2], [d, 540, 780, 1.02]]), u = ease(t / (d * 0.8));
    return ceu("breu") + clarao(540, 1160, 760, 0.35 + 0.08 * S(t * 7)).replace(/#[0-9a-f]{3,6}/gi, "#c2452e") + cam(c, `<path d="M-300 1000 L-60 760 L160 940 L330 820 L470 1060 L610 1060 L760 800 L930 930 L1130 740 L1400 1000 V2400 H-300Z" fill="#1a1424"/><path d="M-300 1170 Q540 1120 1400 1170 V2400 H-300Z" fill="#2a2236"/>` + `<ellipse cx="${n1(300 - 60 * u)}" cy="1225" rx="${n1(240 + 160 * u)}" ry="36" fill="#0a0710" opacity=".7"/>` + caim(470, 1220, 2.4, t, { pose: [[0, "peito"], [0.7, "cobre"]], cara: [[0, "surpresa"], [0.9, "triste"]], olhar: 0.6, tomba: S(t * 5) * 3 - 5 }) + clarao(960, 900, 340, 0.7) + `<path d="M900 1180 V960 Q960 880 1020 960 V1180Z" fill="#ffe9a8"/>`) + rajada(t, 8) + vezes(14, (i) => { const v = (t * 0.8 + sem(i)) % 1; return g(1180 * v - 60, 500 + sem(i + 4) * 700, 0.8, `<path d="M0 -14 Q16 0 0 18 Q-14 0 0 -14Z" fill="#6a5a4a"/>`, t * 200 + i * 50); });
  } },
  { f: 6, ref: "Mt 5,23", t: "Portanto, se estás apresentando a tua oferta", tr: "luz", som: [[0.2, "passos"], [0.9, "passos"]], d: (t, d) => {
    const x = lerp(60, 400, cl(t / (d * 0.85))), c = [540, 780, 1.05];
    return templo(c, t) + cam(c, clarao(810, 900, 460, 0.6) + g(810, 1190, 1.25, altar(t)) + caim(x, 1215, 2.5, t, { anda: t < d * 0.85 ? "anda" : 0, pose: "carrega", cara: "riso", olhar: 0.6 }) + g(x + 70, 1010, 1.15, oferta(t)) + g(x - 260, 1270, 1.5, ovelha(t * 1.6)));
  } },
  { f: 6, ref: "Mt 5,23", t: "diante do altar", som: [[0.3, "coro"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 540, 820, 1.1]]);
    return templo(c, t) + cam(c, clarao(740, 860, 560, 0.7) + g(740, 1200, 1.5, altar(t)) + caim(290, 1215, 2.4, t, { ajoelha: ease(t / 0.6), pose: "ergue", cara: "reza", cima: 0.4 }) + g(290, 370 + 62 * 2.4 * ease(t / 0.6), 1.15, oferta(t)));
  } },
  { f: 6, ref: "Mt 5,23", t: "e ali te lembras de que o teu irmão", som: [[0.4, "estouro"]], d: (t, d) => rosto(t, d) },
  { f: 6, ref: "Mt 5,23", t: "tem alguma coisa contra ti,", tr: "funde", som: [[0.4, "porta"], [0.8, "batida"]], d: (t, d) => {
    const u = ease((t - 0.55) / 0.3), c = chaves(t, [[0, 540, 780, 1], [d, 540, 820, 1.1]]);
    return cam(c, parede(t, "#a9a3c0", "#6a6488") + porta("pm", 700, 1180, 1.6, 1 - u, caim(0, 0, 1.4, t, { dir: -1, pose: "nega", cara: "bravo", olhar: 0.6 })) + mano(290, 1220, 2.4, t, { dir: 1, pose: [[0, "estende"], [0.6, "peito"]], cara: [[0, "surpresa"], [0.9, "triste"]], olhar: [[0, 0.8], [1, 0]], cima: [[0, 0], [1, -0.6]], lagrima: t > 1 ? 1 : 0 })) + quebrado(280, 370, 1.4 * pop(t, 0.7), t, ease((t - 0.9) / 0.3));
  } },
  { f: 7, ref: "Mt 5,24", t: "deixa ali a tua oferta, diante do altar,", tr: "desliza", som: [[0.4, "batida"], [1.2, "passos"]], d: (t, d) => {
    const v = t > 1.1, x = v ? lerp(430, -120, cl((t - 1.1) / (d - 0.8))) : 430, c = [540, 800, 1.08];
    return templo(c, t) + cam(c, clarao(780, 900, 500, 0.6) + g(800, 1190, 1.35, altar(t)) + caim(x, 1215, 2.5, t, { dir: v ? -1 : 1, anda: v ? "corre" : 0, pose: v ? undefined : [[0, "carrega"], [0.45, "maos"]], cara: [[0, "serio"], [0.7, "feliz"]], olhar: 0.6, cima: t < 0.6 ? -0.4 : 0 }) + g(lerp(500, 590, ease((t - 0.1) / 0.35)), lerp(1010, 1240, ease((t - 0.1) / 0.35)), 1.2, oferta(t)) + g(330, 1300, 1.5, `<g transform="scale(${v ? 1 : 1} 1)">${ovelha(t)}</g>`)) + (v && t < 1.9 ? letreiro("?", 400, 1000, 110, t, 1.35, "#fff") : "");
  } },
  { f: 7, ref: "Mt 5,24", t: "e vai primeiro reconciliar-te com o teu irmão.", tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"], [1.6, "risada"]], d: (t, d) => {
    const u = sai(t / 1.3), j = t > 1.35, c = chaves(t, [[0, 440, 780, 1], [1.4, 560, 810, 1.08], [d, 560, 840, 1.25]]);
    return estrada(c, t) + cam(c, g(990, 1130, 1.4, casa(240, 230, "#e8cda0")) + caim(lerp(-160, 400, u), 1215, 2.4, t, { anda: j ? 0 : "corre", pose: j ? "estende" : undefined, cara: j ? "riso" : "feliz", olhar: 0.7 }) + mano(745, 1215, 2.4, t, { dir: -1, pose: [[0, "peito"], [0.9, "maos"], [1.6, "estende"]], cara: [[0, "bravo"], [0.8, "surpresa"], [1.6, "riso"]], olhar: 0.7, lagrima: t > 1.6 ? 1 : 0 })) + coracao(560, 330, 1.6 * pop(t, 1.75), t);
  } },
  { f: 8, ref: "Mt 5,24", t: "Depois virás apresentar a tua oferta.", tr: "luz", som: [[0.2, "coro"], [1, "passaros"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 820, 1.14]]);
    return templo(c, t) + cam(c, clarao(540, 800, 900, 0.8) + raios(540, 760, 900, t, 22, 0.45) + g(540, 1130, 1.3, altar(t)) + caim(190, 1230, 2.4, t, { pose: "oferece", cara: "riso", olhar: 0.6, cima: 0.3 }) + mano(890, 1230, 2.4, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6, cima: 0.3 }) + g(540, 1215 - 20 * S(PI * cl(t / 0.8)), 1.35, oferta(t)) + g(200, 1340, 1.4, ovelha(t))) + vezes(3, (i) => g(200 + ((t * 190 + i * 320) % 1000), 270 + i * 60 + S(t * 3 + i) * 24, 1, ave(t, "#fff", i)));
  } },
  { f: 9, ref: "Mt 5,25", t: "Entra logo em acordo com o teu adversário,", tr: "desliza", som: [[0.2, "batida"], [1.2, "risada"]], d: (t, d) => {
    const u = ease((t - 1) / 0.4), p = t < 1 ? S(t * 10) * 26 : 0, c = [540, 800, 1.08];
    return estrada(c, t) + cam(c, devedor(270 + p, 1215, 2.4, t, { pose: [[0, "estende"], [1.1, "estende"]], cara: [[0, "bravo"], [1, "riso"]], olhar: 0.7, tomba: t < 1 ? -9 : 0, k: 2 }) + P("pedro", 810 + p, 1215, 2.4, t, { dir: -1, pose: "estende", cara: [[0, "bravo"], [1.1, "riso"]], olhar: 0.7, tomba: t < 1 ? -9 : 0, k: 6 }) + (u < 1 ? g(540 + p, 1010, 1.2, `<path d="M-90 -40 H90 L110 60 Q0 100 -110 60Z" fill="#a56d3f"/><path d="M-40 -40 q0 -40 40 -40 q40 0 40 40" stroke="#7d5230" stroke-width="12" fill="none"/>`) : g(415, 1010, 0.9, pao()) + g(665, 1010, 0.9, pao())) + g(540, 1310, 1.6, ovelha(t)));
  } },
  { f: 9, ref: "Mt 5,25", t: "enquanto estás com ele a caminho,", som: [[0.1, "passos"], [0.9, "passos"]], d: (t, d) => {
    const x = 300 + t * 170, c = [x + 240, 790, 1.05];
    return estrada(c, t, "ouro") + cam(c, devedor(x + 60, 1215, 2.4, t, { anda: "anda", cara: "riso", olhar: 0.7, k: 2 }) + P("pedro", x + 420, 1215, 2.4, t, { anda: "anda", cara: "riso", olhar: -0.6, k: 6 }) + g(x + 240, 1310, 1.4, ovelha(t * 2)));
  } },
  { f: 9, ref: "Mt 5,25", t: "para que o adversário não te entregue ao juiz,", tr: "funde", som: [[0.3, "sombra"], [1.1, "batida"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 560, 800, 1.14]]);
    return palacio(c, t) + multiplica("#8a80b0", 0.45) + cam(c, g(830, 1020, 1.35, trono) + juiz(830, 1020, 2, t, { dir: -1, pose: [[0, "peito"], [1.1, "nega"]], cara: "serio", olhar: 0.6, cima: -0.3 }) + P("pedro", 190, 1200, 2.1, t, { pose: "aponta", cara: "bravo", olhar: 0.7, k: 6 }) + devedor(lerp(440, 520, ease(t / 1)), 1250, 2.1, t, { pose: [[0, "abre"], [1.1, "cobre"]], cara: "surpresa", olhar: 0.7, cima: 0.3, k: 2 }));
  } },
  { f: 9, ref: "Mt 5,25", t: "e o juiz ao seu oficial,", som: [[0.2, "passos"]], d: (t, d) => {
    const c = chaves(t, [[0, 460, 780, 1.1], [d, 600, 780, 1.1]]);
    return palacio(c, t) + multiplica("#8a80b0", 0.45) + cam(c, juiz(170, 1200, 2.3, t, { pose: "aponta", cara: "serio", olhar: 0.7 }) + devedor(lerp(480, 530, ease(t / 0.8)), 1240, 2.1, t, { pose: "maos", cara: "triste", olhar: S(t * 4) * 0.9, k: 2 }) + P("soldado", lerp(1200, 890, sai(t / 0.7)), 1205, 2.4, t, { dir: -1, anda: t < 0.65 ? "anda" : 0, pose: t < 0.65 ? undefined : "peito", cara: "serio", olhar: 0.7 }));
  } },
  { f: 9, ref: "Mt 5,25", t: "e sejas mandado para a prisão.", tr: "desliza", som: [[0.6, "porta"], [0.75, "batida"]], d: (t, d) => {
    const y = lerp(-1900, 0, cl((t - 0.45) / 0.25) ** 2), tr = t > 0.7 ? S(t * 60) * 8 * cl(1 - (t - 0.7) * 4) : 0;
    return cam(chaves(t, [[0, 540, 860, 1], [d, 540, 760, 1.24]]), parede(t, "#6a6480", "#3d3854") + feixe(860, 260, 420, 1300, 40, 240, 0.35) + `<g transform="translate(0 ${n1(tr)})">` + devedor(540, 1470, 3.3, t, { pose: [[0, "cobre"], [1, "carrega"]], cara: [[0, "surpresa"], [1.1, "triste"]], olhar: [[0, 0.7], [1, 0]], k: 2 }) + `</g>` + `<g transform="translate(0 ${n1(y + tr)})">${jaula(t)}</g>`);
  } },
  { f: 10, ref: "Mt 5,26", t: "Em verdade te digo: não sairás de lá", tr: "funde", som: [[0.4, "vento"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.25], [d, 540, 800, 1]]);
    return cam(c, parede(t, "#6a6480", "#3d3854") + `<rect x="620" y="420" width="220" height="220" rx="20" fill="#9fc4ff"/>${[680, 730, 780].map((x) => `<rect x="${x - 8}" y="420" width="16" height="220" fill="#3a3444"/>`).join("")}` + feixe(730, 640, 420, 1230, 110, 260, 0.35) + devedor(400, 1230, 2.3, t, { ajoelha: 0.8, pose: "cobre", cara: "triste", olhar: 0.6, cima: 0.6, k: 2 }) + vezes(9, (i) => t > i * 0.2 ? `<path d="M${180 + i * 34} 560 v70" stroke="#d8d2e8" stroke-width="9" stroke-linecap="round"/>` : "") + g(790, 1230 , 1, `<g transform="translate(${n1(S(t * 2) * 40)} 0)"><ellipse cy="-24" rx="46" ry="26" fill="#a79fa8"/><circle cx="40" cy="-34" r="20" fill="#a79fa8"/><circle cx="36" cy="-54" r="11" fill="#d9a9a9"/><circle cx="46" cy="-38" r="4" fill="${TINTA}"/><path d="M-44 -20 q-50 0 -60 -40" stroke="#d9a9a9" stroke-width="7" fill="none"/></g>`));
  } },
  { f: 10, ref: "Mt 5,26", t: "enquanto não pagares a última moeda.”", tr: "luz", som: [[0.5, "batida"], [1.3, "porta"], [1.6, "coro"]], d: (t, d) => {
    const u = ease((t - 1.3) / 0.5), c = chaves(t, [[0, 540, 840, 1.2], [d, 540, 780, 1.02]]), q = cl((t - 0.3) / 0.6);
    return cam(c, parede(t, "#7a7394", "#4a4564") + clarao(700, 860, 1000 * u, 0.95) + porta("pp", 700, 1190, 1.7, u) + `<path d="M120 1240 H400 L380 1330 H140Z" fill="#7d5230"/>` + vezes(12, (i) => moedinha(160 + (i % 6) * 40, 1236 - Math.floor(i / 6) * 24, 0.8, 1)) + devedor(480, 1225, 2.3, t, { dir: -1, pose: [[0, "estende"], [1.4, "alegria"]], cara: [[0, "serio"], [1.4, "riso"]], olhar: 0.7, cima: [[0, -0.4], [1.4, 0.2]], k: 2 }) + (t < 1 ? moedinha(lerp(330, 260, q), lerp(960, 1190, q * q), 1.2, C(t * 9)) : moedinha(260, 1186, 1, 1))) + faiscas(260, 1180, t, 0.9, 12, 240);
  } },
  { f: 11, ...fecho((t, d) => {
    const c = [540, 780, 1.05];
    return colinas(c, t, "ouro") + cam(c, clarao(540, 820, 800, 0.8) + P("jesus", 540, 1160, 2.5, t, { pose: "abre", cara: "riso" }) + caim(190, 1230, 2.2, t, { pose: "peito", cara: "riso", olhar: 0.5 }) + mano(890, 1230, 2.2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.5 }) + g(540, 1310, 1.6, ovelha(t)));
  }) },
];
function rosto(t, d) {
  const v = t > 0.4;
  return templo([540, 700, 1.5], t) + multiplica("#8fa0d0", 0.3) + caim(360, 1520, 3.7, t, { pose: [[0, "ora"], [0.45, "cobre"]], cara: [[0, "reza"], [0.4, "surpresa"], [1.5, "triste"]], olhar: [[0, 0], [0.5, 0.7]], cima: [[0, 0.2], [0.5, 0.6]] }) + balao(790, 450, 1.5 * pop(t, 0.45), mano(0, 84, 0.95, t, { dir: -1, pose: "peito", cara: "bravo", olhar: 0.4, tomba: S(t * 3) * 3 })) + (v ? "" : "");
}
