// inclui: 13-pecas.js
const VAIDOSO = [{ tunica: "#b06ac9", manto: "#f0c04a", faixa: "#e5744f", pele: 0, cabelo: "#2a1a0c", barba: 1 }, { tunica: "#e5744f", manto: "#3fa0a8", faixa: "#f0c04a", pele: 1, cabelo: "#6b3f22", barba: 1 }, { tunica: "#4f9a6a", manto: "#d46a9a", faixa: "#f0c04a", pele: 2, cabelo: "#17100a", barba: 1 }];
const vaidoso = (i, x, y, s, t, o = {}) => g(x, y, s, `<path d="M${-40 * (o.dir ?? 1)} -150 V-330" stroke="#8a5a2e" stroke-width="9"/>` + g(-14 * (o.dir ?? 1), -330, 1, `<circle r="62" fill="none" stroke="#d9a94a" stroke-width="20"/><circle r="62" fill="none" stroke="#8a5a2e" stroke-width="4" stroke-dasharray="14 12"/>`, S(t * 5 + i) * 13 + 8)) + P("homem", x, y, s, t, { k: i * 2 + 1, ...o, roupa: VAIDOSO[i] });
const trouxa = (cor) => `<path d="M-52 10 Q-70 -58 -14 -74 L-30 -104 Q0 -88 26 -108 L16 -74 Q72 -58 52 10Z" fill="${cor}"/><path d="M-18 -74 Q0 -62 18 -74" stroke="#fff" stroke-opacity=".6" stroke-width="8" fill="none"/>`;
const enxada = `<path d="M0 -190 V190" stroke="#8a5a2e" stroke-width="14" stroke-linecap="round"/><path d="M-6 -186 H70 L78 -140 H40 L30 -166 H-6Z" fill="#8f96a3"/>`;
const barriga13 = (cor) => `<ellipse cx="22" cy="-84" rx="50" ry="46" fill="${cor}"/><path d="M-10 -58 Q30 -34 66 -64" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none"/>`;
const gestante = (x, y, s, t, o = {}) => g(x, y, 1, P("mulher", 0, 0, s, t, { ...o, pose: "parado" }) + g(0, 0, [s * (o.dir ?? 1), s], barriga13("#f0ab92") + `<path d="M36 -146 Q86 -120 52 -84" stroke="#e79f86" stroke-width="32" fill="none" stroke-linecap="round"/><circle cx="44" cy="-82" r="15" fill="${PELE[0]}"/><path d="M-36 -146 Q-60 -90 -8 -72" stroke="#8f62a8" stroke-width="32" fill="none" stroke-linecap="round"/><circle cx="2" cy="-70" r="15" fill="${PELE[0]}"/>`));
const tenda = (cor, cor2, t, ab = 0) => `<path d="M-230 0 Q-150 -190 0 -400 Q150 -190 230 0Z" fill="${cor}"/><path d="M-120 0 Q-70 -200 0 -400 Q70 -200 120 0Z" fill="${cor2}"/><path d="M0 -330 Q${n1(-30 - 70 * ab)} -160 ${n1(-6 - 104 * ab)} 0 H-120 Q-70 -200 0 -330Z M0 -330 Q${n1(30 + 70 * ab)} -160 ${n1(6 + 104 * ab)} 0 H120 Q70 -200 0 -330Z" fill="${cor}"/><path d="M0 -400 V-450" stroke="#8a5a2e" stroke-width="10"/><path d="M0 -448 q40 ${n1(8 + S(t * 6) * 8)} 70 4 q-20 20 -70 24Z" fill="#f0c04a"/>`;
const tempestade = (c, t) => cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(-420 + t * 40, 330, 2.4, 0.9, "#565e78") + nuvem(300 + t * 30, 250, 2.7, 0.95, "#4a5168") + nuvem(1000 + t * 40, 360, 2.3, 0.9, "#5d6580"), 0.4);

