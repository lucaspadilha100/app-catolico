// inclui: 11-pecas.js
const FOLHAS = ["#5fa052", "#4f8f4a", "#74b061"];
const caindo = (t, n, x0, x1, y0, y1, cor, s = 0.6) => vezes(n, (i) => { const u = (sem(i) + t * (0.32 + sem(i + 2) * 0.25)) % 1; return g(lerp(x0, x1, sem(i + 5)) + S(u * 9 + i) * 60, lerp(y0, y1, u), s, folhaFigo(cor ?? FOLHAS[i % 3], 1, u * 300 + i * 50)); });
const galho = (t, folhas) => `<path d="M-700 60 Q-200 -40 300 10 T1100 -60" stroke="#8a6f52" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-120 -10 Q-60 -110 40 -150 M420 6 Q500 120 620 150 M-420 6 Q-480 110 -580 140" stroke="#8a6f52" stroke-width="22" fill="none" stroke-linecap="round"/>${folhas}`;
const casinhas = (n) => vezes(5, (i) => g(-430 + i * 170, 1085 - (i % 2) * 12, 0.95, casa(200, 210 + (i % 3) * 50, CASAS11[n][i % 4], { luz: n === "madrugada" ? 0.4 : 0 })));
const mare = (t, y, cs = ["#4aa9d8", "#3a97c8", "#2d84b5"]) => cs.map((cor, r) => { let p = ""; for (let x = -1000; x <= 2100; x += 50) p += ` L${x} ${n1(y + r * 70 + S(x / 90 + t * (2.2 + r * 0.4) + r * 2) * 12)}`; return `<path d="M-1000 ${y + r * 70}${p} V2400 H-1000Z" fill="${cor}"/>`; });
const montanha = (s = 1, base = 1) => g(0, 0, s, `<path d="M-330 ${base ? 0 : 20} Q-250 -120 -170 -270 Q-110 -400 -20 -430 Q80 -410 140 -290 Q220 -130 330 ${base ? 0 : 20} ${base ? "Z" : "Q240 90 130 60 Q60 130 -20 80 Q-130 120 -190 60 Q-290 70 -330 20Z"}" fill="#b3a27f"/><path d="M-20 -430 Q80 -410 140 -290 Q220 -130 330 ${base ? 0 : 20} L120 ${base ? 0 : 20} Q110 -230 -20 -430Z" fill="#000" opacity=".12"/><path d="M-112 -372 Q-60 -424 -20 -430 Q40 -424 88 -374 Q50 -340 20 -366 Q-20 -330 -50 -364 Q-86 -340 -112 -372Z" fill="#8fae6a"/>${[[-190, -120], [-90, -190], [60, -150], [190, -90], [-20, -80]].map(([x, y], i) => g(x, y, 0.32, oliveira(0, i))).join("")}`);
// oração que sobe como luz
const preces = (t, xs, y0 = 900, cor) => xs.map((x, i) => { const u = (t * 0.5 + i * 0.27) % 1; return clarao(x + S(u * 7 + i) * 24, y0 - 640 * u, 90 * (1 - u * 0.4), 0.9 * S(PI * Math.min(1, u * 1.4 + 0.1))) + `<circle cx="${n1(x + S(u * 7 + i) * 24)}" cy="${n1(y0 - 640 * u)}" r="${n1(13 * (1 - u * 0.5))}" fill="${cor ?? "#fffdf0"}"/>`; }).join("");
const nuvemEscura = (x, y, s, t) => g(x + S(t * 2) * 10, y, s, `<g fill="#5a5f7e"><circle r="52"/><circle cx="62" cy="-26" r="66"/><circle cx="134" cy="-8" r="56"/><rect x="-10" y="-4" width="190" height="56" rx="28"/></g>${vezes(4, (i) => { const u = (t * 1.6 + i / 4) % 1; return `<path d="M${20 + i * 40} ${n1(66 + 70 * u)} l-5 22" stroke="#9fb6d8" stroke-width="7" stroke-linecap="round" opacity="${(1 - u).toFixed(2)}"/>`; })}`);
const IRMAO = { tunica: "#d98a4a", manto: "#4f7f9a", faixa: "#8a4f22", pele: 1, cabelo: "#2e1d10", barba: 1 }, OUTRO = { tunica: "#7fae7a", manto: "#a8506a", faixa: "#4f6f4a", pele: 2, cabelo: "#1d120a", barba: 0 };
const irmao = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 2.2, ...o, roupa: IRMAO });
const outro = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 5.6, ...o, roupa: OUTRO });
const Pedra = (x, y, s, r = 0) => g(x, y, s, `<path d="M-62 30 Q-74 -34 -20 -44 Q50 -52 64 -6 Q66 34 40 36 Q-20 42 -62 30Z" fill="#8f8580"/><path d="M-20 -44 Q50 -52 64 -6 Q20 -26 -20 -44Z" fill="#fff" opacity=".25"/>`, r);

