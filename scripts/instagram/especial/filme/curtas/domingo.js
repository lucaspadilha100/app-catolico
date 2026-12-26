// inclui: pecas.js
const TITULO = "Por que o domingo é especial?";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const DAMAS = [{ tunica: "#e8c9a0", manto: "#b5503f", veu: "#b5503f", pele: 1, faixa: "#7d3326" }, { tunica: "#efe3d0", manto: "#5f7fa8", veu: "#5f7fa8", pele: 0, faixa: "#3f5a80" }, { tunica: "#e6d6a8", manto: "#6f8f5a", veu: "#6f8f5a", pele: 3, faixa: "#4a6a3a" }];
const jarro = `<path d="M-16 -46 H16 L12 -30 Q42 -14 38 18 Q34 40 0 40 Q-34 40 -38 18 Q-42 -14 -12 -30Z" fill="#c9824a"/><path d="M-38 6 Q0 20 38 6" stroke="#8a4a2c" stroke-width="6" fill="none"/>`;
const dama = (i, x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: i * 2 + 1, ...o, roupa: DAMAS[i] });
const tumulo = (x, y, s, u, t, r = u) => g(x, y, s, `<path d="M-440 20 Q-430 -330 -140 -410 Q170 -450 350 -270 Q470 -120 460 20Z" fill="#a8949a"/><path d="M-300 -330 Q-120 -470 80 -426 Q240 -420 330 -290 Q200 -350 60 -352 Q-120 -350 -300 -330Z" fill="#7fae5f"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10Z" fill="${u > 0.1 ? "#fff3c0" : "#2a2238"}"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10" fill="none" stroke="#85727c" stroke-width="16"/>`) + (u > 0 ? clarao(x - 20 * s, y - 130 * s, 620 * u * s, 1) + raios(x - 20 * s, y - 130 * s, 820 * u * s, t, 24, 0.5 * u) : "") + g(x + (-20 + 330 * r) * s, y - 126 * s, s, `<circle r="150" fill="#b8a8a4"/><circle r="150" fill="none" stroke="#85727c" stroke-width="10"/><path d="M-60 -70 q40 -30 80 -10 M-90 20 q30 30 70 26 M30 40 q40 0 60 -30" stroke="#85727c" stroke-width="9" fill="none" stroke-linecap="round"/>`, 200 * r);
const horto = (c, t, n = "madrugada") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 12, 300, 1, 0.8) + nuvem(760 + t * 8, 220, 0.8, 0.8), 0.2) + cam(c, monte(1000, 60, 1, "#7a6a94"), 0.35) + cam(c, monte(1080, 40, 2.3, "#5f7a72") + g(-60, 1080, 1.1, arvore(t, 1)) + g(1140, 1080, 1.2, arvore(t, 3)), 0.7) + cam(c, `<path d="M-900 1130 Q540 1090 2300 1130 V2400 H-900Z" fill="#6f9a66"/>` + vezes(10, (i) => g(-300 + i * 170, 1180 + sem(i) * 60, 0.8, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4]))));
const DIAS = ["D", "S", "T", "Q", "Q", "S", "S"];
const semana = (t, u, y = 640) => DIAS.map((L, i) => { const a = i === 0 ? 1 : 0, p = pop(t, 0.06 * i, 0.4), z = a ? 1 + 0.35 * u : 1 - 0.12 * u, x = 162 + i * 126; return p <= 0 ? "" : (a ? clarao(x, y, 220 * u, 1) : "") + g(x, y + (a ? -26 * u : 0), p * z, `<rect x="-54" y="-66" width="108" height="132" rx="18" fill="${a && u > 0.3 ? OURO : "#fffdf6"}"/><rect x="-54" y="-66" width="108" height="30" rx="14" fill="${a ? "#c23a34" : "#7fa6d6"}"/>` + txt(0, 18, 68, L, "#3a2212")); }).join("");

