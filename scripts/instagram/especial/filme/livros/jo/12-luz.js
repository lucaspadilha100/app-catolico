// inclui: 12-pecas.js
// João 12,37-50: os que não criam, Isaías, os chefes com medo e as últimas palavras de Jesus em público
const patioT = (c, t, n = "ouro") => atrio(c, t, n);
const quarto = (c, t, cor = "#4a4466", chao = "#3a3048") => ret(cor) + cam(c, `<rect x="-900" y="-500" width="2900" height="1640" fill="${cor}"/>${vezes(24, (i) => `<rect x="${-760 + (i % 6) * 400 + (Math.floor(i / 6) % 2) * 190}" y="${230 + Math.floor(i / 6) * 200}" width="230" height="84" rx="16" fill="#000" opacity=".08"/>`)}<rect x="-1200" y="1130" width="3600" height="1500" fill="${chao}"/>`);
// a porta de madeira por dentro, com a luz passando pelas frestas (ab: 0 fechada, 1 aberta)
const portaFresta = (x, y, s, t, l = 1, ab = 0) => clarao(x, y - 300 * s, 620 * s * l, 0.7) + g(x, y, s, `<rect x="-170" y="-560" width="340" height="560" rx="26" fill="#fff3c4"/>${ab ? "" : `<rect x="-158" y="-548" width="146" height="540" rx="14" fill="#7a4d2c"/><rect x="12" y="-548" width="146" height="540" rx="14" fill="#7a4d2c"/>`}${ab ? `<path d="M-170 0 V-560 L-260 -520 V40Z M170 0 V-560 L260 -520 V40Z" fill="#8a5a34"/>` : `<path d="M-120 -500 V-40 M-60 -500 V-40 M60 -500 V-40 M120 -500 V-40" stroke="#5f3a20" stroke-width="7"/><rect x="-176" y="-300" width="352" height="44" rx="12" fill="#a8703f"/>`}<rect x="-184" y="-574" width="368" height="582" rx="32" fill="none" stroke="#5f3a20" stroke-width="28"/>`) + op(0.75 * l, `<path d="M${x - 170 * s} ${y} H${x + 170 * s} L${x + 420 * s} ${y + 330 * s} H${x - 420 * s}Z" fill="#ffe9a8" opacity=".45"/>`);
const jarra = (s, cor = "#b5744a", v = "#8a2f4a") => g(0, 0, s, `<path d="M-56 0 Q-96 -90 -44 -150 H44 Q96 -90 56 0Z" fill="${cor}"/><path d="M10 -150 H44 Q96 -90 56 0 H20 Q56 -80 10 -150Z" fill="#000" opacity=".12"/><ellipse cy="-150" rx="46" ry="14" fill="${v}"/><path d="M-44 -150 H44" stroke="none"/>`);
const copo = () => `<path d="M-26 -44 H26 L20 0 H-20Z" fill="#c98a4a"/><path d="M6 -44 H26 L20 0 H6Z" fill="#000" opacity=".14"/><ellipse cy="-44" rx="26" ry="8" fill="#8a2f4a"/>`;
const marAberto = (c, t, u) => cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 700, 900, 1) + raios(540, 660, 1500, t, 34, 0.55), 0.4) + cam(c, `<path d="M-1200 1100 H2300 V2400 H-1200Z" fill="#e3c987"/>` + [-1, 1].map((l) => { const X = (v) => n1(540 + l * v), b = lerp(60, 250, u); return `<path d="M${X(b)} 1130 Q${X(b - 40)} 820 ${X(b + 60)} 620 Q${X(b + 130)} 470 ${X(b + 330)} 500 Q${X(1100)} 460 ${X(2200)} 520 V1130Z" fill="#2f8fc4"/><path d="M${X(b)} 1130 Q${X(b - 40)} 820 ${X(b + 60)} 620 Q${X(b + 130)} 470 ${X(b + 330)} 500 L${X(b + 300)} 570 Q${X(b + 150)} 580 ${X(b + 110)} 720 Q${X(b + 50)} 900 ${X(b + 90)} 1130Z" fill="#7fcdee"/>${vezes(9, (i) => `<circle cx="${X(b + 40 + ((i * 97) % 620))}" cy="${n1(520 + ((i * 173 + t * 160) % 580))}" r="${7 + (i % 4) * 4}" fill="#fff" opacity=".6"/>`)}${g(540 + l * (b + 300), 880 + S(t * 2 + l) * 30, 1.3, l > 0 ? peixe() : vira(peixe()))}`; }).join(""));
const tronoAlto = (c, t, u = 1) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 120, 1500), 0.12) + clarao(540, 420, 1100 * u, 1) + raios(540, 400, 1600 * u, t, 38, 0.55) + cam(c, vezes(6, (i) => `<path d="M${n1(540 + (i - 2.5) * 60)} 520 Q${n1(540 + (i - 2.5) * 170 + S(t * 1.4 + i) * 20)} 820 ${n1(540 + (i - 2.5) * 330)} 1180 L${n1(540 + (i - 1.5) * 330)} 1180 Q${n1(540 + (i - 1.5) * 170 + S(t * 1.4 + i + 1) * 20)} 820 ${n1(540 + (i - 1.5) * 60)} 520Z" fill="${i % 2 ? "#ffe9b0" : "#fff6dc"}" opacity=".62"/>`), 0.9) + clarao(540, 420, 460 * u, 1) + nuvensO(t, 1130, 9, "#e9dff5");
const serafim = (x, y, s, t, k = 0) => g(x, y + S(t * 2 + k) * 14, s, clarao(0, -120, 230, 0.7) + [-1, 1].map((l) => `<g transform="scale(${l} 1)"><ellipse cx="74" cy="-226" rx="30" ry="88" fill="#ffd98a" transform="rotate(${n1(24 + S(t * 4 + k) * 5)} 40 -150)"/><ellipse cx="60" cy="-6" rx="28" ry="84" fill="#ffc569" transform="rotate(${n1(-20 - S(t * 4 + k) * 5)} 40 -70)"/></g>`).join("") + P("anjo", 0, 0, 1, t + k, { pose: "ora", cara: "reza", voa: 1, k, dir: x < 540 ? 1 : -1 }));
const palavras = (x, y, t, n = 6, l = 1, cor = "#fff3c4") => vezes(n, (i) => { const v = (t * 0.45 + i / n) % 1; return `<path d="M${n1(x + l * v * 620)} ${n1(y - 60 * S(v * PI) + ((i * 53) % 90) - 40)} q${l * 22} -14 ${l * 44} 0 t${l * 44} 0" stroke="${cor}" stroke-width="10" fill="none" stroke-linecap="round" opacity="${S(v * PI).toFixed(2)}"/>`; });

