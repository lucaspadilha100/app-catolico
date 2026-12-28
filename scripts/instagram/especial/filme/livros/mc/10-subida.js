// inclui: 10-pecas.js
const vulto = (x, y, s, o = 1) => op(o, g(x, y, s, `<path d="M-44 0 V-118 Q-44 -176 0 -180 Q44 -176 44 -118 V0Z" fill="#141230"/><circle cy="-208" r="40" fill="#141230"/>`));
const penhasco = (c, t) => cam(c, ceu("tempestade"), 0.08) + cam(c, monte(1000, 60, 1, "#3f3f63"), 0.4) + cam(c, `<path d="M-900 1160 Q540 1110 2000 1160 V2400 H-900Z" fill="#2b2a48"/>`);
const coroaDeEspinhos = (s = 1) => g(0, 0, s, `<ellipse rx="112" ry="38" fill="none" stroke="#5a4028" stroke-width="17"/><ellipse rx="104" ry="30" fill="none" stroke="#8a6440" stroke-width="7" stroke-dasharray="22 12"/>${vezes(14, (i) => { const a = i * PI / 7; return `<path d="M${n1(C(a) * 112)} ${n1(S(a) * 38)} l${n1(C(a + 0.6) * 34)} ${n1(S(a + 0.6) * 22 - 12)}" stroke="#5a4028" stroke-width="8" stroke-linecap="round"/>`; })}`);
const subindo = (c, t, n, x, l, extra = "") => ladeira(c, t, n, extra + l.map(([k, dx, s, o], i) => { const px = x + dx, y = naLadeira(px) + 8, z = { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.4, ...o }; return k === "jesus" ? P("jesus", px, y, s, t, z) : DOZE[k] ? ap(k, px, y, s, t, z) : P(k, px, y, s, t, z); }).join(""));
const lugar = (x, y, s, t, u) => clarao(x, y - 170 * s, 380 * s * u, 0.95) + op(u, g(x, y, s, `<path d="M-100 0 V-290 Q0 -370 100 -290 V0Z" fill="#fff8dc"/><path d="M-100 0 V-290 Q0 -370 100 -290 V0" fill="none" stroke="${OURO}" stroke-width="16"/><rect x="-126" y="-104" width="34" height="108" rx="12" fill="${OURO}"/><rect x="92" y="-104" width="34" height="108" rx="12" fill="${OURO}"/>`));
const bacia = (t, s = 1) => g(0, 0, s, `<path d="M-120 -40 Q-104 36 0 38 Q104 36 120 -40Z" fill="#b5714a"/><ellipse cy="-40" rx="120" ry="26" fill="#8a5232"/><ellipse cy="-38" rx="104" ry="19" fill="#6fc0e6"/><path d="M-60 -40 q${n1(20 + S(t * 6) * 8)} -10 40 0 t40 0" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>`);
const saco2 = () => `<path d="M-60 0 Q-84 -80 -22 -112 H22 Q84 -80 60 0Z" fill="#b98a5a"/><path d="M-26 -112 L-40 -140 M26 -112 L40 -140 M0 -112 V-142" stroke="#8a5f38" stroke-width="15" stroke-linecap="round"/>`;
const jarra = `<path d="M-30 0 Q-74 -70 -28 -126 H30 Q74 -70 30 0Z" fill="#c9714a"/><path d="M34 -110 Q92 -96 48 -34" stroke="#c9714a" stroke-width="16" fill="none"/><ellipse cy="-126" rx="30" ry="9" fill="#8a4a2e"/>`;

