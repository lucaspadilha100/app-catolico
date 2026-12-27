// inclui: ../ss/sexta1-dia.js
const J18 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 18,${v}`, t, d, ...o });
const JA18 = (f, v, t, parte, o = {}) => ({ f, ref: `Jo 18,${v}`, t, usa: [parte, t], d: () => ret("#20264f"), ...o });
const PIL18 = "sexta1-pilatos";
const calmo18 = (x, y, s, t, o = {}) => preso(x, y, s, t, { cara: "sereno", ...o });
const LEMBRANCA18 = `<radialGradient id="mem18" cx=".5" cy=".42" r=".72"><stop offset=".5" stop-color="#fff3d2" stop-opacity="0"/><stop offset="1" stop-color="#fff3d2" stop-opacity=".85"/></radialGradient><rect x="${VISTA[0]}" y="0" width="${VISTA[0] ? 2048 : 1080}" height="1920" fill="url(#mem18)"/>`;
// os chefes que trouxeram Jesus e, atrás, gente do mesmo povo que sofre com ele
const chefes18 = (t, x, y, s, f = () => ({}), dir = 1) => [2, 1, 3].map((i, k) => chefe(i, x - dir * k * 215 * (s / 2.1), y - k * 10, s * (1 - k * 0.05), t, { dir, olhar: 0.7, pose: ["maos", "peito", "cruzados"][k], ...f(k) })).reverse().join("");
const paes18 = `<ellipse cy="6" rx="190" ry="26" fill="#000" opacity=".18"/><path d="M-190 -6 Q0 40 190 -6 Q170 26 0 30 Q-170 26 -190 -6Z" fill="#b5803f"/><ellipse cy="-8" rx="190" ry="34" fill="#d9a55c"/>${[[-70, -16], [60, -14], [-4, -34]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="92" ry="22" fill="#f3e0b4"/><path d="M${x - 60} ${y - 4} h30 M${x - 10} ${y + 5} h34 M${x + 30} ${y - 8} h24" stroke="#c9995a" stroke-width="5" stroke-linecap="round"/>`).join("")}`;
const calice18 = `<path d="M-44 -120 Q-44 -56 -8 -48 V-14 Q-40 -10 -44 0 H44 Q40 -10 8 -14 V-48 Q44 -56 44 -120Z" fill="#d9a84a"/><ellipse cy="-120" rx="44" ry="11" fill="#7a2436"/>`;

const planos = [
  J18(1, 28, "Levaram, então, Jesus", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), x = t * 30;
    return viela(c, t, "madrugada") + multiplica("#8f8fc4", 0.15) + cam(c, guarda(1, 150 + x, 1225, 2.15, t, { anda: "anda", olhar: 0.5 }) + guarda(2, 850 + x, 1225, 2.15, t, { anda: "anda", olhar: 0.4 }) + clarao(500 + x, 820, 480, 0.8) + calmo18(500 + x, 1250, 2.5, t, { anda: "anda", olhar: 0.4 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  J18(1, 28, "da casa de Caifás para o pretório.", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.04], [d, 640, 790, 1.08]]), x = t * 40;
    return viela(c, t, "madrugada") + cam(c, sold(1, 1010 + x, 1200, 1.85, t, { anda: "anda", olhar: 0.5 }) + chefe(0, 790 + x, 1205, 1.95, t, { anda: "anda", olhar: 0.5 }) + clarao(530 + x, 850, 440, 0.7) + calmo18(530 + x, 1225, 2.15, t, { anda: "anda", olhar: 0.5 }) + guarda(1, 270 + x, 1205, 1.9, t, { anda: "anda", olhar: 0.5 }) + chefe(2, 50 + x, 1205, 1.9, t, { anda: "anda", olhar: 0.5 }) + chora(1, -190 + x, 1215, 1.85, t, { anda: "anda" }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"], [1.7, "passos"]] }),
  J18(1, 28, "Era de manhã.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.05);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(760, lerp(960, 820, u), 900, 1) + raios(760, lerp(960, 820, u), 1300, t, 30, 0.35 * u) + `<circle cx="760" cy="${n1(lerp(1000, 850, u))}" r="92" fill="#fff3c9"/>`, 0.25) + cam(c, monte(1010, 50, 1.2, "#8a6a86") + g(380, 1020, 1.25, cidade15("#a97f8e", "#8f6a80")) + `<rect x="-1400" y="1000" width="3900" height="340" fill="#8f6a80"/>`, 0.5) + cam(c, `<path d="M-1200 1130 Q540 1090 2300 1130 V2600 H-1200Z" fill="#6a5270"/>`) + bando(lerp(200, 420, u), 480, t, 5);
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  J18(2, 28, "Eles não entraram no pretório,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease(t / 1.1);
    return pretorio(c, t, "madrugada") + sombrear(0.15) + cam(c, sold(2, 620, 1062, 1.8, t, { pose: "cruzados" }) + sold(0, 1100, 1062, 1.8, t, { dir: -1, pose: "cruzados" }) + chefes18(t, lerp(300, 370, u), 1235, 2.05, (k) => ({ anda: u < 0.95 ? "anda" : 0, pose: k ? "maos" : [[0, "maos"], [1, "pare"]] })) + chefe(4, lerp(1180, 860, u), 1235, 2, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: "maos", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  J18(2, 28, "para não se contaminarem", (t, d) => pretorio([600, 740, 1.35], t, "madrugada") + sombrear(0.15) + chefe(2, 300, 1420, 2.6, t, { pose: [[0, "maos"], [0.5, "peito"]], olhar: [[0, 0.7], [1, 0.4]], cima: [[0, 0.3], [1, -0.4]] }) + chefe(1, 790, 1420, 2.6, t, { dir: -1, pose: "queixo", olhar: 0.7 })),
  J18(2, 28, "e poderem comer a Páscoa.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 640, 0.75) + P("idoso", 170, 1130, 1.9, t, { pose: "maos", cara: "sereno", olhar: 0.7 }) + P("idosa", 940, 1130, 1.9, t, { dir: -1, pose: "ora", cara: "sereno", olhar: 0.7 }) + P("menino", 340, 1120, 1.75, t, { pose: "maos", cara: "sereno", olhar: 0.7, cima: -0.4 }) + P("mulher", 710, 1130, 1.8, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + `<rect x="-60" y="1080" width="1200" height="34" rx="10" fill="#8a5a34"/><rect x="-60" y="1108" width="1200" height="900" fill="#5a3724"/>` + g(500, 1070, 1, paes18) + g(780, 1084, 0.9, calice18) + g(250, 1084, 1.3, vela15(t)));
  }, { tr: "luz" }),

  J18(3, 29, "Pilatos saiu, então, para lhes falar e disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), u = ease(t / 1.5);
    return pretorio(c, t, "dia") + sombrear(0.15) + cam(c, sold(0, 80, 1062, 1.75, t, { pose: "cruzados" }) + sold(2, 1000, 1062, 1.75, t, { dir: -1, pose: "cruzados" }) + pilatos(540, lerp(1010, 1062, u), lerp(1.7, 2, u), t, { anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "pare", fala: [[0, 0], [1.8, 1]], olhar: 0, cima: -0.3 }) + plateia(t, [[1235, 1.75]], { k: 5 }));
  }, { tr: "funde", som: [[0.2, "porta"], [0.7, "passos"]] }),
  J18(3, 29, "“Que acusação trazeis contra este homem?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return pretorio([540, 740, 1.25], t, "dia") + sombrear(0.15) + cam(c, clarao(300, 800, 520, 0.75) + calmo18(290, 1300, 2.45, t, { olhar: 0.4 }) + sold(1, 0, 1260, 2.1, t, { olhar: 0.5 }) + pilatos(770, 1300, 2.55, t, { dir: -1, pose: [[0, "maos"], [0.5, "estende"], [2, "maos"]], fala: 1, olhar: [[0, 0.7], [1.5, -0.5]] }));
  }),
  J18(4, 30, "Eles responderam: “Se este não fosse malfeitor,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return pretorio([420, 740, 1.3], t, "dia") + sombrear(0.25) + cam(c, clarao(860, 820, 460, 0.65) + chefes18(t, 420, 1300, 2.4, (k) => ({ pose: k ? "maos" : [[0, "maos"], [0.7, "oferece"]], fala: k ? 0 : [[0, 0], [0.7, 1]] })) + calmo18(880, 1300, 2.4, t, { dir: -1, olhar: 0.1, cima: -0.3 }));
  }, { tr: "funde" }),
  J18(4, 30, "não o teríamos entregado a ti.”", (t, d) => pretorio([700, 740, 1.4], t, "dia") + sombrear(0.2) + chefe(1, 330, 1430, 2.65, t, { pose: "acolhe1", fala: 1, olhar: 0.7, cima: 0.3 }) + um(0, 800, 1420, 2.5, t, { dir: -1, cara: "triste", pose: "maos", olhar: [[0, 0.6], [1, 0]], cima: [[0, 0], [1, -0.6]] })),

  J18(5, 31, "Pilatos lhes disse: “Tomai-o vós mesmos", (t, d) => {
    const c = zum(t, d, 1.08, 1.02);
    return pretorio(c, t, "dia") + sombrear(0.15) + cam(c, clarao(290, 860, 320, 0.65) + calmo18(290, 1062, 1.95, t, { olhar: 0.3 }) + sold(0, 60, 1062, 1.75, t, { pose: "cruzados" }) + pilatos(640, 1062, 2.05, t, { dir: -1, pose: [[0, "maos"], [0.9, "acolhe1"]], fala: [[0, 0], [0.8, 1]], olhar: [[0, 0.6], [1, 0]], cima: -0.3 }) + plateia(t, [[1240, 1.75]], { k: 3 }));
  }, { tr: "funde" }),
  J18(5, 31, "e julgai-o segundo a vossa lei.”", (t, d) => pretorio([540, 720, 1.5], t, "dia") + sombrear(0.1) + pilatos(540, 1470, lerp(3, 3.12, ease(t / d)), t, { pose: [[0, "acolhe1"], [1.5, "cruzados"]], fala: [[0, 1], [d - 0.4, 0]], olhar: 0.4, cima: -0.2 })),
  J18(6, 31, "Os judeus lhe disseram:", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 620, 790, 1.08]]);
    return pretorio(c, t, "dia") + sombrear(0.25) + cam(c, chefes18(t, 540, 1240, 2.15, (k) => ({ fala: k ? 0 : [[0, 0], [0.6, 1]], pose: k ? "maos" : "acolhe1" })) + chora(9, 1010, 1235, 1.95, t, { dir: -1 }) + chora(6, 790, 1225, 1.95, t, { dir: -1, lagrima: 0, pose: "maos" }) + um(5, 1230, 1230, 1.9, t, { dir: -1, cara: "triste", pose: "maos" }));
  }, {}),
  J18(6, 31, "“A nós não é permitido matar ninguém.”", (t, d) => pretorio([420, 740, 1.4], t, "dia") + sombrear(0.35) + clarao(880, 800, 460, 0.5) + chefe(2, 400, 1430, 2.7, t, { pose: "maos", fala: 1, olhar: [[0, 0.6], [1.4, 0.2]], cima: [[0, 0.3], [1.4, -0.4]] }) + calmo18(890, 1430, 2.5, t, { dir: -1, olhar: 0.2, cima: -0.4 })),
  J18(7, 32, "Era para que se cumprisse a palavra que Jesus tinha dito,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 780, 680, 0.85) + um(6, 60, 1215, 1.85, t, { cara: "sereno", olhar: 0.7 }) + um(3, 260, 1230, 1.9, t, { cara: "sereno", olhar: 0.7 }) + um(9, 840, 1230, 1.9, t, { dir: -1, cara: "sereno", olhar: 0.7 }) + um(2, 1040, 1215, 1.85, t, { dir: -1, cara: "sereno", olhar: 0.7 }) + J(540, 1235, 2.35, t, { pose: "acolhe1", fala: [[0, 0], [0.8, 1]], cara: "sereno", olhar: S(t * 1.6) * 0.4, cima: 0.2 })) + LEMBRANCA18;
  }, { tr: "luz" }),
  J18(7, 32, "indicando de que morte havia de morrer.", (t, d) => {
    const u = ease((t - 0.2) / 1.4), c = zum(t, d, 1, 1.06);
    return calvario(c, t, "ouro", { luz: [540, 700, 900], semCidade: 0 }) + cam(c, clarao(540, 660, 620, u) + raios(540, 660, 900, t, 26, 0.3 * u) + `<rect x="516" y="${n1(1010 - 560 * u)}" width="48" height="${n1(560 * u)}" rx="8" fill="#5a3826"/>` + (u > 0.6 ? `<rect x="${n1(540 - 200 * ease((u - 0.6) / 0.4))}" y="560" width="${n1(400 * ease((u - 0.6) / 0.4))}" height="44" rx="8" fill="#6b4530"/>` : "")) + LEMBRANCA18;
  }, { tr: "funde", som: [[0.4, "vento"]] }),

  JA18(8, 33, "Pilatos entrou de novo no pretório,", PIL18, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  JA18(8, 33, "chamou Jesus e lhe disse:", PIL18, { som: [[0.1, "passos"]] }),
  JA18(8, 33, "“Tu és o rei dos judeus?”", PIL18),
  J18(9, 34, "Jesus respondeu: “Dizes isso por ti mesmo,", (t, d) => sala([300, 720, 1.5], t) + clarao(420, 760, 820, 0.75) + pilatos(960, 1400, 2.3, t, { dir: -1, pose: "maos", olhar: 0.7 }) + calmo18(420, 1440, lerp(2.9, 3.02, ease(t / d)), t, { fala: [[0, 0], [0.8, 1]], olhar: 0.7 }), { tr: "funde" }),
  J18(9, 34, "ou foram outros que to disseram de mim?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return sala([560, 760, 1.2], t) + cam(c, clarao(280, 820, 560, 0.7) + calmo18(280, 1290, 2.45, t, { fala: [[0, 1], [d - 0.4, 0]], olhar: 0.7 }) + pilatos(780, 1290, 2.5, t, { dir: -1, pose: "queixo", cara: [[0, "serio"], [1, "surpresa"]], olhar: [[0, 0.7], [1.2, 0], [2, 0.6]] }));
  }),
  J18(10, 35, "Pilatos respondeu: “Por acaso sou eu judeu?", (t, d) => sala([640, 740, 1.5], t) + clarao(140, 780, 520, 0.4) + pilatos(540, 1460, lerp(3, 3.12, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"], [1.8, "acolhe1"]], fala: [[0, 0], [0.8, 1]], olhar: 0.7 }), { tr: "funde" }),
  J18(10, 35, "A tua nação e os chefes dos sacerdotes", (t, d) => {
    const c = chaves(t, [[0, 640, 790, 1.06], [d, 460, 790, 1.06]]);
    return pretorio(c, t, "dia") + sombrear(0.2) + cam(c, chefes18(t, 440, 1235, 2.05, () => ({ olhar: 0.5 })) + um(0, 700, 1240, 2, t, { dir: -1, pose: "maos", olhar: 0.5 }) + chora(1, 900, 1230, 1.95, t, { dir: -1 }) + um(6, 1110, 1235, 1.9, t, { dir: -1, cara: "triste", pose: "ora", olhar: 0.5 }) + um(3, 1310, 1230, 1.9, t, { dir: -1, pose: "maos" }));
  }, { tr: "funde" }),
  J18(10, 35, "te entregaram nas minhas mãos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala([540, 760, 1.2], t) + cam(c, clarao(300, 820, 560, 0.7) + calmo18(300, 1290, 2.45, t, { olhar: 0.5, cima: -0.2 }) + pilatos(790, 1290, 2.5, t, { dir: -1, pose: "mostra18", fala: 1, olhar: 0.6, cima: [[0, 0], [0.5, -0.5]] }));
  }, { tr: "funde" }),
  J18(10, 35, "Que fizeste?”", (t, d) => sala([660, 740, 1.55], t) + clarao(200, 760, 560, 0.45) + pilatos(560, 1480, lerp(3.2, 3.32, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.2, "acolhe1"]], fala: [[0, 1], [d - 0.3, 0]], cara: "surpresa", olhar: 0.6 })),

  JA18(11, 36, "Jesus respondeu: “O meu reino não é deste mundo.", PIL18, { usa: [PIL18, "Jesus respondeu: “O meu reino não é deste mundo.”"], tr: "funde", som: [[1.2, "coro"]] }),
  J18(12, 36, "Se o meu reino fosse deste mundo,", (t, d) => {
    const c = chaves(t, [[0, 500, 720, 1.1], [d, 580, 760, 1.02]]);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 640, 800, 0.7) + nuvens15(t, "#ffd9b0", 0.7), 0.2) + cam(c, monte(1010, 40, 1.2, "#b98a6a") + g(540, 1030, 1.8, cidade15("#d9b48a", "#b98f68")), 0.5) + cam(c, `<path d="M-1200 1130 Q540 1090 2300 1130 V2600 H-1200Z" fill="#a9785a"/>` + vezes(9, (i) => sold(i, -400 + i * 235, 1190 + (i % 2) * 22, 1.5, t, { pose: "cruzados", olhar: 0 })) + vezes(6, (i) => g(-280 + i * 330, 1150, 1, `<path d="M0 0 V-560" stroke="#6b4a2e" stroke-width="13"/><path d="M0 -556 Q60 ${n1(-576 + S(t * 3 + i) * 14)} 130 -546 V-446 Q60 ${n1(-426 + S(t * 3 + i) * 14)} 0 -456Z" fill="${i % 2 ? "#8f2f2a" : "#c9a04a"}"/>`)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  J18(12, 36, "certamente os meus servidores teriam lutado", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.07);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 560, 1200, 1) + raios(540, 560, 1700, t, 34, 0.45) + cam(c, [[-260, 940, 1], [10, 860, 1.05], [1070, 860, 1.05], [1340, 940, 1]].map(([x, y, s], i) => P("anjo", VISTA[0] ? x : 540 + (x - 540) * 0.7, y + 60, s, t, { k: i, voa: 1, dir: x < 540 ? 1 : -1, pose: "noPeito", cara: "sereno", olhar: 0.7 })).join("") + [[150, 1120, 1.55], [930, 1120, 1.55]].map(([x, y, s], i) => P("anjo", x, y, s, t, { k: i + 6, voa: 1, dir: i ? -1 : 1, pose: "ora", cara: "sereno", olhar: 0.7 })).join("") + clarao(540, 820, 520, 0.8) + calmo18(540, 1230, lerp(2.15, 2.3, u), t, { fala: 1, olhar: 0, cima: 0.3 }) + nuvem(120, 1260, 1.6, 0.95) + nuvem(960, 1270, 1.7, 0.95) + nuvem(540, 1310, 1.8, 0.95));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  J18(12, 36, "para que eu não fosse entregue aos judeus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sinedrio(c, t, "") + cam(c, chefe(0, 930, 1235, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(4, 1180, 1225, 1.95, t, { dir: -1, pose: "cruzados", olhar: 0.7 }) + chefe(3, 150, 1235, 2, t, { pose: "maos", olhar: 0.7, cara: "triste", cima: -0.4 }) + chefe(1, -110, 1225, 1.95, t, { pose: "peito", olhar: 0.7 }) + clarao(540, 840, 560, 0.85) + calmo18(540, 1240, 2.3, t, { olhar: 0, cima: -0.2 })) + LEMBRANCA18;
  }, { tr: "funde" }),
  J18(13, 36, "Mas agora o meu reino não é daqui.”", (t, d) => {
    const u = ease(t / d);
    return sala([300, 720, 1.5], t) + feixe(60, 100, 620, 1500, 90, 460, 0.3 + 0.25 * u) + clarao(480, 760, 860, 0.9) + sold(2, 950, 1380, 2.25, t, { dir: -1, cara: "surpresa", olhar: 0.7, pose: "maos" }) + calmo18(480, 1470, lerp(3, 3.15, u), t, { fala: [[0, 1], [d - 0.4, 0]], olhar: [[0, 0.5], [1.5, 0]], cima: [[0, 0], [1.3, 0.4]] });
  }, { tr: "funde" }),

  JA18(14, 37, "Pilatos lhe disse: “Então tu és rei?”", PIL18, { tr: "funde" }),
  JA18(15, 37, "Jesus respondeu: “Tu o dizes:", PIL18),
  JA18(15, 37, "eu sou rei.", PIL18, { som: [[0.2, "coro"]] }),
  JA18(16, 37, "Para isso nasci e para isso vim ao mundo:", PIL18, { tr: "luz" }),
  J18(16, 37, "para dar testemunho da verdade.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return colinas(c, t, "dia") + cam(c, clarao(540, 740, 700, 0.95) + raios(540, 740, 900, t, 26, 0.2) + um(4, 1230, 1205, 1.85, t, { dir: -1, cara: "feliz", olhar: 0.7 }) + um(2, 1010, 1220, 1.95, t, { dir: -1, cara: "feliz", olhar: 0.7, pose: "maos" }) + um(8, 800, 1240, 1.95, t, { dir: -1, cara: "feliz", olhar: 0.7, cima: 0.5 }) + um(7, 280, 1240, 1.95, t, { cara: "feliz", olhar: 0.7, cima: 0.5 }) + um(1, 70, 1220, 1.95, t, { cara: "feliz", olhar: 0.7, pose: "peito" }) + um(5, -150, 1205, 1.85, t, { cara: "feliz", olhar: 0.7 }) + J(540, 1200, 2.35, t, { pose: "acolhe1", fala: 1, cara: "feliz", olhar: S(t * 1.6) * 0.5 }));
  }, { tr: "funde" }),
  JA18(17, 37, "Todo aquele que é da verdade ouve a minha voz.”", PIL18),

  JA18(18, 38, "Pilatos lhe disse: “Que é a verdade?”", PIL18, { tr: "funde", pausa: 1.2 }),
  J18(19, 38, "Dito isso, saiu de novo ao encontro dos judeus", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / 1.6);
    return pretorio(c, t, "dia") + sombrear(0.15) + cam(c, sold(0, 80, 1062, 1.75, t, { pose: "cruzados" }) + sold(2, 1000, 1062, 1.75, t, { dir: -1, pose: "cruzados" }) + pilatos(540, lerp(1010, 1062, u), lerp(1.65, 1.95, u), t, { anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "maos", olhar: 0, cima: -0.3 }) + plateia(t, FILAS, { k: 2 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  J18(19, 38, "e lhes disse: “Eu não encontro nele crime algum.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return pretorio([540, 740, 1.3], t, "dia") + sombrear(0.1) + cam(c, clarao(800, 780, 520, 0.8) + calmo18(800, 1300, 2.5, t, { dir: -1, olhar: 0.2 }) + pilatos(310, 1300, 2.55, t, { pose: [[0, "maos"], [1.2, "nega"], [2.6, "maos"]], fala: [[0, 0], [0.7, 1]], olhar: [[0, -0.5], [1.2, 0.2]] }));
  }),
  J18(20, 39, "Mas é costume entre vós", (t, d) => pretorio([540, 720, 1.5], t, "dia") + sombrear(0.1) + pilatos(540, 1470, lerp(3, 3.1, ease(t / d)), t, { pose: [[0, "maos"], [0.3, "acolhe1"]], fala: 1, olhar: [[0, -0.5], [d, 0.5]], cima: -0.2 }), { tr: "funde" }),
  J18(20, 39, "que eu vos solte alguém pela Páscoa.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.7) / 0.9);
    return cela(c, t, "") + op(u, clarao(900, 640, 900, 0.7)) + cam(c, `<path d="M-900 1130 H2100" stroke="#000" stroke-opacity=".15" stroke-width="14"/>` + um(3, 400, 1235, 2.2, t, { pose: [[0, "maos"], [1, "olhaMao18"]], cara: [[0, "triste"], [1.2, "feliz"]], olhar: [[0, 0], [0.8, 0.7]], cima: [[0, -0.5], [0.8, 0.3]] }) + g(400, 1235, 1.6, `<path d="M-46 ${n1(-60 + 60 * u)} q46 26 92 0" stroke="#7d8390" stroke-width="13" fill="none" stroke-dasharray="16 9" opacity="${n1(1 - u)}"/>`) + sold(1, 830, 1225, 2.1, t, { dir: -1, pose: "estende", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.9, "porta"]] }),
  J18(20, 39, "Quereis, então, que vos solte o rei dos judeus?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio(c, t, "dia") + sombrear(0.1) + cam(c, clarao(560, 820, 460, 0.95) + calmo18(560, 1062, 2.05, t, { olhar: 0, cima: -0.2 }) + pilatos(200, 1062, 1.95, t, { pose: "estende", fala: 1, olhar: [[0, 0.7], [1.2, 0]], cima: -0.3 }) + sold(2, 860, 1062, 1.8, t, { dir: -1, pose: "cruzados" }) + plateia(t, [[1240, 1.75]], { k: 6 }));
  }, { tr: "funde" }),
  J18(21, 40, "Então todos gritaram de novo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio(c, t, "tempestade") + sombrear(0.3) + cam(c, [[3, -150, 1], [6, 60, 1], [5, 1030, -1], [4, 1240, -1]].map(([i, x, l], k) => um(i, x, 1210, 1.95, t, { dir: l, pose: k % 2 ? "grita" : "alto18", fala: 1, cara: "serio", olhar: 0.6 })).join("") + chefe(2, 280, 1240, 2.05, t, { pose: "alto18", fala: 1, olhar: 0.6 }) + um(0, 820, 1235, 2, t, { dir: -1, pose: "grita", fala: 1, olhar: 0.6 }) + chora(1, 550, 1255, 2.1, t, { pose: "maoNoRosto18", olhar: 0, cima: -0.7 }));
  }, { tr: "funde", som: [[0.2, "sombra"], [0.6, "batida"]] }),
  J18(21, 40, "“Não queremos que soltes este, mas Barrabás!”", (t, d) => {
    const c = chaves(t, [[0, 360, 780, 1.06], [d * 0.45, 420, 780, 1.06], [d * 0.7, 680, 780, 1.06], [d, 700, 780, 1.08]]);
    return pretorio(c, t, "tempestade") + sombrear(0.25) + cam(c, clarao(290, 840, 460, 0.85) + calmo18(290, 1062, 2.05, t, { olhar: 0, cima: [[0, 0], [1.4, -0.5]] }) + sold(1, 60, 1062, 1.75, t, { pose: "cruzados" }) + barrabas(830, 1062, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5 }) + sold(2, 1060, 1062, 1.75, t, { dir: -1, pose: "cruzados" }) + plateia(t, [[1240, 1.75]], { k: 8, bracos: 1 }));
  }, { som: [[0.2, "sombra"], [1.4, "sombra"]] }),
  J18(22, 40, "Ora, Barrabás era um ladrão.", (t, d) => pretorio([700, 740, 1.4], t, "tempestade") + sombrear(0.3) + barrabas(540, 1440, lerp(2.8, 2.92, ease(t / d)), t, { pose: "maos", cara: [[0, "surpresa"], [1.2, "triste"]], olhar: [[0, 0.6], [1.2, -0.7]], cima: [[0, 0], [1.2, -0.2]] }) + clarao(-20, 780, 620, 0.7), { tr: "funde" }),
];
POSES.mostra18 = (t) => ({ d: [44, -118 + S(t * 2) * 3], e: [-30, -112 + S(t * 2) * 3], frente: 1 });
POSES.olhaMao18 = (t) => ({ d: [44, -128 + S(t * 2) * 2], e: [-44, -124], frente: 1 });
POSES.alto18 = (t) => ({ d: [84, -262 + S(t * 5) * 8], e: [-60, -80] });
POSES.maoNoRosto18 = (t) => ({ d: [24, -200 + S(t * 3) * 2], e: [-24, -128], frente: 1 });