const planos = [
  { f: 0, t: "Por que o domingo é diferente?", limpo: 1, som: [[0.2, "passaros"]], d: abertura("Por que o domingo", "é diferente?", (t, d) => {
    const c = chaves(t, [[0, 540, 960, 1], [d, 540, 990, 1.05]]), u = ease((t - 0.8) / 0.6);
    return colinas(c, t, "ouro") + cam(c, semana(t, u, 985) + P("menino", 290, 1600, 2.4, t, { cara: [[0, "feliz"], [0.9, "surpresa"]], cima: 0.6, olhar: [[0, 0.4], [1, -0.2]], pose: [[0, "maos"], [0.9, "apontaAlto"]], k: 1.3 }) + P("mulher2", 760, 1610, 1.8, t, { dir: -1, olhar: 0.6, cima: 0.3, cara: "riso", pose: "maos", k: 3 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Porque foi num domingo, bem cedo,", (t, d) => {
    const x = lerp(140, 460, t / d), c = [x + 140, 820, 1.06];
    return horto(c, t) + cam(c, clarao(1000, 700, 700, 0.8) + dama(1, x - 190, 1210, 2, t, { anda: "anda", olhar: 0.4, cara: "triste", pose: "carrega", mao: g(30, -10, 1, jarro) }) + dama(0, x + 60, 1225, 2.1, t, { anda: "anda", olhar: 0.4, cara: "triste", pose: "carrega", mao: g(30, -10, 1, jarro) }) + dama(2, x + 310, 1210, 2, t, { anda: "anda", olhar: 0.4, cara: "serio", pose: "carrega", mao: g(30, -10, 1, jarro) }));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q(1, "que as mulheres foram ao sepulcro", (t, d) => {
    const c = chaves(t, [[0, 460, 820, 1], [d, 560, 820, 1.08]]), u = 0.25 + 0.75 * ease((t - 0.8) / 0.9);
    return horto(c, t) + cam(c, tumulo(730, 1140, 0.85, u, t, 1) + dama(0, lerp(40, 290, sai(t / 1)), 1230, 2.2, t, { anda: t < 0.9 ? "anda" : 0, olhar: 0.6, cara: [[0, "triste"], [1, "surpresa"]], pose: t < 0.9 ? undefined : "peito" }) + dama(1, lerp(-160, 90, sai(t / 1.1)), 1200, 2, t, { anda: t < 1 ? "anda" : 0, olhar: 0.6, cara: [[0, "triste"], [1, "surpresa"]], pose: t < 1 ? undefined : "grita" }));
  }, { som: [[0, "passos"], [0.9, "coro"]] }),
  Q(1, "e ouviram: Jesus ressuscitou!", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 540, 800, 1.12]]);
    return horto(c, t, "ouro") + cam(c, tumulo(540, 1130, 1.2, 1, t) + clarao(540, 900, 600, 0.9) + P("anjo", 510, 1160, 2.3, t, { fala: 1, cara: "riso", pose: [[0, "abre"], [0.9, "apontaAlto"]], olhar: 0 }) + dama(0, 140, 1270, 2.2, t, { olhar: 0.6, cara: [[0, "surpresa"], [1, "riso"]], pose: [[0, "peito"], [1.1, "alegria"]] }) + dama(1, 920, 1270, 2.2, t, { dir: -1, olhar: 0.6, cara: [[0, "surpresa"], [1.1, "riso"]], pose: [[0, "grita"], [1.2, "alegria"]] }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(2, "Ele venceu a morte!", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 780, 1.14]]), u = sai(t / 0.8);
    return cam(c, ceu("ouro"), 0.08) + raios(540, 760, 1500 * u, t, 34, 0.6) + cam(c, clarao(540, 760, 1000 * u, 1) + P("jesus", 540, 1400, lerp(2.4, 3.1, u), t, { cara: "riso", pose: [[0, "abre"], [0.7, "ergue"]] }) + vezes(9, (i) => g(-60 + i * 150, 1230 + (i % 2) * 50, 1.4, flor(t, i, ["#fff", "#fff1a0", "#ff8fa6"][i % 3]))) + g(200 + t * 60, 460 - t * 40, 0.9, ave(t)) + g(880 - t * 60, 520 - t * 50, [-0.8, 0.8], ave(t, "#fff", 2)) + faiscas(540, 760, t, 0.1, 22, 620));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(3, "Era o primeiro dia da semana,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 740, 1.05]]), u = ease((t - 0.6) / 0.6);
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-40 + t * 20, 330, 1.1) + nuvem(720, 230, 0.9), 0.2) + cam(c, semana(t, u, 660) + monte(1080, 30, 1, "#84c072") + P("menina", 540, 1290, 2.3, t, { cima: 0.6, olhar: [[0, 0.5], [0.9, -0.7]], cara: "riso", pose: [[0, "maos"], [0.8, "alegria"]] }) + g(840, 1190, 1, ovelha(t)));
  }, { tr: "desliza", som: [[0.6, "estouro"]] }),
  Q(3, "e os cristãos passaram a chamar esse dia", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.12], [d, 540, 820, 1]]);
    return casaDentro(c, t) + cam(c, clarao(540, 860, 620, 0.8) + g(540, 1190, 1, mesa(300, g(0, -46, 1, pao(1.5)))) + P("pedro", 540, 1150, 2.5, t, { fala: 1, pose: "abre", olhar: S(t * 3) * 0.6 }) + multidao(t, [110, 290, 800, 975], 1240, 2.1, ["mulher", "menino", "homem", "mulher2"], (i) => ({ dir: i < 2 ? 1 : -1, olhar: 0.6, cima: 0.3, cara: "riso", pose: i % 2 ? "maos" : "peito" })));
  }, { tr: "funde" }),
  Q(3, "de “dia do Senhor”.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 760, 1.12]]);
    return cam(c, ceu("ouro"), 0.08) + raios(540, 520, 1300, t, 28, 0.55) + cam(c, clarao(540, 520, 800, 0.95) + g(540, 520, 1.15 * pop(t, 0, 0.5), `<circle r="230" fill="#fff3c0"/><circle r="230" fill="none" stroke="${OURO}" stroke-width="16"/>` + txt(0, -42, 72, "DIA DO", "#7a3f1a") + txt(0, 50, 84, "SENHOR", "#a8323f")) + multidao(t, [150, 400, 680, 930], 1300, 1.9, ["menina2", "idoso", "mulher", "menino2"], (i) => ({ cara: "riso", cima: 0.7, pose: i % 3 ? "maos" : "alegria" })));
  }, { som: [[0, "coro"]] }),
  Q(4, "Em latim se diz dies dominica,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 800, 1.12]]);
    return igreja(c, t) + cam(c, clarao(540, 640, 560, 0.7) + g(540, 560, 1.5, rolo(t, 1, sai(t / 0.6), 0) + (t > 0.35 ? txt(0, -40, 74, "DIES", "#5a3318") + txt(0, 46, 60, "DOMINICA", "#a8323f") : "")) + P("idoso", 300, 1290, 1.9, t, { fala: 1, olhar: 0.4, cima: 0.5, pose: [[0, "maos"], [0.6, "abre"]], k: 2 }) + P("menino", 760, 1290, 2.5, t, { dir: -1, cima: 0.6, olhar: 0.4, cara: "surpresa", pose: "maos", k: 5 }));
  }, { tr: "desliza", som: [[0, "vento"]] }),
  Q(4, "e daí nasceu a palavra domingo!", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 800, 1]]);
    return colinas(c, t, "dia") + cam(c, clarao(540, 560, 640, 0.8) + letreiro("DOMINGO", 540, 470, 150, t, 0.5, OURO, 0.09, 0.72) + [["menino", 180], ["menina", 420], ["menino2", 660], ["menina2", 900]].map(([p, x], i) => P(p, x, 1240 + salto((t + i * 0.13) % 0.62, 0, 70, 0.5), 2.7, t, { k: i * 2 + 1, cara: "riso", cima: 0.5, pose: "alegria" })).join(""));
  }, { som: [[0.5, "estouro"], [1.2, "risada"]] }),
  Q(5, "Por isso, cada domingo é uma festa da Páscoa:", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 840, 1.14]]);
    return adro(c, t, "dia", 540, 1.05) + cam(c, clarao(540, 1030, 420, 0.9) + [["mulher", -300, 200], ["menino", -160, 370], ["homem2", 1300, 730], ["idosa", 1420, 910]].map(([p, a, x], i) => boneChega(p, a, x, 1230 + (i % 2) * 20, i === 1 ? 2.4 : 2.1, t, 1.1 + i * 0.12, "acena", { k: i * 1.6 + 1, cara: "riso", corre: i === 1 })).join("") + g(200 + t * 70, 420 - t * 30, 0.7, ave(t)) + g(880 - t * 50, 380, [-0.6, 0.6], ave(t, "#fff", 3)));
  }, { tr: "funde", som: [[0, "passos"], [0.8, "passaros"]] }),
  Q(5, "dia de missa,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 780, 1.12]]);
    return igreja(c, t) + cam(c, altar(t) + feixe(540, -200, 540, 1100, 80, 300, 0.6) + casula(VERDE, 540, 1080, 2.2, t, { pose: [[0, "maos"], [0.4, "ergue"]], cima: 0.4, cara: "reza" }) + `<rect x="250" y="992" width="580" height="210" rx="6" fill="#fffaf0"/><path d="M250 1160 H830" stroke="${OURO}" stroke-width="12"/><path d="M540 1050 V1130 M510 1078 H570" stroke="${OURO}" stroke-width="12" stroke-linecap="round"/>` + clarao(540, 396, 260 * ease((t - 0.6) / 0.3), 1) + `<circle cx="540" cy="${n1(lerp(840, 396, ease((t - 0.4) / 0.36)))}" r="46" fill="#fffdf4" stroke="#e9d9a8" stroke-width="5"/>`);
  }, { som: [[0, "coro"]] }),
  Q(5, "de descanso e de família.", (t, d) => {
    const c = chaves(t, [[0, 500, 860, 1.1], [d, 560, 840, 1]]);
    return jordao(c, t, "ouro") + cam(c, P("idoso", 150, 1210, 2, t, { olhar: 0.5, cara: "riso", pose: "peito", k: 2 }) + P("mulher", 380, 1220, 2.1, t, { olhar: 0.4, cara: "riso", pose: "estende", k: 4 }) + P("homem", 880, 1220, 2.1, t, { dir: -1, olhar: 0.5, cara: "riso", pose: "abre", k: 6 }) + P("menina", 630, 1240 + salto(t % 0.7, 0, 90, 0.6), 2.5, t, { cara: "riso", pose: "alegria", k: 1 }) + g(lerp(300, 760, t / d), 620 + S(t * 4) * 40, 1.1, borboleta(t)));
  }, { som: [[0.3, "risada"]] }),
  Q(6, "Ainda não foi à missa hoje?", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 540, 820, 1.14]]);
    return casaDentro(c, t) + cam(c, P("homem2", 540, 1470, 3.3, t, { cara: [[0, "feliz"], [0.6, "surpresa"]], olhar: [[0, -0.6], [0.7, 0.7]], cima: [[0, 0], [0.8, 0.3]], pose: [[0, "parado"], [0.7, "procura"]] }) + g(880, 480, 0.95, `<circle r="112" fill="#fffdf6" stroke="#8a5a34" stroke-width="20"/><path d="M0 0 V-66" stroke="#3a2212" stroke-width="11" stroke-linecap="round" transform="rotate(${n1(200 + t * 90)})"/><path d="M0 0 V-46" stroke="#a8323f" stroke-width="13" stroke-linecap="round" transform="rotate(${n1(150 + t * 8)})"/><circle r="10" fill="#3a2212"/>`));
  }, { tr: "desliza" }),
  Q(6, "Procure uma perto de você e leve alguém!", (t, d) => {
    const x = lerp(20, 330, t / d), c = [x + 250, 830, 1.08];
    return adro(c, t, "tarde", 960, 1.05, { noite: 1 }) + cam(c, clarao(960, 1030, 460, 0.95) + P("homem2", x, 1220, 2.2, t, { anda: "anda", cara: "riso", olhar: 0.5, k: 1 }) + P("idosa", x + 250, 1225, 2.1, t, { anda: "anda", cara: "riso", olhar: -0.3, k: 3 }) + P("menino2", x + 470, 1250, 2.4, t, { anda: "corre", cara: "riso", olhar: 0.5, k: 5 }));
  }, { som: [[0, "passos"], [1, "risada"]] }),
  { f: 7, ...fecho((t, d) => colinas([540, 820, 1.05], t, "ouro") + raios(540, 760, 1100, t, 24, 0.5) + clarao(540, 760, 700, 0.8) + P("jesus", 540, 1430, 3.1, t, { cara: "feliz", pose: "abre" }), "Missas perto de você no app."), t: "Este é o dia que o Senhor fez!" },
];