const planos = [
  V13(14, 14, "Quando virdes a abominação da desolação", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.12], [d, 540, 780, 1]]);
    return temploNaSombra(c, t, ease(t / (d * 0.85)));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "sombra"], [1.4, "vento"]] }),
  V13(14, 14, "no lugar onde não deve estar", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.02, 1.1, u)];
    return galeria(c, t, "madrugada", { semLuz: 1 }) + multiplica("#5a5488", 0.75) + cam(c, clarao(230, 960, 460, 0.9) + g(230, 1150, 1.7, `<path d="M-60 0 L-34 -130 H34 L60 0Z" fill="#c9a35c"/>` + g(-14, -150, 1.5, lamparina(t * 1.6))) + `<path d="M2300 2400 V500 Q${n1(1500 - 500 * u)} 620 ${n1(1240 - 560 * u)} 1060 Q${n1(1100 - 640 * u)} 1180 ${n1(1000 - 560 * u)} 1420 V2400Z" fill="#14112a" opacity=".78"/>`);
  }, { som: [[0.3, "sombra"]] }),
  V13(14, 14, "(quem lê, entenda),", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)], h = d * 0.5;
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 940, 620, 0.8) + P("idoso", 420, 1240, 2.35, t, { pose: [[0, "maos"], [h, "apontaAlto"]], cara: [[0, "serio"], [h, "surpresa"]], olhar: [[0, S(t * 5) * 0.5 + 0.2], [h, 0.2]], cima: [[0, -0.7], [h, 0.1]] }) + g(490, 1130, 0.85, rolo(6, 1, 1, 6)) + P("menino", 850, 1270, 2.2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.1 }) + g(860, 1290, 0.1, pedra()));
  }, { som: [[0.9, "batida"]] }),
  V13(14, 14, "então os que estiverem na Judeia fujam para os montes.", (t, d) => {
    const c = chaves(t, [[0, 380, 790, 1.04], [d, 700, 780, 1.04]]), x = lerp(120, 640, t / d);
    return campo(c, t, "tarde", { atras: "" }) + cam(c, `<path d="M700 1090 Q900 700 1080 560 Q1200 500 1300 620 Q1420 760 1500 700 Q1640 620 1900 1090Z" fill="#8f5a48"/><path d="M1080 560 Q1200 500 1300 620 L1240 700 Q1180 620 1120 690Z" fill="#c98a6a"/>`, 0.65) + cam(c, [["homem", 210, 0], ["mulher2", 60, 0], ["menino", -80, 1], ["idosa", -230, 0]].map(([n, dx, k], i) => P(n, x + dx, 1190 + (i % 2) * 28, k ? 2 : 1.85, t, { anda: "corre", pose: i === 3 ? "carrega" : undefined, cara: "surpresa", olhar: 0.7, k: i * 2 })).join("") + g(x + 195, 890, 0.9, trouxa("#e0a63a"), S(t * 14) * 5) + g(x - 215, 1010, 0.55, trouxa("#7a9ac0")) + [0, 1, 2].map((i) => g(x - 380 - i * 90, 1270 - (i % 2) * 26, 1.2, galinha(t * 1.5, i, { anda: 1, cor: ["#d98f5a", "#f3e6cf", "#8a5a3c"][i] }))).join("") + g(x + 400, 1235, 1.4, cabra(t * 1.6, 0, { anda: 1 }))) + po11(540, 1240, t, 0.3, 12, 1.6, "#e8b684") + po11(600, 1240, t, 1.3, 12, 1.6, "#e8b684");
  }, { som: [[0.1, "passos"], [0.8, "passos"], [1.5, "passos"]] }),
  V13(15, 15, "Quem estiver sobre o telhado não desça", (t, d) => {
    const h = d * 0.5, c = chaves(t, [[0, 600, 740, 1.12], [d, 540, 780, 1.02]]);
    return vila(c, t, "tarde", { casas: [-560, 1290, 1600] }) + cam(c, clarao(1300, 520, 460, 0.5) + g(620, 1130, 0.95, casaTerraco("tarde")) + P("homem2", t < h ? lerp(720, 520, sai(t / h)) : 520, 708, 1.5, t, { dir: t < h * 0.7 ? -1 : 1, anda: t < h * 0.6 ? "anda" : 0, pose: t < h ? "maos" : "nega", cara: [[0, "surpresa"], [h, "serio"]], olhar: [[0, 0.6], [h, 0], [h + 0.3, 0.5]] }) + g(830, 708, 1.1, pomba(t)));
  }, { tr: "desliza", som: [[0.3, "batida"], [1, "passos"]] }),
  V13(15, 15, "nem entre em casa para pegar alguma coisa.", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.1, t / d)], h = d * 0.55;
    return vila(c, t, "tarde", { casas: [-560, -240, 1290, 1600] }) + cam(c, `<rect x="560" y="500" width="560" height="640" rx="12" fill="#cf8f62"/><rect x="536" y="466" width="608" height="52" rx="14" fill="#a86a48"/><path d="M660 1140 V760 Q800 620 940 760 V1140Z" fill="#6b4a34"/>` + clarao(800, 960, 260, 0.6) + g(760, 1130, 0.75, saco(1)) + g(870, 1130, 0.8, `<path d="M-34 -150 H34 V-126 Q82 -90 70 -36 Q60 6 0 6 Q-60 6 -70 -36 Q-82 -90 -34 -126Z" fill="#c9663f"/>`) + P("homem", t < h ? 420 : lerp(420, -40, cl((t - h) / (d - h))), 1225, 2.15, t, { dir: t < h ? 1 : -1, anda: t < h ? 0 : "corre", pose: t < h ? "estende" : "nega", cara: t < h ? "triste" : "serio", olhar: 0.7 }) + g(270, 1270, 1.3, galinha(t, 1)));
  }, { som: [[1.4, "passos"]] }),
  V13(16, 16, "Quem estiver no campo não volte atrás", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.02, t / d)], h = d * 0.5;
    return campo(c, t, "tarde", { semEstrada: 1 }) + cam(c, vezes(5, (i) => `<path d="M-1200 ${1130 + i * 56} Q540 ${1100 + i * 60} 2300 ${1130 + i * 56}" stroke="#a86a42" stroke-width="16" fill="none"/>`) + vezes(12, (i) => g(-420 + i * 170, 1150 + (i % 3) * 66, 0.55, `<path d="M0 0 q-6 -50 -30 -66 M0 0 v-80 M0 0 q6 -50 30 -66" stroke="#7a8f4a" stroke-width="12" stroke-linecap="round" fill="none"/>`)) + P("homem", t < h ? 480 : lerp(480, 860, (t - h) / (d - h)), 1230, 2.2, t, { dir: t < h ? -1 : 1, anda: t < h ? 0 : "corre", pose: t < h ? "lampada" : undefined, mao: t < h ? enxada : "", cara: "surpresa", olhar: 0.7 }) + (t < h ? "" : g(400, 1240, 1.6, enxada, -82)));
  }, { som: [[1.2, "batida"], [1.4, "passos"]] }),
  V13(16, 16, "para buscar a sua capa.", (t, d) => {
    const c = [540, 800, 1.06], x = lerp(560, 900, ease((t - 0.7) / (d - 0.7)));
    return campo(c, t, "tarde") + cam(c, g(300, 1180, 2.2, oliveira(t, 1, OLIVA.tarde)) + g(x, 1225, 2, cabra(t, 0, t > 0.7 ? { anda: 1 } : { come: 1 })) + g(x + 40, 1100, 1.05, capaVoando(1, "#3f8fb0", S(t * 5) * 6)) + g(130, 1250, 1.2, pomba(t)));
  }, { som: [[0.8, "risada"]] }),
  V13(17, 17, "Ai das mulheres que, naqueles dias, estiverem grávidas", (t, d) => {
    const c = chaves(t, [[0, 460, 790, 1.12], [d, 580, 800, 1.06]]), x = 40 * t;
    return campo(c, t, "tarde") + multiplica("#8a6a9a", 0.25) + cam(c, clarao(470 + x, 900, 520, 0.8) + g(880 + x, 1190, 1.5, burrico(t, { anda: 1, mantas: ["#a87f4a"] })) + P("homem", 230 + x, 1215, 2.1, t, { pose: "abraco", anda: "anda", cara: "triste", olhar: 0.7 }) + gestante(530 + x, 1235, 2.15, t, { anda: "anda", cara: "triste", olhar: 0.2, cima: -0.2 }));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "passos"], [1.4, "passos"]] }),
  V13(17, 17, "ou amamentando!", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)];
    return campo(c, t, "tarde") + multiplica("#8a6a9a", 0.25) + cam(c, clarao(500, 900, 560, 0.9) + P("mulher", 480, 1230, 2.4, t, { cara: "triste", pose: "carrega", colo: { manta: "#ffe3a3" }, olhar: 0.1, cima: -0.7 }) + P("idosa", 820, 1220, 2.1, t, { dir: -1, pose: "abraco", cara: "feliz", olhar: 0.7 }) + g(130, 1240, 1.3, ovelha(t)));
  }),
  V13(18, 18, "Pedi, pois, que essas coisas não aconteçam no inverno.", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.12, t / d)];
    return cam(c, ceu("noite"), 0.08) + cam(c, monte(900, 90, 0.8, "#6f7fae") + monte(860, 60, 2.4, "#8f9dc6", 0.4), 0.4) + cam(c, `<path d="M-1200 1090 Q540 1050 2300 1090 V2400 H-1200Z" fill="#c3cce6"/>` + g(-120, 1120, 1.8, `<path d="M-14 6 Q-6 -80 -22 -150 L-70 -230 M-22 -150 L18 -250 M0 -90 L60 -170" stroke="#5f6488" stroke-width="22" fill="none" stroke-linecap="round"/>`) + clarao(540, 960, 720, 0.9) + oramos(t, [["idosa", 110, 1200, 1.9], ["mulher", 320, 1240, 2.05], ["homem", 770, 1240, 2.05], ["idoso", 980, 1200, 1.9]]) + P("menino", 545, 1285, 2.1, t, { pose: "ora", cara: "reza", cima: 0.4 }) + g(545, 1320, 1.6, lamparina(t))) + neve(t, 70);
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  V13(19, 19, "Pois naqueles dias haverá tribulações", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)];
    return mar(c, t, { tempestade: 1, barco: 1.6, semVela: 1, x: 540, gente: clarao(0, -160, 330, 0.9) + aBordo(t, [["pedro", -130, { pose: "rema", cara: "serio", olhar: 0.5 }], ["joao", 20, { pose: "vela13", cara: "surpresa", mao: g(-10, 0, 1, lamparina(t)) }], ["andre", 150, { pose: "rema", cara: "serio", olhar: -0.5 }]], 1) }) + chuva(t, 60, 0.45) + (((t * 0.8 + 0.4) % 1) < 0.08 ? ret("#dfe6ff", 0.25) : "");
  }, { som: [[0.2, "agua"], [0.8, "trovao"]] }),
  V13(19, 19, "como nunca houve", (t, d) => {
    const h = 0.5, u = sai((t - h) / 1.2), c = [540, 740, lerp(1.1, 1, t / d)];
    return ret("#070a1c") + cam(c, estrelas(t, 120, 1500), 0.4) + clarao(540, 640, 1300 * u, 1) + raios(540, 640, 1700 * u, t, 34, 0.6 * u) + cam(c, luzViva(540, 640, 20 + 110 * u, t) + `<path d="M-1200 1120 Q0 1080 540 1110 T2300 1110 V2400 H-1200Z" fill="#23508f"/>${vezes(16, (i) => `<path d="M${n1(-620 + i * 150 + S(t * 2 + i) * 22)} ${1160 + (i % 4) * 40} q36 -18 72 0" stroke="#fff" stroke-opacity="${(0.25 + 0.4 * u).toFixed(2)}" stroke-width="9" fill="none" stroke-linecap="round"/>`)}`);
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  V13(19, 19, "desde que Deus criou o mundo até agora,", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.1], [d, 640, 790, 1.02]]);
    return colinas(c, t, "dia") + clarao(860, 340, 520, 1) + raios(860, 340, 700, t, 20, 0.5) + cam(c, g(40, 1200, 1.7, elefante(t)) + g(920, 1190, 1.8, girafa(t)) + g(470, 1230, 1.7, leao(t)) + g(730, 1270, 1.5, ovelha(t)) + g(270, 1290, 1.3, galinha(t, 1))) + [0, 1, 2].map((i) => g(280 + i * 190 + t * 40, 420 + S(t * 3 + i) * 24, 1, borboleta(t + i, ["#ff9b54", "#7ac0e8", "#f0c04a"][i]))).join("");
  }, { tr: "luz", som: [[0.3, "passaros"], [1, "risada"]] }),
  V13(19, 19, "e como nunca mais haverá.", (t, d) => morro([540, 760, 1.3], t, "tarde", { s: 1.1, x: 860 }) + clarao(540, 780, 700, 0.8) + P("jesus", 540, 1470, lerp(3, 3.2, t / d), t, { pose: "peito", fala: 1, cara: "feliz", olhar: [[0, -0.4], [d * 0.6, 0.3]], cima: -0.1 }), { tr: "funde", musica: "sereno" }),
  V13(20, 20, "Se o Senhor não abreviasse aqueles dias,", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return tempestade(c, t) + cam(c, monte(1000, 40, 1.2, "#4f5674"), 0.5) + cam(c, `<path d="M-1200 1110 Q500 1060 2300 1110 V2400 H-1200Z" fill="#5f6480"/>` + clarao(540, 960, 460, 0.45) + g(540, 1235, 1.75, relogioSol(0.1 + 0.12 * t)) + P("homem2", 130, 1235, 2, t, { pose: "queixo", cara: "triste", olhar: 0.7 }) + P("mulher", 960, 1235, 2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 })) + rajada(t, 7);
  }, { tr: "funde", musica: "tenso", som: [[0.2, "vento"], [1.1, "sombra"]] }),
  V13(20, 20, "ninguém se salvaria;", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.16, t / d)];
    return tempestade(c, t) + cam(c, `<path d="M-1200 1110 Q500 1060 2300 1110 V2400 H-1200Z" fill="#5f6480"/>` + clarao(540, 900, 520, 0.8) + [["homem", 220, 1210, 1], ["idosa", 860, 1210, -1], ["mulher2", 370, 1250, 1], ["homem2", 720, 1250, -1]].map(([n, x, y, e], i) => P(n, x, y, 2, t, { dir: e, pose: "abraco", cara: "triste", olhar: 0.7, cima: 0.3, balanca: 0.6, k: i * 2 })).join("") + P("menina", 545, 1285, 2.3, t, { pose: "vela13", cara: "surpresa", cima: 0.4, mao: g(-10, 0, 0.9, lamparina(t)) })) + rajada(t, 12);
  }, { som: [[0.2, "vento"]] }),
  V13(20, 20, "mas ele os abreviou", (t, d) => {
    const u = ease(t / (d * 0.75)), c = [540, 800, lerp(1.1, 1, u)];
    return cam(c, ceu("tempestade"), 0.08) + op(u, cam(c, ceu("dia"), 0.08) + raios(540, 360, 1500 * u, t, 30, 0.6) + clarao(540, 360, 900 * u, 1)) + cam(c, nuvem(-420 - 900 * u, 330, 2.4, 0.95, "#565e78") + nuvem(40 - 1100 * u, 260, 2.4, 0.95, "#4a5168") + nuvem(480 + 1100 * u, 260, 2.6, 0.95, "#4a5168") + nuvem(900 + 900 * u, 360, 2.3, 0.95, "#5d6580"), 0.6) + cam(c, `<path d="M-1200 1110 Q500 1060 2300 1110 V2400 H-1200Z" fill="#5f6480"/>` + op(u, `<path d="M-1200 1110 Q500 1060 2300 1110 V2400 H-1200Z" fill="#a3c987"/>`) + g(540, 1235, 1.75, relogioSol(lerp(0.25, 1, u))) + P("homem2", 130, 1235, 2, t, { pose: [[0, "queixo"], [0.8, "alegria"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.6, cima: 0.7 }) + P("mulher", 960, 1235, 2, t, { dir: -1, pose: [[0, "peito"], [1, "alegria"]], cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.6, cima: 0.7 }));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  V13(20, 20, "por causa dos eleitos que escolheu.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.02, t / d)];
    return colinas(c, t, "dia") + raios(540, 700, 1100, t, 26, 0.4) + cam(c, clarao(540, 850, 640, 0.95) + [["idoso", 120, 1190, 1], ["mulher2", 960, 1190, -1]].map(([n, x, y, e], i) => P(n, x, y, 1.9, t, { dir: e, pose: "peito", cara: "riso", olhar: 0.7, k: i * 3 })).join("") + P("jesus", 540, 1215, 2.4, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.5 }) + [["menina", 330, 1], ["menino2", 760, -1]].map(([n, x, e], i) => P(n, x, 1275, 2.2, t, { dir: e, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.7, k: i * 3 })).join("") + g(110, 1300, 1.4, ovelha(t)) + g(980, 1300, 1.4, ovelha(t, 2)));
  }, { som: [[0.2, "coro"], [1, "risada"]] }),
  V13(21, 21, "Se então alguém vos disser:", (t, d) => {
    const u = sai(t / 0.5), c = [540, 790, lerp(1.04, 1.14, t / d)];
    return vila(c, t, "dia", { casas: [-560, -240, 1290, 1600] }) + cam(c, P("homem2", lerp(980, 700, u), 1210, 2.15, t, { dir: -1, pose: "cochicha", fala: t > 0.4 ? 1 : 0, cara: "riso", olhar: 0.7, roupa: { tunica: "#d46a9a", manto: "#e0a63a", turbante: "#7a5aa0", barba: 1 } }) + `<rect x="820" y="560" width="420" height="590" rx="12" fill="#e2c28f"/><rect x="796" y="526" width="468" height="50" rx="14" fill="#c9a062"/>` + P("mulher", 200, 1235, 2.15, t, { pose: "ouvido", cara: "surpresa", olhar: 0.7 }) + P("menina2", 420, 1280, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [0.6, "batida"]] }),
  V13(21, 21, "‘Olhai, o Cristo está aqui’,", (t, d) => {
    const u = ease((t - 0.4) / 0.5), c = [540, 800, lerp(1.04, 1.12, t / d)];
    return campo(c, t, "dia") + cam(c, g(660, 1190, 1.9, tenda("#7a5aa0", "#3f2f5a", t, u)) + (u > 0 ? `<clipPath id="tn13"><rect x="${n1(660 - 210 * u)}" y="300" width="${n1(420 * u)}" height="900"/></clipPath><g clip-path="url(#tn13)">${vaidoso(0, 660, 1190, 1.75, t, { pose: "abre", cara: "riso", olhar: S(t * 3) * 0.4 })}</g>` : "") + P("homem2", 1010, 1245, 1.9, t, { dir: -1, pose: "estende", fala: 1, cara: "riso", olhar: 0.7, roupa: { tunica: "#d46a9a", manto: "#e0a63a", turbante: "#7a5aa0", barba: 1 } }) + P("idosa", 150, 1240, 2.1, t, { pose: "cruzados", cara: "serio", olhar: 0.7 }));
  }, { som: [[0.4, "batida"]] }),
  V13(21, 21, "ou: ‘Ei-lo ali’,", (t, d) => {
    const c = [540, 800, 1.04], h = 0.35;
    return campo(c, t, "dia") + cam(c, g(980, 1140, 1.2, tenda("#d9583c", "#5a2a2a", t, 0.6)) + P("homem", 130, 1225, 2.05, t, { pose: [[0, "maos"], [h, "aponta"]], fala: 1, cara: "riso", olhar: 0.7, roupa: { tunica: "#e0a63a", manto: "#3f7fb0", turbante: "#d9583c" } }) + [380, 560, 740].map((x, i) => g(x, 1260 + (i % 2) * 24, [1.6 * (t > h + i * 0.1 ? 1 : -1), 1.6], ovelha(t, i))).join("") + g(560, 1090, 1.3, pomba(t)));
  }, { tr: "desliza", som: [[0.4, "batida"], [0.8, "risada"]] }),
  V13(21, 21, "não acrediteis.", (t, d) => {
    const c = [540, 800, lerp(1.08, 1.16, t / d)];
    return campo(c, t, "dia") + cam(c, clarao(500, 860, 460, 0.6) + P("idosa", 370, 1235, 2.3, t, { pose: "nega", cara: "serio", olhar: S(t * 7) * 0.6 }) + P("menina", 640, 1275, 2.2, t, { pose: "nega", cara: "serio", olhar: S(t * 7) * 0.6, k: 3 }) + g(940, 1240, 1.9, `<g transform="rotate(${n1(S(t * 7) * 4)})">${vira(cabra(t))}</g>`));
  }, { som: [[0.3, "batida"], [0.7, "batida"]] }),
  V13(22, 22, "Pois surgirão falsos cristos e falsos profetas,", (t, d) => {
    const c = [540, 800, 1.04];
    return ermo(c, t, "tarde") + cam(c, [[0, 170, 0.2], [1, 540, 0.8], [2, 910, 1.4]].map(([i, x, h]) => { const u = pop(t, h, 0.45); return u > 0 ? vaidoso(i, x, 1520 - 330 * u, 1.9, t, { pose: i === 1 ? "alegria" : "abre", cara: "riso", olhar: S(t * 3 + i) * 0.5 }) : ""; }).join("") + [170, 540, 910].map((x, i) => g(x, 1290, 1.25, pedra(1.05))).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "batida"], [0.9, "batida"], [1.5, "batida"]] }),
  V13(22, 22, "que farão sinais e prodígios", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.12, t / d)], h = 0.6;
    return vila(c, t, "noite", { luz: 0.7 }) + cam(c, ["#ff8fb0", "#7ac0e8", "#f0c04a", "#8fd48a"].map((cor, i) => po11([130, 300, 790, 960][i], 820 + (i % 2) * 130, t, h + i * 0.16, 9, 1.7, cor)).join("")) + cam(c, `<rect x="330" y="1130" width="420" height="120" rx="12" fill="#8a5a34"/><path d="M330 1180 H750" stroke="#6b4426" stroke-width="7"/>` + vaidoso(1, 540, 1136, 2.05, t, { pose: [[0, "maos"], [h - 0.1, "alegria"]], cara: "riso", fala: 1 }) + faiscas(300, 620, t, h, 16, 260, 1) + faiscas(790, 620, t, h + 0.5, 16, 260, 5) + vezes(3, (i) => `<path d="M${200 + i * 340} -300 V${n1(470 + S(t * 3 + i) * 26)}" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>` + estrelinha(200 + i * 340, 500 + S(t * 3 + i) * 26, 2.4, 0)) + povo(t, 1330, 1350, 1, 1.25, 1.3, { ...LADOS, boca: "a", bracos: 0 }));
  }, { som: [[0.6, "explosao"], [1.1, "batida"]] }),
  V13(22, 22, "para enganar", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)], h = d * 0.5;
    return vila(c, t, "noite", { luz: 0.6 }) + cam(c, clarao(450, 860, 460, 0.6) + g(300, 1130, 2, `<path d="M0 0 Q${n1(-110 + S(t * 6) * 14)} -30 -130 30 Q-70 44 -10 24Z" fill="#8a7d86"/>`) + P("homem", 430, 1235, 2.35, t, { pose: [[0, "boca"], [h, "lampada"]], cara: "serio", olhar: [[0, 0.3], [h + 0.2, 0.7]], roupa: VAIDOSO[2], mao: g(t < h ? -10 : 0, t < h ? -20 : -40, 1, `<path d="M0 60 V120" stroke="#8a5a2e" stroke-width="12"/><ellipse rx="58" ry="62" fill="#fff6dc" stroke="#d9a94a" stroke-width="8"/><path d="M-32 -12 q10 -14 22 0 M10 -12 q10 -14 22 0 M-26 18 Q0 46 26 18" stroke="#38210f" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-34" cy="12" r="9" fill="#f0706a" opacity=".5"/><circle cx="34" cy="12" r="9" fill="#f0706a" opacity=".5"/>`) }) + g(900, 1245, 1.9, vira(ovelha(t))) + (t > h ? pergunta(900, 960, 160, t, h) : ""));
  }, { som: [[1, "sombra"]] }),
  V13(22, 22, "até os próprios eleitos, se fosse possível.", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)];
    return vila(c, t, "noite", { luz: 0.6 }) + cam(c, clarao(540, 900, 640, 1) + ap("joao", 280, 1235, 2.25, t, { pose: "vela13", cara: "feliz", olhar: [[0, -0.6], [d * 0.5, 0.6]], mao: g(-10, 0, 1.1, lamparina(t)) }) + P("mulher", 740, 1235, 2.2, t, { dir: -1, pose: "carrega", cara: "feliz", olhar: [[0, -0.6], [d * 0.6, 0.6]] }) + g(748, 1040, 0.6, rolo(6, 1, 0.35), 78) + P("menino2", 545, 1285, 1.8, t, { pose: "maos", cara: "feliz", cima: 0.5 }));
  }, { som: [[0.4, "coro"]] }),
  V13(23, 23, "Vós, portanto, ficai atentos;", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return morro(c, t, "ouro", { s: 1.1, x: 860 }) + cam(c, clarao(540, 880, 540, 0.9) + sentado(540, 1215, 2.4, t, { pose: "oferece", fala: 1, olhar: S(t * 2) * 0.6 }) + noChao("pedro", 210, 1290, 2, t) + noChao("joao", 880, 1290, 2, t, { dir: -1 }) + ap("tiago", 10, 1200, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("andre", 1080, 1200, 1.8, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", musica: "sereno" }),
  V13(23, 23, "eu vos preveni de tudo.", (t, d) => morro([540, 760, 1.3], t, "ouro", { s: 1.1, x: 860 }) + clarao(540, 760, 760, 0.9) + P("jesus", 540, 1470, lerp(3, 3.25, t / d), t, { pose: [[0, "maos"], [0.4, "peito"]], fala: [[0, 1], [d * 0.8, 0]], cara: "feliz", olhar: [[0, 0.4], [d * 0.6, 0]] }), { som: [[0.6, "coro"]] }),
];
const oramos = (t, l) => l.map(([n, x, y, s], i) => P(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: "reza", cima: 0.4, k: i * 2.1 })).join("");
