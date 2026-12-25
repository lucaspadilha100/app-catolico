// inclui: 14-pecas.js
const tabua = (y, c = "") => `<path d="M-160 ${y + 10} V${y + 190} M1240 ${y + 10} V${y + 190}" stroke="#6b4426" stroke-width="30"/><rect x="-230" y="${y - 24}" width="1540" height="50" rx="16" fill="#a56d3f"/><rect x="-230" y="${y - 24}" width="1540" height="16" rx="8" fill="#c08a55"/>${c}`;
const comida = (t, y) => [[-120, () => prato(0.8)], [40, () => chato(1)], [190, () => jarro("#5f9fb0", 0.8)], [330, () => copo(0.9)], [760, () => chato(1)], [880, () => prato(0.8)], [1010, () => copo(0.9)], [1140, () => jarro("#d98a4a", 0.8)]].map(([x, f], i) => g(x, y - (i === 2 || i === 7 ? 58 : 28), 1, f())).join("");
const camara = (c, t, u = 1) => conselho(c, t, { semLuz: 1 }) + multiplica("#4a4a80", 0.35) + cam(c, clarao(540, 960, 620 * u, 0.75));
const tampo = (t, u, c = "") => g(540, 1180, 1, mesa(250, g(0, -24, 1.25, vela(t, u)) + c));
const perfume = (x, y, x2, y2, u, t) => u <= 0 ? "" : `<path d="M${x} ${y} Q${n1(lerp(x, x2, 0.6))} ${n1(y + 6)} ${n1(x2)} ${n1(lerp(y, y2, u))}" stroke="#f3c65a" stroke-width="16" fill="none" stroke-linecap="round" opacity=".95"/><path d="M${x} ${y} Q${n1(lerp(x, x2, 0.6))} ${n1(y + 6)} ${n1(x2)} ${n1(lerp(y, y2, u))}" stroke="#fff3c0" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const aroma = (x, y, t, n = 6, l = 260) => vezes(n, (i) => { const u = (t * 0.4 + i / n) % 1, q = x + (i / (n - 1) - 0.5) * l; return `<path d="M${n1(q)} ${n1(y - 220 * u)} q30 -34 0 -68 t0 -68" stroke="${["#ffe28a", "#d9b9f0", "#fff3d0"][i % 3]}" stroke-width="11" fill="none" stroke-linecap="round" opacity="${(0.8 * S(u * PI)).toFixed(2)}"/>`; });
const nardo = (t, k, s = 1) => g(0, 0, s, `<path d="M0 0 Q${n1(S(t * 1.8 + k) * 6)} -70 ${n1(S(t * 1.8 + k) * 14)} -150" stroke="#5f8f4a" stroke-width="8" fill="none"/><path d="M0 -20 q34 -34 52 -10 q-20 22 -52 10Z M0 -34 q-34 -34 -52 -10 q20 22 52 10Z" fill="#6fa85a"/>${vezes(9, (i) => `<ellipse cx="${n1(S(t * 1.8 + k) * (6 + i) + (i % 2 ? 9 : -9))}" cy="${-72 - i * 11}" rx="13" ry="9" fill="${i % 3 ? "#c98ad0" : "#e9b9e6"}"/>`)}`);
const praca = (c, t, n = "dia") => rua(c, t, n, n === "noite" ? 0.8 : 0);
const mesaDeSimao = (t, c, j = {}, o = {}) => casaDentro(c, t) + cam(c, (o.atras ?? "") + clarao(540, 820, 420, 0.5) + J(540, 1180, 2.1, t, { cara: "feliz", ...j }) + (o.gente ?? "") + tabua(1060, comida(t, 1060)) + (o.frente ?? ""));

POSES.verte = (t) => ({ d: [130, -290 + S(t * 3) * 2], e: [-56, -80] });

const planos = [
  V(1, 1, "Faltavam dois dias para a Páscoa,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760), x = t * 60;
    return jerusalem(c, t, "tarde") + cam(c, [["idoso", 640, 1190, 1.15], ["mulher", 500, 1215, 1.2], ["menino", 400, 1240, 1.35], ["homem", 250, 1235, 1.3]].map(([p, px, y, s], i) => P(p, px + x, y, s, t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: 0.5, k: i * 1.7 })).join("") + g(100 + x, 1245, 0.75, ovelha(t * 2)) + g(0 + x, 1255, 0.7, ovelha(t * 2, 2))) + bando(200 + t * 120, 330, t, 5, "#7a4a3a");
  }, { tr: "luz", som: [[0.3, "passaros"], [1, "passos"]] }),
  V(1, 1, "quando se começava a comer os pães ázimos.", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 560, 0.5) + P("mulher", 540, 1180, 2.25, t, { pose: "amassa", cara: "riso", olhar: [[0, 0], [1.2, -0.7]], cima: -0.3 }) + P("menina", 200, 1195, 2.35, t, { pose: [[0, "maos"], [0.9, "leva"]], cara: "riso", olhar: 0.7, cima: 0.3 }) + P("menino2", 890, 1195, 2.35, t, { dir: -1, pose: [[0, "maos"], [1.3, "boca"]], cara: "riso", olhar: 0.7, k: 4, mao: t > 1.3 ? g(0, -4, 0.4, azimo()) : "" }) + tabua(1080, [180, 320, 760, 900, 1040, 60].map((x, i) => g(x, 1048, 1.15 * pop(t, 0.15 + i * 0.18, 0.35), chato())).join("") + g(540, 1044, 1.2, `<ellipse rx="70" ry="${n1(24 + S(t * 6) * 4)}" fill="#fbeecb"/>`)));
  }, { som: [[0.3, "batida"], [1.6, "risada"]] }),
  V(1, 1, "Os chefes dos sacerdotes e os escribas", (t, d) => {
    const c = zum(t, d, 0.98, 1.08), l = [[1, 120, 1230, 0], [0, 380, 1210, 0.15], [3, 720, 1210, 0.3], [4, 980, 1230, 0.45]];
    return camara(c, t) + cam(c, l.map(([i, x, y, q]) => { const u = sai((t - q) / 0.9), e = x < 540 ? -1 : 1; return chefe(i, x + e * 560 * (1 - u), y, 2, t, { dir: -e, anda: u < 0.96 ? "anda" : 0, pose: i === 4 ? "carrega" : "maos", olhar: 0.7 }); }).join("") + tampo(t, 1, g(-150, -52, 0.4, rolo(9, 1, 0.12, 0), 90)));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(1, 1, "procuravam um modo de prender Jesus à traição,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return camara(c, t) + cam(c, chefe(1, 170, 1290, 2.2, t, { pose: "queixo", olhar: 0.7, cima: 0.4 }) + chefe(3, 910, 1290, 2.2, t, { dir: -1, pose: [[0, "maos"], [1.2, "boca"]], fala: [[0, 0], [1.3, 1]], olhar: 0.7 }) + tampo(t, 1)) + sonho(540, 440, 0.86 * pop(t, 0.2, 0.5), "s14a", `<rect x="-300" y="-220" width="600" height="440" fill="#a4dcf5"/><rect x="-300" y="120" width="600" height="120" fill="#e3c08a"/>${g(-200, 130, 0.55, casa(190, 260, "#f1dcb8"))}${g(200, 130, 0.55, casa(190, 300, "#e8cfa6"))}${J(0, 210, 1.25, t, { pose: "prega", fala: 1, cara: "riso" })}${P("menina", -120, 205, 1.1, t, { cara: "riso", pose: "maos", olhar: 0.7, cima: 0.6 })}${P("idosa", 135, 205, 1.05, t, { dir: -1, cara: "feliz", olhar: 0.7, pose: "peito", cima: 0.4 })}`);
  }, { som: [[0.9, "sombra"]] }),
  V(1, 1, "para matá-lo.", (t, d) => {
    const u = ease((t - 0.15) / 0.6), c = zum(t, d, 1.05, 1.2, 540, 900);
    return camara(c, t, 1 - 0.35 * u) + cam(c, clarao(540, 860, 820, 0.7 - 0.25 * u) + recorte([[1, 60, 1], [0, 310, 1], [3, 770, -1], [4, 1020, -1]].map(([i, x, dir]) => chefe(i, x, 1230, 2, t, { dir, tomba: 6, pose: "maos" })).join(""), "#2b2b57") + tampo(t, 1 - 0.6 * u)) + multiplica("#3a3a70", 0.15 * u);
  }, { som: [[0.2, "sombra"], [0.6, "vento"]] }),
  V(2, 2, "Mas diziam: “Não deve ser no dia da festa,", (t, d) => {
    const c = [540, 790, 1.06];
    return camara(c, t) + cam(c, chefe(1, 150, 1240, 2.1, t, { pose: "maos", olhar: 0.7 }) + chefe(4, 940, 1240, 2.1, t, { dir: -1, pose: "carrega", olhar: 0.7 }) + chefe(0, 540, 1250, 2.45, t, { pose: [[0, "maos"], [0.9, "nega"]], fala: [[0, 0], [0.9, 1]], olhar: [[0, -0.7], [1.2, 0.7], [2, 0]] }) + g(290, 1240, 1.3, vela(t)) + g(790, 1240, 1.3, vela(t + 2)));
  }, { som: [[1, "vento"]] }),
  V(2, 2, "para que não haja algum tumulto no meio do povo.”", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.18], [d, 540, 770, 1]]), [a, b] = treme(t, 3), xs = [-340, -190, -40, 110, 260, 410, 560, 710, 860, 1010, 1160, 1310, 1460];
    return praca(c, t, "tarde") + cam(c, `<g transform="translate(${n1(a)} ${n1(b)})">` + multidao(t, xs, 1120, 1.35, ["homem", "mulher2", "idoso", "mulher", "homem2", "idosa"], (i) => ({ pose: ["alegria", "prega", "aponta", "grita"][i % 4], cara: i % 3 ? "surpresa" : "bravo", fala: 1, olhar: S(t * 4 + i) })) + multidao(t + 1, xs.map((x) => x + 75), 1235, 1.6, ["mulher", "homem2", "menina2", "homem", "idosa", "menino"], (i) => ({ pose: ["prega", "alegria", "cobre", "aponta"][i % 4], cara: "surpresa", fala: i % 2, olhar: S(t * 4 + i * 2), dir: i % 2 ? 1 : -1 })) + "</g>") + poeira(t, 30);
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"], [1.5, "vento"]] }),
  V(3, 3, "Jesus estava em Betânia,", (t, d) => {
    const x = 230 + t * 110, c = [lerp(500, 580, t / d), 770, 1.02];
    return colinas(c, t) + cam(c, vezes(5, (i) => g(560 + i * 250, 1080, 1, casa(230, 240 + (i % 2) * 70, TONS.dia[i % 4]))) + `<path d="M-900 1140 Q300 1100 2300 1140 V1290 Q1100 1270 -900 1300Z" fill="#efd9a0"/>` + g(420, 1110, 1.2, oliveira(t, 1)) + ap("andre", x - 250, 1195, 1.6, t, { anda: "anda", olhar: 0.6 }) + ap("pedro", x - 130, 1215, 1.65, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + ap("joao", x + 20, 1205, 1.6, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + J(x + 200, 1215, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + P("menino", 960, 1235, 1.8, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 })) + nome("Betânia", 540, 350, t);
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"], [0.9, "passaros"]] }),
  V(3, 3, "na casa de Simão, o leproso,", (t, d) => {
    const c = zum(t, d, 1.14, 1), u = sai(t / 1.1);
    return mesaDeSimao(t, c, { pose: "abre", cara: "riso", olhar: [[0, 0.8], [1.5, -0.4]] }, { gente: ap("pedro", 180, 1170, 1.85, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + ap("tiago", -60, 1160, 1.75, t, { pose: "boca", olhar: 0.6 }) + ap("joao", 1150, 1160, 1.75, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }), frente: simao(lerp(1350, 900, u), 1260, 2.1, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-20, -16, 0.75, prato(1, vezes(4, (i) => `<circle cx="${-36 + i * 24}" cy="-8" r="15" fill="${i % 2 ? "#5a7a3a" : "#7a9a4a"}"/>`))) }) });
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V(3, 3, "sentado à mesa.", (t, d) => casaDentro([540, 740, 1.3], t) + clarao(540, 800, 700, 0.6) + J(560, 1400, 2.8, t, { pose: [[0, "maos"], [0.4, "acolhe"]], cara: "riso", olhar: [[0, -0.6], [0.8, 0.6]] }) + ap("joao", 1060, 1360, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("pedro", 60, 1360, 2.25, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + toalha(1090, vezes(5, (i) => g(-100 + i * 320, 1086, 1.2, i % 2 ? copo() : chato()))), { som: [[0.4, "risada"]] }),
  V(3, 3, "Chegou uma mulher com um frasco de alabastro", (t, d) => {
    const a = ease(t / 0.6), x = lerp(120, 420, ease((t - 0.4) / (d - 0.6))), c = chaves(t, [[0, 300, 800, 1.15], [d, 480, 800, 1.1]]);
    return casaDentro(c, t) + cam(c, `<path d="M-90 1140 V600 Q90 460 270 600 V1140Z" fill="#fff3c8"/><path d="M-90 1140 V600 Q90 460 270 600 V1140" fill="none" stroke="#7d4f2a" stroke-width="30"/>` + g(-90, 0, [1 - 0.82 * a, 1], `<path d="M0 1140 V600 Q180 460 360 600 V1140Z" fill="#9a6538"/><path d="M110 1130 V540 M240 1130 V540" stroke="#7d4f2a" stroke-width="9"/>`) + clarao(90, 860, 520 * a, 0.8) + (t > 0.3 ? ela(x, 1230, 2.2, t, { anda: "anda", pose: "jarro", cara: "feliz", olhar: 0.7, cima: 0.1, mao: g(-40, 40, 0.62, frasco()) }) : "") + ap("andre", 1000, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "porta"], [0.8, "passos"]] }),
  V(3, 3, "cheio de um perfume precioso,", (t, d) => casaDentro([540, 700, 1.6], t) + multiplica("#8a6a9a", 0.4) + clarao(540, 900, 760, 0.95) + raios(540, 900, 900, t, 22, 0.4) + aroma(540, 700, t, 7, 420) + maozona(330, 1010, -4, 1.35, MULHER.manto, PELE[3]) + g(560, 1130, lerp(2.7, 3, t / d), frasco(), S(t * 2) * 3) + maozona(800, 1060, 184, 1.35, MULHER.tunica, PELE[3], { polegarBaixo: 1 }) + faiscas(560, 820, t, 0.2, 18, 380), { tr: "luz" }),
  V(3, 3, "feito de espigas de nardo.", (t, d) => {
    const c = [lerp(480, 620, t / d), 770, 1.04];
    return cam(c, ceu("ouro"), 0.08) + clarao(760, 420, 700, 0.9) + cam(c, monte(960, 70, 1, "#b9a0c0"), 0.35) + cam(c, monte(1050, 40, 2.4, "#8fae72"), 0.65) + cam(c, `<path d="M-900 1110 Q540 1060 2300 1110 V2400 H-900Z" fill="#7fa65f"/>` + vezes(34, (i) => g(-520 + (i % 17) * 135 + (i > 16 ? 60 : 0), i > 16 ? 1290 : 1140, i > 16 ? 1.9 : 1.2, nardo(t, i)))) + vezes(3, (i) => g(220 + i * 300 + S(t * 1.5 + i * 2) * 60, 600 + C(t * 1.2 + i) * 50, 0.9, borboleta(t + i, ["#ffb0d0", "#ffd98a", "#d9b9ff"][i])));
  }, { tr: "funde", som: [[0.2, "passaros"], [0.7, "vento"]] }),
  V(3, 3, "Ela quebrou o frasco", (t, d) => {
    const h = 0.7, u = cl((t - h) / 0.7), c = zum(t, d, 1.05, 1.15, 540, 860);
    return casaDentro([540, 740, 1.3], t) + clarao(540, 940, 700, 0.75) + cam(c, ela(540, 1440, 3.1, t, { pose: "jarro", cara: "feliz", olhar: 0, cima: -0.5 }) + g(540, 1220, 1.75, frasco(1, t > h ? 1 : 0)) + (t > h ? g(540 + 230 * sai(u), 1010 - 150 * S(u * PI * 0.8) + 190 * u * u, 1.75, gargalo, 160 * u) : "")) + faiscas(540, 1040, t, h, 20, 330);
  }, { tr: "funde", som: [[0.7, "estouro"]] }),
  V(3, 3, "e derramou o perfume sobre a cabeça dele.", (t, d) => {
    const u = cl((t - 0.45) / 0.5), c = zum(t, d, 1, 1.12, 540, 760);
    return casaDentro([540, 740, 1.25], t) + cam(c, clarao(540, 860, 900 * (0.6 + 0.4 * u), 0.95) + raios(540, 800, 1000, t, 24, 0.35 * u) + ela(215, 1330, 2.75, t, { pose: "verte", cara: "feliz", olhar: 0.7, cima: 0.3 }) + J(650, 1390, 2.7, t, { pose: "peito", cara: [[0, "feliz"], [0.6, "reza"]], olhar: -0.1, inclina: -4 }) + perfume(610, 520, 652, 640, u, t) + g(560, 540, 1.35, `<g transform="rotate(112 0 -48)">${frasco(1, 1)}</g>`) + (u > 0.5 ? vezes(9, (i) => { const v = (t * 0.55 + i / 9) % 1, a = (i / 8 - 0.5) * 2.3; return `<ellipse cx="${n1(650 + S(a) * 158)}" cy="${n1(790 - C(a) * 150 + 120 * v)}" rx="6" ry="10" fill="#f6cf6a" opacity="${(1 - v).toFixed(2)}"/>`; }) : "") + aroma(620, 480, t, 5, 620));
  }, { tr: "luz", som: [[0.4, "agua"], [1, "coro"]] }),
  V(4, 4, "Alguns dos que estavam ali", (t, d) => mesaDeSimao(t, chaves(t, [[0, 640, 800, 1.1], [d, 400, 800, 1.16]]), { pose: "peito", cara: "reza", inclina: -4 }, { gente: ap("pedro", 330, 1165, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + [["homem", 140, { tunica: "#7a6a9a", manto: "#c9a062", turbante: "#e9dcc0" }], ["homem2", -60, { tunica: "#a8653f", manto: "#5f7f8f" }]].map(([p, x, r], i) => P(p, x, 1170, 1.8, t, { pose: "maos", cara: [[0, "feliz"], [0.6 + i * 0.3, "serio"]], olhar: [[0, -0.4], [0.7 + i * 0.3, 0.8]], k: i * 2.4, roupa: r })).join("") + ela(790, 1180, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("joao", 1050, 1160, 1.75, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) }), { tr: "funde" }),
  V(4, 4, "ficaram indignados com o que viam", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.12], [d, 640, 790, 1.1]]), l = [["homem", 150, { tunica: "#7a6a9a", manto: "#c9a062", turbante: "#e9dcc0" }], ["homem2", 540, { tunica: "#a8653f", manto: "#5f7f8f" }], ["idoso", 930, { tunica: "#9aa88a", manto: "#6a5a4a" }]];
    return casaDentro(c, t) + cam(c, l.map(([p, x, r], i) => P(p, x, lerp(1290, 1210, pop(t, 0.15 + i * 0.4, 0.4)), 2.25, t, { dir: i === 2 ? -1 : 1, pose: [[0, "maos"], [0.2 + i * 0.4, ["queixo", "peito", "abraca"][i]]], cara: [[0, "surpresa"], [0.35 + i * 0.4, "bravo"]], olhar: 0.7, k: i * 2.4, roupa: r })).join("") + tabua(1080, comida(t, 1080)));
  }, { som: [[0.4, "batida"], [1.6, "batida"]] }),
  V(4, 4, "e diziam entre si: “Para que esse desperdício", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return casaDentro([540, 740, 1.3], t) + cam(c, P("homem", 270, 1380, 2.8, t, { pose: "boca", fala: 1, cara: "bravo", olhar: 0.8, roupa: { tunica: "#7a6a9a", manto: "#c9a062", turbante: "#e9dcc0" } }) + P("idoso", 810, 1380, 2.8, t, { dir: -1, pose: [[0, "queixo"], [1.4, "nega"]], fala: [[0, 0], [1.4, 1]], cara: "serio", olhar: 0.8, roupa: { tunica: "#9aa88a", manto: "#6a5a4a" } }));
  }, { som: [[0.4, "sombra"]] }),
  V(4, 4, "de perfume?", (t, d) => { const c = zum(t, d, 1.05, 1.25, 540, 960); return ret("#b5834f") + cam(c, `<rect x="-900" y="-400" width="2900" height="1300" fill="#d9ab74"/><path d="M-900 900 H2000" stroke="#8a5a34" stroke-width="26"/><ellipse cx="560" cy="1090" rx="${n1(250 + 60 * sai(t))}" ry="46" fill="#f3c65a" opacity=".75"/><ellipse cx="520" cy="1078" rx="150" ry="18" fill="#fff3c0" opacity=".7"/>` + g(430, 1080, 2.2, frasco(1, 1), -62) + g(760, 1120, 2, gargalo, 70) + aroma(560, 950, t, 7, 520) + clarao(560, 1020, 420, 0.5)); }, { som: [[0.2, "vento"]] }),
  V(5, 5, "Ele podia ser vendido por mais de trezentos denários,", (t, d) => {
    const c = zum(t, d, 1, 1.08), n = Math.floor(cl(t / (d * 0.85)) * 46);
    return mercado(c, t) + cam(c, clarao(540, 940, 520, 0.6) + P("homem", 180, 1235, 2.2, t, { pose: "leva", cara: "surpresa", fala: 1, olhar: 0.7, roupa: { tunica: "#7a6a9a", manto: "#c9a062", turbante: "#e9dcc0" }, mao: g(0, 14, 0.7, frasco()) }) + P("mulher2", 940, 1235, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.3 }) + g(600, 1190, 1, mesa(210)) + vezes(n, (i) => { const col = i % 6, lin = Math.floor(i / 6); return `<g transform="translate(${465 + col * 54} ${1156 - lin * 20})"><ellipse rx="26" ry="11" fill="#8f98a4"/><ellipse cy="-6" rx="26" ry="11" fill="#dfe3e8"/></g>`; }));
  }, { tr: "funde", som: [[0.4, "batida"], [1.4, "batida"], [2.4, "batida"]] }),
  V(5, 5, "e o dinheiro ser dado aos pobres.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.3) / 0.8);
    return praca(c, t, "tarde") + cam(c, P("homem2", 250, 1220, 2.2, t, { pose: [[0, "maos"], [0.3, "oferece"]], cara: "feliz", olhar: 0.7, cima: -0.2, roupa: { tunica: "#a8653f", manto: "#5f7f8f" } }) + P("idosa", 760, 1240, 2.05, t, { dir: -1, pose: "oferece", cara: [[0, "triste"], [1, "riso"]], olhar: 0.7, roupa: { tunica: "#a99a86", manto: "#8d8679", veu: "#c9bda6" } }) + P("menino", 960, 1255, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "triste"], [1.2, "riso"]], olhar: 0.7, roupa: { tunica: "#b59a7a", manto: "#b59a7a" } }) + vezes(4, (i) => { const v = cl(u * 1.4 - i * 0.12); return v > 0 && v < 1 ? moeda(lerp(400, 570, v), lerp(940, 970, v) - 60 * S(v * PI), 0.8, v * 200) : ""; }));
  }, { tr: "funde", som: [[0.7, "batida"]] }),
  V(5, 5, "E murmuravam muito contra ela.", (t, d) => {
    const c = zum(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t) + multiplica("#5a4a70", 0.5) + cam(c, clarao(540, 960, 460, 0.7) + ela(540, 1220, 1.95, t, { pose: "abraca", cara: "triste", olhar: [[0, -0.5], [0.9, 0.5]], cima: -0.5, inclina: 6 }) + recorte([[-170, 1], [90, 1], [990, -1], [1250, -1]].map(([x, l], i) => P(["idoso", "homem", "homem2", "homem"][i], x, 1280, 2.5, t, { dir: l, pose: i % 2 ? "queixo" : "maos", tomba: 4, k: i * 2 })).join(""), "#3a2c4a"));
  }, { som: [[0.3, "sombra"], [1.2, "sombra"]] }),
  V(6, 6, "Mas Jesus lhes disse: “Deixai-a.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 0.6);
    return casaDentro(c, t) + cam(c, clarao(500, 860, 620, 0.7) + ela(230, 1250, 2.05, t, { pose: "abraca", cara: [[0, "triste"], [1.3, "surpresa"]], olhar: 0.6, cima: 0.3 }) + P("homem", 1030, 1240, 2.15, t, { dir: -1, pose: [[0, "prega"], [0.8, "peito"]], cara: [[0, "bravo"], [0.9, "surpresa"]], olhar: 0.7, roupa: { tunica: "#7a6a9a", manto: "#c9a062", turbante: "#e9dcc0" } }) + J(lerp(420, 560, u), 1240, 2.4, t, { pose: [[0, "maos"], [0.5, "estende"]], fala: [[0, 0], [1, 1]], cara: "serio", olhar: 0.6 }));
  }, { tr: "luz" }),
  V(6, 6, "Por que a incomodais?", (t, d) => casaDentro([540, 740, 1.4], t) + clarao(540, 780, 860, 0.7) + J(540, 1500, lerp(3.4, 3.65, ease(t / d)), t, { pose: "maos", fala: 1, cara: "serio", olhar: [[0, 0.7], [0.8, 0.7], [1.3, -0.4]], cima: 0.1 })),
  V(6, 6, "Ela praticou uma boa ação para comigo.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return casaDentro([540, 740, 1.2], t) + cam(c, clarao(470, 860, 720, 0.85) + raios(470, 860, 800, t, 20, 0.25) + ela(290, 1290, 2.4, t, { pose: "ora", cara: [[0, "triste"], [0.8, "feliz"], [1.6, "riso"]], olhar: 0.7, cima: 0.4 }) + J(720, 1290, 2.6, t, { dir: -1, pose: [[0, "peito"], [0.6, "estende"]], fala: 1, cara: "riso", olhar: 0.7 })) + petalas(t, 12, "#f0d58a");
  }, { tr: "funde" }),
  V(7, 7, "Os pobres, vós os tendes sempre convosco,", (t, d) => {
    const c = [lerp(440, 640, t / d), 780, 1.05];
    return praca(c, t) + cam(c, P("idoso", 250, 1235, 2, t, { ajoelha: 0.8, pose: "oferece", cara: "triste", olhar: 0.6, roupa: { tunica: "#a9a08e", manto: "#7d7466" } }) + P("mulher", 560, 1230, 2.1, t, { pose: "carrega", cara: "triste", olhar: [[0, -0.5], [1.4, 0.6]], colo: {}, roupa: { tunica: "#b9a890", manto: "#8a7a6a", veu: "#a08c74" } }) + P("menina2", 780, 1255, 2.1, t, { pose: "maos", cara: "triste", olhar: 0.6, roupa: { tunica: "#a8947a", manto: "#a8947a" } }) + ap("pedro", 1120, 1220, 2.2, t, { dir: -1, pose: "peito", cara: [[0, "feliz"], [1, "triste"]], olhar: 0.7 }) + ap("andre", -120, 1215, 2.1, t, { pose: "peito", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V(7, 7, "e podeis fazer-lhes bem quando quiserdes;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.7);
    return praca(c, t, "ouro") + cam(c, clarao(540, 900, 620, 0.6) + P("idoso", 330, 1240, 2, t, { pose: "maos", cara: [[0, "triste"], [0.9, "riso"]], olhar: -0.6, roupa: { tunica: "#a9a08e", manto: u > 0.6 ? "#c8553c" : "#7d7466" } }) + ap("andre", 110, 1230, 2.2, t, { pose: [[0, "carrega"], [0.3, "estende"]], cara: "riso", olhar: 0.7 }) + P("mulher", 690, 1235, 2.1, t, { pose: "maos", cara: [[0, "triste"], [1, "riso"]], olhar: 0.7, roupa: { tunica: "#b9a890", manto: "#8a7a6a", veu: "#a08c74" } }) + ap("pedro", 980, 1230, 2.2, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + g(lerp(880, 760, u), lerp(975, 985, u), 1, cesto(vezes(4, (i) => g(-56 + i * 38, -34, 0.8, pao())), 0.85)) + P("menina2", 520, 1275, 2, t, { pose: [[0, "maos"], [1.2, "alegria"]], cara: "riso", olhar: 0.6, k: 3 }));
  }, { som: [[0.9, "risada"]] }),
  V(7, 7, "mas a mim nem sempre me tereis.", (t, d) => {
    const u = t / d, c = [540, lerp(790, 750, u), 1.03];
    return jerusalem(c, t, "tarde", { semArvore: 1 }) + clarao(560, 760, 900, 0.8) + cam(c, J(lerp(560, 590, u), lerp(1200, 1130, u), lerp(1.75, 1.3, u), t, { anda: "anda", cara: "feliz", olhar: [[0, 0.3], [1, -0.7]] }) + ap("pedro", 180, 1330, 2.4, t, { pose: [[0, "maos"], [0.9, "peito"]], cara: "triste", olhar: 0.7, cima: 0.3 }) + ap("joao", 930, 1330, 2.4, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  V(8, 8, "Ela fez o que estava ao seu alcance:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro([540, 740, 1.2], t) + multiplica("#e8b98a", 0.3) + cam(c, clarao(560, 900, 640, 0.9) + g(870, 1250, 1.5, `<path d="M-120 0 V-110 H120 V0Z" fill="#9a6538"/><path d="M-120 -110 L-96 -200 H144 L120 -110Z" fill="#b5763f"/><path d="M-120 -56 H120" stroke="#7d4f2a" stroke-width="9"/>`) + ela(440, 1260, 2.5, t, { pose: [[0, "oferece"], [0.9, "jarro"]], cara: [[0, "feliz"], [1, "riso"]], olhar: [[0, 0.8], [1, 0]], cima: -0.2, mao: t < 1 ? "" : g(-40, 40, 0.62, frasco()) }) + (t < 1 ? g(lerp(860, 440, ease(t)), lerp(1060, 1096, ease(t)) - 60 * S(ease(t) * PI), 1.55, frasco()) : ""));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V(8, 8, "ungiu de antemão o meu corpo", (t, d) => casaDentro([540, 740, 1.5], t) + multiplica("#c98a5a", 0.35) + clarao(540, 700, 1000, 1) + raios(540, 700, 1100, t, 26, 0.4) + J(540, 1520, lerp(3.5, 3.7, ease(t / d)), t, { pose: "peito", cara: [[0, "reza"], [1, "feliz"]], olhar: 0 }) + vezes(12, (i) => { const v = (t * 0.45 + i / 12) % 1, a = (i / 11 - 0.5) * 2.4; return `<ellipse cx="${n1(540 + S(a) * 205)}" cy="${n1(740 - C(a) * 200 + 170 * v)}" rx="7" ry="13" fill="#ffd772" opacity="${(1 - v).toFixed(2)}"/>`; }) + aroma(540, 520, t, 6, 620), { tr: "luz", som: [[0.3, "coro"]] }),
  V(8, 8, "para a sepultura.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return cam(c, ceu("tarde"), 0.08) + clarao(540, 700, 700, 0.6) + cam(c, monte(1000, 60, 1, "#a87a7a"), 0.35) + cam(c, `<path d="M-900 1130 Q540 1090 2300 1130 V2400 H-900Z" fill="#7a9a62"/>` + sepulcro(520, 1150, 1.2, 1, t) + g(-120, 1150, 1.6, oliveira(t, 1)) + g(1330, 1150, 1.7, oliveira(t, 3)) + vezes(8, (i) => g(-300 + i * 240, 1230 + (i % 2) * 60, 1.1, flor(t, i, ["#fff", "#e9b9e6", "#ffe9a8"][i % 3])))) + petalas(t, 12, "#fff");
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V(9, 9, "Em verdade vos digo:", (t, d) => casaDentro([540, 740, 1.3], t) + clarao(540, 780, 860, 0.85) + raios(540, 780, 900, t, 22, 0.25) + J(620, 1440, 3, t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.8, 0.4]] }) + ela(180, 1400, 2.4, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 }), { tr: "luz" }),
  V(9, 9, "onde quer que este Evangelho for pregado,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.14], [d, 540, 770, 1]]);
    return colinas(c, t) + cam(c, clarao(540, 820, 620, 0.7) + multidao(t, [-330, -130, 70, 1010, 1210, 1410], 1180, 1.6, ["mulher2", "homem", "idosa", "homem2", "mulher", "idoso"], (i) => ({ dir: i < 3 ? 1 : -1, olhar: 0.7, cima: 0.3, cara: "riso", pose: i % 2 ? "maos" : "peito" })) + P("evangelista", 540, 1190, 2.2, t, { pose: "oferece", fala: 1, cara: "riso", olhar: S(t * 2) * 0.7, roupa: { aureola: 1 } }) + g(555, 990, 0.95, rolo(t, 0.95, lerp(0.4, 1, sai(t / 0.8)), 4)) + P("menino2", 250, 1280, 2, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.6 }) + P("menina", 840, 1280, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.6, k: 3 }));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  V(9, 9, "e o será no mundo inteiro,", (t, d) => cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 110, 1300) + clarao(540, 680, 900, 0.8) + g(540, 680, 2.1, mundo(1, S(t * 0.5) * 8)) + [[430, 520], [650, 480], [560, 700], [380, 700], [720, 640], [480, 860], [690, 820], [590, 590], [330, 600]].map(([x, y], i) => clarao(x, y, 110 * pop(t, 0.1 + i * 0.15, 0.4), 1) + estrelinha(x, y, 1.1 * pop(t, 0.1 + i * 0.15, 0.4), 0)).join(""), { tr: "funde", som: [[0.3, "coro"]] }),
  V(9, 9, "também se contará, em sua memória,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 960, 620, 0.85) + P("idosa", 540, 1210, 2.3, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2.4) * 0.7, cima: -0.2 }) + P("menino", 220, 1260, 2.2, t, { ajoelha: 1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + P("menina2", 860, 1260, 2.2, t, { dir: -1, ajoelha: 1, pose: "queixo", cara: "riso", olhar: 0.7, cima: 0.4, k: 5 }) + P("menina", 1060, 1240, 2.1, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.3, k: 2 }) + g(370, 1280, 1.5, lamparina(t)));
  }, { tr: "funde" }),
  V(9, 9, "o que ela fez.”", (t, d) => cam([540, 740, 1], ceu("ouro"), 1) + clarao(540, 760, 1100, 1) + raios(540, 760, 1400, t, 28, 0.5) + ela(540, 1360, lerp(2.8, 3, ease(t / d)), t, { pose: "jarro", cara: [[0, "feliz"], [0.5, "riso"]], olhar: 0, cima: 0.1 }) + g(540, 1175, 1.5, frasco()) + petalas(t, 22, "#e9b9e6") + faiscas(540, 800, t, 0.1, 24, 560), { tr: "luz", som: [[0.1, "coro"]] }),
  V(10, 10, "Então Judas Iscariotes,", (t, d) => {
    const u = ease(t / d);
    return cenaculoFora(t) + multiplica("#4a4f88", 0.35) + clarao(1000, 700, 640, 0.5) + ap("judas", 520, 1490, lerp(3.4, 3.55, u), t, { pose: "peito", cara: "triste", olhar: [[0, 0.7], [0.8, 0.7], [1.4, -0.5]], cima: [[0, 0], [1.2, -0.6]] }) + nome("Judas", 540, 330, t, 0.15, 110);
  }, { tr: "funde", musica: "tenso", som: [[0.2, "sombra"]] }),
  V(10, 10, "um dos doze,", (t, d) => {
    const c = zum(t, d, 1, 1.05), x = lerp(830, 930, ease(t / d));
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(360, 860, 640, 0.85) + [["andre", -60, 0], ["tiago", 90, 0], ["filipe", 560, 0], ["simao", 690, 0], ["mateus", 10, 1], ["pedro", 160, 1], ["joao", 520, 1], ["tome", 650, 1]].map(([n, px, f]) => ap(n, px, f ? 1210 : 1110, f ? 1.55 : 1.4, t, { dir: px < 350 ? 1 : -1, cara: "riso", olhar: 0.6, pose: "maos" })).join("") + J(345, 1215, 1.95, t, { pose: "peito", fala: 1, cara: "riso", olhar: [[0, 0], [0.7, 0.8]] }) + multiplicaLocal(1060, 900) + ap("judas", x, 1240, 2, t, { dir: 1, anda: "anda", cara: "triste", olhar: -0.4, cima: -0.4 }));
  }, { som: [[0.2, "passos"]] }),
  V(10, 10, "foi procurar os chefes dos sacerdotes", (t, d) => {
    const x = lerp(120, 660, t / d), c = [lerp(460, 600, t / d), 780, 1.03];
    return rua(c, t, "noite", 0.7) + `<g opacity=".9">${lua(860, 360, 60, 0.35)}</g>` + cam(c, `<path d="M${n1(x - 40)} 1215 L${n1(x - 420)} 1300 L${n1(x - 300)} 1320 L${n1(x + 30)} 1222Z" fill="#1b1f42" opacity=".55"/>` + ap("judas", x, 1215, 2, t, { anda: "anda", pose: "abraca", cara: "triste", olhar: [[0, 0.6], [1, -0.7], [1.7, 0.6]] }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  V(10, 10, "para lhes entregar Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return camara(c, t) + cam(c, ap("judas", 230, 1240, 2.2, t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: 1, cara: "triste", olhar: 0.7 }) + chefe(0, 700, 1230, 2.2, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + chefe(3, 950, 1240, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + g(465, 1250, 1.4, vela(t)));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V(11, 11, "Ao ouvirem isso, eles se alegraram", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return camara(c, t) + cam(c, chefe(1, 200, 1290, 2.4, t, { pose: [[0, "maos"], [1, "peito"]], cara: [[0, "surpresa"], [0.6, "feliz"]], olhar: 0.7 }) + chefe(4, 890, 1290, 2.4, t, { dir: -1, pose: "maos", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7 }) + chefe(0, 545, 1310, 2.6, t, { pose: [[0, "queixo"], [0.8, "maos"]], cara: [[0, "surpresa"], [0.8, "feliz"]], olhar: [[0, -0.6], [1.2, 0.6]] }));
  }, {}),
  V(11, 11, "e prometeram dar-lhe dinheiro.", (t, d) => camara([540, 760, 1.4], t) + clarao(560, 960, 620, 0.7) + g(540, 1180, 1.4, mesa(500)) + g(230, 1146, 2.3, vela(t)) + maozona(lerp(1120, 930, sai(t / 0.7)), 1010, 186, 1.35, "#3f5f8a", PELE[0], { polegarBaixo: 1 }) + g(lerp(890, 660, sai(t / 0.7)), 1110, 2, bolsa(1), S(t * 3) * 3) + vezes(5, (i) => { const v = cl((t - 0.8 - i * 0.12) / 0.35); return v <= 0 ? "" : moeda(500 - i * 44, 1130 - 130 * (1 - v) * (1 - v), 0.95); }), { som: [[0.7, "batida"]] }),
  V(11, 11, "E Judas procurava uma ocasião oportuna", (t, d) => {
    const c = [lerp(600, 480, t / d), 780, 1.03];
    return colinas(c, t, "tarde") + cam(c, `<path d="M-900 1140 Q300 1100 2300 1140 V1290 Q1100 1270 -900 1300Z" fill="#efd9a0"/>` + clarao(840, 900, 420, 0.7) + J(820, 1200, 1.8, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 }) + P("menina", 660, 1235, 1.7, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("menino2", 970, 1235, 1.7, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.5 }) + ap("andre", 1110, 1205, 1.65, t, { dir: -1, olhar: 0.7, pose: "peito" }) + g(60, 1250, 3.3, oliveira(t, 1)) + ap("judas", 330, 1270, 2.2, t, { pose: "queixo", cara: "serio", olhar: [[0, 0.8], [1.1, -0.6], [1.7, 0.8]] }));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V(11, 11, "para entregá-lo.", (t, d) => colinas([540, 740, 1.4], t, "tarde") + multiplica("#4a4a80", 0.4 + 0.25 * ease(t / d)) + ap("judas", 540, 1500, lerp(3.4, 3.7, ease(t / d)), t, { pose: "peito", cara: "triste", olhar: [[0, 0.6], [0.6, 0]], cima: [[0, 0], [0.7, -0.8]], inclina: 6 }), { som: [[0.3, "sombra"]] }),
];
const cenaculoFora = (t) => rua([540, 740, 1.35], t, "noite", 0.6);
const multiplicaLocal = (x, y) => `<circle cx="${x + 200}" cy="${y}" r="520" fill="url(#treva)" opacity=".45"/>`;
