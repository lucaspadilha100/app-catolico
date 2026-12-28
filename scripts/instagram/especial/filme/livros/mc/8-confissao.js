// inclui: 8-pecas.js
const cesareia = (c, t, n = "dia") => { const o = n !== "dia"; return cam(c, ceu(n), 0.08) + cam(c, nuvem(-40 + t * 14, 250, 1) + nuvem(740 + t * 9, 180, 0.8), 0.2) + cam(c, `<path d="M-900 1200 L-300 500 L60 760 L460 380 L820 700 L1180 470 L2000 1200Z" fill="${o ? "#c99a86" : "#b9cfdc"}"/><path d="M460 380 L340 494 L430 474 L500 520 L580 486Z M-300 500 L-380 594 L-300 580 L-226 552Z" fill="#fff" opacity=".9"/>`, 0.35)
  + cam(c, `<path d="M-900 1130 V640 L-420 560 L-120 620 L120 560 L300 640 L330 1130Z" fill="${o ? "#b98464" : "#c9a884"}"/><path d="M-120 620 L120 560 L300 640 L320 900 L200 760 L40 800Z" fill="#fff" opacity=".12"/><path d="M-260 1130 V900 Q-250 790 -150 790 Q-50 790 -40 900 V1130Z" fill="#5c4438"/><path d="M250 660 Q330 700 326 1130 H236 Q250 860 210 676Z" fill="#7cc4e6"/>${vezes(5, (i) => `<path d="M${246 + i * 15} ${n1(700 + ((t * 420 + i * 90) % 380))} v54" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`)}` + [820, 980, 1130].map((x, i) => g(x, 1060, 0.8, casa(170, 210 + (i % 2) * 60, ["#f6ead2", "#efe0c2", "#f8f0de"][i]))).join("") + g(660, 1060, 1, arvore(t, 2)), 0.7)
  + cam(c, `<path d="M-900 1100 Q300 1070 2000 1100 V2400 H-900Z" fill="${o ? "#a9a05a" : "#84b868"}"/><path d="M-900 1112 Q200 1090 700 1120 T2000 1112 V1150 Q1000 1150 500 1156 T-900 1150Z" fill="#6fbbe0"/>${vezes(10, (i) => `<path d="M${n1(((sem(i) * 2200 + t * 90) % 2200) - 700)} ${n1(1126 + sem(i + 4) * 14)} q26 -7 52 0" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none"/>`)}${vezes(9, (i) => g(-300 + i * 190, 1200 + sem(i) * 50, 0.6, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff"][i % 3])))}`); };
const cochicho = (t, x, y) => vezes(3, (i) => `<path d="M${n1(x + i * 26)} ${y - 26 - i * 8} q${14 + i * 5} ${26 + i * 8} 0 ${52 + i * 16}" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${(0.3 + 0.7 * Math.abs(S(t * 8 - i))).toFixed(2)}"/>`);
const grilo = (t) => `<g transform="translate(0 ${n1(salto(t % 0.7, 0.1, 90, 0.45))})"><path d="M-40 0 L-10 -44 L20 0 M-20 0 L6 -30" stroke="#3d7f46" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cy="-22" rx="44" ry="17" fill="#6ab05a"/><circle cx="42" cy="-30" r="17" fill="#6ab05a"/><circle cx="47" cy="-34" r="5" fill="${TINTA}"/><path d="M48 -46 q20 -30 44 -28 M42 -46 q8 -34 28 -42" stroke="#3d7f46" stroke-width="4" fill="none"/></g>`;
const GLORIA = { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" };
const gloria = (x, y, s, t, u, o = {}) => clarao(x, y - 150 * s, 340 * s * u, 1) + raios(x, y - 160 * s, 430 * s * u, t, 26, 0.75 * u) + P("jesus", x, y, s, t, { cara: "feliz", ...o, roupa: u > 0.5 ? GLORIA : {} }) + clarao(x, y - 60 * s, 110 * s * u, 0.35 * u);
const cruzes = (x, y, s, cor = "#2b2040") => g(x, y, s, `<path d="M-12 0 V-330 H12 V0Z M-86 -262 H86 V-238 H-86Z" fill="${cor}"/>`);
const sepulcro = (x, y, s, u, t) => g(x, y, s, `<path d="M-420 20 Q-400 -330 -120 -400 Q160 -440 330 -260 Q440 -120 430 20Z" fill="#8d7f92"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10Z" fill="${u > 0.1 ? "#fff3c0" : "#1c1830"}"/>`) + (u > 0 ? clarao(x - 20 * s, y - 130 * s, 700 * u * s, 1) + raios(x - 20 * s, y - 130 * s, 900 * u * s, t, 24, 0.8 * u) : "") + g(x + (-20 + 300 * u) * s, y - 126 * s, s, `<circle r="146" fill="#b3a6b8"/><circle r="146" fill="none" stroke="#8d7f92" stroke-width="12"/><circle cx="-60" cy="-40" r="22" fill="#a093a6"/><circle cx="50" cy="60" r="30" fill="#a093a6"/><circle cx="66" cy="-52" r="14" fill="#a093a6"/>`, 200 * u);
const elias = (x, y, s, t, o = {}) => P("joao", x, y, s, t, { cara: "feliz", k: 8, ...o, roupa: { cabelo: "#6b5d50", tunica: "#c79a62", manto: "#8f6a96", bagunca: 0 } });
const porta = (t, x, y, w, h, u, cor = "#7d4f2a", fundo = "#ffd27a") => `<path d="M${x - w / 2} ${y} V${y - h * 0.8} Q${x} ${y - h * 1.15} ${x + w / 2} ${y - h * 0.8} V${y}Z" fill="${fundo}"/><path d="M${x - w / 2} ${y} V${y - h * 0.8} Q${x} ${y - h * 1.15} ${x + w / 2} ${y - h * 0.8} V${y}" fill="none" stroke="#5c3b22" stroke-width="22"/>`;
const folha = (x, y, w, h, u, cor = "#7d4f2a") => `<g transform="translate(${x - w / 2} 0) scale(${(0.14 + 0.86 * u).toFixed(3)} 1)"><path d="M0 ${y} V${y - h * 0.8} Q${w / 2} ${y - h * 1.15} ${w} ${y - h * 0.8} V${y}Z" fill="${cor}"/><path d="M${w * 0.33} ${y - 10} V${y - h * 0.92} M${w * 0.66} ${y - 10} V${y - h * 0.92}" stroke="#5c3b22" stroke-width="8"/><circle cx="${w * 0.84}" cy="${y - h * 0.42}" r="14" fill="${OURO}"/></g>`;
const NOITE1 = "#131a35";
const recorte = (c, cor = NOITE1) => `<filter id="m8s${cor.slice(1)}" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/></filter><g filter="url(#m8s${cor.slice(1)})">${c}</g>`;
const jesusVulto = (x, y, s, t, o = {}) => clarao(x, y - 170 * s, 250 * s, 0.85) + `<circle cx="${n1(x + (o.dx ?? 0))}" cy="${n1(y - 226 * s)}" r="${n1(82 * s)}" fill="none" stroke="${OURO}" stroke-width="${n1(5 * s)}" opacity=".9"/>` + recorte(P("jesus", x, y, s, t, { ...o, roupa: { aureola: 0 } }), "#1d2547");
const fari8 = (x, y, s, t, o) => P("fariseu", x, y, s, t, o);
const trechoDaVila = (x) => vezes(3, (i) => g(x + i * 190, 1080 - (i % 2) * 14, 0.9, casa(180, 210 + (i % 2) * 50, ["#f6ead2", "#efe0c2", "#f8f0de"][i])));

const planos = [
  V8(1, 27, "Jesus partiu com os seus discípulos", (t, d) => {
    const x = 500 + t * 130, c = [x - 10, 790, 1];
    return cesareia(c, t) + cam(c, [["filipe", -560, 1190], ["andre", -400, 1225], ["joao", -250, 1190], ["tiago", -110, 1230]].map(([n, dx, y], i) => ap(n, x + dx, y, 1.85, t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: 0.6 })).join("") + P("jesus", x + 190, 1205, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + ap("pedro", x + 420, 1230, 1.9, t, { anda: "anda", cara: "riso", olhar: -0.5 }));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [1.1, "passos"]] }),
  V8(1, 27, "para os povoados de Cesareia de Filipe.", (t, d) => {
    const c = chaves(t, [[0, 360, 760, 1.25], [d, 540, 760, 0.98]]);
    return cesareia(c, t) + cam(c, vezes(5, (i) => ap(["filipe", "andre", "joao", "tiago", "pedro"][i], 60 + i * 95 + t * 60, 1225 - (i % 2) * 14, 0.95, t, { anda: "anda", cara: "feliz", olhar: 0.6 })) + P("jesus", 560 + t * 60, 1215, 1.05, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + trechoDaVila(1290) + bando(300 + t * 120, 480, t, 4, "#fff")) + letreiro("Cesareia de Filipe", 540, 370, 108, t, 0.4, "#fff", 0.03);
  }, { tr: "desliza", som: [[0.3, "agua"], [1.4, "passaros"]] }),
  V8(1, 27, "No caminho, perguntava aos seus discípulos:", (t, d) => {
    const x = 520 + t * 80, c = [x + 20, 790, 1.08], h = d * 0.45;
    return cesareia(c, t) + cam(c, [["andre", -400, 1190], ["joao", -230, 1225], ["pedro", -60, 1200]].map(([n, dx, y], i) => ap(n, x + dx, y, 2, t, { anda: "anda", cara: [[0, "feliz"], [h + i * 0.1, "surpresa"]], olhar: 0.7 })).join("") + P("jesus", x + 230, 1210, 2.25, t, { dir: t < h ? 1 : -1, anda: t < h ? "anda" : 0, pose: t < h ? undefined : "peito", cara: "feliz", fala: [[0, 0], [h, 1]], olhar: 0.6 }) + g(x + 470, 1255, 1.7, grilo(t)));
  }, { som: [[0.2, "passos"]] }),
  V8(1, 27, "“Quem os homens dizem que eu sou?”", (t, d) => {
    const q = Math.min(3, Math.floor(t / (d / 4))), gente = ["idosa", "homem2", "mulher", "idoso"], xs = [140, 410, 680, 940];
    return mercado([540 + t * 40, 790, 1.12], t) + gente.map((n, i) => P(n, xs[i], 1235 + (i % 2) * 18, 2.15, t, { pose: i === q ? "boca" : "peito", cara: i === q ? "surpresa" : i < q ? "riso" : "feliz", tomba: i === q ? 11 : 0, olhar: i === q ? 0.9 : i === q + 1 ? -0.7 : 0.5, k: i * 2 })).join("") + (q < 3 ? cochicho(t, xs[q] + 130, 740) : pergunta(930, 560, 170, t, d * 0.75));
  }, { tr: "desliza", som: [[0.4, "sombra"], [1.4, "risada"]] }),
  V8(2, 28, "Eles responderam: “Uns dizem que és João Batista;", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.2], [d, 540, 780, 1.04]]), h = 0.9;
    return jordao(c, t) + cam(c, P("joao", 640, 1165, 2.05, t, { dir: -1, pose: [[0, "abre"], [h, "despeja"]], cara: "feliz", olhar: 0.6, cima: -0.2, mao: g(0, 0, 1, `<path d="M-40 -10 Q0 40 40 -10Z" fill="#f3e4d0" stroke="#c9b48a" stroke-width="5"/>`) }) + P("menino2", 350, 1220, 2.3, t, { ajoelha: 1, pose: "ora", cara: [[0, "reza"], [h + 0.2, "surpresa"], [h + 0.7, "riso"]], cima: 0.4 }) + (t > h ? vezes(9, (i) => { const u = (t * 2 + i / 9) % 1; return `<circle cx="${n1(385 + (sem(i) - 0.5) * 90)}" cy="${n1(845 + 170 * u)}" r="${n1(13 - 6 * u)}" fill="#bfe6fa"/>`; }) : "") + `<path d="M-900 1180 Q300 1150 2000 1180 V2400 H-900Z" fill="#3a94c6"/>`) + letreiro("João Batista", 540, 370, 116, t, 0.9, "#fff", 0.02);
  }, { tr: "sobe", som: [[1, "agua"]] }),
  V8(2, 28, "outros, Elias;", (t, d) => {
    const u = sai(t / 0.7);
    return deserto([540 + t * 90, 780, 1.2 + t * 0.2], t, "tarde") + elias(400, 1260, 2.7, t, { pose: [[0, "abre"], [0.6, "ergue"]], cara: [[0, "surpresa"], [0.5, "riso"]], olhar: 0.6, cima: 0.8 }) + g(lerp(1300, 850, u), lerp(260, 600, u) + S(t * 6) * 16, [-2.6, 2.6], ave(t, "#2a2438") + g(66, 14, 0.7, pao())) + letreiro("Elias", 540, 380, 160, t, 0.25, "#fff", 0.03);
  }, { tr: "sobe", som: [[0.2, "passaros"]] }),
  V8(2, 28, "e outros, que és como um dos profetas.”", (t, d) => {
    const prof = [["idoso", 170, { tunica: "#7a9b5f", manto: "#d9b257" }], ["homem", 910, { tunica: "#5d86b5", manto: "#e8d9b8" }]];
    return sinagoga([540, 780, 1.1], t) + feixe(540, -100, 540, 1300, 130, 420, 0.5) + prof.map(([n, x, r], i) => P(n, x + (i ? 500 : -500) * (1 - sai((t - 0.2 - i * 0.25) / 0.45)), 1240, 2.15, t, { dir: i ? -1 : 1, roupa: r, pose: "apontaAlto", cara: "feliz", olhar: 0.6, k: i * 3 })).join("") + P("simeao", 540, 1215, 2.5, t, { roupa: { tunica: "#c9a27a", manto: "#8f4a3f", cabelo: "#b9b0a4", faixa: "#5a2e26", aureola: 0 }, pose: "oferece", cara: "serio", fala: 1, olhar: 0.3 }) + g(560, 1050, 1, rolo(t, 0.95, lerp(0.25, 1, sai((t - 0.1) / 0.5)), 5));
  }, { tr: "sobe", som: [[0.3, "sombra"]] }),
  V8(3, 29, "Então Jesus lhes perguntou:", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 640, 780, 1.2]]);
    return cesareia(c, t) + cam(c, ap("tiago", 110, 1190, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("andre", 290, 1225, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 480, 1200, 2.05, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + clarao(800, 850, 420, 0.5) + P("jesus", 800, 1200, 2.35, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "peito"]], cara: "feliz", fala: [[0, 0], [d * 0.5, 1]], olhar: [[0, 0.7], [d, 0.3]] }));
  }, { tr: "funde" }),
  V8(3, 29, "“E vós, quem dizeis que eu sou?”", (t, d) => cesareia([560, 720, lerp(1.4, 1.65, t / d)], t) + clarao(540, 700, 760, 0.5) + P("jesus", 540, 1540, lerp(3.4, 3.9, ease(t / d)), t, { pose: [[0, "maos"], [0.4, "oferece"]], cara: "feliz", fala: 1, olhar: [[0, -0.7], [d * 0.4, 0.5], [d * 0.7, 0]] })),
  V8(4, 29, "Pedro respondeu:", (t, d) => {
    const u = sai((t - 0.15) / 0.5), z = lerp(2, 3.1, u);
    return cesareia([540, 760, lerp(1.1, 1.4, u)], t) + ap("andre", 250 - 100 * u, 1260, 2.1, t, { pose: [[0, "maos"], [0.3, "abre"]], cara: "surpresa", olhar: 0.7, tomba: -10 * u }) + ap("joao", 830 + 100 * u, 1260, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.3, "abre"]], cara: "surpresa", olhar: 0.7, tomba: -10 * u }) + P("pedro", 540, lerp(1240, 1450, u), z, t, { anda: u > 0.02 && u < 0.95 ? "anda" : 0, pose: [[0, "maos"], [0.6, "peito"]], cara: [[0, "serio"], [0.5, "riso"]], cima: 0.2 });
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  V8(4, 29, "“Tu és o Cristo.”", (t, d) => {
    const u = ease(t / 0.8), c = chaves(t, [[0, 480, 800, 1.05], [d, 510, 780, 1.16]]);
    return cesareia(c, t, "ouro") + cam(c, clarao(720, 800, 820 * u, 0.9) + raios(720, 800, 950 * u, t, 26, 0.6) + P("jesus", 760, 1190, 2.4, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [0.6, "riso"]], olhar: 0.6 }) + P("pedro", 215, 1230, 2.25, t, { ajoelha: [[0, 0], [0.4, 1]], pose: [[0, "peito"], [0.25, "estende"]], fala: 1, cara: "riso", olhar: 0.8, cima: 0.7 })) + faiscas(700, 760, t, 0.3, 24, 620);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  V8(5, 30, "E Jesus ordenou severamente", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)], h = 0.55;
    return cesareia(c, t) + cam(c, ap("tiago", 140, 1220, 2.05, t, { pose: [[0, "alegria"], [h, "maos"]], cara: [[0, "riso"], [h, "surpresa"]], olhar: 0.7 }) + ap("joao", 315, 1190, 2, t, { pose: [[0, "alegria"], [h + 0.1, "maos"]], cara: [[0, "riso"], [h + 0.1, "surpresa"]], olhar: 0.7 }) + ap("andre", 950, 1220, 2.05, t, { dir: -1, pose: [[0, "alegria"], [h + 0.2, "maos"]], cara: [[0, "riso"], [h + 0.2, "surpresa"]], olhar: 0.7 }) + P("jesus", 640, 1200, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.35, "firme"]], fala: 1, cara: "serio", olhar: [[0, 0.7], [1, 0.7], [1.5, -0.6]] }));
  }, { tr: "funde", som: [[0.1, "risada"]] }),
  V8(5, 30, "que não dissessem isso a ninguém.", (t, d) => cesareia([540, 760, 1.3], t) + [["filipe", 150, 1330, 2.4, 1], ["mateus", 930, 1330, 2.4, -1], ["joao", 390, 1440, 2.7, 1], ["pedro", 720, 1450, 2.8, -1]].map(([n, x, y, s, e], i) => ap(n, x, y, s, t, { dir: e, pose: [[0, "maos"], [0.15 + i * 0.22, "boca2"]], cara: "surpresa", olhar: [[0, 0.7], [1.2, 0.7], [1.6, -0.5]] })).join("") + g(540, 1300, 1.8, grilo(t)), { som: [[0.8, "risada"]] }),
  V8(6, 31, "Começou então a ensinar-lhes que era preciso", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 540, 770, 1.14]]);
    return cesareia(c, t, "tarde") + cam(c, clarao(540, 850, 480, 0.6) + g(540, 1240, 1.4, pedra()) + P("jesus", 540, 1130, 2.25, t, { ajoelha: 0.6, pose: [[0, "abre"], [0.8, "maos"]], fala: [[0, 0], [0.7, 1]], cara: [[0, "feliz"], [0.9, "serio"]], olhar: S(t * 2) * 0.6 }) + [["andre", 120, 1225, 1], ["pedro", 310, 1255, 1], ["joao", 780, 1255, -1], ["tiago", 965, 1225, -1]].map(([n, x, y, e], i) => ap(n, x, y, 2, t, { dir: e, ajoelha: 1, pose: "maos", cara: [[0, "feliz"], [1 + i * 0.1, "surpresa"]], olhar: 0.7, cima: 0.5 })).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "vento"]] }),
  V8(6, 31, "que o Filho do Homem sofresse muito,", (t, d) => {
    const x = 380 + t * 70, c = [540 + t * 40, 790, lerp(1, 1.1, t / d)], v = ease((t - 0.4) / 1.4);
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(100 - t * 50, 300, 2, 0.9, "#4a5368") + nuvem(760 - t * 70, 220, 1.8, 0.9, "#566078"), 0.4) + cam(c, monte(980, 60, 2, "#39406a"), 0.5) + cam(c, `<path d="M-900 1160 Q540 1120 2200 1160 V2400 H-900Z" fill="#4c5078"/>` + op(v * 0.7, `<path d="M${n1(x + 90)} 1190 L${n1(x + 660)} 1130 L${n1(x + 668)} 1152 L${n1(x + 110)} 1220Z M${n1(x + 420)} 1088 L${n1(x + 470)} 1084 L${n1(x + 590)} 1252 L${n1(x + 520)} 1258Z" fill="#17162e"/>`) + jesusVulto(x, 1200, 2.3, t, { anda: "anda", pose: "peito", tomba: 7, balanca: -1.6, inclina: 8, dx: 58 })) + rajada(t, 9) + chuva(t, 30, 0.3);
  }, { tr: "funde", som: [[0, "vento"], [1.6, "trovao"]] }),
  V8(6, 31, "que fosse rejeitado pelos anciãos,", (t, d) => {
    const u = ease((t - d * 0.5) / 0.3), c = [540, 790, lerp(1.02, 1.14, t / d)];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 60, 800), 0.1) + cam(c, vezes(5, (i) => g(-560 + i * 190, 1100, 1, casa(200, 280 + (i % 2) * 70, "#39406a"))) + `<path d="M-900 1130 H2300 V2400 H-900Z" fill="#363d66"/><rect x="430" y="420" width="1500" height="740" fill="#4c5078"/><rect x="406" y="396" width="1540" height="44" rx="12" fill="#2b3157"/>` + porta(t, 780, 1160, 440, 640) + (u < 1 ? clarao(780, 900, 420 * (1 - u), 0.8) + recorte(P("idoso", 700, 1165, 1.85, t, { dir: -1, pose: "nega" }) + fari8(860, 1168, 1.9, t, { dir: -1, pose: "estende" })) : "") + folha(780, 1160, 440, 640, u, "#4a3a4c") + jesusVulto(260, 1210, 2.2, t, { pose: [[0, "estende"], [d * 0.6, "maos"]], inclina: [[d * 0.5, 0], [d * 0.8, 9]] }));
  }, { som: [[0.9, "porta"]] }),
  V8(6, 31, "pelos chefes dos sacerdotes e pelos escribas,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.12], [d, 540, 770, 1]]), h = d * 0.5, u = ease((t - h) / 0.6);
    return sinagoga(c, t) + multiplica("#2c3468", 0.86) + cam(c, clarao(540, 1010, 460, 0.7) + [[110, 0], [300, 1], [790, 2], [980, 3]].map(([x, i]) => recorte(fari8(x + (x < 540 ? -90 : 90) * u, 1190, 2, t, { dir: x < 540 ? 1 : -1, k: i * 2, pose: i % 2 ? "estende" : "nega", tomba: Math.floor(t * 2) % 4 === i ? 6 : 0 }))).join("") + jesusVulto(540, 1200, 2.1, t, { pose: "ora" }) + g(255, 1262, 0.9, rolo(9, 1, 1 - 0.9 * u, 4), 8) + g(840, 1262, 0.9, rolo(9, 1, 1 - 0.9 * u, 4), -8));
  }, { tr: "funde", som: [[0.3, "sombra"], [1.5, "batida"]] }),
  V8(6, 31, "que fosse morto", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.2], [d, 540, 760, 0.98]]);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 40, 700), 0.1) + cam(c, clarao(540, 760, 620, 0.55), 0.6) + cam(c, `<path d="M-900 1240 Q100 1210 330 1010 Q540 900 760 1010 Q980 1210 2200 1240 V2400 H-900Z" fill="#131630"/>` + cruzes(540, 965, 1.75, "#131630") + recorte(P("mulher", 190, 1215, 1.3, t, { ajoelha: 1, pose: "ora", inclina: 8 }) + P("mulher", 320, 1190, 1.35, t, { pose: "ora", inclina: 9, k: 3 }) + P("evangelista", 800, 1195, 1.35, t, { dir: -1, pose: "ora", inclina: 9, k: 5, roupa: { aureola: 0 } }), "#0f1228")) + rajada(t, 5);
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  V8(6, 31, "e que ressuscitasse depois de três dias.", (t, d) => {
    const h = d * 0.34, a = Math.min(3, (t / h) * 3), dia = t < h ? 0.5 - 0.5 * C(a * 2 * PI) : 1, u = ease((t - h) / 0.6), v = ease((t - h - 0.25) / 0.4), c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 780, 1]]);
    return cam(c, ceu("noite"), 0.08) + op(t < h ? dia * 0.7 : 0, ceu("tarde")) + op(u, cam(c, ceu("ouro"), 0.08)) + (t < h ? cam(c, estrelas(t, 60, 800), 0.1) + vezes(3, (i) => { const q = a - i; return q > 0 && q < 1 ? clarao(-200 + 1480 * q, 720 - 380 * S(q * PI), 220, 0.8) + `<circle cx="${n1(-200 + 1480 * q)}" cy="${n1(720 - 380 * S(q * PI))}" r="54" fill="#ffd98a"/>` : ""; }) : "") + cam(c, monte(1020, 50, 1, u > 0.5 ? "#9a8a7a" : "#3b4168"), 0.4) + cam(c, monte(1140, 16, 2, u > 0.5 ? "#8fae62" : "#39406a") + sepulcro(560, 1150, 1.5, u, t) + (v > 0 ? op(v, gloria(530, 1180 + 30 * v, lerp(1.4, 2.1, v), t, 1, { pose: "abre", cara: "riso" })) : "") + vezes(9, (i) => g(20 + i * 130, 1225 + (i % 2) * 24, 0.9 * pop(t, h + 0.3 + i * 0.05), flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff"][i % 3])))) + (u > 0 ? faiscas(540, 850, t, h + 0.3, 30, 620) : "");
  }, { tr: "funde", musica: "gloria", som: [[1.1, "porta"], [1.4, "coro"]] }),
  V8(7, 32, "E dizia tudo isso abertamente.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.12], [d, 540, 780, 1]]);
    return cesareia(c, t, "tarde") + cam(c, g(540, 1230, 1.5, pedra()) + clarao(540, 800, 480, 0.6) + P("jesus", 540, 1090, 2.2, t, { pose: [[0, "abre"], [0.8, "maos"]], fala: 1, cara: "feliz", olhar: S(t * 3) * 0.7 }) + [["filipe", 90, 1200, 1], ["andre", 270, 1245, 1], ["joao", 800, 1245, -1], ["tiago", 985, 1200, -1]].map(([n, x, y, e], i) => ap(n, x, y, 1.95, t, { dir: e, pose: i % 2 ? "maos" : "peito", cara: "surpresa", olhar: i % 2 ? 0.7 : [[0, 0.7], [1, -0.5], [1.5, 0.7]], cima: 0.4 })).join(""));
  }, { tr: "funde" }),
  V8(7, 32, "Então Pedro o chamou à parte", (t, d) => {
    const u = ease((t - 0.45) / (d - 0.5)), x = lerp(640, 420, u), c = [540, 790, 1.04];
    return cesareia(c, t, "tarde") + cam(c, [["andre", 830], ["joao", 985]].map(([n, a], i) => ap(n, a, 1180 + i * 20, 1.75, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 })).join("") + g(70, 1200, 1.7, arvore(t, 1)) + ap("pedro", x - 235, 1225, 2.15, t, { dir: t < 0.45 ? 1 : -1, anda: t > 0.45 ? "anda" : 0, pose: t < 0.45 ? "acena" : "puxa2", cara: "serio", olhar: t < 0.45 ? 0.7 : -0.6 }) + P("jesus", x + 20, 1205, 2.25, t, { dir: -1, anda: t > 0.45 ? "anda" : 0, pose: "peito", cara: "feliz", olhar: 0.6 }));
  }, { som: [[0.5, "passos"], [1.1, "passos"]] }),
  V8(7, 32, "e começou a repreendê-lo.", (t, d) => {
    const v = Math.floor(t * 3) % 2;
    return cesareia([540, 760, 1.35], t, "tarde") + g(-60, 1420, 3.4, arvore(t, 1)) + ap("pedro", 330, 1440, 2.9, t, { pose: v ? "abre" : "nega", fala: 2, cara: "triste", olhar: 0.8, tomba: S(t * 6) * 4 }) + P("jesus", 790, 1450, 3.1, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [0.6, "serio"]], olhar: 0.7 });
  }, { tr: "desliza", musica: "tenso", som: [[0.3, "batida"], [1, "batida"]] }),
  V8(8, 33, "Mas Jesus se voltou,", (t, d) => {
    const h = d * 0.35;
    return cesareia([400, 760, lerp(1.35, 1.5, t / d)], t, "tarde") + clarao(600, 760, 660, 0.4) + ap("pedro", 200, 1400, 2.6, t, { pose: [[0, "nega"], [h, "maos"]], cara: [[0, "triste"], [h, "surpresa"]], olhar: 0.8 }) + P("jesus", 640, 1490, 3.3, t, { dir: t < h ? -1 : 1, pose: [[0, "maos"], [h, "peito"]], cara: "serio", olhar: [[0, 0.6], [h, -0.3], [h + 0.4, 0.7]], tomba: 4 * S(cl((t - h) / 0.4) * PI) });
  }, { tr: "funde" }),
  V8(8, 33, "olhou para os seus discípulos", (t, d) => {
    const c = [lerp(420, 640, ease(t / (d * 0.7))), 790, 1.08];
    return cesareia(c, t, "tarde") + cam(c, ap("pedro", 60, 1200, 2, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + P("jesus", 300, 1205, 2.35, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + [["andre", 610, 1190], ["tiago", 765, 1225], ["joao", 925, 1190], ["filipe", 1080, 1225]].map(([n, x, y], i) => ap(n, x, y, 1.8, t, { dir: -1, pose: i % 2 ? "maos" : "peito", cara: "surpresa", olhar: [[0, 0.7], [0.8 + i * 0.1, 0.7]], cima: 0.2 })).join(""));
  }),
  V8(8, 33, "e repreendeu Pedro, dizendo:", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.04], [d, 520, 780, 1.2]]);
    return cesareia(c, t, "tarde") + cam(c, P("jesus", 720, 1200, 2.45, t, { dir: t < 0.35 ? 1 : -1, pose: [[0, "peito"], [0.4, "oferece"]], fala: [[0, 0], [0.6, 1]], cara: "serio", olhar: 0.7 }) + ap("pedro", 330, 1215, 2.2, t, { pose: [[0, "maos"], [0.6, "peito"]], cara: [[0, "surpresa"], [0.7, "triste"]], olhar: 0.7, cima: [[0, 0.3], [1, -0.3]] }));
  }),
  V8(8, 33, "“Afasta-te de mim, Satanás,", (t, d) => cesareia([560, 740, lerp(1.4, 1.6, t / d)], t, "tarde") + clarao(560, 740, 820, 0.7) + P("jesus", 560, lerp(1490, 1540, ease(t / d)), lerp(3.4, 3.8, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.3, "estende"]], fala: 1, cara: "serio", olhar: 0.5, cima: [[0, 0], [0.6, 0.35]] }) + rajada(t, 5), { som: [[0.1, "vento"]] }),
  V8(8, 33, "porque não pensas nas coisas de Deus,", (t, d) => {
    const u = ease(t / 0.8), c = [540, 780, 1.04];
    return cesareia(c, t, "ouro") + cam(c, clarao(780, 380, 720 * u, 1) + raios(780, 380, 900 * u, t, 24, 0.6) + P("jesus", 720, 1200, 2.4, t, { dir: -1, pose: "apontaAlto", fala: 1, cara: "serio", olhar: 0.6, cima: 0.2 }) + ap("pedro", 310, 1225, 2.2, t, { pose: "peito", cara: "triste", olhar: [[0, 0.6], [1, 0.6], [1.5, 0.4]], cima: [[0, -0.5], [0.8, -0.5], [1.4, 0.9]] }) + g(170 + t * 60, 520 + S(t * 4) * 20, 1.3, ave(t, "#fff")));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V8(8, 33, "mas nas coisas dos homens.”", (t, d) => {
    const h = d * 0.45, itens = [`<path d="M-70 16 L-84 -84 L-38 -42 L0 -100 L38 -42 L84 -84 L70 16Z" fill="${OURO}" stroke="#b5822a" stroke-width="6" stroke-linejoin="round"/>`, g(0, 20, 0.55, trono), `<circle r="46" fill="${OURO}" stroke="#b5822a" stroke-width="8"/><circle r="24" fill="none" stroke="#b5822a" stroke-width="6"/>`];
    return cesareia([540, 760, 1.3], t, "tarde") + ap("pedro", 545, 1480, 3.1, t, { pose: [[0, "maos"], [h, "peito"]], cara: "triste", olhar: [[0, -0.7], [h * 0.8, 0.7], [h + 0.4, 0]], cima: [[0, 0.8], [h, 0.8], [h + 0.5, -0.5]] }) + itens.map((q, i) => { const v = Math.max(0, t - h - i * 0.12), p = pop(t, 0.1 + i * 0.12, 0.3); return p <= 0 ? "" : g(260 + i * 280, (i === 1 ? 470 : 560) + S(t * 4 + i) * 10 - 0 + 0, 1.3 * p * Math.max(0.01, 1 - v * 2.4), q, v * 120); }).join("");
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
];
POSES.firme = (t) => ({ d: [78, -160 + S(t * 9) * 5], e: [-62, -84], frente: 1 });
POSES.boca2 = () => ({ d: [14, -192], e: [-14, -192] });
POSES.puxa2 = (t) => ({ d: [66, -96 + S(t * 3) * 3], e: [-124, -124] });
