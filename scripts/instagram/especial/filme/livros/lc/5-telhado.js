// inclui: 5-pecas.js
const DOENTE5 = { tunica: "#a9c3d6", manto: "#7f9cb5", faixa: "#54708a", pele: 0, cabelo: "#6b4a2a" };
const TURMA5 = [["homem", 1.05, { turbante: "#f1e2c0", faixa: "#54361d" }], ["homem2", 1, {}], ["homem", 0.86, { tunica: "#e08a4a", manto: "#c46a34", calvo: 1, cabelo: "#6b3a1c", pele: 0, faixa: "#7a3f1c" }], ["homem2", 1.02, { pele: 0, cabelo: "#b5632c", bagunca: 1, tunica: "#a88ccb", manto: "#6a5296", faixa: "#4a3a6b" }]];
const amigo5 = (i, x, y, s, t, o = {}) => P(TURMA5[i][0], x, y, s * TURMA5[i][1], t, { cara: "feliz", ...o, roupa: TURMA5[i][2], k: i * 2.3 + 1 });
const doente5 = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 3, cara: "riso", ...o, roupa: DOENTE5 });
const maca5 = (t, o = {}) => `<path d="M-310 8 H310" stroke="#6b4426" stroke-width="20" stroke-linecap="round"/><rect x="-236" y="-14" width="472" height="34" rx="15" fill="#d9a45c"/><path d="M-226 3 H226" stroke="#a8743a" stroke-width="5" stroke-dasharray="26 14"/>` + g(-66, -2, 0.98, deitado("homem", t, { roupa: DOENTE5, manta: "#c2543f", cara: "feliz", ...o }));
const rolinho5 = `<rect x="-120" y="-34" width="240" height="68" rx="34" fill="#d9a45c"/><path d="M-60 -34 V34 M50 -34 V34" stroke="#8a5a2e" stroke-width="9"/><circle cx="120" r="33" fill="#b9823f"/><circle cx="120" r="18" fill="#d9a45c"/>`;
const FURO5 = (w) => `M${540 - w} 120 l14 60 l-26 44 l40 34 l${n1(w * 0.3)} -14 l20 30 l${n1(w * 0.5)} -8 l${n1(w * 0.4)} 14 l30 -34 l${n1(w * 0.4)} 10 l34 -40 l-16 -52 l12 -44 V-600 H${540 - w}Z`;
// a sala da casa; o.furo abre o telhado, o.acima desenha quem olha lá de cima
const sala5 = (c, t, o = {}) => salaZ(c, t, "dia") + (o.furo ? cam(c, `<clipPath id="furo5"><path d="${FURO5(o.furo)}"/></clipPath><path d="${FURO5(o.furo)}" fill="#8fd3f5"/><g clip-path="url(#furo5)">${o.acima ?? ""}</g><path d="${FURO5(o.furo)}" fill="none" stroke="#a8472c" stroke-width="20" stroke-linejoin="round"/>` + feixe(540, 240, 540, 1230, o.furo * 0.8, o.furo * 1.7, 0.42)) + poeira(t, 14) : "");
const rua5 = (c, t) => vila(c, t, "dia");
const sentado5 = (x, y, s) => `<rect x="${x - 95 * s}" y="${y - 40 * s}" width="${190 * s}" height="${40 * s}" rx="12" fill="#8a5a34"/><rect x="${x - 110 * s}" y="${y - 58 * s}" width="${220 * s}" height="${24 * s}" rx="10" fill="#a87448"/>`;
const banco5 = (y) => `<rect x="-1000" y="${y - 20}" width="3100" height="34" rx="10" fill="#a87448"/><rect x="-1000" y="${y + 14}" width="3100" height="60" fill="#7d5230"/>`;
const duvida5 = (s = 1, cor = "#5a5f7a") => g(0, 0, s, `<path d="M-34 -52 Q-34 -92 4 -92 Q42 -92 42 -54 Q42 -28 14 -14 Q4 -8 4 14" stroke="${cor}" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="4" cy="46" r="13" fill="${cor}"/>`);
const balanca5 = (a, e, d) => { const q = (l) => { const x = l * 300 * C(a), y = -520 + l * 300 * S(a); return `<path d="M${n1(x)} ${n1(y)} L${n1(x - 110)} ${n1(y + 210)} M${n1(x)} ${n1(y)} L${n1(x + 110)} ${n1(y + 210)}" stroke="#c98f2e" stroke-width="8"/>${g(x, y + 196, 1, l < 0 ? e : d)}<path d="M${n1(x - 134)} ${n1(y + 204)} H${n1(x + 134)} Q${n1(x + 100)} ${n1(y + 270)} ${n1(x)} ${n1(y + 272)} Q${n1(x - 100)} ${n1(y + 270)} ${n1(x - 134)} ${n1(y + 204)}Z" fill="${OURO}" stroke="#c98f2e" stroke-width="7"/>`; }; return `<ellipse rx="190" ry="20" fill="#000" opacity=".2"/><path d="M-130 0 H130 L70 -46 H-70Z" fill="#c98f2e"/><path d="M0 -20 V-540" stroke="${OURO}" stroke-width="26" stroke-linecap="round"/><path d="M${n1(-300 * C(a))} ${n1(-520 - 300 * S(a))} L${n1(300 * C(a))} ${n1(-520 + 300 * S(a))}" stroke="#e0a83e" stroke-width="22" stroke-linecap="round"/><circle cy="-536" r="28" fill="${OURO}" stroke="#c98f2e" stroke-width="7"/>` + q(-1) + q(1); };
const peso5 = (t, u) => vezes(9, (i) => { const v = cl(u * 1.6 - i * 0.07); return `<circle cx="${n1(S(i * 2.1) * 90 + S(t * 2 + i) * 16 * v)}" cy="${n1(-30 - (i % 3) * 34 - 430 * v)}" r="${n1((46 + (i % 3) * 12) * (1 - 0.7 * v))}" fill="#4a4a66" opacity="${(0.8 * (1 - v)).toFixed(2)}"/>`; });

