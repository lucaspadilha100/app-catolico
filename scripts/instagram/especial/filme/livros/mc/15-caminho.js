// inclui: 15-pecas.js
const enxada = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 120 V-190" stroke="#7d5230" stroke-width="14" stroke-linecap="round"/><path d="M-6 -196 H62 Q76 -176 70 -150 L56 -166 H-6Z" fill="#8d8894"/>`, r);
const lavoura = (c, t, n = "dia") => { const q = COLINA[n]; return cam(c, ceu(n), 0.08) + cam(c, nuvens15(t, "#fff", 0.9, 280), 0.2) + cam(c, monte(940, 60, 1.2, n === "ouro" ? "#e0b878" : "#c3d3a0") + g(1180, 960, 0.5, cidade15("#efdcb4", "#dcc494")), 0.35) + cam(c, monte(1030, 36, 2.8, n === "ouro" ? "#c9b060" : "#a3c07c") + [[-380, 0.95], [-120, 0.8], [330, 0.75], [860, 0.85], [1330, 0.95]].map(([x, s], i) => g(x, 1040, s, oliveira15(t, i))).join(""), 0.65) + cam(c, `<path d="M-1200 1120 Q540 1080 2300 1124 V2400 H-1200Z" fill="${n === "ouro" ? "#b9a04e" : "#8fb062"}"/><path d="M-1200 1180 Q540 1140 2300 1180 V1300 Q540 1266 -1200 1310Z" fill="${q[3]}"/>${vezes(16, (i) => `<path d="M${-700 + i * 160} 1118 q-8 -40 -24 -58 M${-690 + i * 160} 1118 q2 -44 4 -70 M${-680 + i * 160} 1118 q8 -36 26 -52" stroke="#d9b85a" stroke-width="8" fill="none" stroke-linecap="round"/>`)}`); };
const cireneu = (x, y, s, t, o = {}) => simao(x, y, s, t, { mao: g(6, 0, 0.9, enxada(1, 12)), pose: "leva", ...o });