const planos = [
  V10(1, 32, "Estavam no caminho, subindo para Jerusalém,", (t, d) => {
    const x = 60 + t * 80, c = [x + 250, naLadeira(x) - 370, 1];
    return subindo(c, t, "ouro", x, [["simao", -340, 1.5], ["filipe", -200, 1.5], ["tiago", -60, 1.5], ["joao", 80, 1.5], ["andre", 220, 1.5], ["pedro", 360, 1.55], ["jesus", 610, 1.75, { cara: "serio", cima: 0.6 }]], g(1190, naLadeira(1190) + 60, 1, cidade(0, 0, 1.05)));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"], [1.2, "passos"], [2, "passos"]] }),
  V10(1, 32, "e Jesus ia à frente deles.", (t, d) => {
    const x = 520 + 60 * t, c = [x, 790, 1.05];
    return estrada(c, t, "ouro") + clarao(1000, 720, 760, 0.8) + cam(c, [["andre", -330, 1.35], ["joao", -470, 1.3], ["tiago", -600, 1.35]].map(([n, dx, s], i) => ap(n, x + dx, 1140 + (i % 2) * 12, s, t, { anda: "anda", cara: "serio", olhar: 0.7 })).join("") + P("jesus", x + 60, 1215, 2.7, t, { anda: "anda", cara: "serio", olhar: 0.7, cima: 0.3 })) + folhasAoVento(t, 5);
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  V10(2, 32, "Os discípulos estavam espantados", (t, d) => {
    const c = chaves(t, [[0, 330, 790, 1.24], [d, 750, 790, 1.24]]);
    return estrada(c, t, "tarde", "#e6bd86") + cam(c, [["pedro", 130, "abre"], ["andre", 330, "maos"], ["joao", 540, "cobre"], ["mateus", 750, "peito"], ["simao", 960, "queixo"]].map(([n, x, p], i) => ap(n, x, 1205 + (i % 2) * 26, 2.2, t, { anda: "anda", pose: p, cara: "surpresa", olhar: i % 2 ? 0.7 : -0.6 })).join(""));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V10(2, 32, "e o seguiam com medo.", (t, d) => {
    const x = 480 + 50 * t, c = [x, 790, 1.04], q = S(t * 34) * 2.5;
    return estrada(c, t, "tarde", "#c99a78") + multiplica("#5a5590", 0.35) + cam(c, [["tadeu", -400], ["filipe", -270], ["tome", -140], ["menor", 0], ["andre", 140], ["pedro", 290]].map(([n, dx], i) => ap(n, x + dx + q * (i % 2 ? 1 : -1), 1200 + (i % 2) * 26, 1.9, t * 0.8, { anda: "anda", pose: i % 2 ? "abraca" : "maos", cara: i % 2 ? "surpresa" : "triste", olhar: S(t * 3 + i) * 0.8 })).join("") + g(x + 440, 1255, 1.2, galinha(t, 0, { corre: 1, susto: 1 }))) + rajada(t, 6) + folhasAoVento(t, 8);
  }, { som: [[0.1, "vento"], [0.7, "passos"]] }),
  V10(3, 32, "Jesus chamou outra vez os doze à parte", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.16], [d, 540, 790, 1]]), u = (i) => sai((t - i * 0.04) / 0.7);
    return colinas(c, t, "tarde") + g(1010, 1130, 3.2, arvore(t, 2, "#6f8f4a", "#5a7a3c")) + cam(c, NOMES.slice(0, 7).map((n, i) => ap(n, lerp(i < 3 ? -260 : 1340, 90 + i * 150, u(i)), 1085 + (i % 2) * 16, 1.4, t, { dir: i < 3 ? 1 : -1, anda: u(i) < 0.96 ? "anda" : 0, cara: "serio", olhar: 0.5, cima: -0.2 })).join("") + P("jesus", 540, 1185, 2.05, t, { pose: [[0, "abre"], [0.9, "maos"]], cara: [[0, "feliz"], [1.2, "serio"]], olhar: S(t * 2) * 0.5 }) + NOMES.slice(7).map((n, i) => ap(n, lerp(i < 2 ? -260 : 1340, [60, 250, 800, 940, 1060][i], u(i + 6)), 1300 - (i % 2) * 20, 1.65, t, { dir: i < 2 ? 1 : -1, anda: u(i + 6) < 0.96 ? "anda" : 0, cara: "surpresa", olhar: 0.7, cima: 0.4 })).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "passos"]] }),
  V10(3, 32, "e começou a dizer o que ia acontecer com ele:", (t, d) => colinas([540, 740, 1.45], t, "tarde") + multiplica("#5a5090", 0.25 * ease(t / d)) + clarao(560, 740, 800, 0.6) + ap("pedro", 130, 1480, 2.4, t, { pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.6 }) + ap("joao", 990, 1480, 2.4, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.6 }) + P("jesus", 560, 1500, lerp(3.2, 3.4, t / d), t, { pose: [[0, "maos"], [1, "peito"]], fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: [[0, -0.6], [1.5, 0.6]] })),
  V10(4, 33, "“Eis que subimos a Jerusalém,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.02], [d, 530, 740, 1.25]]);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(720, 640, 760, 0.8), 0.4) + cam(c, monte(1030, 40, 1, "#a8644a"), 0.5) + cam(c, cidade(720, 960, 0.95, 1), 0.8) + cam(c, monte(1160, 14, 2, "#7d5a3c") + P("jesus", 270, 1210, 2.4, t, { pose: [[0, "parado"], [0.4, "aponta"]], fala: 1, cara: "serio", olhar: 0.8, cima: 0.3 }));
  }, { tr: "funde" }),
  V10(4, 33, "e o Filho do Homem será entregue", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.04];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 70, 900) + cam(c, `<path d="M-900 1100 Q540 1040 2000 1100 V2400 H-900Z" fill="#26315a"/>` + [-240, 90, 330, 860, 1080, 1330].map((x, i) => g(x, 1100, 1.7, arvore(t, i, "#3d5a5f", "#2f484f"))).join("") + vezes(8, (i) => { const x = lerp(1240 + i * 100, 660 + i * 115, u), y = 1150 + (i % 2) * 36; return vulto(x, y, 1.05) + g(x + 62, y - 250, 1, chama(t + i, 1.1)) + `<path d="M${n1(x + 40)} ${y - 60} L${n1(x + 62)} ${y - 246}" stroke="#141230" stroke-width="13"/>`; }) + clarao(310, 900, 560, 0.75) + P("jesus", 310, 1220, 2.35, t, { pose: [[0, "ora"], [0.9, "parado"]], cara: [[0, "reza"], [0.8, "serio"]], olhar: [[0, 0], [0.9, 0.7]] }));
  }, { tr: "funde", som: [[0.1, "sombra"], [0.8, "passos"]] }),
  ...[["aos chefes dos sacerdotes,", 0, { tr: "funde", som: [[0.2, "sombra"]] }], ["aos escribas e aos anciãos.", 1, { som: [[0.3, "batida"]] }]].map(([texto, b, o]) => V10(4, 33, texto, (t, d) => {
    const c = b ? [lerp(600, 760, t / d), 800, 1.3] : [lerp(330, 280, t / d), 800, 1.3], q = b ? (t < d * 0.45 ? 1 : 2) : 0;
    return sinagoga(c, t) + multiplica("#4a4470", 0.58) + cam(c, clarao(540, 1000, 420, 0.7) + [["simeao", 110, 0, { tunica: "#f1e8d2", manto: "#8a5a2e", turbante: "#fff6e0" }], ["fariseu", 330, 1, {}], ["homem", 740, 1, { turbante: "#efe3c8", tunica: "#cdb6d6", manto: "#6d4a7f" }], ["idoso", 960, 2, { turbante: "#fff6e0", tunica: "#d9c79a", manto: "#4f5f8a" }]].map(([n, x, k, r], i) => P(n, x, 1190, 2.05, t, { dir: x < 540 ? 1 : -1, pose: k === q ? "queixo" : "cruza", cara: "serio", olhar: 0.8, k: i * 3, tomba: k === q ? 6 : 0, roupa: r })).join("") + g(540, 1230, 1.5, `<rect x="-46" y="-120" width="92" height="130" fill="#6b4426"/>${g(0, -124, 1, lamparina(t))}`));
  }, o)),
  V10(4, 33, "Eles o condenarão à morte", (t, d) => {
    const u = ease((t - 0.2) / 0.8), c = [540, 780, lerp(1, 1.08, t / d)];
    return ret("#6a5c7c") + cam(c, vezes(18, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 190}" y="${240 + Math.floor(i / 6) * 260}" width="340" height="200" rx="12" fill="#fff" opacity=".035"/>`) + `<rect x="-900" y="1160" width="2900" height="1200" fill="#4a3f5c"/>` + clarao(480, 900, 760, 0.6) + g(lerp(1700, 1010, u), 640, 1.2, `<path d="M900 -110 L60 -40 L-250 20 Q-290 50 -250 72 L-60 60 Q-90 120 -30 124 Q-20 170 40 160 L900 130Z" fill="#241c38" opacity=".9"/>`, S(t * 5) * 1.5) + P("jesus", 440, 1220, 2.5, t, { pose: [[0, "parado"], [0.8, "peito"]], cara: "serio", olhar: [[0, 0.6], [1.1, 0]], cima: [[0, 0.3], [1.1, 0.6]] })) + multiplica("#5a5a90", 0.25 * u);
  }, { tr: "funde", som: [[0.3, "trovao"]] }),
  V10(4, 33, "e o entregarão aos gentios.", (t, d) => {
    const x = lerp(330, 640, t / d), c = [x, 790, 1.06];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, vezes(9, (i) => g(-420 + i * 260, 1010, 1, casa(230, 330 + (i % 3) * 70, ["#8f8494", "#9d8f98", "#857a8c"][i % 3]))), 0.6) + cam(c, `<path d="M-900 1070 H2300 V2400 H-900Z" fill="#8a7f80"/>` + P("soldado", x - 270, 1190, 2, t, { anda: "anda", cara: "serio", olhar: 0.6 }) + clarao(x, 860, 420, 0.5) + P("jesus", x, 1215, 2.2, t, { anda: "anda", pose: "ora", cara: "serio", olhar: 0.4 }) + P("soldado", x + 270, 1190, 2, t, { anda: "anda", cara: "serio", olhar: 0.6, k: 4 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V10(5, 34, "Vão zombar dele,", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.2, t / d)];
    return penhasco(c, t) + cam(c, clarao(540, 960, 520, 0.7) + [-250, -80, 1160, 1330].map((x, i) => vulto(x, 1190, 1.7 + (i % 2) * 0.15, 0.55)).join("") + g(540, 1240, 2.3, pedra(1.1)) + `<path d="M360 1040 Q540 970 720 1042 L770 1240 Q540 1180 320 1240Z" fill="#8f2f38"/><path d="M440 1010 Q470 1120 430 1210 M620 1010 Q610 1110 660 1210" stroke="#6f2029" stroke-width="12" fill="none" stroke-linecap="round"/>` + g(540, 975 + S(t * 2) * 4, 1.5, coroaDeEspinhos()));
  }, { tr: "funde", som: [[0, "vento"], [0.6, "sombra"]] }),
  V10(5, 34, "cuspir no seu rosto,", (t, d) => {
    const c = [540, 780, lerp(1, 1.12, t / d)];
    return penhasco(c, t) + cam(c, clarao(540, 780, 660, 0.9) + `<circle cx="544" cy="640" r="250" fill="none" stroke="${OURO}" stroke-width="13" opacity=".9"/><g style="filter:brightness(0)" opacity=".92">${P("jesus", 540, 1230, 2.7, t, { pose: "peito", cara: "reza", cima: -0.6, inclina: 7, roupa: { aureola: 0 } })}</g>` + [-300, -130, 1210, 1380].map((x, i) => vulto(x, 1250, 2 + (i % 2) * 0.2, 0.5)).join("")) + rajada(t, 5);
  }, { som: [[0.1, "sombra"], [0.6, "vento"]] }),
  V10(5, 34, "açoitá-lo", (t, d) => {
    const c = [540, 780, lerp(1.05, 1.16, t / d)];
    return penhasco(c, t) + cam(c, clarao(540, 820, 620, 0.75) + `<rect x="430" y="560" width="220" height="50" rx="10" fill="#a99fae"/><rect x="460" y="600" width="160" height="600" fill="#8f8596"/><rect x="566" y="600" width="54" height="600" fill="#000" opacity=".14"/><rect x="420" y="1180" width="240" height="60" rx="10" fill="#a99fae"/>` + vezes(4, (i) => `<path d="M452 ${820 + i * 30} Q540 ${852 + i * 30} 628 ${816 + i * 30}" stroke="${i % 2 ? "#b58f5a" : "#c9a36a"}" stroke-width="24" fill="none" stroke-linecap="round"/>`) + `<path d="M620 900 Q${n1(690 + S(t * 3) * 10)} 980 ${n1(656 + S(t * 3) * 16)} 1090" stroke="#c9a36a" stroke-width="20" fill="none" stroke-linecap="round"/>`) + chuva(t, 50, 0.4);
  }, { som: [[0.1, "trovao"]] }),
  V10(5, 34, "e tirar-lhe a vida;", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.24], [d, 540, 760, 1.02]]);
    return cam(c, ceu("tempestade"), 0.08) + cam(c, clarao(540, 620, 620, 0.85) + raios(540, 600, 800, t, 20, 0.2), 0.7) + cam(c, `<path d="M-800 1200 Q200 1120 440 860 Q540 800 640 860 Q880 1120 1900 1200 V2400 H-800Z" fill="#33304a"/>` + cruzes(330, 1010, 0.8, "#191628") + cruzes(750, 1010, 0.8, "#191628") + cruzes(540, 850, 1.35, "#191628") + P("mulher", 420, 1185, 1.5, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.4 }) + P("evangelista", 640, 1185, 1.55, t, { dir: -1, pose: "ora", cara: "triste", cima: 0.8, olhar: 0.3, roupa: { aureola: 0 } }));
  }, { tr: "funde", som: [[0, "trovao"], [0.8, "vento"]] }),
  V10(5, 34, "e ao terceiro dia ele ressuscitará.”", (t, d) => {
    const u = ease((t - 0.3) / 0.8), v = ease((t - 0.9) / 0.6), c = chaves(t, [[0, 540, 840, 1.2], [d, 540, 780, 1]]);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, monte(1020, 50, 1, "#9a8a7a"), 0.4) + cam(c, monte(1140, 16, 2, "#8fae62") + sepulcro(560, 1150, 1.5, u, t) + (v > 0 ? op(v, gloria(530, 1180 + 30 * v, lerp(1.4, 2.2, v), t, 1, { pose: [[0, "peito"], [1.3, "abre"]], cara: "riso" })) : "") + vezes(12, (i) => g(-300 + i * 150, 1225 + (i % 2) * 24, 0.9 * pop(t, 0.7 + i * 0.06), flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff"][i % 3])))) + faiscas(540, 850, t, 0.8, 30, 620);
  }, { tr: "luz", musica: "gloria", som: [[0.3, "porta"], [0.7, "coro"]] }),

  V10(6, 35, "Então Tiago e João, filhos de Zebedeu,", (t, d) => {
    const h = d * 0.52, c = chaves(t, [[0, 540, 780, 1.06], [d, 540, 780, 1.14]]), p = S(t * 12);
    return estrada(c, t) + cam(c, ap("tiago", 320, 1205, 2.05, t, { pose: "peito", cara: "riso", olhar: 0.7, tomba: t < h ? 0 : p * 1.5 }) + ap("joao", 770, 1215, 1.95, t, { dir: -1, pose: [[0, "maos"], [h, "parado"]], cara: "riso", olhar: 0.7 })) + (t < h ? "" : balao(560, 500, 1.2 * pop(t, h, 0.35), g(0, 48, 0.42, barco(t, "", {})) + g(0, 34, 0.4, P("idoso", 0, 0, 1.5, t, { pose: "puxa", cara: "riso" }))));
  }, { tr: "desliza", som: [[0.3, "passos"], [1.4, "batida"]] }),
  V10(6, 35, "aproximaram-se dele e disseram:", (t, d) => {
    const u = sai(t / 0.9), c = [540, 790, 1.04];
    return estrada(c, t) + cam(c, clarao(830, 840, 440, 0.5) + P("jesus", 850, 1200, 2.35, t, { dir: -1, pose: [[0, "parado"], [0.8, "maos"]], cara: "feliz", olhar: 0.7 }) + ap("joao", lerp(-420, 170, u), 1205, 2.05, t, { anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "maos", cara: "riso", olhar: 0.7 }) + ap("tiago", lerp(-200, 430, u), 1225, 2.15, t, { anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "estende", fala: [[0, 0], [1, 1]], cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  V10(7, 35, "“Mestre, queremos que nos concedas", (t, d) => estrada([540, 760, 1.3], t) + ap("tiago", 310, 1460 + salto(t, 0.3, 40, 0.35), 2.9, t, { pose: [[0, "maos"], [0.4, "abre"], [1.2, "ora"]], fala: 1, cara: "riso", olhar: 0.6, cima: 0.4 }) + ap("joao", 780, 1470 + salto(t, 0.7, 40, 0.35), 2.8, t, { pose: [[0, "peito"], [0.8, "ora"]], fala: 1, cara: "riso", olhar: 0.6, cima: 0.4 }), { som: [[0.7, "batida"]] }),
  V10(7, 35, "tudo o que te pedirmos.”", (t, d) => {
    const c = [540, 790, 1.08];
    return estrada(c, t) + cam(c, P("jesus", 850, 1200, 2.35, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.2 }) + ap("joao", 150, 1215, 2.1, t, { pose: "ora", fala: 1, cara: "riso", olhar: 0.7, cima: 0.4 }) + ap("tiago", 430, 1225, 2.15, t, { pose: [[0, "maos"], [0.6, "peito"]], fala: 1, cara: "riso", olhar: 0.7, cima: 0.4 }) + ap("pedro", -160, 1200, 2, t, { pose: "ouvido", cara: "surpresa", olhar: 0.8, inclina: 8 }) + g(620, 1285, 1.1, galinha(t, 1, { bica: 1 })));
  }, { som: [[0.9, "risada"]] }),
  V10(8, 36, "Ele lhes perguntou: “Que quereis que eu vos faça?”", (t, d) => estrada([540, 740, lerp(1.35, 1.48, t / d)], t, "ouro") + clarao(560, 730, 800, 0.65) + ap("tiago", 110, 1560, 2.5, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.8 }) + P("jesus", 600, 1500, 3.4, t, { dir: -1, pose: [[0, "maos"], [1.3, "peito"]], fala: [[0, 0], [1.1, 1]], cara: "feliz", olhar: [[0, 0.6], [1.8, 0.2], [2.4, 0.6]], cima: -0.2, inclina: [[0, 0], [1.3, 6]] }), { tr: "funde", musica: "sereno" }),
  V10(9, 37, "Eles responderam: “Concede-nos que, na tua glória,", (t, d) => {
    const u = ease((t - 0.9) / 0.9);
    return estrada([540, 760, 1.25], t) + op(u, reino([540, 700, 1], t) + clarao(540, 620, 520, 0.9) + g(540, 850, 1.1, trono) + P("jesus", 540, 830, 1.45, t, { pose: "abre", cara: "feliz" })) + ap("tiago", 220, 1500, 2.4, t, { pose: [[0, "maos"], [1, "alto"]], fala: 1, cara: "riso", olhar: 0.5, cima: [[0, 0.2], [1, 0.9]] }) + ap("joao", 860, 1500, 2.35, t, { dir: -1, pose: [[0, "peito"], [1.1, "alto"]], fala: 1, cara: "riso", olhar: 0.5, cima: [[0, 0.2], [1, 0.9]] });
  }, { tr: "funde", som: [[1, "coro"]] }),
  V10(9, 37, "nos sentemos um à tua direita", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.04], [d, 440, 790, 1.18]]), h = d * 0.45;
    return reino(c, t) + cam(c, clarao(540, 900, 500, 0.9) + g(540, 1180, 1.4, trono) + P("jesus", 540, 1150, 1.8, t, { pose: "maos", cara: "feliz", olhar: -0.6 }) + [-1, 1].map((l) => g(540 + l * 340, 1190, 1.15, banquinho())).join("") + ap("tiago", 200, 1195 + salto(t, h - 0.25, 150, 0.4), 1.75, t, { pose: [[0, "corre"], [h, "alegria"]], cara: "riso", olhar: 0.5 }) + ap("joao", 830, 1300, 1.6, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.8, "batida"], [1, "risada"]] }),
  V10(9, 37, "e outro à tua esquerda.”", (t, d) => {
    const c = chaves(t, [[0, 640, 790, 1.18], [d, 540, 790, 1.04]]), h = 0.55, u = sai(t / h), cor = t > h + 0.2 ? 16 * S((t - h) * 9) * Math.max(0, 1 - (t - h)) : 0;
    return reino(c, t) + cam(c, clarao(540, 900, 500, 0.9) + g(540, 1180, 1.4, trono) + P("jesus", 540, 1150, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.6 }) + [-1, 1].map((l) => g(540 + l * 340, 1190, 1.15, banquinho(), l > 0 ? cor * 0.4 : 0)).join("") + ap("tiago", 200, 1195, 1.75, t, { pose: "acena", cara: "riso", olhar: 0.5 }) + ap("joao", lerp(800, 880, u), 1195 - 150 * S(u * PI), 1.75, t, { dir: -1, pose: [[0, "corre"], [h, "abre"], [h + 0.8, "alegria"]], cara: [[0, "riso"], [h, "surpresa"], [h + 0.8, "riso"]], olhar: 0.5, tomba: cor }));
  }, { som: [[0.55, "batida"], [0.9, "risada"]] }),
  V10(10, 38, "Jesus lhes disse: “Não sabeis o que pedis.", (t, d) => {
    const h = d * 0.5, q = pop(t, 0, 0.3);
    return estrada([540, 760, 1.3], t) + ap("tiago", 880, 1510, 2.4, t, { dir: -1, pose: [[0, "peito"], [h, "coca"]], cara: [[0, "riso"], [h, "surpresa"]], olhar: 0.7, cima: 0.6 }) + P("jesus", 410, 1480, 3.05, t, { pose: [[0, "maos"], [h, "peito"]], cara: [[0, "feliz"], [h, "serio"]], fala: 1, olhar: 0.7, cima: [[0, 0.3], [h, 0]] }) + (t < h ? balao(810, 450, 1.25 * q, g(-60, 60, 0.42, banquinho()) + g(80, 60, 0.42, banquinho()) + g(-60, 58, 0.42, ap("tiago", 0, 0, 1.35, t, { cara: "riso" })) + g(80, 58, 0.42, ap("joao", 0, 0, 1.35, t, { cara: "riso" }))) : estouro(810, 410, t, h, 260));
  }, { tr: "funde", som: [[1.4, "estouro"]] }),
  V10(11, 38, "Podeis beber o cálice que eu vou beber,", (t, d) => {
    const u = ease(t / d), y = lerp(1300, 1080, sai(t / 0.8));
    return estrada([540, 720, 1.5], t, "tarde") + multiplica("#5a4a80", 0.4 * u) + clarao(540, 800, 900, 0.7) + P("jesus", 540, 1560, 3.7, t, { pose: "maos", cara: "serio", fala: 1, cima: [[0, -0.5], [1.2, -0.5], [1.8, 0.1]] }) + g(540, y, 1.05, calice(1, 1) + op(u, g(0, 6, 0.3, cruzes(0, 0, 1, "#8a5a1e"))));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V10(12, 38, "ou ser batizados com o batismo", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.12, u)], onda = (y, a, f, cor, o) => `<path d="M-900 ${y} ${vezes(60, (i) => `L${-900 + i * 50} ${n1(y + S(i * 0.5 + t * f) * a)} `)} V2400 H-900Z" fill="${cor}" opacity="${o}"/>`;
    return cam(c, ceu("tempestade"), 0.08) + feixe(540, -200, 540, 1000, 100, 420, 0.85) + clarao(540, 700, 620, 0.7) + cam(c, onda(lerp(1010, 930, u), 22, 2.4, "#2f4f86", 1) + clarao(540, 1000, 520, 0.6) + `<path d="M330 1060 Q540 ${n1(1020 + S(t * 3) * 10)} 750 1060 M240 1110 Q540 ${n1(1070 + S(t * 3 + 1) * 12)} 840 1110" stroke="#cfe6ff" stroke-width="11" fill="none" stroke-linecap="round" opacity=".7"/>` + onda(lerp(1200, 1080, u), 26, 3, "#223a6b", 0.94)) + faiscas(540, 880, t, 0.4, 18, 420) + chuva(t, 40, 0.3);
  }, { tr: "funde", som: [[0.1, "agua"], [0.9, "agua"]] }),
  V10(12, 38, "com que eu vou ser batizado?”", (t, d) => estrada([540, 730, 1.5], t, "tarde") + multiplica("#4a4a80", 0.42) + clarao(560, 720, 820, 0.75) + P("jesus", 560, 1530, 3.6, t, { pose: [[0, "maos"], [0.5, "peito"]], fala: 1, cara: "serio", olhar: [[0, -0.6], [0.9, 0], [1.3, 0.4]], cima: [[0, 0], [0.9, 0.4]] }) + ap("joao", 80, 1600, 2.3, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.9 }), { tr: "funde" }),
  V10(13, 39, "Eles responderam: “Podemos.”", (t, d) => {
    const h = d * 0.5;
    return estrada([540, 760, 1.3], t) + ap("tiago", 300, 1450 + salto(t, h, 60, 0.35), 2.9, t, { pose: [[0, "maos"], [h, "ergue"]], fala: [[0, 0], [h, 2]], cara: [[0, "serio"], [h, "riso"]], olhar: [[0, 0.8], [h, 0.2]] }) + ap("joao", 780, 1455 + salto(t, h + 0.08, 60, 0.35), 2.85, t, { dir: -1, pose: [[0, "peito"], [h, "ergue"]], fala: [[0, 0], [h, 2]], cara: [[0, "serio"], [h, "riso"]], olhar: [[0, 0.8], [h, 0.2]] });
  }, { tr: "funde", som: [[1, "batida"]] }),
  V10(14, 39, "E Jesus lhes disse: “De fato, bebereis o cálice", (t, d) => {
    const x = 60 + t * 90, c = [x + 230, naLadeira(x) - 240, 1];
    return subindo(c, t, "tempestade", x, [["joao", 40, 1.9, { cara: "serio", olhar: 0.7, cima: 0.7, tomba: 8 }], ["tiago", 310, 1.9, { pose: "estende", cara: "serio", olhar: 0.7, cima: 0.7, tomba: 8 }]], clarao(x + 670, naLadeira(x + 670) - 130, 760, 0.9) + raios(x + 670, naLadeira(x + 670) - 130, 760, t, 20, 0.5) + g(x + 670, naLadeira(x + 670) - 90 + S(t * 3) * 12, 1.25, calice(1, 1))) + chuva(t, 45, 0.35) + rajada(t, 5);
  }, { tr: "funde", som: [[0, "vento"], [1.6, "coro"]] }),
  V10(14, 39, "que eu vou beber e sereis batizados com o batismo", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, t / d)], h = d * 0.36;
    return jordao(c, t, "ouro") + cam(c, feixe(540, -300, 540, 1200, 140, 760, 0.85) + clarao(540, 820, 720, 0.8) + ap("tiago", 350, 1175, 2.2, t, { pose: [[0, "peito"], [h, "ora"]], cara: "reza", cima: 0.3 }) + ap("joao", 730, 1180, 2.15, t, { dir: -1, pose: [[0, "peito"], [h, "ora"]], cara: "reza", cima: 0.3 }) + `<path d="M-900 1060 ${vezes(60, (i) => `L${-900 + i * 50} ${n1(1062 + S(i * 1.1 + t * 4) * 7)} `)} V1300 H-900Z" fill="#3f9fd0" opacity=".9"/>` + [350, 730].map((x, i) => vezes(2, (j) => `<ellipse cx="${x}" cy="${1084 + j * 22}" rx="${n1(110 + j * 40 + 14 * S(t * 4 + i + j))}" ry="${12 + j * 5}" fill="none" stroke="#fff" stroke-width="6" opacity=".65"/>`)).join("")) + faiscas(540, 700, t, h, 20, 480);
  }, { tr: "luz", som: [[0.4, "agua"], [1.4, "coro"]] }),
  V10(14, 39, "com que eu vou ser batizado.", (t, d) => {
    const u = ease((t - 0.3) / 0.6), c = [540, 790, lerp(1.02, 1.12, t / d)];
    return colinas(c, t, "ouro") + clarao(540, 700, 900, 0.8) + cam(c, op(u, cruzes(540, 1090, 1.75, "#c98f3a")) + ap("tiago", 310, 1210, 2.35, t, { pose: "alto", cara: "feliz", olhar: 0.4, cima: 0.7, mao: g(0, 20, 0.62, palma(1, S(t * 2) * 5)) }) + ap("joao", 770, 1215, 2.3, t, { dir: -1, pose: "carrega", cara: "feliz", olhar: 0.4, cima: 0.7 }) + g(770, 1010, 0.62, calice(1, 1))) + faiscas(540, 640, t, 0.6, 20, 460);
  }, { tr: "luz" }),
  V10(15, 40, "Mas não cabe a mim conceder-vos o lugar", (t, d) => {
    const h = d * 0.5, c = chaves(t, [[0, 460, 790, 1.1], [h, 460, 790, 1.14], [h + 0.5, 620, 790, 1.14]]);
    return reino(c, t) + cam(c, g(540, 1180, 1.4, trono) + clarao(540, 940, 460, 0.8) + lugar(210, 1190, 1.15, t, 0.45 + 0.55 * pop(t, 0.6, 0.5)) + lugar(870, 1190, 1.15, t, 0.45 + 0.55 * pop(t, h + 0.1, 0.5)) + ap("tiago", 400, 1260, 1.75, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.3 }) + ap("joao", 680, 1260, 1.7, t, { pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.3 }));
  }, { tr: "luz", som: [[0.6, "batida"], [2, "batida"]] }),
  V10(15, 40, "à minha direita ou à minha esquerda;", (t, d) => estrada([540, 730, 1.45], t, "ouro") + clarao(540, 720, 700, 0.6) + P("jesus", 540, 1520, lerp(3.3, 3.6, t / d), t, { pose: [[0, "maos"], [0.6, "peito"]], fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.8, 0.5]], cima: [[0, 0], [1, 0.6]] }), { tr: "funde" }),
  V10(15, 40, "esse lugar é daqueles para quem foi preparado.”", (t, d) => {
    const u = sai(t / 0.9), c = chaves(t, [[0, 540, 560, 1.18], [d, 540, 770, 1]]);
    return reino(c, t) + cam(c, feixe(540, -300, 540, 1200, 100, 480 * u, 0.9) + clarao(540, 200, 900, 1) + raios(540, 200, 1100, t, 26, 0.6) + [-1, 1].map((l, i) => lugar(540 + l * 290, 1180, 1.4, t, pop(t, 0.35 + i * 0.35, 0.5))).join("")) + faiscas(540, 900, t, 0.8, 30, 560);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V10(16, 41, "Ouvindo isso, os outros dez", (t, d) => {
    const c = [540, 780, 1.02], l = [["pedro", 90, 1210, 2.05], ["andre", 280, 1180, 1.95], ["mateus", 470, 1215, 2.05], ["filipe", 660, 1180, 1.95], ["tome", 850, 1215, 2.05], ["simao", 1030, 1180, 1.95], ["tadeu", -100, 1180, 1.95], ["bartolomeu", 1210, 1215, 2.05], ["menor", -290, 1215, 2], ["judas", 1390, 1180, 1.95]];
    return estrada(c, t) + cam(c, l.sort((a, b) => a[2] - b[2]).map(([n, x, y, s], i) => ap(n, x, y - 34 * S(cl((t - 0.2 - i * 0.05) / 0.35) * PI), s, t, { dir: x > 540 ? -1 : 1, pose: [[0, "parado"], [0.2 + i * 0.05, i % 2 ? "ouvido" : "peito"]], cara: "surpresa", olhar: 0.6 })).join(""));
  }, { tr: "desliza", som: [[0.3, "estouro"]] }),
  V10(16, 41, "começaram a ficar indignados com Tiago e João.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.12], [d, 540, 790, 1.02]]), q = S(t * 30) * 3, l = [["filipe", -120, 1190, 1], ["pedro", 100, 1210, 1], ["andre", 290, 1150, 1], ["simao", 800, 1150, -1], ["mateus", 990, 1210, -1], ["tome", 1210, 1190, -1]];
    return estrada(c, t) + multiplica("#d9705a", 0.16) + cam(c, l.map(([n, x, y, e], i) => ap(n, x, y, 1.95, t, { dir: e, pose: i % 2 ? "cruza" : "peito", fala: 2, cara: "bravo", olhar: 0.8, cima: -0.3, tomba: 6 + S(t * 9 + i) * 4 }) + fumaceira(x, y - 500, t, i * 0.2)).join("") + ap("tiago", 465 + q, 1255, 1.8, t, { ajoelha: 1, pose: "peito", cara: "surpresa", olhar: S(t * 6) * 0.8, cima: 0.4 }) + ap("joao", 635 - q, 1255, 1.75, t, { ajoelha: 1, dir: -1, pose: "peito", cara: "surpresa", olhar: S(t * 6) * 0.8, cima: 0.4 }));
  }, { som: [[0.1, "sombra"], [1.4, "risada"]] }),
  V10(17, 42, "Jesus os chamou e lhes disse:", (t, d) => {
    const u = sai((t - 0.2) / 0.8), c = [540, 790, 1.05];
    return estrada(c, t, "ouro") + cam(c, clarao(540, 820, 560, 0.6) + P("jesus", 540, 1140, 2.3, t, { pose: [[0, "abre"], [1, "maos"]], cara: "feliz", fala: [[0, 0], [1.1, 1]], olhar: S(t * 2.4) * 0.6 }) + [["mateus", -130, 1], ["pedro", 70, 1], ["tiago", 280, 1], ["joao", 800, -1], ["andre", 1010, -1], ["simao", 1210, -1]].map(([n, x, e], i) => ap(n, x - e * 240 * (1 - u), 1230 + (i % 2) * 24, 1.95, t, { dir: e, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "maos", cara: "triste", olhar: 0.5, cima: [[0, -0.7], [1.3, 0.5]] })).join(""));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V10(17, 42, "“Sabeis que os que têm autoridade sobre os povos", (t, d) => {
    const c = chaves(t, [[0, 540, 700, 1.3], [d, 540, 790, 1.02]]), b = 20 * S(cl((t - 0.7) / 0.5) * PI / 2);
    return palacio(c, t) + cam(c, g(540, 1130, 1.5, trono) + P("rei", 540, 1100, 1.8, t, { pose: [[0, "parado"], [0.7, "apontaAlto"]], cara: "serio", cima: 0.6, olhar: 0.2 }) + [100, 980, -130, 1210].map((x, i) => servo(i, x, 1225, 1.75, t, { dir: x > 540 ? -1 : 1, pose: "peito", cara: "serio", olhar: 0.4, cima: -0.8, tomba: b })).join(""));
  }, { tr: "sobe", som: [[0.6, "batida"]] }),
  V10(17, 42, "dominam esses povos,", (t, d) => {
    const x = 60 + t * 130, c = [540 + x, 790, 1.04], b = Math.abs(S(t * 8.5)) * 12;
    return ermo(c, t, "ouro") + cam(c, [-1, 1].map((l) => servo(l, x + 540 + l * 200, 1200, 1.95, t, { anda: "anda", pose: "ergue", cara: "serio", olhar: 0.5, tomba: 3 })).join("") + `<rect x="${n1(x + 190)}" y="${n1(690 - b)}" width="700" height="34" rx="12" fill="#8a5a34"/><rect x="${n1(x + 360)}" y="${n1(650 - b)}" width="360" height="46" rx="12" fill="#a8323f"/>` + P("rei", x + 540, 662 - b, 1.25, t, { ajoelha: 0.6, pose: "aponta", cara: "serio", olhar: 0.6, cima: 0.3 }) + g(x + 930, 1250, 1.1, galinha(t, 0, { corre: 1, susto: 1 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.7, "passos"]] }),
  V10(17, 42, "e que os seus chefes têm poder sobre eles.", (t, d) => {
    const h = d * 0.55, c = [540, 780, 1.04], n = Math.min(9, 3 + Math.floor((t / d) * 8));
    return palacio(c, t) + cam(c, P("mago3", 880, 1195, 2.2, t, { dir: -1, pose: [[0, "peito"], [0.6, "aponta"]], cara: "serio", olhar: 0.6, cima: -0.1, roupa: { coroa: 1 } }) + servo(0, 330 + S(t * 9) * 8, 1215, 2.05, t, { pose: "ergue", cara: t < h ? "serio" : "surpresa", olhar: S(t * 7) * 0.8, cima: 0.8, tomba: S(t * 7) * 4 }) + g(330 + S(t * 9) * 14, 652, 0.95, pilhaPratos(t, n)) + servo(1, 60, 1230, 1.9, t, { pose: "carrega", cara: "triste", olhar: 0.6 }) + g(60, 1060, 0.9, saco2()));
  }, { tr: "desliza", som: [[0.7, "batida"], [1.6, "batida"]] }),
  V10(18, 43, "Entre vós não deve ser assim.", (t, d) => estrada([540, 740, 1.4], t, "ouro") + clarao(560, 740, 820, 0.7) + ap("tiago", 130, 1480, 2.5, t, { pose: "peito", cara: "triste", olhar: 0.7, cima: [[0, -0.6], [0.9, 0.5]] }) + ap("pedro", 990, 1480, 2.5, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.5 }) + P("jesus", 555, 1500, 3.3, t, { pose: [[0, "peito"], [0.9, "maos"]], fala: 1, cara: "serio", olhar: [[0, -0.6], [0.9, 0.6]] }), { tr: "funde" }),
  V10(19, 43, "Ao contrário, quem quiser ser o maior entre vós", (t, d) => {
    const h = d * 0.5, c = [540, 780, 1.02], u = ease((t - h) / 0.7), y = lerp(960, 1215, u);
    return estrada(c, t, "ouro") + cam(c, `<path d="M330 1180 V1090 H420 V1020 H510 V950 H690 V1020 H780 V1090 H870 V1180Z" fill="#c9a06a"/><path d="M690 950 V1020 H780 V1090 H870 V1180 H760 V1100 H680 V1030 H620 V950Z" fill="#000" opacity=".1"/>` + ap("tiago", lerp(600, 250, u), y, 2.1, t, { dir: u > 0.05 ? -1 : 1, anda: u > 0.02 && u < 0.98 ? "anda" : 0, pose: t < h ? "alto" : "maos", cara: t < h ? "serio" : "feliz", olhar: 0.4, cima: t < h ? 0.6 : 0 }) + ap("andre", 1000, 1220, 1.9, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7, cima: 0.7 }) + ap("joao", 60, 1235, 1.9, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.6 }));
  }, { tr: "desliza", som: [[0.3, "batida"], [1.7, "passos"]] }),
  V10(19, 43, "seja aquele que vos serve,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)];
    return casaDentro(c, t) + cam(c, clarao(540, 900, 520, 0.7) + [["andre", 60, 1], ["mateus", 270, 1], ["joao", 960, -1]].map(([n, x, e], i) => ap(n, x, 1160, 1.95, t, { dir: e, ajoelha: 1, pose: i % 2 ? "maos" : "abre", cara: "riso", olhar: 0.7 })).join("") + `<path d="M-60 1110 H1140 V1152 H-60Z" fill="#a56d3f"/><path d="M20 1152 V1380 M1060 1152 V1380" stroke="#6b4426" stroke-width="32"/>` + g(180, 1106, 1, pao()) + g(430, 1106, 1, pao()) + g(900, 1106, 1, pao()) + ap("tiago", 680, 1245, 2.3, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-6, -24, 0.85, tigela("#a8643a", "#e0a03a")) }));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  V10(20, 44, "e quem quiser ser o primeiro entre vós", (t, d) => {
    const x = 380 + 180 * t, c = [x, 790, 1.03];
    return estrada(c, t) + cam(c, [["mateus", -330], ["tome", -180], ["joao", 10], ["pedro", 190]].map(([n, dx], i) => { const s = i === 2 ? 60 * S(t * 3) : 0; return ap(n, x + dx + s, 1205 + (i % 2) * 24, 2, t, { anda: "corre", cara: i === 3 ? "riso" : "serio", olhar: 0.7, tomba: 4 }) + passada(x + dx + s - 70, 1205, t + i * 0.2); }).join("") + g(x + 420, 1265, 1.2, galinha(t, 0, { corre: 1, susto: 1 })));
  }, { tr: "desliza", som: [[0, "passos"], [0.6, "passos"], [1.2, "risada"]] }),
  V10(20, 44, "faça-se servo de todos.", (t, d) => {
    const c = [540, 790, lerp(1.03, 1.12, t / d)], v = S(t * 7);
    return aldeia(c, t, "ouro", 0.6) + cam(c, clarao(480, 900, 520, 0.7) + P("idosa", 800, 1190, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("pedro", 440, 1215, 2.25, t, { pose: "carrega", cara: "riso", olhar: 0.7 }) + g(440, 1080, 1, `<rect x="-90" y="-64" width="180" height="70" rx="12" fill="#a56d3f"/>${vezes(5, (i) => `<circle cx="${-64 + i * 32}" cy="${-72 - (i % 2) * 12}" r="22" fill="${["#e2453a", "#f0c45a", "#7fb04a"][i % 3]}"/>`)}`) + P("menino2", 610, 1262, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + ap("andre", 110 + v * 14, 1220, 2, t, { dir: -1, pose: "varre", cara: "riso", olhar: 0.5, mao: g(0, 30, 0.9, `<path d="M0 -80 V120" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><path d="M-30 180 L-14 112 H14 L30 180Z" fill="#d9b257"/>`) }) + ap("joao", 1030, 1215, 1.95, t, { dir: -1, pose: "carrega", cara: "riso", olhar: 0.7 }) + g(1026, 1110, 1.15, jarra));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  V10(21, 45, "Pois o próprio Filho do Homem", (t, d) => {
    const u = ease(t / d);
    return estrada([540, 730, 1.45], t, "ouro") + clarao(540, 700, 900, 0.9) + raios(540, 700, 1100, t, 24, 0.4) + P("jesus", 540, lerp(1500, 1560, u), lerp(3.4, 3.8, u), t, { pose: "peito", fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.8, 0.4], [1.3, 0]] });
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  V10(21, 45, "não veio para ser servido,", (t, d) => {
    const h = d * 0.45, c = [540, 790, 1.06], u = ease((t - h) / 0.6);
    return palacio(c, t) + cam(c, op(0.85, g(860, 1150, 1.5, trono)) + clarao(420, 860, 520, 0.7) + P("jesus", lerp(520, 330, u), 1215, 2.35, t, { dir: -1, anda: u > 0.02 && u < 0.98 ? "anda" : 0, pose: u < 0.02 ? "maos" : undefined, cara: "feliz", olhar: [[0, -0.5], [h, 0.6]] }) + servo(0, 1060, 1235, 1.8, t, { dir: -1, pose: [[0, "peito"], [h, "abre"]], cara: "surpresa", olhar: 0.7, tomba: 14 * (1 - u) }));
  }, { tr: "funde", som: [[0.9, "passos"]] }),
  V10(21, 45, "mas para servir", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)], v = S(t * 6);
    return casaDentro(c, t) + cam(c, clarao(420, 940, 560, 0.85) + `<rect x="620" y="1110" width="330" height="130" rx="18" fill="#8a5a34"/>` + ap("pedro", 760, 1150, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.7, cima: -0.4 }) + ap("andre", 1010, 1200, 1.9, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("jesus", 350, 1215, 2.4, t, { ajoelha: 1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.3 }) + g(610, 1240, 1.25, bacia(t)) + g(600 + v * 22, 1160, 1, `<path d="M-56 -30 Q0 -50 56 -26 L46 40 Q0 24 -50 42Z" fill="#fff"/>`, v * 8));
  }, { tr: "luz", som: [[0.2, "agua"], [0.9, "agua"]] }),
  V10(21, 45, "e dar a sua vida como redenção por muitos.”", (t, d) => {
    const u = ease(t / (d * 0.7)), c = chaves(t, [[0, 540, 700, 1.24], [d, 540, 780, 1]]);
    return cam(c, ceu("tempestade"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, 560, 900 * u, 1) + raios(540, 560, 1200 * u, t, 28, 0.65) + cam(c, `<path d="M-900 1160 Q540 1010 2000 1160 V2400 H-900Z" fill="#a8864a"/>` + cruzes(540, 1085, 1.95, "#6b4426") + [["idosa", 60, 1], ["menino2", 215, 1], ["homem2", 350, 1], ["mulher", 730, -1], ["menina", 865, -1], ["idoso", 1010, -1], ["pastor", -110, 1], ["mulher2", 1190, -1], ["soldado", -290, 1], ["mago1", 1370, -1]].map(([n, x, e], i) => P(n, lerp(x - e * 180, x, u), 1210 + (i % 2) * 26, (TIPOS[n].crianca ? 1.95 : 1.7), t, { dir: e, pose: i % 2 ? "ora" : "peito", cara: [[0, "feliz"], [d * 0.5, "riso"]], olhar: 0.6, cima: 0.8, k: i * 2 })).join("")) + faiscas(540, 640, t, d * 0.4, 30, 560);
  }, { tr: "luz", som: [[0.3, "coro"], [1.8, "coro"]] }),
];
