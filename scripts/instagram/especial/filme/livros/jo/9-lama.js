// inclui: 9-pecas.js
const semeador = (x, y, s, t, k = 0) => P("homem", x, y, s, t, { k, anda: "anda", pose: "mostra", cara: "feliz", olhar: 0.5, cima: -0.3 }) + vezes(6, (i) => { const u = (t * 1.3 + i / 6) % 1; return `<circle cx="${n1(x + (90 + 90 * u) * s * 0.6)}" cy="${n1(y - (230 - 230 * u * u) * s)}" r="6" fill="#e8b84a" opacity="${n1(1 - u * 0.5)}"/>`; });
const sulcos = (n = "#8a5f3a") => vezes(7, (i) => `<path d="M-1300 ${1180 + i * 46} Q540 ${1150 + i * 46} 2400 ${1180 + i * 46}" stroke="${n}" stroke-width="12" fill="none" opacity=".5"/>`);
const ronco = (x, y, t) => vezes(3, (i) => { const u = (t * 0.6 + i / 3) % 1; return g(x + u * 90 + S(u * 9) * 14, y - u * 170, 0.4 + u * 0.7, `<text font-family="Literata" font-weight="700" font-size="90" fill="#fff" stroke="#2a1608" stroke-width="8" paint-order="stroke" opacity="${(1 - u).toFixed(2)}">z</text>`); });
const berco = (t) => `<g transform="rotate(${n1(S(t * 2) * 5)})"><path d="M-130 -90 H130 L104 0 H-104Z" fill="#a56d3f"/><path d="M-130 -90 H130" stroke="#7d5230" stroke-width="14" stroke-linecap="round"/><path d="M-110 4 Q0 46 110 4" stroke="#7d5230" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
const chaoPerto = `<rect x="-900" width="3000" height="2400" fill="#dfc389"/>${vezes(110, (i) => `<ellipse cx="${n1(-500 + sem(i) * 2100)}" cy="${n1(150 + sem(i + 50) * 1700)}" rx="${n1(5 + sem(i + 9) * 12)}" ry="${n1(4 + sem(i + 4) * 6)}" fill="${i % 3 ? "#c9a96a" : "#eed9a8"}"/>`)}`;

const planos = [
  V9(1, 1, "Ao passar, Jesus viu um homem", (t, d) => {
    const u = t / d, x = lerp(60, 330, sai(u)), c = [lerp(480, 600, u), 790, 1.04];
    return rua9(c, t) + cam(c, muroDaRua(690, 1130, 900, 230) + eleSentado(900, 1215, 1.8, t, { dir: -1, pose: "pedeEsmola", cara: "reza", cima: 0.2 }) + g(1080, 1262, 1, tigela()) + ["pedro", "tome", "joao"].map((n, i) => ap(n, x - 230 - i * 190, 1190 + (i % 2) * 20, 1.95, t, { anda: "anda", olhar: 0.6 })).join("") + J(x, 1210, 2.3, t, { anda: u < 0.7 ? "anda" : 0, cara: "feliz", olhar: 0.8, cima: -0.2 }) + P("menina", 540, 1265, 1.7, t, { anda: "corre", cara: "riso", dir: -1 }));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V9(1, 1, "que era cego de nascença.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 860);
    return rua9(c, t, "ouro") + cam(c, muroDaRua(-1300, 1130, 3700, 260) + clarao(540, 860, 460, 0.6) + eleSentado(540, 1220, 2.9, t, { pose: "pedeEsmola", cara: "reza", cima: 0.3, olhar: 0.1 }, 66) + g(880, 1270, 1.5, tigela(1, 1)) + g(230, 1250, 1.2, pomba(t)) + g(840, 860, 1, `<path d="M0 340 L70 -120" stroke="#7d5230" stroke-width="18" stroke-linecap="round"/>`));
  }, { tr: "funde", som: [[0.4, "vento"]], pausa: 0.7 }),
  V9(2, 2, "Os seus discípulos lhe perguntaram:", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return rua9(c, t) + cam(c, J(660, 1205, 2.35, t, { dir: -1, pose: "maos", olhar: 0.6 }) + ap("tome", 300, 1200, 2.15, t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: 1, olhar: 0.7 }) + ap("pedro", 60, 1190, 2.1, t, { pose: "coca", olhar: 0.7 }) + ap("filipe", -160, 1205, 2, t, { olhar: 0.7 }) + ap("mateus", 960, 1190, 2.1, t, { dir: -1, pose: "queixo", olhar: 0.6 }) + ap("joao", 1190, 1200, 2, t, { dir: -1, olhar: 0.6 }));
  }, { musica: "caminho", som: [[0.3, "passos"]] }),
  V9(2, 2, "“Mestre, que pecado cometeu este,", (t, d) => rua9([540, 760, 1.3], t) + ap("tome", 340, 1490, 3.1, t, { pose: "ombrinhos", fala: 1, olhar: 0.7 }) + ap("mateus", 810, 1480, 2.9, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.4, cima: 0.3 }) + ap("filipe", -200, 1470, 2.7, t, { olhar: 0.7 }) + ap("pedro", 1300, 1470, 2.8, t, { dir: -1, pose: "coca", olhar: 0.6 })),
  V9(2, 2, "ou cometeram os seus pais,", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return casaDentro(c, t, { noite: true }) + cam(c, clarao(540, 960, 620, 0.9) + pai(290, 1200, 2.2, t, { pose: "peito", cara: "triste", olhar: 0.6, cima: -0.4 }) + mae(800, 1200, 2.2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6, cima: -0.4 }) + g(545, 1240, 1.25, berco(t) + g(20, -104, 1, bebe(t, 0.95))) + g(1060, 1230, 1.7, lamparina(t)) + g(-80, 1240, 1.4, gato(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V9(2, 2, "para que nascesse cego?”", (t, d) => {
    const c = zum(t, d, 1.06, 1.16, 540, 850);
    return rua9(c, t, "ouro") + cam(c, muroDaRua(-1300, 1130, 3700, 260) + eleSentado(540, 1220, 3, t, { pose: "maos", cara: "reza", cima: [[0, 0.2], [0.7, -0.6]], inclina: [[0, 0], [0.7, 0], [1.1, 7]] }, 62) + g(900, 1270, 1.4, tigela(1, 1)));
  }, { som: [[0.4, "sombra"]], pausa: 0.8 }),
  V9(3, 3, "Jesus respondeu: “Não foi por pecado dele,", (t, d) => rua9([540, 750, 1.3], t, "ouro") + clarao(540, 740, 760, 0.8) + J(540, 1490, lerp(3.3, 3.45, t / d), t, { pose: [[0, "maos"], [0.8, "nega"]], fala: [[0, 0], [0.7, 1]], cara: "feliz", olhar: [[0, -0.4], [d * 0.6, 0.3]] }) + ap("tome", -210, 1460, 2.7, t, { olhar: 0.7, cara: "surpresa" }) + ap("mateus", 1300, 1460, 2.7, t, { dir: -1, olhar: 0.7, cara: "surpresa" }), { tr: "funde", musica: "sereno" }),
  V9(3, 3, "nem dos seus pais,", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return casaDentro(c, t, {}) + clarao(540, 700, 900, 0.8) + cam(c, mae(430, 1210, 2.4, t, { pose: "abraco", cara: "riso", olhar: 0.5, cima: -0.3 }) + g(520, 935, 1.15, bebe(t)) + pai(770, 1200, 2.3, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.7, cima: -0.2 }) + g(1040, 1240, 1.1, berco(t)) + g(60, 1240, 1.3, galinha(t)));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  V9(3, 3, "mas para que nele", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.2) / 0.8);
    return rua9(c, t, "ouro") + cam(c, muroDaRua(690, 1130, 900, 230) + clarao(760, 900, 620 * u, 0.9) + J(330, 1210, 2.4, t, { pose: "daMao", cara: "feliz", olhar: 0.7, cima: -0.2 }) + eleSentado(790, 1225, 2.2, t, { dir: -1, pose: "maos", cara: "reza", cima: [[0, 0], [0.7, 0.4]] }) + g(1030, 1262, 1.1, tigela()) + ap("pedro", 60, 1195, 2, t, { olhar: 0.7 }) + ap("joao", -140, 1210, 2, t, { olhar: 0.7 }));
  }, { tr: "funde" }),
  V9(3, 3, "se manifestassem as obras de Deus.", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.12);
    return ceu("ouro") + doAlto(t, 540, u, 330, 420) + cam(c, monte(1080, 40, 1, "#d6b264") + `<path d="M-1300 1150 Q540 1110 2400 1150 V2400 H-1300Z" fill="#c9a85e"/>` + vezes(11, (i) => g(-520 + i * 210, 1270 + (i % 2) * 46, 1.4 * pop(t, 0.3 + i * 0.08, 0.5), flor(t, i, ["#fff", "#ff9bb0", "#ffd35c"][i % 3]))) + eleSentado(540, 1220, 2.7, t, { pose: "ora", cara: "reza", cima: 0.6 }) + g(820, 1240, 1.2, vira(pomba(t))));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V9(4, 4, "É preciso que eu faça as obras daquele que me enviou,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.06], [d, 660, 800, 1.06]]), u = ease((t - 0.5) / 0.7);
    return rua9(c, t) + clarao(540, 200, 900, 0.6) + cam(c, J(lerp(330, 480, u), 1200, 2.4, t, { pose: [[0, "peito"], [0.6, "daMao"]], fala: 1, cara: "riso", olhar: 0.7, inclina: 4 * u }) + cre("avozinha", 790, lerp(1262, 1205, u), 2, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6 }) + P("menino2", 1010, 1250, 1.9, t, { dir: -1, pose: "alegria", cara: "riso" }) + ap("andre", 150, 1195, 2, t, { olhar: 0.7 }) + ap("filipe", -80, 1210, 2, t, { olhar: 0.7 }) + G(t, [["ze", 1250, 1205, 2, { cara: "riso" }]]));
  }, { tr: "funde", som: [[0.5, "passos"]] }),
  V9(4, 4, "enquanto é dia.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return ceu("dia") + sol(800, 420, 78, t) + nuvem(-300 + t * 20, 380, 1.1) + cam(c, monte(960, 50, 1, "#a9d08a") + g(-240, 1090, 1.3, casa(220, 190, "#e8cfa6")) + g(1230, 1090, 1.6, arvore(t, 1)) + `<path d="M-1300 1090 Q540 1050 2400 1090 V2400 H-1300Z" fill="#b5834f"/>` + sulcos() + semeador(270 + t * 40, 1190, 2, t) + P("mulher2", 690, 1230, 1.95, t, { dir: -1, pose: "carrega", cara: "riso", olhar: 0.6, anda: "anda" }) + g(960, 1210, 1.6, burrico(t, { anda: 1, mantas: ["#d9583c"] })) + bando(200 + t * 90, 420, t, 4, "#fff"));
  }, { som: [[0.2, "passaros"]] }),
  V9(5, 4, "Vem a noite,", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [540, 780, 1.03];
    return ceu("tarde") + op(u, ceu("noite") + estrelas(t, 110, 900)) + (u < 0.85 ? sol(800, lerp(560, 1150, u), 78, t) : "") + op(u, clarao(260, 420, 360, 0.6) + `<circle cx="260" cy="${n1(lerp(620, 420, u))}" r="66" fill="#fdf3cf"/>`) + cam(c, monte(960, 50, 1, "#7a6a7a") + g(-240, 1090, 1.3, casa(220, 190, "#b98a72", { luz: u })) + g(860, 1090, 1.4, casa(220, 190, "#a87f74", { luz: u })) + `<path d="M-1300 1090 Q540 1050 2400 1090 V2400 H-1300Z" fill="#6b4c4a"/>` + sulcos("#3f2c3a") + P("homem", lerp(430, 640, t / d), 1200, 1.95, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6, k: 0 }) + g(lerp(20, 230, t / d), 1215, 1.4, burrico(t, { anda: 1, mantas: ["#d9583c"] }))) + multiplica("#4a4f8a", 0.55 * u);
  }, { tr: "funde", som: [[0.3, "vento"], [0.8, "passos"]] }),
  V9(5, 4, "quando ninguém pode trabalhar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 850);
    return casaDentro(c, t, { noite: true }) + multiplica("#5a5a9a", 0.45) + cam(c, clarao(900, 1000, 360, 0.6) + g(920, 1240, 1.6, lamparina(t)) + `<rect x="30" y="900" width="60" height="500" rx="20" fill="#8a4f3a"/><rect x="800" y="960" width="60" height="440" rx="20" fill="#8a4f3a"/><rect x="110" y="930" width="670" height="200" rx="70" fill="#fff3dc"/>` + g(260, 1130, 1, `<g transform="rotate(-6)">${g(0, 230, 1.6, boneco({ tipo: "homem", cara: "dorme", voa: 1, pose: "parado" }, t))}</g>`) + g(600, 1130, 1, g(0, 230, 1.6, boneco({ tipo: "mulher2", cara: "dorme", voa: 1, pose: "parado", k: 2 }, t))) + `<path d="M40 ${n1(1118 + S(t * 2) * 6)} Q430 ${n1(1066 + S(t * 2) * 10)} 850 ${n1(1118 + S(t * 2) * 6)} V1380 H40Z" fill="#3f7a86"/><path d="M40 1130 Q430 1074 850 1130 M40 1240 Q430 1190 850 1240" stroke="#fff" stroke-opacity=".35" stroke-width="10" fill="none"/>` + ronco(330, 640, t) + g(1090, 1240, 1.4, gato(t, 0, { dorme: 1 })));
  }, { tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  V9(6, 5, "Enquanto estou no mundo,", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.02, t / d)], x = lerp(430, 600, t / d);
    return rua9(c, t, "madrugada") + cam(c, clarao(x, 860, 620, 0.9) + J(x, 1210, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + ap("pedro", x - 260, 1195, 1.95, t, { anda: "anda", olhar: 0.6 }) + ap("joao", x - 450, 1210, 1.9, t, { anda: "anda", olhar: 0.6 }) + G(t, [["idosa", 1050, 1200, 1.9, { pose: "acena", cara: "riso" }], ["menino2", 1230, 1250, 1.8, { pose: "acena", cara: "riso" }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passos"]] }),
  V9(6, 5, "sou a luz do mundo.”", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zum(t, d, 1.05, 1.14);
    return rua9(c, t, "madrugada") + op(u, rua9(c, t, "ouro")) + clarao(540, 700, 1200 * u, 1) + raios(540, 700, 1400 * u, t, 30, 0.45) + cam(c, J(540, 1215, 2.6, t, { pose: "abre", fala: 1, cara: "feliz", olhar: 0 }) + eleSentado(930, 1250, 1.9, t, { dir: -1, pose: "maos", cara: "reza", cima: 0.4 }) + G(t, [["*andre", 130, 1200, 2, { cara: "riso" }], ["*tiago", -100, 1210, 2, {}], ["*tome", 1230, 1200, 2, { cara: "surpresa" }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]], pausa: 0.7 }),
  V9(7, 6, "Dito isso, cuspiu no chão,", (t, d) => {
    const u = ease((t - 0.1) / 0.6), c = zum(t, d, 1.05, 1.14, 540, 850), q = cl((t - 0.9) / 0.35);
    return rua9(c, t, "ouro") + cam(c, muroDaRua(760, 1130, 900, 230) + eleSentado(850, 1230, 2.1, t, { dir: -1, pose: "maos", cara: "reza", cima: 0.2 }) + baixo("jesus", 380, 1235, 2.5, t, { pose: [[0, "maos"], [0.4, "noChao"]], cara: "serio", olhar: 0.5, cima: -0.9, tomba: 12 * u }, lerp(6, 72, u)) + (q > 0 && q < 1 ? `<path d="M0 -14 Q11 4 0 12 Q-11 4 0 -14Z" fill="#bfe8fa" transform="translate(${n1(590)} ${n1(960 + 290 * q * q)}) scale(1.5)"/>` : "") + (t > 1.2 ? poeirao(590, 1256, t, 1.22, 6, 0.6) + `<ellipse cx="590" cy="1262" rx="34" ry="9" fill="#a57b4a"/>` : "") + ap("filipe", 20, 1200, 1.95, t, { cara: "surpresa", olhar: 0.7, cima: -0.4 }) + ap("tome", -180, 1210, 1.95, t, { cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno", som: [[1.2, "agua"]] }),
  V9(7, 6, "fez lama com a saliva", (t, d) => {
    const u = ease(t / (d * 0.8)), a = t * 5;
    return cam(zum(t, d, 1.02, 1.14, 540, 760), chaoPerto + clarao(540, 740, 620, 0.6) + lama(540, 780, lerp(1.5, 3, u)) + `<path d="M${n1(540 - 120 * u)} 770 q60 ${n1(-30 * S(a))} 120 0 t120 0" stroke="#a9764a" stroke-width="16" fill="none" stroke-linecap="round" opacity=".7"/>` + g(330 + C(a) * 60 * u, 690 + S(a) * 30, 1, maozona(0, 0, 40, 1.75, "#f7f1e6", PELE[0])) + g(750 - C(a) * 60 * u, 690 - S(a) * 30, 1, maozona(0, 0, 140, 1.75, "#b8322e", PELE[0])));
  }, { som: [[0.3, "agua"]] }),
  V9(7, 6, "e passou a lama nos olhos do cego,", (t, d) => {
    const u = ease((t - 0.5) / 0.8), c = zum(t, d, 1.02, 1.1, 560, 800);
    return rua9([540, 760, 1.35], t, "ouro") + clarao(600, 760, 700, 0.85) + cam(c, eleSentado(790, 1420, 3.2, t, { dir: -1, pose: "maos", cara: "reza", cima: 0.3 }, 50) + g(0, 0, 1, olhosComLama(790, 1420 + 50 * 3.2, 3.2, u, -1)) + J(240, 1480, 3.1, t, { pose: [[0, "daMao"], [0.4, "nosOlhos"]], cara: "feliz", olhar: 0.7, inclina: 3 }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  V9(8, 7, "e lhe disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13), u = ease((t - 0.1) / 0.6);
    return rua9(c, t, "ouro") + cam(c, clarao(540, 860, 560, 0.7) + J(330, 1205, 2.45, t, { pose: [[0, "daMao"], [0.6, "maos"]], fala: [[0, 0], [0.5, 1]], cara: "feliz", olhar: 0.7 }) + baixo("homem2", 760, 1215, 2.2, t, { k: 2.2, dir: -1, pose: "maos", cara: "reza", cima: 0.3, roupa: ELE }, 72 * (1 - u) + 2) + olhosComLama(760, 1215 + 2.2 * (72 * (1 - u) + 2), 2.2, 1, -1) + ap("joao", 60, 1195, 2, t, { olhar: 0.7 }) + ap("pedro", 1040, 1195, 2, t, { dir: -1, pose: "maos", olhar: 0.7, cara: "surpresa" }) + ap("andre", 1240, 1210, 2, t, { dir: -1, olhar: 0.7 }));
  }),
  V9(8, 7, "“Vai, lava-te na piscina de Siloé”", (t, d) => rua9([540, 750, 1.3], t, "ouro") + clarao(540, 740, 760, 0.8) + J(540, 1490, lerp(3.2, 3.35, t / d), t, { pose: [[0, "maos"], [0.4, "aponta"]], fala: 1, cara: "riso", olhar: 0.7 }) + ele(-200, 1470, 2.7, t, { cara: "reza", olhar: 0.6, cima: 0.2 }) + olhosComLama(-200, 1470, 2.7, 1, 1) + ap("pedro", 1320, 1470, 2.7, t, { dir: -1, olhar: 0.7 })),
  V9(8, 7, "(que quer dizer o Enviado).", (t, d) => {
    const c = [lerp(440, 640, t / d), 790, 1.04];
    return siloe(c, t, "ouro") + clarao(540, 960, 900, 0.6) + cam(c, g(260, 1168, 1.3, pomba(t)) + g(370, 1168, 1.2, vira(pomba(t, 3))) + vezes(9, (i) => { const u = (t * 0.5 + sem(i)) % 1; return g(-300 + i * 200, 1080, S(u * PI) * 0.9, `<path d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6Z" fill="#fff"/>`); }) + P("mulher2", 900, 1262, 2, t, { dir: -1, pose: "carrega", cara: "riso", olhar: 0.5 }) + g(-60, 1268, 1.2, tigela(1.2, 0)));
  }, { tr: "luz", som: [[0.2, "agua"], [1, "passaros"]] }),
  V9(9, 7, "Ele foi,", (t, d) => {
    const x = lerp(270, 640, t / d), c = [lerp(480, 600, t / d), 790, 1.05];
    return rua9(c, t, "dia") + cam(c, ele(x, 1210, 2.2, t, { anda: "anda", pose: "cajado", mao: g(0, -20, 0.68, BASTAO), cara: "reza", cima: 0.3 }) + olhosComLama(x, 1210, 2.2, 1) + P("menino2", x + 260, 1250, 1.9, t, { anda: "anda", pose: "puxaMao", cara: "riso", olhar: 0.5 }) + G(t, [["rute", 60, 1190, 1.9, { cara: "surpresa" }], ["avo", -140, 1200, 1.9, { cara: "surpresa" }]]) + g(1080, 1260, 1.3, vira(galinha(t, 1, { corre: 1 }))));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [0.7, "passos"]] }),
  V9(9, 7, "lavou-se", (t, d) => {
    const c = zum(t, d, 1.08, 1.2, 540, 880), u = cl(t / (d * 0.7));
    return siloe(c, t, "ouro") + cam(c, clarao(540, 900, 520, 0.8) + eleSentado(520, 1236, 2.8, t, { pose: "lavaRosto", cara: "reza", cima: -0.3 }, 64) + olhosComLama(520, 1236 + 64 * 2.8, 2.8, 1 - u) + respingos(520, 820, t, 0.1, 16, 280) + g(900, 1262, 1.3, tigela(1.2, 0)));
  }, { tr: "funde", som: [[0.1, "agua"], [0.7, "agua"]] }),
  V9(10, 7, "e voltou enxergando.", (t, d) => {
    const x = lerp(260, 660, t / d), c = [lerp(480, 600, t / d), 790, 1.05];
    return rua9(c, t, "ouro") + clarao(700, 420, 900, 0.8) + cam(c, ele(x, 1210 - Math.abs(S(t * 6)) * 50, 2.4, t, { pose: "ergue", cara: "riso", olhar: S(t * 4) * 0.8, cima: 0.4 }) + P("menino2", x - 260, 1250, 1.95, t, { anda: "corre", pose: "alegria", cara: "riso" }) + g(x + 330, 1250, 1.4, galinha(t, 1, { corre: 1, susto: 1 })) + P("menina", x - 440, 1255, 1.9, t, { anda: "corre", cara: "riso" }) + vezes(7, (i) => g(-300 + i * 270, 1330, 1.3, flor(t, i, ["#fff", "#ff9bb0", "#ffd35c"][i % 3])))) + bando(820 + t * 120, 420, t, 6, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "risada"], [0.9, "passaros"]], pausa: 0.8 }),
];