const planos = [
  V11(12, 12, "No dia seguinte,", (t, d) => {
    const u = t / d, c = [540, 770, lerp(1.12, 1, u)];
    return campo(c, t, "madrugada", { atras: clarao(760, 820 - 120 * u, 620, 0.95) + `<circle cx="760" cy="${n1(860 - 130 * u)}" r="86" fill="#fff0c4"/>` }) + cam(c, casinhas("madrugada") + g(330, 1200, 1.75, casa(260, 260, "#dcb9ac")) + g(330, 725 + salto(t, d * 0.45, 40, 0.3), 1.7, galo(t, 0, t > d * 0.35 ? 1 : 0)));
  }, { tr: "luz", musica: "caminho", som: [[0.5, "passaros"]] }),
  V11(12, 12, "quando saíam de Betânia,", (t, d) => {
    const x = lerp(480, 720, t / d), c = [x - 120, 790, 1];
    return campo(c, t, "ouro") + cam(c, vezes(4, (i) => g(-560 + i * 210, 1085, 1, casa(200, 210 + (i % 3) * 50, CASAS11.ouro[i]))) + emFila(t, x - 10, 1185, 1.7, ["pedro", "joao", "tiago", "tome", "simao"], 125) + P("jesus", x + 60, 1205, 2.05, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + P("idosa", -300, 1165, 1.6, t, { pose: "acena", cara: "riso", olhar: 0.6 }) + g(x - 800, 1260, 1.1, cabra(t, 0, { anda: 1 })));
  }, { som: [[0.2, "passos"], [1, "passos"]] }),
  V11(12, 12, "ele teve fome.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.14, t / d)];
    return campo(c, t, "ouro") + cam(c, ap("tiago", 960, 1190, 1.9, t, { dir: -1, pose: "carrega", cara: "surpresa", olhar: 0.7 }) + g(130, 1240, 1.6, cabra(t, 0, { come: 1 })) + clarao(540, 850, 480, 0.6) + P("jesus", 540, 1220, 2.55, t, { pose: [[0, "parado"], [0.35, "barriga"]], cara: "feliz", olhar: [[0, 0.4], [0.5, -0.6]], cima: [[0, 0], [0.5, -0.4]] }));
  }, { som: [[0.6, "sombra"]] }),
  V11(13, 13, "Vendo de longe uma figueira que tinha folhas,", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.02], [d, 660, 750, 1.16]]);
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, `<path d="M300 1090 Q800 900 1500 1060 L2300 1080 V1160 H300Z" fill="#a9c083"/>` + clarao(840, 830, 330, 0.7) + g(840, 1000, 0.85, figueira(t)) + g(700, 900 + S(t * 3) * 10, 0.5, ave(t, "#e8973f")), 0.9) + cam(c, P("jesus", 250, 1330, 2.75, t, { pose: [[0, "parado"], [0.5, "procura"]], cara: "feliz", olhar: 0.9, cima: 0.2 }) + ap("andre", -120, 1320, 2.4, t, { pose: "maos", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V11(13, 13, "foi ver se encontraria nela alguma coisa.", (t, d) => {
    const x = lerp(60, 420, t / d), c = chaves(t, [[0, 460, 800, 1], [d, 560, 790, 1.08]]);
    return campo(c, t, "dia") + cam(c, g(860, 1190, 1.55, figueira(t)) + emFila(t, x - 40, 1195, 1.7, ["pedro", "filipe", "joao"], 140) + P("jesus", x + 70, 1215, 2.15, t, { anda: "anda", cara: "feliz", olhar: 0.7, cima: 0.4 }) + g(x - 520, 1270, 1.15, cabra(t, 3, { anda: 1 })));
  }, { som: [[0.2, "passos"], [1.1, "passos"]] }),
  V11(13, 13, "Quando chegou perto,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 540, 800, 1.12]]);
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, g(700, 1190, 2.15, figueira(t)) + clarao(360, 880, 420, 0.4) + P("jesus", 360, 1225, 2.3, t, { pose: [[0, "maos"], [0.3, "apontaAlto"]], cara: "feliz", olhar: 0.6, cima: 0.8 }) + [[130, 700], [610, 560], [620, 760]].map(([x, y], i) => g(x + (t > 0.5 ? (i ? 1 : -1) * 60 * ease((t - 0.5) / 0.4) : 0), y, 1.3, folhaFigo(FOLHAS[i], 1, 160 + i * 30 + S(t * 6 + i) * 10))).join(""));
  }, { som: [[0.6, "vento"]] }),
  V11(13, 13, "não encontrou nada além de folhas,", (t, d) => {
    const c = [540, 800, lerp(1.12, 1.03, t / d)];
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, g(560, 1180, 2.2, figueira(t)) + caindo(t, 12, -200, 1300, 480, 1230) + ap("pedro", 210, 1225, 2.15, t, { pose: "ombros", cara: "surpresa", olhar: 0.5, cima: [[0, 0.7], [1, 0]] }) + g(222, 590 + S(t * 3) * 3, 1.25, folhaFigo("#74b061", 1, 100)) + P("jesus", 580, 1235, 2.3, t, { pose: "oferece", cara: "serio", olhar: 0.3, cima: -0.4 }) + g(770, 915, 1.1, folhaFigo("#5fa052", 1, 80)) + ap("filipe", 950, 1225, 2.1, t, { dir: -1, pose: "procura", cara: "surpresa", olhar: S(t * 5) * 0.7, cima: 0.8 }));
  }, { som: [[0.4, "vento"], [1.3, "risada"]] }),
  V11(13, 13, "porque não era tempo de figos.", (t, d) => {
    const u = sai(t / 0.6), h = d * 0.5;
    return ceu("dia") + nuvens11([540, 760, 1], t, "dia") + clarao(840, 330, 420, 0.8) + g(540, 800, 1, galho(t, vezes(15, (i) => g(-560 + i * 84, (i % 2 ? 24 : -26) + S(i * 2) * 14, 1.35 + sem(i) * 0.5, folhaFigo(FOLHAS[i % 3], 1, (i % 2 ? 176 : 0) + S(t * 2.4 + i) * 9 + (sem(i + 3) - 0.5) * 50))) + [[-300, 70], [60, 60], [380, 80]].map(([x, y]) => `<path d="M${x} ${y - 40} v24" stroke="#6b8a3a" stroke-width="8"/><ellipse cx="${x}" cy="${y}" rx="13" ry="17" fill="#93b85a"/>`).join(""))) + g(lerp(-200, 560, u), 775 - 200 * (1 - u), 2.1, u < 0.97 ? ave(t, "#e8973f") : g(0, 0, 1, pomba(t).replaceAll('fill="#fff"', 'fill="#e8973f"').replaceAll("#d9dfe8", "#c97a2a"), t > h ? S(t * 9) * 5 : 14)) + (t > h ? pergunta(790, 560, 150, t, h) : "");
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  V11(14, 14, "Então disse à figueira:", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.02], [d, 500, 800, 1.12]]);
    return campo(c, t, "tarde", { semArvore: 1 }) + cam(c, g(820, 1190, 1.75, figueira(t)) + clarao(320, 860, 480, 0.6) + P("jesus", 320, 1225, 2.45, t, { pose: [[0, "maos"], [d * 0.45, "estende"]], fala: [[0, 0], [d * 0.45, 1]], cara: "serio", olhar: 0.7, cima: 0.3, balanca: 0.5 }) + caindo(t, 4, 500, 1200, 560, 1200)) + rajada(t, 4);
  }, { tr: "funde", musica: "tenso", som: [[0.2, "vento"]] }),
  V11(14, 14, "“Que nunca mais ninguém coma fruto de ti.”", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.16, 1.02, u)];
    return campo(c, t, "tarde", { semArvore: 1 }) + cam(c, g(700, 1190, 2.05, figueira(t, 0.12 * u)) + `<ellipse cx="${n1(lerp(1600, 720, u))}" cy="1000" rx="620" ry="520" fill="url(#treva)" opacity="${(0.62 * u).toFixed(2)}"/>` + nuvemLarga(lerp(1500, 560, u), 400, t) + caindo(t, 9, 420, 1100, 560, 1230, "#a8a04a") + clarao(250, 900, 460, 0.6) + P("jesus", 250, 1235, 2.35, t, { pose: "estende", fala: [[0, 1], [d - 0.5, 0]], cara: "serio", olhar: 0.7, balanca: 0.7 }));
  }, { som: [[0.3, "vento"], [1.6, "sombra"]] }),
  V11(14, 14, "E os seus discípulos ouviram isso.", (t, d) => {
    const c = chaves(t, [[0, 320, 800, 1.14], [d, 740, 800, 1.1]]);
    return campo(c, t, "tarde") + cam(c, caindo(t, 9, -400, 1500, 300, 1150, "#a8a04a", 0.7) + [["bartolomeu", -170, 1180, "maos"], ["pedro", 90, 1215, "ouvido"], ["joao", 330, 1190, "peito"], ["andre", 560, 1215, "queixo"], ["tiago", 790, 1190, "maos"], ["mateus", 1020, 1215, "ouvido"]].map(([n, x, y, p], i) => ap(n, x, y, 2.05, t, { pose: p, cara: [[0, "feliz"], [0.25 + i * 0.12, "surpresa"]], olhar: [[0, -0.6], [0.5 + i * 0.15, 0.7]], dir: i > 3 ? -1 : 1 })).join(""));
  }, { som: [[0.4, "vento"]] }),
  V11(20, 20, "Na manhã seguinte,", (t, d) => {
    const u = t / d, c = [540, 770, lerp(1, 1.08, u)];
    return campo(c, t, "madrugada", { cidade: [250, 850, 0.7], atras: clarao(860, 800 - 160 * u, 620, 1) + `<circle cx="860" cy="${n1(840 - 170 * u)}" r="90" fill="#fff0c4"/>` }) + cam(c, g(330, 1200, 1.4, vira(cabra(t, 0, { come: 1 }))) + g(560, 1235, 1.1, cabra(t, 3)) + g(1180, 1200, 1.5, oliveira(t, 2, OLIVA.madrugada))) + bando(150 + 420 * u, 400, t, 6, "#6a4a5a");
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passaros"]] }),
  V11(20, 20, "ao passarem pela figueira,", (t, d) => {
    const x = lerp(260, 560, t / d), c = [x + 40, 790, 1];
    return campo(c, t, "madrugada") + cam(c, P("jesus", x + 90, 1195, 2, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + emFila(t, x, 1190, 1.75, ["pedro", "joao", "andre", "tome", "simao"], 135) + g(lerp(560, 700, sai(t / 0.6)), 1285, 1.35, vira(cabra(t, 0, { susto: t > 0.7, anda: t < 0.6 }))) + g(1010, 1230, 1.5, figueira(t, 1)));
  }, { som: [[0.2, "passos"], [1, "passos"]] }),
  V11(20, 20, "viram que ela estava seca", (t, d) => {
    const c = chaves(t, [[0, 720, 780, 1.24], [d, 540, 790, 1]]);
    return campo(c, t, "madrugada", { semArvore: 1 }) + cam(c, clarao(640, 700, 560, 0.5) + g(640, 1190, 2.15, figueira(t, 1)) + ap("andre", 90, 1230, 2.05, t, { pose: [[0, "maos"], [0.3, "ombros"]], cara: "surpresa", olhar: 0.7, cima: 0.5 }) + ap("pedro", 290, 1255, 2.05, t, { pose: [[0, "peito"], [0.45, "coca"]], cara: "surpresa", olhar: 0.7, cima: 0.6 }) + ap("joao", 1000, 1235, 2.05, t, { dir: -1, pose: "cobre8b", cara: "surpresa", olhar: 0.6, cima: 0.5 }) + g(560, 1290, 1.3, cabra(t, 0, { susto: 1, baixa: -20 })) + caindo(t, 4, 420, 900, 600, 1240, "#a87a48"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V11(20, 20, "até as raízes.", (t, d) => {
    const c = chaves(t, [[0, 540, 620, 1.1], [d, 540, 900, 1.1]]);
    return cam(c, ceu("madrugada"), 0.1) + cam(c, g(540, 830, 2, figueira(t, 1)) + `<path d="M-900 820 Q540 796 2000 820 V2400 H-900Z" fill="#8a6248"/><path d="M-900 820 Q540 796 2000 820 V862 Q540 838 -900 862Z" fill="#c9a392"/>${vezes(18, (i) => `<ellipse cx="${n1(-500 + i * 125)}" cy="${n1(930 + sem(i) * 420)}" rx="${n1(20 + sem(i + 2) * 34)}" ry="${n1(12 + sem(i + 3) * 16)}" fill="#6f4c38" opacity=".7"/>`)}<path d="M500 812 Q470 900 330 960 Q210 1010 120 1130 M540 812 Q540 960 470 1070 Q430 1140 440 1260 M580 812 Q620 900 760 950 Q900 1000 960 1140 M400 930 Q330 1050 300 1180 M700 926 Q760 1040 740 1200 M540 940 Q600 1040 610 1220" stroke="#b9a48e" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M330 960 Q210 1010 120 1130 M470 1070 Q430 1140 440 1260 M760 950 Q900 1000 960 1140" stroke="#8f7c6a" stroke-width="7" fill="none" stroke-dasharray="26 20"/>` + g(lerp(1150, 800, t / d), 1090 + S(t * 6) * 8, 1.2, `<path d="M-60 6 Q-40 ${n1(-16 + S(t * 10) * 12)} -10 4 T50 0" stroke="#e59a8a" stroke-width="24" fill="none" stroke-linecap="round"/><circle cx="-58" cy="0" r="4" fill="${TINTA}"/>`));
  }, { tr: "sobe", som: [[0.4, "sombra"]] }),
  V11(21, 21, "Pedro se lembrou", (t, d) => {
    const u = pop(t, 0.35, 0.45), c = [540, 790, 1.08];
    return campo(c, t, "madrugada") + cam(c, ap("pedro", 360, 1250, 2.8, t, { pose: [[0, "coca"], [0.5, "grita"]], cara: [[0, "serio"], [0.45, "surpresa"]], olhar: 0.6, cima: 0.6 })) + bolha(740, 480, 1.05 * u, `<clipPath id="f11"><rect x="-208" y="-148" width="416" height="286" rx="110"/></clipPath><g clip-path="url(#f11)"><rect x="-220" y="-160" width="440" height="320" fill="#bfe6f7"/><path d="M-220 90 Q0 60 220 90 V160 H-220Z" fill="#dcc98c"/>${g(86, 118, 0.52, figueira(t))}${g(-96, 134, 0.68, boneco({ tipo: "jesus", pose: "estende", cara: "serio", olhar: 0.6 }, t))}</g>`, -1);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V11(21, 21, "e disse a Jesus:", (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, 1.12];
    return campo(c, t, "madrugada") + cam(c, clarao(760, 860, 440, 0.6) + P("jesus", 770, 1205, 2.35, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("pedro", lerp(-160, 330, u), 1225, 2.25, t, { anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : "oferece", fala: [[0, 0], [0.5, 1]], cara: "surpresa", olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),
  V11(21, 21, "“Olha, Mestre, a figueira que amaldiçoaste secou.”", (t, d) => {
    const h = d * 0.62, u = cl((t - h) / 0.35), c = chaves(t, [[0, 540, 780, 1], [d, 520, 800, 1.12]]);
    return campo(c, t, "madrugada", { semArvore: 1 }) + cam(c, g(760, 1190, 1.95, figueira(t, 1)) + P("jesus", 90, 1200, 2.1, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("pedro", 420, 1235, 2.25, t, { pose: [[0, "aponta"], [h - 0.3, "estende"], [h, "oferece"]], fala: [[0, 2], [h, 0], [h + 0.5, 1]], cara: "surpresa", olhar: 0.7, cima: [[0, 0.5], [h + 0.2, -0.4]] }) + (u > 0 ? g(655, 955 + 6 * S(t * 20), 1, `<path d="M-40 26 Q20 0 70 -70 M24 -8 L20 -60" stroke="#8d6f55" stroke-width="17" fill="none" stroke-linecap="round"/>`) + po11(690, 940, t, h, 7, 0.7, "#d9c0a0") : "")) + (u > 0 ? letreiro("crec", 800, 470, 110, t, h, "#fff") : "");
  }, { som: [[1.9, "batida"]] }),
  V11(22, 22, "Jesus lhes respondeu:", (t, d) => {
    const c = [540, 790, lerp(1.05, 1.18, t / d)];
    return campo(c, t, "ouro") + cam(c, clarao(540, 820, 600, 0.7) + ap("joao", 150, 1195, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("andre", 940, 1195, 1.95, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("jesus", 545, 1225, 2.6, t, { pose: [[0, "maos"], [0.4, "oferece"], [1, "peito"]], fala: [[0, 0], [0.4, 1]], cara: "riso", olhar: [[0, -0.6], [0.8, 0.6]] }));
  }, { tr: "funde" }),
  V11(22, 22, "“Tende fé em Deus.", (t, d) => {
    const u = sai(t / 0.8), c = [540, 780, lerp(1, 1.1, t / d)];
    return campo(c, t, "ouro") + clarao(540, 300, 900 * u, 1) + raios(540, 260, 1500 * u, t, 30, 0.6) + feixe(540, -300, 540, 1250, 30, 420, 0.6 * u) + cam(c, [["mulher", 130, 1200, 1], ["idoso", 960, 1200, -1], ["menino2", 300, 1270, 1], ["menina", 790, 1270, -1]].map(([n, x, y, e], i) => P(n, x, y, TIPOS[n].crianca ? 2.2 : 2, t, { dir: e, pose: "ora", cara: [[0, "feliz"], [0.5, "reza"]], cima: 0.5, k: i * 2 })).join("") + P("jesus", 545, 1220, 2.4, t, { pose: "ergue", cara: "feliz", cima: 0.7 }));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  V11(23, 23, "Em verdade vos digo:", (t, d) => campo([540, 750, 1.4], t, "ouro") + clarao(540, 760, 720, 0.6) + P("jesus", 540, 1500, lerp(3.2, 3.5, t / d), t, { pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "feliz", olhar: [[0, 0.5], [0.8, -0.4]] })),
  V11(23, 23, "se alguém disser a este monte", (t, d) => {
    const c = chaves(t, [[0, 460, 860, 1.25], [d, 560, 760, 0.98]]);
    return cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + cam(c, mare(t, 1000).slice(0, 1).join(""), 0.6) + cam(c, `<path d="M-1200 1070 Q500 1030 2300 1080 V2400 H-1200Z" fill="#dcc98c"/>` + g(760, 1110, 1.85, montanha()) + irmao(210, 1235, 1.9, t, { pose: [[0, "maos"], [0.4, "apontaAlto"]], fala: [[0, 0], [0.5, 1]], cara: "riso", olhar: 0.7, cima: 0.7 }) + g(60, 1290, 1.25, cabra(t, 0, { baixa: -14 })));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V11(23, 23, "‘Sai daí", (t, d) => {
    const c = [540, 780, 1.04], b = S(t * 30) * 8, u = ease((t - 0.5) / 0.7);
    return cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + cam(c, `<path d="M-1200 1070 Q500 1030 2300 1080 V2400 H-1200Z" fill="#dcc98c"/><path d="M190 1120 Q640 1190 1330 1120 Q1000 1090 760 1090 Q420 1090 190 1120Z" fill="#8a6248"/>` + g(760 + b, 1110 - 170 * u, 1.7, montanha(1, 0), b * 0.2) + po11(760, 1120, t, 0.1, 13, 1.6) + po11(700, 1120, t, 0.7, 13, 1.6) + g(720 + b, 700 - 170 * u + salto((t * 2.2) % 1, 0, 60, 1), 0.9, cabra(t, 0, { susto: 1 })) + irmao(170, 1235, 1.95, t, { pose: "estende", fala: 2, cara: "riso", olhar: 0.7, cima: 0.6 }));
  }, { som: [[0, "trovao"], [0.5, "batida"]] }),
  V11(23, 23, "e lança-te ao mar’,", (t, d) => {
    const u = cl((t - 0.05) / 0.75), x = lerp(-60, 720, u), y = u < 1 ? lerp(780, 1040, u) - 380 * S(PI * u) : 1075 + 6 * S(t * 4), c = [540, 780, 1], w = mare(t, 1000);
    return cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + cam(c, w[0] + g(x, y, 1.05, montanha(1, 0), lerp(-26, 0, u) + (u < 1 ? S(t * 9) * 4 : 0)) + g(x - 20, y - 455, 0.75, cabra(t, 0, { susto: 1 })) + w[1] + respinga(720, 1080, t, 0.72, 24, 520) + g(270, 1160 + S(t * 4) * 14, 1.15, barco(t, ap("andre", 0, -30, 1.1, t, { pose: "alegria", cara: "surpresa", olhar: 0.7 }), { semVela: 1 }), S(t * 5) * 6) + w[2] + g(980, 1210 + salto(t, 0.8, 240, 0.7), 1.3, peixe(1, "#f0a93a"), -30));
  }, { tr: "desliza", som: [[0.1, "vento"], [0.75, "agua"]] }),
  V11(23, 23, "e não duvidar no seu coração,", (t, d) => {
    const c = [540, 800, lerp(1.05, 1.18, t / d)];
    return campo(c, t, "ouro", { semArvore: 1 }) + [0, 1, 2, 3].map((i) => { const u = (t * 0.55 + i / 4) % 1; return op(1 - Math.abs(u - 0.5) * 1.6, letreiro("?", 1200 - 1400 * u, 330 + (i % 2) * 70 - 90 * S(PI * u), 150, 9, 0, "#9aa3b8")); }).join("") + cam(c, clarao(540, 940, 480, 0.9) + irmao(540, 1250, 2.7, t, { pose: "peito", cara: "feliz", olhar: 0, balanca: 1.1 }) + coracao(570, 965, 1.35, t)) + rajada(t, 8);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V11(23, 23, "mas acreditar que vai acontecer o que diz,", (t, d) => {
    const c = chaves(t, [[0, 460, 820, 1.18], [d, 560, 790, 1.02]]), u = ease((t - 0.6) / (d - 0.9));
    return campo(c, t, "ouro") + cam(c, `<ellipse cx="700" cy="1215" rx="150" ry="26" fill="#a8743f"/>` + clarao(700, 1150 - 140 * u, 200 + 240 * u, 0.7) + g(700, 1212, 0.15 + 0.95 * u, figueira(t, 0, 2)) + irmao(270, 1235, 2.2, t, { ajoelha: [[0, 0.6], [d * 0.6, 0]], pose: [[0, "despeja"], [0.7, "oferece"], [d * 0.65, "alegria"]], cara: [[0, "feliz"], [d * 0.6, "riso"]], olhar: 0.7, cima: [[0, -0.6], [d * 0.6, 0.5]] }) + (t < 0.7 ? vezes(4, (i) => `<circle cx="${n1(600 + i * 24)}" cy="${n1(960 + ((t * 700 + i * 60) % 250))}" r="8" fill="#7a5a34"/>`) : "") + P("menina", 1000, 1255, 2.1, t, { dir: -1, pose: [[0, "maos"], [d * 0.6, "alegria"]], cara: "riso", olhar: 0.7, cima: 0.3 }));
  }, { som: [[0.7, "coro"]] }),
  V11(23, 23, "verá isso se cumprir.", (t, d) => {
    const c = chaves(t, [[0, 600, 760, 1.1], [d, 540, 780, 1]]), w = mare(t, 990);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(760, 620, 700, 1) + w[0].replace("#4aa9d8", "#5fb4d8") + g(760, 1040 + S(t * 2) * 5, 0.95, montanha(1, 0)) + g(735, 1040 - 420 + S(t * 2) * 5, 0.75, cabra(t, 0)) + w[1]) + cam(c, `<path d="M-1200 1150 Q300 1100 2300 1170 V2400 H-1200Z" fill="#efd6a0"/>` + irmao(240, 1265, 2.2, t, { pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.3 }) + P("jesus", -130, 1240, 2.2, t, { pose: "peito", cara: "riso", olhar: 0.6 })) + bando(300 + t * 160, 380, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "passaros"]] }),
  V11(24, 24, "Por isso vos digo: tudo o que pedirdes na oração,", (t, d) => {
    const c = chaves(t, [[0, 300, 800, 1.1], [d, 760, 800, 1.04]]);
    return vila(c, t, "noite", { luz: 0.8 }) + cam(c, [["idosa", 80, 1200], ["homem2", 320, 1235], ["mulher", 560, 1200], ["menino", 780, 1265], ["idoso", 980, 1205]].map(([n, x, y], i) => clarao(x, y - 330, 260, 0.6) + P(n, x, y, TIPOS[n].crianca ? 2.2 : 2, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.4, dir: i > 2 ? -1 : 1, k: i * 2 })).join("")) + preces(t, [120, 330, 540, 760, 960], 780);
  }, { tr: "funde", musica: "sereno", som: [[0.3, "coro"]] }),
  V11(24, 24, "acreditai que já o recebestes,", (t, d) => {
    const u = ease(t / (d * 0.8)), y = lerp(300, 900, u), c = [540, 800, 1.12];
    return vila(c, t, "noite", { luz: 0.8 }) + feixe(540, -300, 540, 1250, 40, 300, 0.4) + cam(c, P("mulher", 540, 1255, 2.7, t, { pose: [[0, "ora"], [0.4, "maos"]], cara: [[0, "reza"], [0.5, "surpresa"], [d * 0.7, "riso"]], cima: [[0, 0.4], [0.5, 0.8], [d * 0.8, -0.3]] })) + luzViva(lerp(850, 540, u), y, 46, t);
  }, { som: [[0.3, "coro"]] }),
  V11(24, 24, "e assim vos acontecerá.", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.12], [d, 540, 790, 1]]), h = 0.3;
    return vila(c, t, "ouro") + cam(c, clarao(540, 860, 620, 0.8) + P("mulher", 380, 1220, 2.3, t, { pose: "abraco", cara: "riso", olhar: 0.7 }) + P("menino", lerp(1000, 610, sai(t / 0.55)), 1250, 2.4, t, { dir: -1, anda: t < h + 0.2 ? "corre" : 0, pose: t < h + 0.2 ? undefined : "abraco", cara: "riso", olhar: 0.7 }) + P("idosa", 100, 1200, 1.95, t, { pose: "alegria", cara: "riso", olhar: 0.6, k: 4 }) + P("idoso", 980, 1200, 1.95, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, k: 7 }));
  }, { tr: "luz", som: [[0.1, "passos"], [0.6, "risada"]] }),
  V11(25, 25, "E, quando estiverdes de pé para orar,", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.14, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(480, 900, 480, 0.8) + irmao(480, 1260, 2.65, t, { ajoelha: [[0, 0], [0.5, 1]], pose: [[0, "maos"], [0.4, "ora"]], cara: [[0, "feliz"], [0.6, "reza"]], cima: 0.3 }) + g(850, 1290, 1.4, lamparina(t))) + preces(t, [480, 520], 700);
  }, { tr: "funde", musica: "noite", som: [[0.4, "coro"]] }),
  V11(25, 25, "se tiverdes alguma coisa contra alguém,", (t, d) => {
    const u = pop(t, 0.4, 0.45), c = [540, 800, 1.12];
    return casaDentro(c, t, { noite: 1 }) + cam(c, irmao(360, 1260, 2.55, t, { ajoelha: 1, pose: [[0, "ora"], [0.5, "cruzados"]], cara: [[0, "reza"], [0.45, "bravo"]], olhar: [[0, 0], [0.6, -0.7]] })) + bolha(740, 500, 1.12 * u, `<clipPath id="c11"><rect x="-208" y="-148" width="416" height="286" rx="110"/></clipPath><g clip-path="url(#c11)"><rect x="-220" y="-160" width="440" height="320" fill="#c9d0de"/>${g(20, 330, 1.35, boneco({ tipo: "homem2", roupa: OUTRO, pose: "cruzados", cara: "triste", olhar: -0.5 }, t))}${nuvemEscura(-90, -92, 0.9, t)}</g>`, -1);
  }, { som: [[0.5, "sombra"]] }),
  V11(25, 25, "perdoai,", (t, d) => {
    const u = sai((t - 0.05) / 0.45), c = [540, 800, lerp(1.04, 1.16, t / d)];
    return vila(c, t, "ouro") + cam(c, clarao(540, 860, 640 * u, 0.95) + raios(540, 840, 900 * u, t, 22, 0.4) + irmao(lerp(200, 400, u), 1230, 2.4, t, { pose: "abraco", cara: "riso", olhar: 0.7, tomba: 5 * u }) + outro(lerp(900, 680, u), 1230, 2.35, t, { dir: -1, pose: "abraco", cara: [[0, "surpresa"], [0.4, "riso"]], olhar: 0.7, tomba: 5 * u }) + coracao(540, 480, 1.3 * pop(t, 0.35, 0.4), t));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V11(25, 25, "para que também o vosso Pai que está nos céus", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 660, u), 1.02];
    return vila(c, t, "ouro") + clarao(540, 260, 700 + 500 * u, 1) + raios(540, 220, 900 + 800 * u, t, 32, 0.6) + cam(c, irmao(420, 1230, 2, t, { pose: [[0, "abraco"], [0.7, "ora"]], cara: "feliz", olhar: 0.2, cima: 0.8 }) + outro(660, 1230, 1.95, t, { dir: -1, pose: [[0, "abraco"], [0.7, "ora"]], cara: "feliz", olhar: 0.2, cima: 0.8 })) + vezes(7, (i) => nuvem(540 + (i - 3) * (150 + 90 * u) - 90, 330 + Math.abs(i - 3) * 26, 1.3, 0.85, "#fff6dc"));
  }, { musica: "sereno", som: [[0.3, "coro"]] }),
  V11(25, 25, "vos perdoe os vossos pecados.", (t, d) => {
    const h = d * 0.42, u = cl((t - h) / 0.5), c = [540, 800, 1.1];
    return campo(c, t, "ouro") + feixe(540, -300, 540, 1250, 30, 380, 0.6) + cam(c, clarao(540, 820, 700 * u, 0.9) + irmao(540, 1245, 2.6, t, { pose: [[0, "carrega"], [h, "alegria"]], cara: [[0, "triste"], [h, "surpresa"], [h + 0.35, "riso"]], cima: [[0, -0.5], [h, 0.7]], tomba: 9 * (1 - ease(u)) }) + (u <= 0 ? Pedra(520, 965, 1.35, -6) + Pedra(590, 910, 1.1, 14) + Pedra(470, 900, 1, 0) : vezes(5, (i) => { const v = t - h; return g(540 + (i < 2 ? i - 3 : i - 1) * (130 + 260 * v), 900 - v * (420 + sem(i) * 160), 0.9, `<g transform="scale(${i < 2 ? -1 : 1} 1)">${ave(t, "#fff", i)}</g>`); })));
  }, { tr: "luz", som: [[0.9, "coro"], [1.1, "passaros"]] }),
  V11(26, 26, "Pois, se não perdoardes,", (t, d) => {
    const c = [540, 800, lerp(1.14, 1.04, t / d)], v = (i) => cl((t - 0.1 - i * 0.09) / 0.22);
    return vila(c, t, "tarde") + multiplica("#6a6a9a", 0.35) + cam(c, irmao(200, 1230, 2.25, t, { dir: -1, pose: "cruzados", cara: "bravo", olhar: 0.5 }) + outro(880, 1230, 2.2, t, { pose: "cruzados", cara: "bravo", olhar: 0.5 }) + vezes(10, (i) => { const q = v(i); return q <= 0 ? "" : g(540 + (i % 2 ? 42 : -42), 1195 - Math.floor(i / 2) * 82 - 300 * (1 - q * q), 1, `<rect x="-60" y="-40" width="120" height="78" rx="14" fill="${i % 3 ? "#8f8580" : "#a0958f"}"/><rect x="-60" y="22" width="120" height="16" rx="8" fill="#000" opacity=".14"/>`); }) + nuvemEscura(470, 480, 1.2, t));
  }, { tr: "funde", musica: "noite", som: [[0.3, "batida"], [0.8, "batida"]] }),
  V11(26, 26, "também o vosso Pai que está nos céus", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 620, 1.12], [d, 540, 800, 1.05]]);
    return ret("#5d6694") + cam(c, vezes(9, (i) => nuvem(-640 + i * 270, 250 + (i % 2) * 50, 1.6, 1, "#8d95b8")) + clarao(540, 300, 760, 0.95) + raios(540, 260, 1000, t, 26, 0.5) + feixe(540, 260, 540, 800, 60, 200, 0.8) + g(540, 1240, 2.2, casa(330, 200, "#8a86a8") + `<path d="M-52 6 V-104 Q0 -160 52 -104 V6Z" fill="#4a3a44"/><path d="M0 4 V-128 M-52 -50 H52" stroke="#33262e" stroke-width="7"/><circle cx="16" cy="-60" r="7" fill="${OURO}"/>`) + clarao(540, 800, 260, 0.9 + 0.1 * S(t * 4)));
  }, { som: [[0.4, "vento"]] }),
  V11(26, 26, "não vos perdoará os vossos pecados.”", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.18, t / d)];
    return ret("#38304a") + cam(c, `<rect x="-900" y="-300" width="2900" height="1440" fill="#453b58"/>${vezes(24, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${220 + Math.floor(i / 6) * 230}" width="250" height="96" rx="16" fill="#fff" opacity=".035"/>`)}<rect x="-900" y="1130" width="2900" height="1300" fill="#2f2740"/><path d="M700 1140 V700 Q840 560 980 700 V1140Z" fill="#5a4450"/><path d="M700 1140 V700 Q840 560 980 700 V1140" fill="none" stroke="#6f5866" stroke-width="22"/><circle cx="740" cy="930" r="13" fill="${OURO}"/><path d="M990 690 V1140" stroke="#ffe9ae" stroke-width="${n1(9 + 5 * S(t * 3))}" /><path d="M700 1146 H990" stroke="#ffe9ae" stroke-width="${n1(9 + 5 * S(t * 3))}"/>` + clarao(990, 1000, 260 + 40 * S(t * 3), 0.85) + irmao(360, 1240, 2.5, t, { ajoelha: 1, pose: "carrega", cara: "triste", olhar: [[0, -0.4], [d * 0.55, 0.8]], cima: [[0, -0.6], [d * 0.6, 0.2]] }) + Pedra(345, 1065, 1.3, -6) + Pedra(410, 1015, 1, 14));
  }, { som: [[0.6, "sombra"]] }),
];
const nuvemLarga = (x, y, t) => vezes(3, (i) => nuvem(x + (i - 1) * 260, y + (i % 2) * 40 + S(t + i) * 8, 1.7, 0.95, i % 2 ? "#6f6480" : "#7d7090"));
POSES.cobre8b = () => ({ d: [22, -196], e: [-22, -196], frente: 1 });
