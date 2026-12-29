// inclui: 14-pecas.js
const sessao = (t, c, f, o = {}) => conselho(c, t) + cam(c, assembleia(t, f, o));
const testemunhas = [["homem2", { tunica: "#8a8f7a", manto: "#6b5a7a", pele: 0, cabelo: "#7a4a22" }], ["idoso", { tunica: "#b59a7a", manto: "#6b5140", faixa: "#4a3a2c" }], ["homem", { tunica: "#5f7f8a", manto: "#8a6a4a", pele: 0, cabelo: "#54361d" }], ["homem", { tunica: "#9a6a5a", manto: "#4f5f6a", pele: 1, cabelo: "#2a1a0e" }]];
const teste = (i, x, y, s, t, o = {}) => P(testemunhas[i % 4][0], x, y, s, t, { k: i * 2.3 + 1, ...o, roupa: { ...testemunhas[i % 4][1] } });
const casarao = (c, t, o = {}) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.1) + cam(c, lua(...(o.lua ?? [830, 360, 74])), 0.12) + cam(c, vezes(8, (i) => g(-520 + i * 290, 1000, 0.9, casa(220, 300 + (i % 3) * 70, "#3f4474", { luz: i % 3 === 1 ? 0.7 : 0 }))), 0.5) + cam(c, `<rect x="40" y="430" width="1000" height="690" fill="#575a8a"/><rect x="10" y="400" width="1060" height="40" rx="8" fill="#6d70a2"/><rect x="330" y="290" width="420" height="120" fill="#575a8a"/><rect x="306" y="268" width="468" height="32" rx="8" fill="#6d70a2"/>${[170, 355, 725, 910].map((x) => `<path d="M${x - 46} 680 V560 Q${x} 490 ${x + 46} 560 V680Z" fill="#ffd27a"/>${clarao(x, 600, 150, 0.45)}`).join("")}<path d="M400 1120 V820 Q540 650 680 820 V1120Z" fill="#ffd89a"/><path d="M400 1120 V820 Q540 650 680 820 V1120" fill="none" stroke="#7d80b2" stroke-width="22"/>${clarao(540, 960, 330, 0.6)}<rect x="-900" y="880" width="940" height="250" fill="#4a4d7c"/><rect x="1040" y="880" width="960" height="250" fill="#4a4d7c"/><path d="M-900 1112 H2100 V2400 H-900Z" fill="#3b4270"/><path d="M400 1112 H680 L900 2300 H180Z" fill="#59608f" opacity=".7"/>`);
const contra = (o = 0.35) => multiplica("#6a62a0", o);
const paredeDeSombra = (t, o = {}) => ret("#4a4266") + clarao(540, 760, 900, 0.75) + vezes(6, (i) => `<rect x="${-380 + i * 330}" y="-100" width="60" height="1300" fill="#000" opacity=".06"/>`) + `<rect x="-900" y="1150" width="2900" height="1300" fill="#2f2946"/>`;
const sombras = (t, l, y, s, o = 0.5) => op(o, recorte(l.map(([x, dir, pose], i) => P("homem", x, y, s, t, { k: i * 2, dir, pose, roupa: { turbante: "#fff" } })).join(""), "#231d3a"));
const luzDele = (x, y, s, t, o = {}) => clarao(x, y - 170 * s, 300 * s, 0.95) + vulto(x, y, s, t, { pose: "presas", cor: "#4a3350", ...o });
const pedraria = (t, u) => `<rect x="-190" y="-40" width="380" height="46" fill="#d9bd84"/><rect x="-150" y="-220" width="300" height="184" fill="#efdcb4"/><path d="M-176 -220 L0 -310 L176 -220Z" fill="#fbf1d8"/>${[-124, -68, 40, 96].map((x) => `<rect x="${x}" y="-216" width="28" height="180" fill="#fffaf0"/>`).join("")}<path d="M-28 -40 V-130 Q0 -160 28 -130 V-40Z" fill="#a87a3e"/>`;