const planos = [
  Q12(37, 37, "Embora tivesse feito", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro(c, t) + cam(c, clarao(540, 960, 620, 0.8) + vezes(6, (i) => g(-60 + i * 235, 1240 + (i % 2) * 16, 1.35, jarra(1, i % 2 ? "#c0835a" : "#b5744a"))) + g(420, 1010, 1.2, copo()) + J3(260, 1130, 2.05, t, { pose: "passa", cara: "riso", olhar: 0.7 }) + P("homem2", 760, 1130, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "agua"]] }),
  Q12(37, 37, "tantos milagres diante deles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.5) / 0.6);
    return campo(c, t, "dia") + cam(c, clarao(540, 900, 560, 0.7) + (u > 0 ? clarao(740, 860, 420 * u, 0.9) + raios(740, 860, 480 * u, t, 18, 0.5) : "") + turma(t, [["idoso", 60, 1235, 1.95, { cara: "surpresa" }], ["mulher", 1040, 1235, 1.95, { cara: "surpresa" }]]) + J3(310, 1290, 2.4, t, { pose: "passa", cara: "riso", olhar: 0.7 }) + P("menino2", 740, 1300, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.7, "alegria"]], cara: [[0, "dorme"], [0.6, "surpresa"], [1, "riso"]], olhar: 0.5, cima: 0.3 })) ;
  }, { som: [[0.5, "coro"], [1, "risada"]] }),
  Q12(37, 37, "não acreditavam nele.", (t, d) => {
    const x = t * 34, c = zum(t, d, 1.02, 1.08);
    return patioT(c, t, "tarde") + cam(c, clarao(560, 860, 420, 0.6) + J3(560, 1190, 2.05, t, { pose: "acolhe", cara: "triste", olhar: S(t * 2) * 0.6 }) + P("homem2", 100 - x, 1270, 2.2, t, { dir: -1, anda: "anda", cara: "sereno", olhar: 0.4 }) + P("homem", 1010 + x, 1270, 2.2, t, { anda: "anda", cara: "sereno", olhar: 0.4 }) + fari(1, 1260 + x, 1260, 2.1, t, { anda: "anda" }) + P("idoso", -150 - x, 1260, 2.1, t, { dir: -1, anda: "anda", cara: "sereno" }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "passos"]] }),
  Q12(38, 38, "Era para que se cumprisse a palavra", (t, d) => {
    const c = zum(t, d, 1.02, 1.14);
    return quarto([540, 760, 1.2], t, "#7a5a4c", "#4f3a34") + feixe(760, -200, 540, 1150, 60, 330, 0.6) + clarao(540, 860, 620, 0.8) + cam(c, `<path d="M250 1110 L330 1040 H750 L830 1110Z" fill="#8a5a34"/><rect x="250" y="1106" width="580" height="50" rx="8" fill="#6b4426"/><path d="M400 1156 V1400 M680 1156 V1400" stroke="#6b4426" stroke-width="40"/>` + g(540, 850, 1.35, rolo(t, 1, lerp(0.15, 1, sai(t / 1.4)), 6))) + poeira(t, 20, "#fff3c8");
  }, { tr: "luz", musica: "sereno", som: [[0.3, "vento"]] }),
  Q12(38, 38, "que o profeta Isaías disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return ermoN(c, t) + op(0.5, cam(c, ceu("madrugada"), 0.08)) + cam(c, clarao(640, 940, 520, 0.9) + isaias(480, 1290, 2.6, t, { pose: "escreve", fala: 1, cima: [[0, -0.5], [1, 0.4]], olhar: 0.4 }) + g(620, 1250, 1.2, `<path d="M-190 0 H190 L160 -26 H-160Z M-150 0 V80 M150 0 V80" fill="#7d5030" stroke="#7d5030" stroke-width="22"/>`) + g(610, 1200, 0.8, `<rect x="-150" y="-16" width="300" height="24" rx="8" fill="#f8ecc9"/>`) + g(850, 1220, 1.3, lamparina(t)));
  }, { tr: "funde" }),
  Q12(38, 38, "“Senhor, quem acreditou no que de nós ouviu?", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), x = t * 60;
    return vila(c, t, "tarde") + cam(c, P("homem", 160 - x, 1210, 1.9, t, { dir: -1, anda: "anda", cara: "sereno" }) + P("mulher2", 960 + x, 1210, 1.9, t, { anda: "anda", cara: "sereno" }) + isaias(500, 1270, 2.4, t, { pose: [[0, "prega"], [1.2, "peito"]], fala: [[0, 1], [d - 0.5, 0]], cara: "triste", cima: 0.6, olhar: 0.3 }) + P("menina", 790, 1310, 2.3, t, { dir: -1, pose: "ora", cara: "feliz", cima: 0.5, olhar: 0.7 }));
  }, { som: [[0.3, "passos"]] }),
  Q12(38, 38, "E a quem foi revelado o braço do Senhor?”", (t, d) => {
    const u = ease(t / 1.4), c = [540, 800, lerp(1.12, 1.02, u)];
    return marAberto(c, t, u) + cam(c, [["idosa", 330], ["homem", 430], ["menino", 520], ["mulher", 610], ["homem2", 710], ["menina2", 790]].map(([n, x], i) => P(n, x, 1200 + (i % 2) * 34, 1.35, t, { dir: x < 540 ? 1 : -1, anda: "anda", cara: i % 2 ? "surpresa" : "riso", olhar: S(t * 2 + i) * 0.6, cima: 0.6, k: i })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "agua"], [0.6, "coro"]] }),

  Q12(39, 39, "Por isso não podiam crer,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return quarto(c, t) + cam(c, portaFresta(760, 1130, 1.15, t, 0.7) + P("homem", 330, 1290, 2.5, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.3, cima: -0.4 })) + escuro(560, 860, 900, 0.7);
  }, { tr: "funde", musica: "tenso", som: [[0.2, "porta"]] }),
  Q12(39, 39, "porque Isaías disse ainda:", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return vila([540, 780, 1.3], t, "tarde") + cam(c, clarao(540, 820, 720, 0.6) + isaias(540, 1430, 2.9, t, { pose: [[0, "peito"], [0.6, "maos"]], fala: [[0, 0], [0.5, 1]], cara: "triste", olhar: [[0, -0.3], [1, 0.4]] }));
  }),
  Q12(40, 40, "“Ele cegou os seus olhos", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return campo([540, 780, 1.15], t, "ouro") + clarao(860, 520, 800, 1) + raios(860, 500, 1500, t, 30, 0.45) + cam(c, P("homem", 480, 1420, 2.9, t, { dir: -1, pose: "tapaOlhos", cara: "dorme" }));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  Q12(40, 40, "e endureceu o seu coração,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease((t - 0.3) / (d * 0.55));
    return quarto([540, 760, 1.1], t) + clarao(540, 780, 700, 0.7 * (1 - 0.6 * u)) + cam(c, g(540, 800, 2.4, coracao12(t, u))) + (t > d * 0.6 ? po11(540, 1080, t, d * 0.6, 7, 0.9, "#b5b0c0") : "") + escuro(540, 800, lerp(1400, 800, u), 0.75);
  }, { som: [[0.5, "batida"], [1.1, "batida"]] }),
  Q12(40, 40, "para que não vejam com os olhos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), x = t * 40;
    return patioT(c, t, "ouro") + cam(c, clarao(560, 820, 520, 0.8) + J3(560, 1170, 1.95, t, { pose: "acolhe", cara: "feliz", olhar: S(t * 2) * 0.5 }) + P("homem2", 90 + x * 0.4, 1290, 2.3, t, { dir: -1, pose: "maos", cara: "dorme" }) + P("idosa", 1010 - x * 0.4, 1290, 2.25, t, { pose: "maos", cara: "dorme", dir: 1 }) + P("mulher2", -200, 1270, 2.1, t, { dir: -1, cara: "dorme" }) + P("idoso", 1290, 1270, 2.1, t, { cara: "dorme" }));
  }, { tr: "funde" }),
  Q12(40, 40, "nem entendam com o coração,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return quarto([540, 760, 1.15], t) + cam(c, palavras(-160, 780, t, 6, 1) + P("homem2", 600, 1420, 2.85, t, { dir: -1, pose: "tapa12", cara: "triste", olhar: 0.2, cima: -0.4 }) + g(610, 1090, 0.6, coracao12(t, 1))) + escuro(540, 860, 900, 0.65);
  }, { som: [[0.4, "vento"]] }),
  Q12(40, 40, "e se convertam, e eu os cure.”", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.14], [d, 540, 790, 1.02]]);
    return vila([540, 780, 1], t, "noite", { casas: [-560, 1500] }) + cam(c, `<rect x="560" y="330" width="900" height="830" fill="#5a5680"/><rect x="530" y="306" width="960" height="44" rx="10" fill="#6d6894"/>` + g(850, 1160, 1.05, `<rect x="-150" y="-560" width="300" height="560" rx="26" fill="#6b4426"/><path d="M-90 -520 V-30 M-30 -520 V-30 M30 -520 V-30 M90 -520 V-30" stroke="#54341c" stroke-width="7"/><rect x="-164" y="-574" width="328" height="582" rx="30" fill="none" stroke="#3f2a3a" stroke-width="26"/><circle cx="-110" cy="-250" r="15" fill="${OURO}"/>`) + clarao(410, 880, 620, 1) + J3(410, 1270, 2.45, t, { pose: [[0, "bate"], [1.1, "passa"]], cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "batida"], [0.6, "batida"]] }),

  Q12(41, 41, "Isaías disse isto", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return galeria([540, 780, 1.15], t, "noite") + feixe(560, -200, 540, 1300, 120, 420, 0.6) + cam(c, isaias(540, 1310, 2.6, t, { pose: [[0, "maos"], [0.7, "tapaLuz"]], cara: "surpresa", olhar: 0.1, cima: [[0, 0], [0.6, 1]] }));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  Q12(41, 41, "quando viu a sua glória", (t, d) => {
    const c = [540, lerp(820, 780, ease(t / d)), 1.02];
    return tronoAlto(c, t, 0.6 + 0.4 * ease(t / 0.8)) + cam(c, serafim(200, 850, 1.25, t, 0) + serafim(880, 850, 1.25, t, 2) + serafim(-150, 970, 1.1, t, 4) + serafim(1230, 970, 1.1, t, 5) + isaias(540, 1260, 1.85, t, { ajoelha: 1, pose: "ora", cara: "surpresa", cima: 1, olhar: 0 })) + poeira(t, 26, "#fff3c8");
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q12(41, 41, "e falou dele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return tronoAlto([540, 700, 1.1], t) + cam(c, clarao(720, 760, 460, 1) + g(740, 1150, 1.5, P("jesus", 0, 0, 1, t, { pose: "acolhe", cara: "feliz", dir: -1, olhar: 0.4, roupa: { tunica: "#fffdf5", manto: "#fff3cf", faixa: OURO } })) + isaias(300, 1330, 2.35, t, { pose: "passa", fala: 1, cara: "riso", olhar: 0.6, cima: 0.4 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),

  Q12(42, 42, "Apesar disso, muitos dos chefes", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.14], [d, 640, 800, 1.06]]);
    return galeria(c, t, "tarde") + cam(c, [0, 1, 2, 3, 4].map((i) => chefeC(i, -30 + i * 285, 1255 + (i % 2) * 22, 2.15, t, { dir: i < 2 ? 1 : -1, pose: i % 2 ? "queixo" : "maos", cara: i % 2 ? "feliz" : "sereno", olhar: 0.7 })).join(""));
  }, { tr: "luz", musica: "noite", som: [[0.3, "passos"]] }),
  Q12(42, 42, "também creram nele;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return terraco(c, t, "noite", { semVasos: 1 }) + cam(c, luzVela(560, 1010, 460, t) + J3(330, 1290, 2.45, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + nico(760, 1290, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.5, "peito"]], cara: "riso", olhar: 0.7 }) + chefeC(3, 1060, 1280, 2.15, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + g(548, 1270, 1.5, lamparina(t)));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q12(42, 42, "mas, por causa dos fariseus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return galeria(c, t, "tarde") + cam(c, turma(t, [["mulher", 1000, 1240, 2], ["homem", 1190, 1240, 2]], { cara: "surpresa" }) + fari(0, 260, 1290, 2.45, t, { pose: "cruzados", cara: "sereno", olhar: 0.7 }) + fari(1, 560, 1300, 2.5, t, { dir: 1, pose: "peito", cara: "serio", olhar: 0.7 }) + fari(2, -30, 1280, 2.35, t, { pose: "maos", cara: "sereno", olhar: 0.6 }));
  }, { musica: "tenso", som: [[0.2, "sombra"]] }),
  Q12(42, 42, "não se declaravam por ele,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return galeria([540, 770, 1.35], t, "tarde") + cam(c, fari(0, 990, 1290, 1.9, t, { dir: -1, olhar: 0.6 }) + chefeC(3, 480, 1430, 2.85, t, { pose: "maos", cara: [[0, "feliz"], [0.6, "triste"]], olhar: [[0, 0], [0.7, 0.8]] }));
  }),
  Q12(42, 42, "para não serem expulsos da sinagoga.", (t, d) => {
    const u = ease((t - 0.4) / 0.8), c = zum(t, d, 1.08, 1);
    return cam(c, ceu("tarde"), 0.08) + cam(c, `<rect x="-900" y="180" width="2900" height="990" fill="#d9a878"/>${vezes(24, (i) => `<rect x="${-800 + (i % 6) * 420 + (Math.floor(i / 6) % 2) * 200}" y="${230 + Math.floor(i / 6) * 220}" width="240" height="90" rx="14" fill="#000" opacity=".05"/>`)}<path d="M160 1160 V600 Q540 300 920 600 V1160Z" fill="#c08a5c"/><path d="M230 1160 V640 Q540 400 850 640 V1160Z" fill="#ffd98a"/>` + clarao(540, 900, 480, 0.8) + turma(t, [["idoso", 420, 1130, 1.6, { cara: "sereno" }], ["homem", 640, 1130, 1.6, { cara: "sereno" }]]) + [-1, 1].map((l) => { const w = 310 * u; return `<path d="M${540 + l * 310} 1160 V640 Q${540 + l * (310 - w / 2)} ${n1(640 - 120 * u)} ${n1(540 + l * (310 - w))} ${n1(640 - 118 * u)} V1160Z" fill="#8a5a34"/><path d="M${n1(540 + l * (310 - w * 0.5))} ${n1(640 - 60 * u)} V1140" stroke="#6b4426" stroke-width="9"/>`; }).join("") + `<rect x="-1200" y="1156" width="3600" height="1400" fill="#e3bd8a"/><path d="M130 1160 H950 V1200 H130Z M90 1200 H990 V1244 H90Z" fill="#c9a070"/>` + chefeC(2, 540, 1340, 2.05, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.5, cima: -0.3 }));
  }, { tr: "funde", som: [[0.7, "porta"]] }),
  Q12(43, 43, "Porque amaram mais a glória dos homens", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return vila(c, t, "ouro") + cam(c, turma(t, [["homem", 60, 1240, 2, { pose: "ora", cara: "riso" }], ["mulher2", 240, 1255, 2.05, { pose: "alegria", cara: "riso" }], ["idosa", 860, 1255, 2.05, { pose: "ora", cara: "riso" }], ["homem2", 1050, 1240, 2, { pose: "alegria", cara: "riso" }]]) + chefeC(1, 545, 1300, 2.45, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2.4) * 0.7, cima: 0.3 })) + vezes(16, (i) => { const v = (t * 0.35 + sem(i)) % 1; return g(140 + ((i * 131) % 820), 300 + 900 * v, 0.8, `<path d="M0 0 Q14 -22 28 0 Q14 16 0 0Z" fill="${["#ffb9cb", "#ffd98a", "#fff"][i % 3]}"/>`, v * 300 + i * 40); });
  }, { tr: "luz", som: [[0.2, "risada"], [0.9, "risada"]] }),
  Q12(43, 43, "do que a glória de Deus.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.16], [d, 540, 780, 1]]);
    return cam(c, ceu("ouro"), 0.08) + ceuAberto(t, 540, 380, 1) + nuvensO(t, 1080, 9) + cam(c, `<path d="M-1200 1150 Q540 1120 2300 1150 V2400 H-1200Z" fill="#c9a86a"/>` + chefeC(1, 440, 1290, 2.05, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.4, cima: -0.4 }) + P("menino", 800, 1310, 2.1, t, { dir: -1, pose: "ora", cara: "riso", cima: 1, olhar: 0.2 }));
  }, { musica: "gloria", som: [[0.2, "coro"]] }),

  Q12(44, 44, "Mas Jesus levantou a voz e disse:", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return patioT(c, t, "ouro") + cam(c, plateia(t, 1080, 1090, 1, 0.8, 0.9, { bracos: 0, pula: 0 }) + `<path d="M330 1230 L370 1130 H710 L750 1230Z" fill="#d9b07a"/><path d="M370 1130 H710 L700 1106 H380Z" fill="#f0cd98"/>` + clarao(540, 700, 640, 0.8) + J3(540, 1130, 2.15, t, { pose: [[0, "maos"], [0.4, "prega"]], fala: [[0, 0], [0.5, 2]], cara: "feliz", olhar: S(t * 2) * 0.6, cima: 0.2 }) + turma(t, [["mulher", 60, 1290, 2, { cima: 0.7 }], ["homem2", 240, 1310, 2, { cima: 0.7 }], ["idosa", 850, 1310, 2, { cima: 0.7 }], ["homem", 1040, 1290, 2, { cima: 0.7 }]], { cara: "surpresa" }));
  }, { tr: "luz", musica: "caminho", som: [[0.4, "vento"]] }),
  Q12(44, 44, "“Quem crê em mim não crê em mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patioT([540, 770, 1.25], t, "ouro") + cam(c, clarao(400, 840, 700, 0.8) + P("mulher2", 800, 1370, 2.55, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.2 }) + J3(380, 1380, 2.75, t, { pose: [[0, "passa"], [1.1, "peito"]], fala: 1, cara: "feliz", olhar: 0.7 }));
  }),
  Q12(44, 44, "mas naquele que me enviou.", (t, d) => {
    const c = [540, lerp(880, 760, ease(t / d)), 1.04];
    return patioT(c, t, "ouro") + ceuAberto(t, 540, 330, 0.5 + 0.5 * ease(t / 0.8)) + feixe(540, -200, 540, 1240, 130, 460, 0.7) + cam(c, J3(540, 1260, 2.2, t, { pose: [[0, "peito"], [0.5, "erguido"]], cara: "riso", olhar: 0, cima: 1, fala: 1 }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q12(45, 45, "E quem me vê,", (t, d) => {
    const c = zum(t, d, 1.04, 1.2);
    return patioT([540, 760, 1.5], t, "ouro") + clarao(200, 620, 900, 1) + cam(c, P("menino", 560, 1500, 4.1, t, { dir: -1, pose: "ora", cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.5, cima: 0.7, balanca: 0.2 }));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  Q12(45, 45, "vê aquele que me enviou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1400, 1) + raios(540, 700, 1800, t, 40, 0.65) + clarao(540, 700, 700, 1) + cam(c, J3(540, 1450, 2.95, t, { pose: "acolhe", cara: "riso", olhar: 0, cima: 0 })) + poeira(t, 26, "#fff8dc");
  }, { som: [[0.2, "coro"]] }),
  Q12(46, 46, "Eu, que sou a luz, vim ao mundo", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 780, 1.03], y = lerp(300, 500, u);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 140, 1500), 0.12) + cam(c, mundo(540, 1010, 235, t, { giro: 8 })) + escuro(540, y, lerp(420, 1300, u), 0.85) + cam(c, clarao(540, y, 520, 1) + raios(540, y, lerp(300, 800, u), t, 24, 0.6) + `<circle cx="540" cy="${n1(y)}" r="46" fill="#fffbe6"/>`);
  }, { tr: "funde", musica: "gloria", som: [[0.3, "coro"]] }),
  Q12(46, 46, "para que todo aquele que crê em mim", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.9);
    return quarto(c, t, "#3c3a62", "#2b2848") + op(u, clarao(280, 860, 900, 1)) + cam(c, J3(300, 1290, 2.45, t, { pose: "passa", cara: "feliz", olhar: 0.7, cima: -0.2 }) + P("homem", 790, 1300, 2.35, t, { dir: -1, ajoelha: t < 0.9 ? 1 : 0.4, pose: [[0, "maos"], [0.5, "estende"]], cara: [[0, "triste"], [0.8, "surpresa"], [1.3, "riso"]], olhar: 0.7, cima: 0.7 })) + escuro(420, 840, lerp(700, 1400, u), 0.8);
  }, { tr: "luz" }),
  Q12(46, 46, "não fique nas trevas.", (t, d) => {
    const x = t * 80, c = [540 + x * 0.5, 790, 1.04];
    return campo(c, t, "ouro") + `<g transform="translate(${n1(-900 - t * 260)} 0)">${treva(t, 1, 1)}${treva(t + 3, 1, -1)}</g>` + cam(c, clarao(780 + x, 860, 700, 1) + P("homem", 420 + x, 1270, 2.3, t, { anda: "corre", cara: "riso", olhar: 0.7 }) + J3(760 + x, 1270, 2.35, t, { anda: "anda", cara: "riso", olhar: -0.6 }));
  }, { som: [[0.2, "passos"], [0.7, "coro"]] }),
  Q12(47, 47, "Se alguém ouvir as minhas palavras", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return campo(c, t, "dia") + cam(c, clarao(300, 860, 480, 0.6) + palavras(400, 850, t, 6, 1, "#ffe28a") + J3(270, 1270, 2.35, t, { pose: "prega", fala: 1, cara: "feliz", olhar: 0.7 }) + P("mulher", 1070, 1270, 2.15, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + P("homem2", 800, 1290, 2.3, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", musica: "caminho" }),
  Q12(47, 47, "e não as guardar,", (t, d) => {
    const x = t * 90, c = [540 + x * 0.3, 790, 1.05];
    return campo(c, t, "dia") + cam(c, vezes(6, (i) => { const v = cl(t / 0.5 - i * 0.35); return op(v, `<path d="M${200 + i * 96} ${n1(1100 + 180 * v)} q22 -14 44 0 t44 0" stroke="#ffe28a" stroke-width="11" fill="none" stroke-linecap="round"/>`); }) + P("homem2", 640 + x, 1270, 2.4, t, { anda: "anda", cara: "sereno", olhar: [[0, 0.6], [0.8, 0.2]], cima: 0.3 }) + P("mulher", 60, 1260, 2.1, t, { pose: "peito", cara: "triste", olhar: 0.7 }));
  }, { som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q12(47, 47, "eu não o julgo;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return campo([540, 770, 1.25], t, "dia") + cam(c, clarao(540, 820, 760, 0.8) + J3(540, 1440, 2.95, t, { pose: [[0, "maos"], [0.5, "peito"]], fala: 1, cara: "feliz", olhar: [[0, 0.7], [1, 0.2]] }));
  }, { tr: "funde" }),
  Q12(47, 47, "porque não vim para julgar o mundo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), l = [["mulher", 120, 1290, 2.1], ["homem2", 300, 1310, 2.1], ["menina", 760, 1330, 2.3], ["idoso", 960, 1290, 2.1]];
    return patioT(c, t, "ouro") + cam(c, clarao(540, 840, 600, 0.9) + J3(530, 1250, 2.25, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }) + turma(t, [...l, ["mulher2", -80, 1280, 2.05], ["homem", 1170, 1280, 2.05]], { cara: "surpresa", cima: 0.4 }));
  }),
  Q12(47, 47, "mas para salvar o mundo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return campo(c, t, "ouro", { semEstrada: 1 }) + raios(540, 860, 1200, t, 30, 0.45) + clarao(540, 900, 800, 1) + cam(c, J3(500, 1290, 2.5, t, { ajoelha: 1, pose: "abraco", cara: "riso", olhar: 0.6, cima: -0.3 }) + g(690, 1270, 2.1, vira(ovelha(t * 2))) + P("menino2", 210, 1310, 2.4, t, { pose: "abraco", cara: "riso", olhar: 0.6 }) + turma(t, [["idosa", 1000, 1260, 2, { cara: "riso" }], ["mulher2", -60, 1260, 2, { cara: "riso" }], ["homem", 1180, 1260, 2, { cara: "riso" }]]));
  }, { tr: "luz", som: [[0.3, "coro"], [0.9, "risada"]] }),
  Q12(48, 48, "Quem me despreza", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return vila(c, t, "tarde") + cam(c, clarao(360, 860, 480, 0.7) + J3(340, 1280, 2.4, t, { pose: "passa", cara: "triste", olhar: 0.7 }) + P("homem", 840, 1290, 2.4, t, { dir: 1, pose: [[0, "cruzados"], [0.6, "nega"]], cara: "triste", olhar: -0.3 }));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "vento"]] }),
  Q12(48, 48, "e não recebe as minhas palavras", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return vila([540, 770, 1.3], t, "tarde") + cam(c, P("homem", 720, 1430, 2.85, t, { dir: 1, pose: "tapa12", cara: "dorme", olhar: 0.2 }) + palavras(-260, 760, t, 7, 1));
  }),
  Q12(48, 48, "tem quem o julgue:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return quarto([540, 760, 1.2], t, "#5a4a63", "#3a3048") + feixe(540, -200, 540, 1120, 90, 380, 0.8) + cam(c, clarao(540, 900, 520, 0.9) + `<rect x="330" y="1010" width="420" height="60" rx="10" fill="#9a8a9a"/><rect x="370" y="1070" width="340" height="330" fill="#857588"/>` + g(540, 960, 0.95, `<rect x="-190" y="-34" width="380" height="68" rx="34" fill="#f8ecc9"/><rect x="-216" y="-20" width="40" height="40" rx="10" fill="#a56d3f"/><rect x="176" y="-20" width="40" height="40" rx="10" fill="#a56d3f"/><rect x="-24" y="-38" width="48" height="76" rx="8" fill="#c2453f"/>`)) + poeira(t, 20, "#fff3c8");
  }, { tr: "funde", som: [[0.4, "trovao"]] }),
  Q12(48, 48, "a palavra que eu falei,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return patioT([540, 760, 1.5], t, "tarde") + cam(c, clarao(380, 800, 700, 0.8) + J3(400, 1480, 3.1, t, { pose: "maos", fala: 1, cara: "sereno", olhar: 0.6 }) + palavras(600, 860, t, 6, 1, "#ffe28a"));
  }, { tr: "funde" }),
  Q12(48, 48, "essa o julgará no último dia.", (t, d) => {
    const c = chaves(t, [[0, 540, 880, 1.16], [d, 540, 770, 1]]);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 520, 1300, 1) + raios(540, 520, 1700, t, 40, 0.6) + cam(c, g(540, 560, 1.7, rolo(t, 1, 1, 6))) + nuvensO(t, 960) + cam(c, `<path d="M-1200 1130 Q540 1100 2300 1130 V2400 H-1200Z" fill="#c9a86a"/>` + ["mulher", "homem", "menino", "idosa", "homem2", "menina2", "idoso", "mulher2"].map((n, i) => P(n, -130 + i * 192, 1250 + (i % 2) * 40, 1.55, t, { dir: i < 4 ? 1 : -1, pose: i % 2 ? "ora" : "peito", cara: "sereno", olhar: 0.4, cima: 1, k: i })).join(""));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "coro"]] }),
  Q12(49, 49, "Porque eu não falei por mim mesmo;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patioT([540, 780, 1.15], t, "tarde") + cam(c, clarao(700, 850, 560, 0.8) + turma(t, [["homem", 80, 1300, 2.15], ["mulher", 310, 1310, 2.2, { pose: "ora" }]]) + J3(740, 1330, 2.6, t, { dir: -1, pose: [[0, "peito"], [1, "maos"]], fala: 1, cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q12(49, 49, "mas o Pai, que me enviou,", (t, d) => {
    const c = [540, lerp(880, 740, ease(t / d)), 1.04];
    return campo(c, t, "noite") + clarao(540, 260, 1300, 1) + raios(540, 240, 1700, t, 34, 0.55) + feixe(540, -200, 540, 1240, 120, 400, 0.8) + cam(c, clarao(540, 960, 420, 0.8) + J3(540, 1250, 2.1, t, { pose: "ora", cara: "feliz", cima: 1, olhar: 0 })) + poeira(t, 24, "#fff3c8");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q12(49, 49, "foi quem me ordenou, pelo seu mandamento,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return ermoN([540, 780, 1.1], t) + folhas3(t, 6) + feixe(420, -200, 520, 1300, 110, 460, 0.8) + cam(c, clarao(520, 900, 620, 0.9) + J3(520, 1290, 2.6, t, { ajoelha: 1, pose: [[0, "ora"], [1.2, "peito"]], cara: [[0, "reza"], [1.4, "sereno"]], cima: 0.4, olhar: 0 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  Q12(49, 49, "o que devo dizer", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return praia(c, t, "dia") + cam(c, clarao(330, 860, 480, 0.7) + J3(310, 1270, 2.4, t, { pose: "passa", fala: 1, cara: "riso", olhar: 0.7 }) + turma(t, [["menina", 680, 1300, 2.3], ["idoso", 870, 1260, 2.1], ["mulher2", 1070, 1260, 2.1]], { cara: "riso" }));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  Q12(49, 49, "e o que devo falar.", (t, d) => {
    const c = zum(t, d, 1.09, 1.02);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(730, 860, 520, 0.8) + turma(t, [["pedro", 90, 1280, 2.1], ["joao", 320, 1290, 2.15], ["mateus", -110, 1270, 2.05]], { cara: "feliz" }) + J3(740, 1290, 2.45, t, { dir: -1, pose: [[0, "maos"], [0.4, "ora"]], fala: 1, cara: "feliz", olhar: 0.7 }) + g(530, 1290, 1.4, lamparina(t)));
  }, { tr: "funde" }),
  Q12(50, 50, "E sei que o seu mandamento é a vida eterna.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), a = ease(t / 1.3);
    return cam(c, ceu("ouro"), 0.08) + cam(c, portaLuz(540, 1090, 1.2, t, a) + chaoLuz() + `<path d="M400 1130 Q540 1108 680 1130 L860 2000 H220Z" fill="#fff3cf"/>` + vezes(8, (i) => g(i < 4 ? -120 + i * 130 : 700 + (i - 4) * 130, 1190 + (i % 2) * 50, 1.25, flor(t, i, ["#fff", "#ffd98a", "#ffb9cb"][i % 3]))) + turma(t, [["mulher", 250, 1290, 2, { dir: 1, cara: "riso" }], ["menino", 440, 1320, 2.1, { dir: 1, cara: "riso", pose: "ora" }], ["idoso", 830, 1290, 2, { cara: "riso" }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"], [0.8, "passaros"]] }),
  Q12(50, 50, "Portanto, o que eu digo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patioT([540, 760, 1.35], t, "ouro") + cam(c, clarao(540, 800, 820, 0.8) + J3(540, 1450, 2.95, t, { pose: [[0, "maos"], [0.5, "ora"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.8, 0.4]] }));
  }, { tr: "funde" }),
  Q12(50, 50, "digo-o assim como o Pai me disse.”", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.2], [d, 540, 770, 1]]);
    return patioT(c, t, "ouro") + ceuAberto(t, 540, 280, 0.8) + feixe(540, -200, 540, 1240, 140, 520, 0.6) + cam(c, clarao(540, 860, 520, 0.8) + J3(540, 1240, 2.25, t, { pose: [[0, "acolhe"], [1.1, "peito"]], fala: [[0, 1], [d - 0.5, 0]], cara: "riso", olhar: 0, cima: [[0, 0.7], [1, 0.1]] }) + turma(t, [["idosa", 90, 1270, 1.95], ["menino", 270, 1310, 2.1, { cima: 0.6 }], ["menina2", 810, 1310, 2.1, { cima: 0.6 }], ["homem", 1000, 1270, 1.95], ["mulher", -110, 1260, 1.9], ["homem2", 1190, 1260, 1.9]], { cara: "riso" }));
  }, { som: [[0.3, "coro"]] }),
];