const planos = [
  L5("a", 17, "Certo dia, Jesus estava sentado, ensinando.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return sala5(c, t) + cam(c, sentado5(540, 1240, 1.6) + J(540, 1200, 2.3, t, { ajoelha: 1, pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2.2) * 0.6 }) + quem("menina", 215, 1265, 2.2, t, { ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }) + quem("rapaz", 870, 1265, 2.2, t, { dir: -1, ajoelha: 1, pose: "queixo", cara: "riso", olhar: 0.7, cima: 0.5 }) + quem("mara", -200, 1240, 2, t, { pose: "peito", cara: "feliz", olhar: 0.6 }) + quem("dan", 1290, 1240, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", musica: "sereno", som: [[0.4, "coro"]] }),
  L5("b", 17, "Também estavam sentados ali", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sala5([360, 760, 1.15], t) + cam(c, quem("dan", 230, 1240, 2.2, t, { ajoelha: 1, pose: "maos", cara: "feliz", olhar: [[0, -0.4], [0.8, 0.8]] }) + quem("idosa", 540, 1240, 2.15, t, { ajoelha: 1, pose: "peito", cara: "feliz", olhar: [[0, -0.4], [0.8, 0.8]] }) + quem("rapaz", 830, 1255, 2.3, t, { ajoelha: 1, pose: "ombrinhos", cara: "surpresa", olhar: 0.8 }) + quem("rute", -90, 1240, 2.1, t, { ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.7 }) + doutores(t, [[3, 1210], [0, 1450]], 1230, 2.1, { ajoelha: 1, pose: "maos", olhar: 0.3 }));
  }, { tr: "desliza", som: [[0.3, "passos"]] }),
  L5("b", 17, "alguns fariseus e doutores da lei,", (t, d) => {
    const c = vai(t, d, 510, 570, 1.02);
    return sala5(c, t) + cam(c, doutores(t, [[0, 230], [2, 540], [1, 850], [3, -110], [4, 1190], [0, 1500], [2, -420]], 1215, 2.15, (i) => ({ ajoelha: 1, pose: ["queixo", "peito", "maos"][i % 3], olhar: S(t * 1.6 + i) * 0.6 })) + g(540, 1085, 0.62, rolo(t + 3, 1, 0.75)) + banco5(1245));
  }, { tr: "desliza", som: [[0.4, "papel"]] }),
  L5("b", 17, "vindos de todas as aldeias da Galileia,", (t, d) => {
    const u = 170 * t / d, c = [540, 780, 1.03];
    return colinas(c, t, "dia") + cam(c, trilha5 + doutores(t, [[2, 300 + u], [1, 30 + u], [4, -260 + u]], 1240, 2.05, { anda: "anda", pose: "bastaoL", mao: `<path d="M0 -60 V112" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>` }) + g(610 + u, 1245, 1.6, jumento(t, 1)) + g(605 + u, 1105, 0.75, saco(1))) + nomeL("Galileia", 540, 390, 140, t, 0.4);
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  L5("b", 17, "da Judeia e de Jerusalém.", (t, d) => {
    const u = 150 * t / d, c = [540, 780, lerp(1.02, 1.07, t / d)];
    return porta(c, t, "ouro") + cam(c, doutores(t, [[0, 850 - u], [3, 540 - u], [1, 1290 - u]], 1240, 2.05, { dir: -1, anda: "anda", pose: "leva7", mao: `<rect x="-60" y="-20" width="110" height="38" rx="19" fill="#f3e2b8"/><path d="M-20 -20 V18" stroke="#b5454a" stroke-width="8"/>` })) + nomeL("Judeia", 540, 330, 118, t, 0.1) + nomeL("Jerusalém", 540, 460, 118, t, 0.4);
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "estouro"]] }),
  L5("c", 17, "E o poder do Senhor agia para curar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), v = (i) => (t * 0.45 + i / 4) % 1;
    return sala5(c, t) + cam(c, clarao(540, 820, 700, 0.9) + vezes(4, (i) => `<circle cx="540" cy="820" r="${n1(120 + 760 * v(i))}" fill="none" stroke="#fff3c0" stroke-width="${n1(20 * (1 - v(i)))}" opacity="${(0.7 * (1 - v(i))).toFixed(2)}"/>`) + J(540, 1240, 2.35, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.5 }) + quem("idosa", 190, 1245, 2.05, t, { tomba: 14 * (1 - ease((t - 0.4) / 0.7)), pose: [[0, "maos"], [0.8, "abre5"]], cara: [[0, "feliz"], [0.7, "riso"]], olhar: 0.7 }) + g(lerp(70, -20, ease((t - 0.8) / 0.6)), 1180, 1.2, `<path d="M0 60 V-150" stroke="#7d5230" stroke-width="14" stroke-linecap="round"/>`, -80 * ease((t - 0.8) / 0.6)) + quem("menino2", 890, 1262, 2.3, t, { dir: -1, pose: [[0, "cobre"], [0.8, "maos"]], cara: [[0, "feliz"], [0.8, "riso"]], olhar: 0.7, cima: 0.5 }));
  }, { tr: "luz", som: [[0.2, "coro"], [1, "risada"]] }),
  L5("a", 18, "Então chegaram uns homens que traziam", (t, d) => {
    const u = 60 * t / d, b = -Math.abs(S(t * 8.5)) * 9, c = [540, 780, 1.03];
    return rua5([620, 740, 1.1], t) + cam(c, amigo5(1, 430 + u, 1180, 2, t, { anda: "anda", cara: "riso", olhar: 0.5 }) + amigo5(3, 655 + u, 1180, 2, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + g(510 + u, 1080 + b, 1.12, maca5(t, { olhar: 0.3 })) + amigo5(0, 160 + u, 1255, 1.95, t, { anda: "anda", pose: "leva7", cara: "feliz", olhar: 0.6 }) + amigo5(2, 875 + u, 1255, 2.05, t, { anda: "anda", pose: "leva7", cara: "riso", olhar: 0.6 }));
  }, { tr: "desliza", musica: "caminho", som: [[0, "passos"], [0.5, "passos"], [1, "passos"]] }),
  L5("a", 18, "um paralítico numa cama.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), b = S(t * 5) * 6;
    return rua5([460, 740, 1.3], t) + cam(c, amigo5(3, 850, 1240, 2.5, t, { dir: -1, pose: "leva7", cara: "feliz", olhar: 0.6, cima: -0.4 }) + g(600, 1130 + b, 2, maca5(t, { cara: "feliz", olhar: S(t * 2) * 0.4 })));
  }, { som: [[0.3, "passos"]] }),
  L5("b", 18, "Eles queriam levá-lo para dentro da casa", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), j = (k) => 50 * Math.max(0, S(t * 5 + k));
    return salaZ(c, t, "dia") + cam(c, `<clipPath id="jan5"><path d="M341 760 V500 Q540 341 739 500 V760Z"/></clipPath><g clip-path="url(#jan5)">${amigo5(0, 432, 960 - j(0), 1.42, t, { cara: "surpresa", olhar: 0.3, cima: -0.4 })}${amigo5(3, 650, 960 - j(1.8), 1.46, t, { cara: "feliz", olhar: -0.3, cima: -0.4 })}</g><path d="M300 768 H780" stroke="#8a5230" stroke-width="28" stroke-linecap="round"/>` + quem("mulher2", 190, 1330, 2.1, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + quem("idoso", 890, 1330, 2.1, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7 }) + quem("menino", 540, 1345, 2.4, t, { pose: "aponta7", cara: "surpresa", olhar: 0.2, cima: 0.8 }) + quem("noe", -150, 1320, 2, t, { pose: "maos", olhar: 0.7 }) + quem("rute", 1240, 1320, 2, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "batida"], [0.9, "batida"]] }),
  L5("b", 18, "e colocá-lo diante de Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return rua5([600, 740, 1.2], t) + cam(c, amigo5(0, 860, 1250, 2.35, t, { dir: -1, ajoelha: 1, pose: "apontaAlto5", fala: 1, cara: "riso", olhar: 0.6 }) + g(400, 1190, 1.25, maca5(t, { cara: "riso", olhar: 0.3 }))) + quadro(430, 590, pop(t, 0.35, 0.5), "q518", ret("#efb873") + clarao(0, 0, 330, 0.7) + J(-110, 250, 1.35, t, { pose: "estende", cara: "riso", olhar: 0.6 }) + doente5(130, 250, 1.3, t, { dir: -1, pose: "maos", olhar: 0.6 }), 1);
  }, { tr: "desliza", som: [[0.4, "estouro"]] }),
  L5("a", 19, "Como não encontravam por onde entrar,", (t, d) => {
    const c = vai(t, d, 500, 570, 1.04);
    return rua5([700, 740, 1.15], t) + cam(c, amigo5(1, 230, 1240, 2.2, t, { pose: "coca", cara: "surpresa", olhar: 0.5 }) + amigo5(2, 540, 1250, 2.3, t, { pose: "ombros", cara: "surpresa", olhar: S(t * 3) * 0.7 }) + amigo5(3, 850, 1240, 2.2, t, { dir: -1, pose: [[0, "queixo"], [1.3, "apontaAlto"]], cara: [[0, "feliz"], [1.3, "riso"]], olhar: 0.4, cima: [[0, 0], [1.4, 0.8]] }) + g(-260, 1230, 1.05, maca5(t, { cara: "feliz" })) + g(1290, 1240, 1.4, galinha(t, 1)));
  }, { tr: "funde", som: [[0.9, "estouro"]] }),
  L5("a", 19, "por causa da multidão,", (t, d) => {
    const c = zum(t, d, 1, 1.08), h = (n, x, y, s, k, o = {}) => quem(n, x + S(t * 4 + k) * 6, y, s, t, { cara: "feliz", olhar: S(t * 2 + k) * 0.7, k, ...o });
    return cam(c, ceu("dia"), 0.08) + cam(c, `<rect x="-1200" y="300" width="3500" height="860" fill="#ecd2a4"/>${vezes(20, (i) => `<rect x="${-900 + (i % 10) * 290 + Math.floor(i / 10) * 130}" y="${360 + Math.floor(i / 10) * 130}" width="150" height="56" rx="12" fill="#000" opacity=".05"/>`)}<rect x="-1200" y="270" width="3500" height="44" fill="#b5532f"/>${vezes(26, (i) => g(-1180 + i * 135, 292, 1.6, telha5(1, i % 2 ? "#d17048" : "#c9663f")))}<path d="M250 1160 V700 Q540 440 830 700 V1160Z" fill="#5c3b22"/><clipPath id="pt5"><path d="M250 1160 V700 Q540 440 830 700 V1160Z"/></clipPath><g clip-path="url(#pt5)">${h("eli", 415, 1080, 1.75, 0)}${h("noe", 665, 1080, 1.75, 2)}</g><path d="M250 1160 V700 Q540 440 830 700 V1160" fill="none" stroke="#8a5230" stroke-width="24"/>` + h("rute", 290, 1240, 1.8, 3) + h("dan", 790, 1240, 1.8, 4, { dir: -1 }) + quem("menino2", 540, 1262, 2.1, t, { pose: "ombrinhos", cara: "riso", cima: 0.3 }) + [-190, 1270].map((x, i) => `<path d="M${x - 130} 900 V640 Q${x} 520 ${x + 130} 640 V900Z" fill="#5c3b22"/><clipPath id="jj${i}"><path d="M${x - 130} 900 V640 Q${x} 520 ${x + 130} 640 V900Z"/></clipPath><g clip-path="url(#jj${i})">${h(i ? "mulher2" : "idoso", x, 1070, 1.7, 5 + i)}</g><path d="M${x - 150} 906 H${x + 150}" stroke="#8a5230" stroke-width="26" stroke-linecap="round"/>`).join("")) + cam(c, `<path d="M-1200 1150 H190 V1180 H-1200Z M890 1150 H2300 V1180 H890Z" fill="#d8b987"/>`);
  }, { som: [[0.3, "risada"]] }),
  L5("a", 19, "subiram ao telhado", (t, d) => {
    const u = t / d, c = [540, 780, 1.02], X = lerp(-60, 60, u), Y = -X * 0.42;
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(60 + t * 14, 330, 1) + nuvem(-300, 420, 0.8), 0.2) + cam(c, `<rect x="820" y="560" width="1500" height="700" fill="#ecd2a4"/><rect x="800" y="520" width="1500" height="46" fill="#b5532f"/>${vezes(11, (i) => g(870 + i * 135, 544, 1.6, telha5()))}${vezes(12, (i) => `<rect x="${-560 + i * 120}" y="${1210 - i * 50}" width="2400" height="60" fill="${i % 2 ? "#dcbf8c" : "#e8cfa0"}"/><path d="M${-560 + i * 120} ${1210 - i * 50} h1500" stroke="#c4a270" stroke-width="7"/>`)}<path d="M-1200 1255 H2300 V2600 H-1200Z" fill="#dcb98a"/>`) + cam(c, g(X, Y, 1, amigo5(1, 330, 940, 1.75, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + g(530, 800, 1.05, maca5(t, { cara: "surpresa", olhar: 0.3 }), -22) + amigo5(0, 760, 765, 1.75, t, { anda: "anda", dir: 1, pose: "leva7", cara: "riso", olhar: -0.5 }) + amigo5(3, 180, 1060, 1.9, t, { anda: "anda", pose: "leva7", cara: "riso", olhar: 0.6, cima: 0.4 })));
  }, { tr: "desliza", larga: [540, 680, 0.88], som: [[0.1, "passos"], [0.6, "passos"], [1, "passos"]] }),
  L5("a", 19, "e, por entre as telhas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), k = lerp(120, 250, ease(t / 1));
    return telhado5(c, t, { furo: k }) + cam(c, feixe(540, 1140, 540, 300, k * 0.8, k * 1.4, 0.3) + amigo5(3, 215, 1140, 2.1, t, { ajoelha: 1, pose: "leva7", cara: "riso", olhar: 0.6, cima: -0.4, mao: g(20, -10, 1.1, telha5()) }) + amigo5(2, 860, 1140, 2.3, t, { dir: -1, ajoelha: 1, pose: "carrega", cara: "feliz", olhar: 0.6, cima: -0.4 }) + g(905, 1010, 1.2, vezes(3, (i) => g(0, -i * 24, 1, telha5()))) + g(-190, 1130, 1.4, vezes(4, (i) => g(0, -i * 24, 1, telha5()))) + salta5(540, 1100, 0, 0, t, 9, 1));
  }, { som: [[0.2, "batida"], [0.7, "batida"]] }),
  L5("a", 19, "desceram o paralítico com a cama", (t, d) => {
    const u = ease(t / d), s = lerp(0.72, 1.15, u), r = S(t * 2.4) * 4, L = [[250, 420], [830, 420], [300, 1080], [780, 1080]];
    return ret("#8a5a3a") + vezes(9, (i) => `<rect x="-1500" y="${-60 + i * 170}" width="4100" height="46" fill="#6b4426"/>`) + `<path d="M170 250 L420 210 L640 240 L900 220 L960 520 L930 820 L970 1080 L700 1130 L420 1110 L150 1140 L120 840 L160 540Z" fill="#8fd3f5" stroke="#a8472c" stroke-width="26" stroke-linejoin="round"/>` + nuvem(330 + t * 12, 640, 0.9) + clarao(540, 660, 620, 0.8)
      + amigo5(0, 300, 640, 1.65, t, { pose: "leva7", cara: "feliz", olhar: 0.4, cima: -0.7 }) + amigo5(1, 790, 640, 1.7, t, { dir: -1, pose: "leva7", cara: "feliz", olhar: 0.4, cima: -0.7 }) + L.map(([x, y], i) => `<path d="M${x + (x < 540 ? 70 : -70)} ${i < 2 ? 560 : y - 40} L${n1(540 + (x < 540 ? -1 : 1) * 200 * s)} ${n1(760 + (i < 2 ? -1 : 1) * 110 * s)}" stroke="#f1dcb0" stroke-width="12"/>`).join("")
      + g(540, 760, s, `<rect x="-210" y="-130" width="420" height="260" rx="22" fill="#d9a45c"/>${vezes(9, (i) => `<path d="M${-184 + i * 46} -120 V120" stroke="#b9823f" stroke-width="10"/>`)}${vezes(5, (i) => `<path d="M-204 ${-92 + i * 46} H204" stroke="#c9924a" stroke-width="10"/>`)}<path d="M-240 -120 V120 M240 -120 V120" stroke="#6b4426" stroke-width="24" stroke-linecap="round"/><path d="M-90 -128 q-14 -40 24 -44 q36 0 26 42Z" fill="${PELE[0]}"/>`, r);
  }, { tr: "funde", larga: [540, 660, 0.88], som: [[0.2, "batida"], [0.7, "vento"]] }),
  L5("a", 19, "no meio da casa, diante de Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), y = lerp(760, 1160, ease(t / (d * 0.75))), b = S(t * 3) * 3 * (1 - ease(t / d));
    return sala5(c, t, { furo: 190 }) + cam(c, quem("menino2", 165, 1262, 2, t, { pose: "ombros", cara: "surpresa", olhar: 0.6, cima: 0.6 }) + `<path d="M470 230 L${n1(270)} ${n1(y - 10)} M640 230 L${n1(850)} ${n1(y - 10)}" stroke="#f1dcb0" stroke-width="11"/>` + g(530, y, 0.9, maca5(t, { cara: "surpresa", olhar: 0.4 }), b) + J(850, 1250, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: [[0, 0.7], [d * 0.7, -0.4]] }) + quem("eli", -190, 1240, 2.1, t, { pose: "ombros", cara: "surpresa", olhar: 0.7, cima: 0.5 }) + doutores(t, [[1, 1290]], 1240, 2.1, { pose: "queixo", cara: "surpresa" }));
  }, { tr: "sobe", som: [[0.3, "vento"], [1.4, "batida"]] }),
  L5("a", 20, "Vendo a fé que eles tinham,", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return cam(c, `<rect x="-1200" y="-600" width="3600" height="2200" fill="#b5532f"/>`) + sala5(c, t) + cam(c, `<clipPath id="fr20"><path d="M170 150 L900 130 L950 330 L880 520 L560 550 L230 530 L140 340Z"/></clipPath><path d="M170 150 L900 130 L950 330 L880 520 L560 550 L230 530 L140 340Z" fill="#8fd3f5"/><g clip-path="url(#fr20)">${clarao(540, 260, 460, 0.9)}${[0, 1, 2, 3].map((i) => amigo5([0, 2, 1, 3][i], 255 + i * 190, 656 + (i % 2) * 16, 1.35, t, { pose: "peito", cara: "riso", olhar: (1.5 - i) * 0.4, cima: -0.7 })).join("")}</g><path d="M170 150 L900 130 L950 330 L880 520 L560 550 L230 530 L140 340Z" fill="none" stroke="#a8472c" stroke-width="24" stroke-linejoin="round"/>` + feixe(540, 540, 540, 1240, 260, 420, 0.45) + J(540, 1310, 2.35, t, { pose: "peito", cara: "riso", olhar: S(t * 2) * 0.4, cima: 1 }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "coro"]] }),
  L5("b", 20, "Jesus disse: “Homem,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return sala5([460, 760, 1.15], t) + cam(c, clarao(520, 860, 560, 0.7) + g(400, 1190, 1.5, maca5(t, { cara: "feliz", olhar: 0.2 })) + J(800, 1290, 2.6, t, { dir: -1, ajoelha: 1, pose: [[0, "maos"], [0.4, "toma"]], fala: [[0, 0], [0.7, 1]], cara: "riso", olhar: 0.7, cima: -0.5 }));
  }, { som: [[0.4, "coro"]] }),
  L5("b", 20, "os teus pecados te são perdoados.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = cl((t - 0.2) / (d * 0.8));
    return sala5([460, 760, 1.2], t) + multiplica("#6a6488", 0.5 * (1 - u)) + cam(c, clarao(540, 800, 260 + 620 * ease(u), 0.95) + raios(540, 800, 900 * ease(u), t, 24, 0.45) + doente5(540, 1420, 3, t, { ajoelha: 1, pose: "noPeito5", cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.1, cima: 0.5 }) + g(540, 1010, 1.7, peso5(t, u)) + (u > 0.35 ? vezes(4, (i) => g(330 + i * 140, 620 - 330 * (u - 0.35) - (i % 2) * 60, 0.75, ave(t, "#fff", i))) : ""));
  }, { tr: "funde", som: [[0.2, "coro"], [1, "passaros"]] }),
  L5("a", 21, "Então os escribas e os fariseus começaram a pensar:", (t, d) => {
    const c = vai(t, d, 510, 570, 1.02);
    return sala5([700, 760, 1.15], t) + cam(c, doutores(t, [[1, 230], [0, 540], [4, 850], [2, -120], [3, 1200]], 1230, 2.15, (i) => ({ ajoelha: 1, pose: ["queixo", "peito", "queixo"][i % 3], cara: ["surpresa", "feliz", "triste"][i % 3], olhar: S(t * 2 + i) * 0.7 })) + banco5(1262));
  }, { tr: "desliza", som: [[0.3, "sombra"]] }),
  L5("b", 21, "“Quem é este homem, que diz blasfêmias?", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), b = pop(t, 0.3, 0.45);
    return sala5([820, 760, 1.25], t) + cam(c, doutores(t, [[0, 380]], 1290, 2.75, { pose: "queixo", cara: "surpresa", olhar: 0.6, cima: 0.3 })) + balao(800, 480, 1.05 * b, g(0, 50, 0.72, J(0, 60, 1, t, { pose: "peito", cara: "feliz" })) + g(96, -92, 0.55, duvida5(1, "#b5432f")));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "estouro"]] }),
  L5("b", 21, "Quem pode perdoar pecados,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), b = pop(t, 0.2, 0.45);
    return sala5([300, 760, 1.25], t) + cam(c, doutores(t, [[1, 720]], 1290, 2.75, { pose: "coca", cara: "surpresa", olhar: 0.6, cima: 0.3 })) + g(280, 470, [-1.05 * b, 1.05 * b], balao(0, 0, 1, g(0, -30, 1.05, `<path d="M0 32 C-62 -10 -40 -58 0 -28 C40 -58 62 -10 0 32Z" fill="#6a6f8a"/><path d="M0 -26 l-10 18 l16 12 l-8 20" stroke="#fff" stroke-width="6" fill="none"/>`)));
  }, { tr: "desliza", som: [[0.3, "estouro"]] }),
  L5("b", 21, "a não ser só Deus?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cam(c, ceu("ouro"), 0.08) + ceuDoPai(t, 1) + cam(c, nuvens6(t, 1120, 9) + doutores(t, [[2, 540]], 1260, 2.6, { pose: "ora", cara: "surpresa", olhar: 0, cima: 1 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L5("a", 22, "Mas Jesus conhecia os pensamentos deles e lhes disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.11), b = (x, y, k) => { const u = (t * 0.32 + k) % 1; return op(S(PI * u) * 0.9, balao(x - 90 * u, y - 60 * u, 0.62, duvida5(0.9))); };
    return sala5([540, 760, 1.25], t) + clarao(540, 700, 760, 0.6) + b(200, 460, 0.2) + b(1000, 420, 0.55) + b(-220, 600, 0.8) + b(1340, 640, 0.1) + cam(c, J(540, 1360, 3.1, t, { pose: "peito", cara: "feliz", olhar: [[0, -0.7], [d * 0.6, 0.7]] }));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  L5("a", 22, "“O que estais pensando", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala5(c, t) + cam(c, clarao(330, 800, 460, 0.55) + J(300, 1250, 2.4, t, { pose: "fala7", fala: 1, cara: "feliz", olhar: 0.7 }) + doutores(t, [[0, 800], [3, 1140]], 1235, 2.2, { pose: "maos", cara: "surpresa" }) + doutores(t, [[2, -110]], 1235, 2.1, { pose: "peito", cara: "surpresa" }));
  }, {}),
  L5("b", 22, "em vossos corações?", (t, d) => {
    const c = vai(t, d, 515, 565, 1.03), cor = (x, i) => g(x, 1000, 0.95 + 0.06 * S(t * 6 + i), `<path d="M0 32 C-62 -10 -40 -58 0 -28 C40 -58 62 -10 0 32Z" fill="#6a6f8a" stroke="#fff" stroke-width="7"/><path d="M-22 -14 q12 -14 22 0 t22 0" stroke="#fff" stroke-width="5" fill="none"/>`);
    return sala5([640, 760, 1.2], t) + cam(c, doutores(t, [[0, 232], [1, 540], [2, 848], [3, -120], [4, 1200]], 1240, 2.15, { pose: "noPeito5", cara: "triste", cima: -0.5 }) + [232, 540, 848].map((x, i) => cor(x + 40, i)).join(""));
  }, { tr: "desliza", som: [[0.3, "sombra"], [0.9, "sombra"]] }),
  L5("a", 23, "O que é mais fácil:", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return ret("#2f4a6a") + clarao(540, 640, 900, 0.5) + cam(c, g(540, 1190, 1.15, balanca5(S(t * 3.4) * 0.14, "", "")));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  L5("a", 23, "dizer ‘Os teus pecados te são perdoados’,", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = sai((t - 0.25) / 0.4);
    return ret("#2f4a6a") + clarao(300, 720, 620, 0.7 * u) + cam(c, g(540, 1190, 1.15, balanca5(-0.17 * u + S(t * 5) * 0.03, g(0, -40 - 260 * (1 - u), 1.5 * u, coracao(0, 0, 1, t)), "")));
  }, { som: [[0.3, "batida"], [0.5, "coro"]] }),
  L5("a", 23, "ou dizer ‘Levanta-te e anda’?", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = sai((t - 0.25) / 0.4), a = lerp(-0.17, 0, u) + S(t * 5) * 0.03;
    return ret("#2f4a6a") + clarao(780, 720, 620, 0.7 * u) + cam(c, g(540, 1190, 1.15, balanca5(a, g(0, -40, 1.5, coracao(0, 0, 1, t)), g(0, 6 - 260 * (1 - u), 0.92, op(u, doente5(0, 0, 0.95, t, { anda: t > 0.8 ? "anda" : 0, pose: "alegria" }))))));
  }, { som: [[0.3, "batida"], [0.9, "passos"]] }),
  L5("a", 24, "Pois, para que saibais que o Filho do Homem", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return sala5(c, t, { furo: 190 }) + cam(c, clarao(540, 760, 760, 0.8) + J(540, 1245, 2.6, t, { pose: [[0, "peito"], [1, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, -0.6], [1.2, 0.5]] }) + doutores(t, [[0, -60], [3, 1150], [1, -340], [4, 1430]], 1235, 2, { pose: "maos", cara: "surpresa" }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "coro"]] }),
  L5("a", 24, "tem poder na terra para perdoar pecados”,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = sai((t - 0.3) / 0.6);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 520, 1000, 0.9) + raios(540, 520, 1200, t, 26, 0.3) + cam(c, J(540, 890, 2.05, t, { pose: "bencao", cara: "riso", olhar: 0.1, cima: -0.3 }) + nuvens6(t, 830, 9)) + feixe(540, 780, 540, 1250, 60, 520, 0.5) + cam(c, op(u, `<path d="M-1200 1220 Q540 1170 2300 1220 V2600 H-1200Z" fill="#c9a062"/>` + P("padre", 360, 1262, 1.7, t, { ajoelha: 1, pose: "bencao", cara: "feliz", olhar: 0.7, roupa: { estola: "#7a3f96" } }) + quem("dan", 740, 1262, 1.7, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.3 })));
  }, { tr: "luz", larga: [540, 800, 0.84], som: [[0.2, "coro"]] }),
  L5("b", 24, "disse então ao paralítico:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sala5(c, t, { furo: 190 }) + cam(c, g(690, 1170, 1.2, vira(maca5(t, { cara: "surpresa", olhar: 0.3 }))) + J(240, 1250, 2.4, t, { pose: [[0, "maos"], [0.3, "fala7"]], cara: "riso", fala: [[0, 0], [0.4, 1]], olhar: 0.7, cima: -0.5 }) + doutores(t, [[2, 1290]], 1240, 2.1, { pose: "queixo", cara: "surpresa" }));
  }, { tr: "funde" }),
  L5("c", 24, "“Eu te digo:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return sala5([540, 760, 1.25], t) + clarao(540, 680, 860, 0.85) + raios(540, 680, 1000, t, 26, 0.35) + cam(c, J(540, 1400, 3.2, t, { pose: [[0, "peito"], [0.7, "eleva5"]], fala: 1, cara: "riso", olhar: 0.3, cima: -0.3 }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  L5("c", 24, "levanta-te, toma a tua cama", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sala5(c, t) + cam(c, clarao(560, 1050, 480, 0.6) + J(210, 1250, 2.3, t, { pose: "aponta7", fala: 1, cara: "riso", olhar: 0.7, cima: -0.6 }) + g(690, 1185, 1.2, vira(maca5(t, { cara: "surpresa", olhar: -0.2 }))));
  }, { tr: "desliza", som: [[0.4, "estouro"]] }),
  L5("c", 24, "e vai para casa.”", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return vila([700, 760, 1.2], t, "ouro") + cam(c, `<path d="M250 1190 V480 H830 V1190Z" fill="#f1dcb8"/><rect x="225" y="446" width="630" height="44" rx="10" fill="#a57b52"/><path d="M370 1190 V800 Q540 630 710 800 V1190Z" fill="#ffdc96"/><path d="M370 1190 V800 Q540 630 710 800 V1190" fill="none" stroke="#a5703f" stroke-width="22"/>` + clarao(540, 960, 380, 0.8) + quem("mulher", 470, 1230, 1.85, t, { pose: "olhos5", cara: "feliz", olhar: S(t * 2) * 0.7, roupa: { tunica: "#cfe0c4", manto: "#4f8a8a", veu: "#e9c46a" } }) + quem("menina", 660, 1250, 1.9, t, { pose: "peito", cara: "feliz", olhar: -0.4 }) + g(880, 1245, 1.2, ovelha(t)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L5("a", 25, "Na mesma hora ele se levantou diante de todos,", (t, d) => {
    const c = chaves(t, [[0, 560, 860, 1.12], [d, 540, 780, 1.02]]), u = ease((t - 0.25) / 0.9);
    return sala5(c, t, { furo: 190 }) + cam(c, clarao(600, 850, 620, 0.9) + raios(600, 850, 800, t, 24, 0.35) + `<rect x="400" y="1218" width="420" height="30" rx="14" fill="#d9a45c"/>` + doente5(620, 1240, 2.35, t, { ajoelha: [[0, 1], [0.3, 1], [1.1, 0]], pose: [[0, "maos"], [0.4, "ombros"], [1.7, "alegria"]], cara: [[0, "surpresa"], [1.1, "riso"]], tomba: S(t * 7) * 6 * (1 - u), cima: -0.4 }) + J(270, 1250, 2.35, t, { pose: "leva7", cara: "riso", olhar: 0.7 }) + doutores(t, [[0, 1160], [1, 1410]], 1240, 2.05, { pose: "ombros", cara: "surpresa" }) + quem("eli", -160, 1240, 2, t, { pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "passos"], [1.1, "coro"], [1.7, "risada"]] }),
  L5("a", 25, "tomou a cama em que estava deitado", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.4) / 0.6), y = lerp(1180, 760, u);
    return sala5([420, 760, 1.15], t) + cam(c, clarao(540, 860, 620, 0.6) + quem("menino", 200, 1262, 2.3, t, { pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.6 }) + quem("mara", 880, 1240, 2.1, t, { dir: -1, pose: "cobre5", cara: "surpresa", olhar: 0.7 }) + doente5(540, 1245, 2.4, t, { pose: [[0, "carrega"], [0.5, "ergue"]], cara: "riso", olhar: 0.2 }) + g(540, y - 296 * u, 1.35, rolinho5, S(t * 5) * 3));
  }, { som: [[0.4, "batida"], [1, "risada"]] }),
  L5("a", 25, "e foi para casa,", (t, d) => {
    const u = 210 * t / d, c = [540, 780, 1.03];
    return vila(c, t, "ouro") + cam(c, `<rect x="830" y="560" width="700" height="600" fill="#f1dcb8"/><rect x="806" y="526" width="740" height="44" rx="10" fill="#a57b52"/><path d="M900 1160 V820 Q1010 710 1120 820 V1160Z" fill="#ffdc96"/>` + quem("menina", 880 - u * 0.75, 1258, 2.05, t, { dir: -1, anda: "corre", pose: "alegria", cara: "riso", olhar: 0.6 }) + doente5(190 + u * 0.8, 1250, 2.25, t, { anda: "corre", pose: "ergue", cara: "riso", olhar: 0.6 }) + g(190 + u * 0.8, 1250 - 300 * 2.25 - Math.abs(S(t * 15 + 3)) * 40, 1.05, rolinho5) + quem("mulher", 1230 - u * 0.4, 1240, 2.05, t, { dir: -1, anda: "anda", pose: "cobre", cara: "riso", roupa: { tunica: "#cfe0c4", manto: "#4f8a8a", veu: "#e9c46a" } }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.5, "passos"], [0.9, "risada"]] }),
  L5("a", 25, "louvando a Deus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), l = { tunica: "#cfe0c4", manto: "#4f8a8a", veu: "#e9c46a" };
    return vila(c, t, "ouro") + ceuDoPai(t, 0.8) + cam(c, doente5(540, 1245, 2.35, t, { pose: "eleva7", cara: "riso", cima: 0.9 }) + quem("mulher", 225, 1245, 2.15, t, { pose: "ora", cara: "riso", olhar: 0.4, cima: 0.7, roupa: l }) + quem("menina", 840, 1262, 2.3, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.4, cima: 0.7 }) + amigo5(0, -140, 1240, 2.05, t, { pose: "maos", cara: "riso", cima: 0.6 }) + amigo5(1, 1210, 1240, 2.05, t, { dir: -1, pose: "maos", cara: "riso", cima: 0.6 }) + amigo5(3, 1430, 1240, 2.05, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.6 }) + amigo5(2, -370, 1240, 2.05, t, { pose: "ora", cara: "riso", cima: 0.6 }));
  }, { tr: "luz", som: [[0.2, "coro"], [0.9, "risada"]] }),
  L5("a", 26, "Todos ficaram admirados e louvavam a Deus.", (t, d) => {
    const c = vai(t, d, 515, 565, 1.02), pu = (i) => salto((t + i * 0.23) % 0.8, 0.1, 50, 0.55);
    return sala5(c, t, { furo: 210 }) + cam(c, [["idoso", 230, 2.15], ["mulher2", 540, 2.2], ["noe", 850, 2.15], ["rute", -110, 2.1], ["dan", 1180, 2.1], ["idosa", -350, 2.05], ["moco", 1430, 2.05]].map(([n, x, s], i) => quem(n, x, 1245 + pu(i), s, t, { dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [0.6 + i * 0.1, i % 2 ? "ergue" : "ora"]], cara: [[0, "surpresa"], [0.7 + i * 0.1, "riso"]], cima: 0.7, olhar: 0.3 })).join(""));
  }, { tr: "funde", som: [[0.6, "risada"], [1, "coro"]] }),
  L5("b", 26, "Cheios de temor, diziam:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return sala5([640, 760, 1.2], t, { furo: 210 }) + cam(c, quem("eli", 250, 1270, 2.5, t, { pose: "noPeito5", cara: "surpresa", olhar: 0.6, cima: 0.3 }) + quem("mara", 830, 1270, 2.45, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.6, cima: 0.3 }) + quem("menino2", 540, 1275, 2.5, t, { pose: "ombrinhos", cara: "surpresa", olhar: S(t * 3) * 0.5, cima: 0.8 }));
  }, { som: [[0.3, "coro"]] }),
  L5("b", 26, "“Hoje vimos coisas maravilhosas!”", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return sala5(c, t, { furo: 230, acima: g(400 + 90 * t, 190, 0.6, ave(t, "#fff")) }) + cam(c, clarao(540, 1150, 420, 0.6) + g(540, 1240, 1.3, telha5()) + quem("menina2", 330, 1262, 2.3, t, { pose: "aponta7", fala: 1, cara: "riso", olhar: 0.5, cima: 0.8 }) + quem("rapaz", 760, 1262, 2.3, t, { dir: -1, pose: "ergue7", mao: g(0, -20, 1, telha5()), cara: "riso", olhar: 0.4, cima: 0.8 }) + doutores(t, [[2, -130]], 1240, 2.1, { pose: "peito", cara: "feliz", cima: 0.6 }) + J(1250, 1245, 2.2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }));
  }, { som: [[0.3, "passaros"], [0.9, "risada"]] }),
];