const planos = [
  V(1, 53, "Levaram Jesus à casa do sumo sacerdote,", (t, d) => {
    const x = lerp(-60, 330, t / d), c = zum(t, d, 1, 1.06);
    return casarao(c, t, { lua: [130, 300, 70] }) + cam(c, tropa(t, [[x - 330, ""], [x - 170, "t"]], 1200, 1.4, () => ({ anda: "anda", olhar: 0.5 })) + halo(x + 40, 1215, 1.6, 0.8) + preso(x + 40, 1215, 1.6, t, { anda: "anda", pose: "presas", olhar: 0.4 }) + tropa(t + 1, [[x + 250, "t"], [x + 410, ""]], 1200, 1.4, () => ({ anda: "anda", olhar: 0.5 })));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"], [1.6, "passos"]] }),
  V(1, 53, "e reuniram-se todos os chefes dos sacerdotes,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho(c, t) + cam(c, [1, 2, 3, 4, 5, 6].map((k, i) => { const l = i % 2 ? 1 : -1, x = 540 + l * (220 + (i >> 1) * 230), u = ease((t - i * 0.12) / 0.8); return chefe(k, lerp(x + l * 420, x, u), 1210 + (i >> 1) * 10, 1.9, t, { dir: -l, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", olhar: 0.6 }); }).reverse().join("") + chefe(0, 540, 1225, 2.2, t, { pose: "acolhe", olhar: S(t * 2) * 0.6 }));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
  V(1, 53, "os anciãos e os escribas.", (t, d) => {
    const c = chaves(t, [[0, 660, 800, 1.1], [d, 440, 800, 1.1]]);
    return sessao(t, c, (i) => ({ pose: ["maos", "queixo", "escreve", "peito"][i % 4], olhar: i % 2 ? 0.7 : -0.5, fala: i % 3 === 0 ? 1 : 0 }));
  }),
  V(2, 54, "Pedro o seguiu de longe", (t, d) => {
    const u = t / d, c = [lerp(460, 580, u), 780, 1.03];
    return rua(c, t, "noite", 0.6) + cam(c, tropa(t, [[850 + u * 110, "t"], [960 + u * 110, ""]], 1110, 0.85, () => ({ anda: "anda" })) + clarao(900 + u * 110, 1000, 230, 0.55) + ap("pedro", lerp(200, 380, u), 1235, 2.05, t, { anda: "anda", pose: "abraca", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(2, 54, "até dentro do pátio do sumo sacerdote.", (t, d) => {
    const u = ease(t / (d * 0.85)), c = zum(t, d, 1, 1.08);
    return patio(c, t, { lua: [240, 330, 60] }) + cam(c, clarao(850, 1050, 420, 0.6) + g(860, 1085, 0.75, fogueira(t)) + guarda(1, 1060, 1170, 1.4, t, { dir: -1, pose: "maos", olhar: 0.6 }) + guarda(4, 700, 1160, 1.35, t, { pose: "maos", olhar: 0.6 }) + ap("pedro", lerp(-20, 340, u), 1235, 2, t, { anda: u < 0.97 ? "anda" : 0, pose: "abraca", cara: "triste", olhar: [[0, 0.7], [1.4, -0.6]] }));
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  V(3, 54, "Estava sentado junto ao fogo com os guardas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patio(c, t) + cam(c, guarda(0, 60, 1190, 1.9, t, { ajoelha: 1, pose: "maos", olhar: 0.7 }) + guarda(4, 1020, 1190, 1.9, t, { dir: -1, ajoelha: 1, pose: "maos", olhar: 0.7 }) + guarda(1, 800, 1170, 1.85, t, { dir: -1, ajoelha: 1, pose: "estende", olhar: 0.7 }) + ap("pedro", 300, 1190, 2.05, t, { ajoelha: 1, pose: "abraca", cara: "triste", olhar: [[0, 0.7], [1.2, -0.5]], cima: -0.2 }) + g(550, 1105, 0.95, fogueira(t)));
  }, { som: [[0.3, "vento"]] }),
  V(3, 54, "e ali se aquecia.", (t, d) => patio([540, 740, 1.3], t) + clarao(760, 1000, 760, 0.65) + ap("pedro", 400, 1440, 2.8, t, { ajoelha: 0.4, pose: "estende", cara: "triste", olhar: [[0, 0.6], [1, 0.2]], cima: -0.5 }) + g(850, 1100, 1.15, fogueira(t))),
  V(4, 55, "Os chefes dos sacerdotes e todo o conselho", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sessao(t, c, (i) => ({ pose: i % 2 ? "maos" : "queixo", olhar: 0.7 }), { vao: [540, 120] }) + cam(c, `<rect x="380" y="1000" width="320" height="170" fill="#7a3a46"/>` + chefe(0, 540, 1080, 1.75, t, { pose: "maos", olhar: S(t * 2) * 0.7 }) + banco(1010));
  }, { tr: "funde" }),
  V(4, 55, "procuravam algum testemunho contra Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return conselho(c, t) + cam(c, chefe(2, 230, 1240, 2.15, t, { pose: "escreve", olhar: [[0, 0.7], [0.8, -0.5]], cima: -0.5 }) + chefe(6, 810, 1240, 2.15, t, { dir: -1, pose: "procura", olhar: [[0, 0.7], [0.9, -0.7]] }) + chefe(5, 1070, 1225, 2, t, { dir: -1, pose: "queixo", olhar: 0.6 }) + chefe(4, -40, 1225, 2, t, { pose: "queixo", olhar: 0.6 }) + g(520, 1215, 1.2, mesa(260, g(-60, -80, 0.55, rolo(t, 1, 1, 5)) + g(150, -64, 0.45, rolo(t, 1, 0.3, 0)))));
  }),
  V(4, 55, "para condená-lo à morte,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return conselho(c, t, { semLuz: 1 }) + contra(0.45) + cam(c, sombras(t, [[60, 1, "aponta"], [1020, -1, "aponta"]], 1200, 2.4, 0.55) + halo(540, 1235, 2.3, 1) + preso(540, 1235, 2.3, t, { olhar: 0, cima: [[0, -0.4], [0.9, 0.5]] }));
  }, { som: [[0.3, "sombra"]] }),
  V(4, 55, "mas não encontravam.", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return conselho([540, 740, 1.2], t) + cam(c, chefe(3, 330, 1300, 2.4, t, { pose: [[0, "maos"], [0.4, "acolhe"]], cara: [[0, "serio"], [0.4, "surpresa"]], olhar: 0.6 }) + chefe(1, 800, 1300, 2.4, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.6 }));
  }),
  V(5, 56, "Pois muitos davam falso testemunho contra ele,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sessao(t, [540, 740, 1.05], (i) => ({ olhar: 0.5 })) + contra(0.2) + cam(c, halo(540, 1235, 2.1, 0.9) + preso(540, 1235, 2.1, t, { olhar: 0 }) + teste(0, 190, 1260, 2, t, { pose: "acolhe", fala: 1, cara: "serio", olhar: 0.7 }) + teste(1, 890, 1260, 2, t, { dir: -1, pose: [[0, "maos"], [0.7, "acolhe"]], fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: 0.7 }) + teste(2, -30, 1240, 1.9, t, { pose: "maos", fala: [[0, 0], [1.2, 1]], cara: "serio", olhar: 0.7 }) + teste(3, 1110, 1240, 1.9, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde" }),
  V(5, 56, "mas os depoimentos não combinavam.", (t, d) => conselho([540, 700, 1.15], t) + sonho(200, 520, 0.72 * pop(t, 0.15, 0.4), "s14d", `<rect x="-300" y="-220" width="600" height="440" fill="#bfe6f5"/><circle cx="150" cy="-90" r="54" fill="#ffd35c"/>${g(-60, 150, 1.1, casa(170, 200, "#e8cfa6"))}`, 1) + sonho(880, 520, 0.72 * pop(t, 0.7, 0.4), "s14e", `<rect x="-300" y="-220" width="600" height="440" fill="#2b3a78"/>${lua(-130, -90, 46, 0)}${g(70, 200, 0.95, oliveira(t, 1, 1))}`, -1) + teste(0, 300, 1330, 2.2, t, { pose: "prega", fala: 1, cara: [[0, "serio"], [1.2, "surpresa"]], olhar: 0.7 }) + teste(1, 780, 1330, 2.2, t, { dir: -1, pose: "nega", fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: 0.7 })),
  V(6, 57, "Alguns se levantaram", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = (i) => ease((t - 0.2 - i * 0.25) / 0.5);
    return sessao(t, c, (i) => ({ olhar: i < 4 ? 0.7 : 0.4 })) + cam(c, [230, 540, 850].map((x, i) => teste([2, 0, 3][i], x, lerp(1420, 1240, u(i)), 2.15, t, { pose: u(i) > 0.9 ? "peito" : "maos", cara: i % 2 ? "serio" : "firme", olhar: [0.6, 0, -0.6][i] })).join(""));
  }, { tr: "funde", som: [[0.3, "batida"], [0.7, "passos"]] }),
  V(6, 57, "e deram falso testemunho contra ele, dizendo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return conselho([540, 740, 1.15], t) + cam(c, halo(830, 1300, 2.4, 0.9) + preso(830, 1300, 2.4, t, { dir: -1, olhar: 0.5 }) + teste(2, 100, 1290, 2.1, t, { pose: "peito", fala: [[0, 0], [0.9, 1]], cara: "firme", olhar: 0.7 }) + teste(0, 370, 1310, 2.25, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "serio", olhar: 0.7 }));
  }),
  V(7, 58, "“Nós o ouvimos dizer:", (t, d) => conselho([540, 740, 1.3], t) + clarao(540, 780, 640, 0.35) + teste(3, 830, 1440, 2.6, t, { dir: -1, pose: "queixo", cara: "firme", olhar: 0.3 }) + teste(0, 370, 1460, 2.85, t, { pose: [[0, "maos"], [0.4, "ouvido"]], fala: 1, cara: "firme", olhar: 0.5 })),
  V(7, 58, "‘Eu destruirei este templo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), q = S(t * 34) * 5 * cl((t - 0.5) * 2);
    return cam(c, ceu("tarde"), 0.08) + cam(c, nuvem(-60 + t * 20, 330, 1.2, 0.9, "#8a5a72") + nuvem(760, 260, 1, 0.9, "#8a5a72"), 0.2) + cam(c, `<path d="M-900 1080 H2100 V2400 H-900Z" fill="#b5835a"/>` + g(540 + q, 1090, 2.1, pedraria(t)) + g(540 + q, 1090, 2.1, `<path d="M-60 -290 L-30 -240 L-70 -200 L-20 -150 L-50 -90 M90 -236 L64 -180 L104 -130" stroke="#6b4426" stroke-width="7" fill="none" stroke-linejoin="round" stroke-dasharray="${n1(420 * cl((t - 0.4) / 0.9))} 900"/>`) + vezes(9, (i) => { const u = cl((t - 0.7 - i * 0.12) * 1.1); return u ? `<rect x="${n1(200 + i * 84)}" y="${n1(620 + 440 * u * u)}" width="34" height="26" rx="5" fill="#d9bd84" transform="rotate(${n1(u * 200)} ${217 + i * 84} ${n1(633 + 440 * u * u)})"/>` : ""; }) + vezes(7, (i) => `<circle cx="${100 + i * 150}" cy="${1080 - 20 * S(t * 2 + i)}" r="${n1(70 * cl((t - 0.6) / 1.2))}" fill="#e8cfa6" opacity=".45"/>`));
  }, { tr: "luz", som: [[0.6, "trovao"]] }),
  V(7, 58, "feito por mãos humanas,", (t, d) => {
    const n = Math.floor(t / 0.35), c = zum(t, d, 1.02, 1.08);
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-40 + t * 14, 280, 0.9) + nuvem(740, 210, 0.8), 0.2) + cam(c, `<path d="M-900 1080 H2100 V2400 H-900Z" fill="#e3c08a"/>` + vezes(12, (i) => { const u = pop(t, (i % 12) * 0.12, 0.25); return u ? `<rect x="${330 + (i % 3) * 142 + (Math.floor(i / 3) % 2) * 20}" y="${1010 - Math.floor(i / 3) * 74 - 60 * (1 - u)}" width="134" height="68" rx="8" fill="${["#efdcb4", "#e3cb9a", "#f6e8c8"][i % 3]}"/>` : ""; }) + P("homem", 190, 1230, 2, t, { pose: "bate", cara: "feliz", olhar: 0.7, mao: g(0, 0, 0.8, `<path d="M0 34 V-50" stroke="#6b4426" stroke-width="14" stroke-linecap="round"/><rect x="-38" y="-86" width="76" height="42" rx="8" fill="#8f97a8"/>`) }) + P("homem2", 900, 1230, 2, t, { dir: -1, pose: "carrega", cara: "feliz", olhar: 0.7 }) + `<rect x="848" y="990" width="104" height="66" rx="8" fill="#efdcb4"/>` + P("menino", 1130, 1240, 1.8, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("idoso", -60, 1220, 1.8, t, { pose: "aponta", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "batida"], [0.9, "batida"]] }),
  V(7, 58, "e em três dias construirei outro,", (t, d) => {
    const c = zum(t, d, 1, 1.06), l = [230, 540, 850];
    return cam(c, ceu("madrugada"), 0.08) + op(ease((t - 0.8) / 1.2), cam(c, ceu("ouro"), 0.08)) + cam(c, l.map((x, i) => { const u = pop(t, 0.2 + i * 0.5, 0.5); return u ? clarao(x, 640 - i * 60, 300 * u, 0.9) + raios(x, 640 - i * 60, (130 + i * 70) * u, t, 14, 0.5) + `<circle cx="${x}" cy="${640 - i * 60}" r="${n1((62 + i * 14) * u)}" fill="#fff0b8"/>` : ""; }).join("") + `<path d="M-900 1040 Q540 960 2100 1040 V2400 H-900Z" fill="#8a6a72"/>` + clarao(540, 1000, 700 * ease((t - 0.9) / 1), 0.8));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V(7, 58, "que não será feito por mãos humanas.’”", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zum(t, d, 1, 1.08);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 700, 1300, 1) + raios(540, 700, 1700, t, 34, 0.6 * u), 0.4) + cam(c, op(0.55 * u, g(540, 1130, 2.7, recorte(pedraria(t), "#fffbe8"))) + J(540, lerp(1240, 1190, u), 2.25, t, { pose: [[0, "maos"], [0.6, "abre"]], cara: "feliz", roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } }) + nuvens(t, 1230));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(8, 59, "Mas nem assim o depoimento deles combinava.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sessao(t, [540, 740, 1.05], (i) => ({ pose: i % 2 ? "queixo" : "maos", olhar: S(t * 2 + i) * 0.7 })) + contra(0.15) + cam(c, teste(0, 150, 1250, 2.1, t, { pose: "acolhe", fala: 1, cara: "surpresa", olhar: 0.7 }) + teste(2, 410, 1270, 2.1, t, { dir: -1, pose: "maos", fala: 1, cara: "serio", olhar: 0.7 }) + teste(3, 690, 1270, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + teste(1, 950, 1250, 2.1, t, { dir: -1, pose: "acolhe", fala: 1, cara: "serio", olhar: 0.7 }));
  }, { tr: "funde" }),
  V(9, 60, "Então o sumo sacerdote se levantou", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.7);
    return sessao(t, c, (i) => ({ olhar: 0.7, cima: 0.3 * u }), { vao: [540, 120] }) + cam(c, chefe(0, 540, lerp(1330, 1220, u), lerp(2, 2.25, u), t, { pose: u > 0.9 ? "peito" : "maos", olhar: 0, cima: 0.1 }));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  V(9, 60, "no meio do conselho", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return sessao(t, c, () => ({ olhar: 0.7 })) + cam(c, halo(740, 1235, 1.95, 0.9) + preso(740, 1235, 1.95, t, { dir: -1, olhar: 0.5 }) + chefe(0, lerp(150, 340, ease(t / 1)), 1235, 2, t, { anda: t < 1 ? "anda" : 0, pose: t < 1 ? undefined : "maos", olhar: 0.7 }));
  }, { som: [[0.2, "passos"]] }),
  V(9, 60, "e perguntou a Jesus: “Não respondes nada", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return conselho([540, 740, 1.25], t) + cam(c, halo(800, 1340, 2.5, 0.9) + preso(810, 1340, 2.5, t, { dir: -1, olhar: 0.6 }) + chefe(0, 270, 1340, 2.5, t, { pose: [[0, "maos"], [0.7, "acolhe"]], fala: [[0, 0], [0.8, 1]], olhar: 0.7 }));
  }),
  V(9, 60, "a essas acusações contra ti?”", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.08], [d, 660, 780, 1.08]]);
    return conselho(c, t) + cam(c, [0, 1, 2, 3].map((k, i) => teste(k, -60 + i * 260, 1260 + (i % 2) * 20, 2.05, t, { pose: i % 2 ? "maos" : "peito", cara: i % 2 ? "firme" : "serio", olhar: 0.7 })).join("") + chefe(0, 1010, 1270, 2.3, t, { dir: -1, pose: "acolhe", fala: 1, olhar: 0.7 }));
  }),
  V(10, 61, "Mas ele ficou em silêncio", (t, d) => conselho([540, 720, 1.35], t, { semLuz: 1 }) + contra(0.3) + clarao(540, 780, 860, 0.85) + preso(540, 1480, lerp(3.2, 3.4, ease(t / d)), t, { olhar: 0, cima: -0.2 }), { tr: "funde", som: [[0.6, "vento"]] }),
  V(10, 61, "e nada respondeu.", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return sessao(t, c, (i) => ({ olhar: 0.7, cara: i % 2 ? "surpresa" : "serio" })) + contra(0.35) + cam(c, feixe(540, -200, 540, 1240, 80, 300, 0.45) + halo(540, 1240, 2, 1) + preso(540, 1240, 2, t, { olhar: 0, cima: -0.3 }));
  }),
  V(11, 61, "O sumo sacerdote o interrogou de novo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return sessao(t, c, () => ({ olhar: 0.7 }), { vao: [760, 10] }) + cam(c, halo(790, 1245, 2.2, 0.9) + preso(790, 1245, 2.2, t, { dir: -1, olhar: 0.5 }) + chefe(0, 330, 1250, 2.25, t, { pose: [[0, "peito"], [0.6, "acolhe"]], fala: [[0, 0], [0.7, 1]], olhar: 0.7 }));
  }, { tr: "funde" }),
  V(11, 61, "“És tu o Cristo,", (t, d) => conselho([540, 740, 1.4], t) + clarao(960, 780, 620, 0.5) + chefe(0, 470, 1480, lerp(3, 3.15, ease(t / d)), t, { pose: "oferece", fala: 1, olhar: 0.7 }), {}),
  V(11, 61, "o Filho de Deus bendito?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho([540, 740, 1.25], t, { semLuz: 1 }) + contra(0.25) + cam(c, clarao(690, 780, 700, 0.9) + preso(700, 1370, 2.75, t, { dir: -1, olhar: [[0, 0.6], [1, 0]], cima: [[0, 0], [1, 0.3]] }) + chefe(0, 160, 1370, 2.4, t, { pose: "oferece", fala: [[0, 1], [d - 0.4, 0]], olhar: 0.7 }));
  }),
  V(12, 62, "Jesus disse: “Eu sou.", (t, d) => { const u = ease((t - 0.4) / 0.9); return conselho([540, 720, 1.4], t, { semLuz: 1 }) + clarao(540, 740, 1000 * (0.7 + 0.5 * u), 1) + raios(540, 740, 1500 * u, t, 34, 0.55) + feixe(540, -200, 540, 1400, 130, 620, 0.5 * u) + preso(540, 1500, lerp(3.3, 3.5, ease(t / d)), t, { cara: [[0, "serio"], [0.7, "feliz"]], fala: [[0, 0], [0.7, 1], [d - 0.3, 0]], olhar: 0, cima: 0.2 }); }, { tr: "luz", musica: "gloria", som: [[0.5, "coro"]] }),
  V(12, 62, "E vereis o Filho do Homem", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, lerp(860, 760, u), 1.03];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, 560, 1200, 1) + raios(540, 560, 1700 * u, t, 36, 0.6) + cam(c, nuvens(t, lerp(900, 1060, u), 9, "#ffe3b0"), 0.7) + cam(c, J(540, lerp(1130, 1180, u), lerp(1.2, 1.9, u), t, { pose: "abre", cara: "feliz", roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } }) + nuvens(t, 1230));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(12, 62, "sentado à direita do poder de Deus e", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(900, 560, 1000, 1) + raios(900, 560, 1900, t, 40, 0.75) + clarao(900, 560, 360, 1), 0.7) + cam(c, clarao(380, 880, 560, 0.9) + g(380, 1160, 1.75, trono.replace(/<circle[^>]*>/, "")) + J(380, 1180, 2.2, t, { ajoelha: 0.35, pose: "abre", cara: "feliz", roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } }) + nuvens(t, 1220));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V(12, 62, "vindo sobre as nuvens do céu.”", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.02];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 620, 1300, 1) + raios(540, 620, 1800, t, 38, 0.65) + cam(c, [[-250, 960], [30, 880], [1050, 880], [1330, 960]].map(([x, y], i) => P("anjo", VISTA[0] ? x : 540 + (x - 540) * 0.72, y + 60, 1.25, t, { k: i, voa: 1, dir: x < 540 ? 1 : -1, pose: "ora", cara: "feliz", olhar: 0.7 })).join("") + J(540, lerp(1080, 1190, u), lerp(1.7, 2.3, u), t, { pose: "abre", cara: "feliz", roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } }) + g(540, 0, 1, nuvens(t * 2, lerp(1130, 1240, u))));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V(13, 63, "Então o sumo sacerdote rasgou as suas vestes e disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.7) / 0.5);
    return sessao(t, [540, 740, 1.05], (i) => ({ olhar: 0.5, cara: [[0, "serio"], [0.8, "surpresa"]] }), { vao: [540, 10] }) + cam(c, chefe(0, 540, 1290, 2.6, t, { pose: [[0, "peito"], [0.6, "rasga"]], cara: [[0, "surpresa"], [0.8, "bravo"]], fala: [[0, 0], [1.6, 1]], olhar: 0.4 }) + (u ? g(540, 1290, 2.6, `<path d="M${n1(-26 * u)} -148 L-8 -122 L${n1(-18 * u)} -104 L0 ${n1(-104 + 34 * u)} L${n1(18 * u)} -108 L8 -124 L${n1(26 * u)} -148Z" fill="#f6ead2" stroke="#8a7a5a" stroke-width="3" stroke-linejoin="round"/>`) : ""));
  }, { tr: "funde", musica: "noite", som: [[0.7, "batida"]] }),
  V(13, 63, "“Que necessidade temos ainda de testemunhas?", (t, d) => {
    const c = chaves(t, [[0, 460, 780, 1.06], [d, 620, 780, 1.06]]);
    return sessao(t, c, () => ({ olhar: 0.7 }), { vao: [540, 10] }) + cam(c, chefe(0, 560, 1250, 2.25, t, { pose: "acolhe", fala: 1, olhar: [[0, -0.7], [1.2, 0.7]] }) + teste(0, 80, 1270, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + teste(2, 1010, 1270, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }),
  V(14, 64, "Acabais de ouvir a blasfêmia.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return conselho([540, 740, 1.25], t) + contra(0.2) + cam(c, halo(780, 1360, 2.6, 0.9) + preso(800, 1360, 2.6, t, { dir: -1, cara: "triste", olhar: 0.5 }) + chefe(0, 260, 1350, 2.45, t, { dir: -1, pose: "alto", fala: 1, cara: "serio", olhar: -0.3 }));
  }),
  V(14, 64, "Que vos parece?”", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return sessao(t, c, (i) => ({ pose: "queixo", olhar: S(t * 2 + i * 2) * 0.8 })) + cam(c, chefe(0, 540, 1245, 2.15, t, { pose: [[0, "maos"], [0.3, "acolhe"]], fala: 1, olhar: S(t * 3) * 0.8 }));
  }),
  V(15, 64, "E todos o julgaram merecedor da morte.", (t, d) => {
    const c = zum(t, d, 1, 1.1), u = (i) => cl((t - 0.2 - i * 0.12) * 3);
    return conselho(c, t, { semLuz: 1 }) + contra(0.55) + cam(c, op(0.85, recorte(vezes2(9, (i) => -330 + i * 217).map((x, i) => chefe(i + 1, x, 1120, 1.55, t, { pose: u(i) > 0.5 ? "alto" : "maos" })).join(""), "#231d3a")) + feixe(540, -200, 540, 1240, 90, 330, 0.5) + halo(540, 1245, 2.1, 1) + preso(540, 1245, 2.1, t, { cara: "triste", olhar: 0, cima: [[0, 0], [1.2, 0.6]] }));
  }, { tr: "funde", som: [[0.4, "sombra"], [1.1, "trovao"]] }),
  V(16, 65, "Alguns começaram a cuspir nele,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return paredeDeSombra(t) + cam(c, sombras(t, [[-120, 1, "maos"], [110, 1, "abraca"], [970, -1, "abraca"], [1200, -1, "maos"]], 1200, lerp(2.2, 2.4, t / d), 0.6) + luzDele(540, 1235, 2.1, t));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(16, 65, "a cobrir-lhe o rosto,", (t, d) => {
    const u = ease((t - 0.1) / 0.9);
    return paredeDeSombra(t) + clarao(540, 700, 800, 0.8) + luzDele(540, 1400, 2.9, t) + g(540, lerp(140, 740, u), 1, `<path d="M-262 40 Q-280 -290 0 -300 Q280 -290 262 40 Q${n1(290 + S(t * 4) * 10)} 170 ${n1(300 + S(t * 4) * 10)} 250 Q150 210 0 262 Q-150 210 ${n1(-300 + S(t * 4) * 10)} 250 Q-290 170 -262 40Z" fill="#8371ab"/><path d="M-150 -210 Q-190 0 -170 200 M-20 -260 Q-40 0 0 220 M140 -220 Q190 0 180 200" stroke="#66578f" stroke-width="14" fill="none" stroke-linecap="round"/>`) + clarao(540, 760, 420, 0.35 * u);
  }, { som: [[0.4, "sombra"]] }),
  V(16, 65, "a dar-lhe socos e a dizer-lhe: “Adivinha!”", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return paredeDeSombra(t) + cam(c, sombras(t, [[-260, 1, "maos"], [-20, 1, "prega"], [1100, -1, "prega"], [1340, -1, "maos"]], 1190, 2, 0.45) + luzDele(540, 1240, 2, t, { ajoelha: 1, dy: 116 }) + feixe(540, -200, 540, 1240, 80, 320, 0.35));
  }, { som: [[0.3, "vento"], [1.4, "vento"]] }),
  V(16, 65, "E os guardas lhe davam bofetadas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), a = 1 - 0.55 * ease(t / d) + 0.1 * S(t * 15);
    return ret("#2f2946") + clarao(540, 760, 760, 0.6 * a) + cam(c, `<rect x="-900" y="1060" width="2900" height="1400" fill="#241f38"/>` + op(0.5, recorte([[120, 1], [960, -1]].map(([x, l], i) => guarda(i, x, 1150, 2, t, { dir: l, pose: "maos" })).join(""), "#1c1730")) + g(540, 1060, 2.6, vela(t, a, 1)));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
];