const planos = [
  V15("21a", "Um homem de Cirene,", (t, d) => {
    const x = 260 + t * 120, c = [lerp(500, 600, t / d), 780, 1.02];
    return lavoura(c, t) + cam(c, cireneu(x, 1215, 2.05, t, { anda: "anda", cara: "feliz", olhar: 0.5 })) + bando(700 - t * 60, 400, t, 4, "#fff");
  }, { musica: "caminho", tr: "funde", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  V15("21a", "chamado Simão,", (t, d) => lavoura([560, 720, 1.5], t) + simao(540, 1520, lerp(3.3, 3.5, t / d), t, { pose: "peito", cara: "feliz", olhar: [[0, -0.4], [0.8, 0.2]] }) + letras("Simão", 540, 390, 140, t, 0.15, OURO)),
  V15("21a", "pai de Alexandre e de Rufo,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)], r = (x, tu, k, o) => P("menino2", x, 1240, 2.5, t, { k, cara: "riso", ...o, roupa: { tunica: tu, manto: tu, pele: 2, cabelo: "#17100a", faixa: "#5a3a2a" } });
    return memoria(casaDentro(c, t) + cam(c, clarao(540, 860, 560, 0.5) + simao(540, 1200, 2.4, t, { pose: "abre", cara: "riso", olhar: S(t * 2.4) * 0.7 }) + r(230, "#c9583f", 2, { pose: "abraca", olhar: 0.7, cima: 0.6 }) + r(850, "#3f8fa0", 5, { dir: -1, pose: "alegria", olhar: 0.7, cima: 0.6 }))) + letras("Alexandre", 260, 420, 82, t, 0.15, "#fff") + letras("Rufo", 850, 420, 82, t, 0.75, "#fff");
  }, { tr: "funde" }),
  V15("21a", "vinha do campo e passava por ali.", (t, d) => {
    const x = 520 + t * 50, c = [lerp(520, 570, t / d), 790, 1.04];
    return lavoura(c, t, "ouro") + clarao(240, 520, 700, 0.7) + cam(c, cireneu(x, 1215, 2.1, t, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.4, cima: [[0, 0.5], [1, 0]] }) + g(160, 1230, 1.15, ovelha(t)) + g(-60, 1235, 1.1, ovelha(t, 2)));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  V15("21b", "Eles o obrigaram a carregar", (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, lerp(1.04, 1.12, t / d)];
    return viela(c, t, "tempestade") + cam(c, vulto(P("homem", 1010, 1170, 1.7, t, { dir: -1, k: 2 }) + P("mulher", 1190, 1170, 1.7, t, { dir: -1, k: 5 }) + P("idoso", -120, 1170, 1.7, t, { k: 3 }), "#5a5670") + simao(400, 1210, 2.3, t, { pose: [[0, "maos"], [0.4, "peito"]], cara: "surpresa", olhar: 0.7 }) + sold(0, lerp(900, 750, u), 1210, 2.25, t, { dir: -1, pose: "leva", fala: 1, olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "batida"]] }),
  V15("21b", "a cruz de Jesus.", (t, d) => {
    const x = 630 + t * 16, c = [540, 790, lerp(1, 1.04, t / d)];
    return viela(c, t, "ouro") + cam(c, clarao(x, 850, 660, 0.8) + juntos(x, 1200, 1.65, t, { jesus: { olhar: [[0, 0.4], [0.9, -0.8]] }, simao: { cara: [[0, "surpresa"], [1.1, "sereno"]] } }));
  }, { musica: "sereno", tr: "luz", som: [[0.2, "coro"], [0.6, "passos"]] }),
  V15("22", "Levaram-no a um lugar", (t, d) => {
    const u = t / d, c = [540, 780, 1.02], x = 560 + t * 30, y = 1200 - t * 6;
    return viela(c, t, "tarde") + cam(c, clarao(x, 900, 460, 0.7) + P("idosa", 1190, 1170, 1.5, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.6 }) + P("mulher2", -170, 1160, 1.5, t, { pose: "noPeito", cara: "triste", olhar: 0.6 }) + juntos(x, y, 1.45, t, {}) + sold(2, x + 270, y, 1.5, t, { anda: "anda", olhar: -0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V15("22", "chamado Gólgota,", (t, d) => {
    const c = chaves(t, [[0, 700, 860, 1.3], [d, 540, 780, 1]]);
    return calvario(c, t, "tarde", { luz: [540, 760, 620] }) + rajada(t, 3) + letras("Gólgota", 540, 440, 140, t, 0.15, "#fff0d0");
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V15("22", "que quer dizer “lugar do Calvário”.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.04, 1.14, u)], x = lerp(330, 480, u), y = lerp(1085, 1020, u);
    return calvario(c, t, "tarde", { luz: [540, 700, 760] }) + cam(c, halo(x, y - 226 * 0.95, 82 * 0.95) + vulto(simao(x - 290, y + 44, 0.92, t, { anda: "anda", pose: "levanta" }) + g(0, 0, 1, comMadeiro(x, y, 0.95, -6)) + P("jesus", x, y, 0.95, t, { anda: "anda", pose: "segura", tomba: 4, roupa: { aureola: 0 } }) + P("soldado", x + 190, y - 14, 0.9, t, { anda: "anda", k: 4 }), "#3a2438")) + rajada(t, 3);
  }, { tr: "funde", som: [[0.3, "vento"], [0.8, "passos"]] }),
  V15("23", "Davam-lhe para beber", (t, d) => {
    const u = ease(t / 0.8), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return calvario([700, 820, 1.2], t, "tarde", { luz: [400, 620, 700] }) + cam(c, clarao(340, 780, 520, 0.7) + J(310, 1220, 2.4, t, { pose: "maos", olhar: 0.6 }) + P("homem2", lerp(980, 830, u), 1220, 2.2, t, { dir: -1, anda: u < 0.9 ? "anda" : 0, pose: "oferece", cara: "triste", olhar: 0.6, k: 3, mao: g(6, -6, 0.6, copo15()) }));
  }, { tr: "funde" }),
  V15("23", "vinho misturado com mirra,", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, t / d)], v = (t * 0.9) % 1;
    return calvario([540, 980, 1.9], t, "tarde", { semCidade: 1 }) + cam(c, clarao(540, 820, 620, 0.7) + `<path d="M-900 1040 H2000 V2400 H-900Z" fill="#7a5a4c"/><path d="M-900 1040 H2000 V1070 H-900Z" fill="#946e5c"/>` + g(250, 980, 2, jarro("#a8643a", 1)) + g(560, 1040, 2.6, copo15(1)) + g(860, 1032, 1.5, `<path d="M-74 0 Q-96 -56 -30 -76 H30 Q96 -56 74 0Z" fill="#8a7350"/><path d="M-36 -76 H36" stroke="#5f4a30" stroke-width="12"/>${vezes(7, (i) => `<circle cx="${-36 + i * 12}" cy="${-88 - (i % 3) * 13}" r="13" fill="${i % 2 ? "#c9803a" : "#b56a2e"}"/>`)}`) + vezes(3, (i) => { const w = (v + i / 3) % 1; return `<circle cx="${n1(lerp(840, 566, w))}" cy="${n1(lerp(830, 890, w) - 130 * S(w * PI))}" r="12" fill="#c9803a" opacity="${(S(w * PI)).toFixed(2)}"/>`; }));
  }, { som: [[0.4, "agua"]] }),
  V15("23", "mas ele não o tomou.", (t, d) => calvario([420, 760, 1.5], t, "tarde", { luz: [300, 500, 700], semCidade: 1 }) + clarao(430, 640, 760, 0.8) + J(430, 1480, 3.2, t, { pose: [[0, "maos"], [0.4, "pare"]], olhar: [[0, 0.7], [0.9, -0.3]], cima: [[0, -0.2], [1, 0.5]] }) + g(900 + 40 * ease(t / 1), 1040, 1, `<path d="M60 30 Q300 120 900 210" stroke="#5d86b5" stroke-width="130" stroke-linecap="round" fill="none"/><path d="M4 6 L84 34" stroke="${PELE[2]}" stroke-width="74" stroke-linecap="round"/>` + g(-6, 30, 1.5, copo15())), { tr: "funde", som: [[0.4, "vento"]] }),
];
const copo15 = (cheio = 1) => `<path d="M-46 -110 H46 Q48 -40 14 -26 V-10 H34 V2 H-34 V-10 H-14 V-26 Q-48 -40 -46 -110Z" fill="#b98a54"/><ellipse cy="-110" rx="46" ry="13" fill="#8a5f34"/>${cheio ? `<ellipse cy="-108" rx="38" ry="9" fill="#6b2440"/>` : ""}<path d="M-34 -84 Q-32 -56 -18 -44" stroke="#fff" stroke-opacity=".35" stroke-width="7" fill="none" stroke-linecap="round"/>`;
