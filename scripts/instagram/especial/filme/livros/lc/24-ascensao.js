// inclui: 24-pecas.js
const doze24 = (t, y, f, l) => l.map(([n, x, dy = 0, s = 1.6], i) => D(n, x, y + dy, s, t, { dir: x < 540 ? 1 : -1, olhar: 0.7, ...f(n, i, x) })).join("");
const LARGO = [["simao", -400, -30], ["tadeu", -200, -14], ["andre", 900, -6, 1.7], ["tiago", 170, -6, 1.7], ["menor", 1290, -14], ["tome", 1490, -30]];
// línguas de povos: roupas de toda parte
const POVOS = [["mulher", { tunica: "#e05a3c", manto: "#f2c14e", veu: undefined, pele: 4, cabelo: "#17100a", faixa: "#8a2f1f" }], ["homem", { tunica: "#efe6d2", manto: "#4f7f6a", pele: 2, cabelo: "#17100a", turbante: "#e0a83a" }], ["menina2", {}], ["homem2", { tunica: "#7a4a9a", manto: "#e0b45a", pele: 4, cabelo: "#17100a", barba: 1 }], ["idosa", {}], ["mulher2", {}], ["menino", {}], ["homem", { tunica: "#c94f5a", manto: "#efe3c8", pele: 0, cabelo: "#d9a24a" }]];
const povo24 = (i, x, y, s, t, o = {}) => P(POVOS[i][0], x, y, s, t, { k: i * 1.7 + 1, cara: "riso", ...o, roupa: POVOS[i][1] });
const planos = [
  L24(80, 46, "E lhes disse: “Assim está escrito,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite([460, 740, 1.25], t) + cam(c, jesus(360, 1290, 2.6, t, { pose: [[0, "maos"], [0.7, "leva"]], cara: "feliz", fala: [[0, 0], [0.8, 1]], olhar: 0.6, luz: 0.7 }) + papiro24(830, 900, 0.8, t));
  }, { tr: "funde" }),
  L24(80, 46, "e assim era preciso que o Cristo sofresse", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 740);
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, crucificado(540, 1010, 0.92, t, { quieto: 1, rosto: 0 }) + vulto(P("maria", 250, 1195, 1.15, t, { pose: "ora" }) + D("joao", 830, 1195, 1.15, t, { dir: -1, pose: "peito" }), "#3a2434"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L24(80, 46, "e ressuscitasse dos mortos no terceiro dia,", (t, d) => {
    const u = sai(t / 0.9), c = [540, 780, lerp(1.1, 1, u)];
    return horto(c, t, "ouro", { tumulo: [540, 1130, 1.35, 1, 0.9], semCruz: 1 }) + cam(c, jesus(520, lerp(1190, 1240, u), lerp(1.7, 2.3, u), t, { pose: "bencao", cara: "riso", luz: 1 }) + chagasNoAlto(520, 1240, lerp(1.7, 2.3, u), t) + florido(t, 1360, 12, 1.5)) + bando(140 + t * 170, 380, t, 6, "#fff");
  }, { tr: "luz", pausa: 0.3, som: [[0.2, "coro"], [0.8, "passaros"]] }),
  L24(81, 47, "e que em seu nome fossem pregados", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return vila(c, t, "dia") + cam(c, D("pedro", 540, 1170, 2.4, t, { pose: "prega", cara: "feliz", fala: 1, olhar: S(t * 2) * 0.6 }) + [["mulher2", 160, 1], ["homem", 920, -1], ["menina", 330, 1], ["idoso", -160, 1], ["mulher", 1250, -1]].map(([n, x, l], i) => P(n, x, 1300 + (i % 2) * 14, n === "menina" ? 1.7 : 1.9, t, { dir: l, pose: ["maos", "peito", "ora"][i % 3], cara: "feliz", olhar: 0.7, cima: 0.5, k: i * 2 + 1, ...(n === "mulher" ? { roupa: { tunica: "#efe0c4", manto: "#b5714f", veu: "#b5714f", faixa: "#7d4a30", pele: 1 } } : {}) })).join(""));
  }, { tr: "funde" }),
  L24(81, 47, "a penitência e o perdão dos pecados", (t, d) => {
    const u = ease((t - 0.9) / 0.8), c = zum(t, d, 1.02, 1.09);
    return vila([540, 760, 1.15], t, "ouro") + cam(c, doAlto(t, 600, u, 0.9) + D("joao", 350, 1255, 2.45, t, { pose: [[0, "maos"], [0.8, "absolve"]], cara: "sereno", olhar: 0.6, cima: -0.3 }) + P("homem", 760, 1310, 2.15, t, { dir: -1, ajoelha: 1, pose: "noPeito", cara: [[0, "triste"], [1.4, "feliz"]], lagrima: 1, olhar: 0.3, cima: [[0, -0.7], [1.4, 0.6]], k: 5, roupa: { tunica: "#8a7a94", manto: "#6a5a6a", pele: 1, cabelo: "#2a1a10" } }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  L24(81, 47, "a todas as nações,", (t, d) => {
    const c = vai(t, d, 470, 610, 1.03);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 560, 900, 1) + raios(540, 560, 1500, t, 30, 0.4), 0.2) + cam(c, nuvens15(t, "#fff", 0.95, 260), 0.2) + cam(c, `<path d="M-1200 1130 Q540 960 2300 1130 V2400 H-1200Z" fill="#8fbf66"/>` + florido(t, 1400, 12, 1.3) + [[4, -330, 1.8], [1, -100, 1.95], [0, 150, 2], [6, 370, 1.7], [3, 590, 2.05], [2, 800, 1.7], [7, 1010, 2], [5, 1260, 1.95], [4, 1480, 1.8]].map(([i, x, s], k) => povo24(i, x, 1230 + (k % 2) * 34 - Math.abs(S(t * 5 + k)) * 16, s, t, { dir: x < 540 ? 1 : -1, pose: ["ergue", "alegria", "maos", "abre"][k % 4], olhar: 0.4, cima: 0.5 })).join("")) + bando(200 + t * 150, 330, t, 5, "#fff");
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  L24(81, 47, "começando por Jerusalém.", (t, d) => {
    const u = ease(t / (d * 0.85)), c = zum(t, d, 1.12, 1);
    return cam(c, ceu("ouro"), 0.08) + cam(c, nuvens15(t, "#fff", 0.95, 260), 0.2) + cam(c, monte(960, 70, 1.4, "#d9c08a"), 0.4) + cam(c, clarao(540, 820, 900 * (0.4 + 0.6 * u), 1) + raios(540, 820, 1500 * u, t, 28, 0.5) + `<path d="M-1200 1120 Q540 1020 2300 1120 V2400 H-1200Z" fill="#a9b86c"/>` + [[-700, 1700], [-60, 2100], [540, 2200], [1140, 2100], [1780, 1700]].map(([x, y]) => `<path d="M540 1090 Q${lerp(540, x, 0.4)} ${lerp(1090, y, 0.3)} ${n1(lerp(540, x, u))} ${n1(lerp(1090, y, u))}" stroke="#ffe9a8" stroke-width="${n1(18 + 34 * u)}" fill="none" stroke-linecap="round"/>`).join("") + g(540, 1096, 1.6, cidadinha));
  }, { tr: "funde", pausa: 0.4 }),
  L24(82, 48, "Vós sois testemunhas dessas coisas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cenaculoNoite(c, t) + cam(c, jesus(540, 1190, 2.3, t, { pose: "ombros", cara: "riso", fala: 1, olhar: S(t * 2) * 0.7, luz: 0.8 }) + [["pedro", 170, 1300, 2.15], ["joao", 910, 1300, 2.15], ["andre", -180, 1250, 1.95], ["tiago", 1260, 1250, 1.95]].map(([n, x, y, s], i) => D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: ["noPeito", "ora", "peito", "maos"][i], cara: "riso", olhar: 0.6, cima: 0.3 })).join(""));
  }, { tr: "funde", pausa: 0.5 }),
  L24(83, 49, "E eu vou mandar sobre vós", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite([600, 720, 1.3], t) + clarao(540, 760, 900, 0.7) + cam(c, jesus(620, 1360, 2.75, t, { dir: -1, pose: [[0, "maos"], [0.6, "apontaAlto"]], cara: "feliz", fala: 1, olhar: 0.4, cima: 0.3, luz: 0.7 }) + D("filipe", 130, 1350, 2.2, t, { pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde" }),
  L24(83, 49, "o dom que o meu Pai vos prometeu.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 660), u = sai(t / 1);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 380, 1200, 1) + feixe(540, -300, 540, 1300, 160, 520, 0.6), 0.3) + cam(c, [[-160, 1000, 2.4], [300, 1090, 2.6], [800, 1090, 2.6], [1260, 1000, 2.4]].map(([x, y, s], i) => nuvem(x + S(t * 0.6 + i) * 24, y, s, 1, "#fffaf0")).join("") + op(u, pombaDeLuz(540, lerp(520, 640, u), 1.75, t)));
  }, { tr: "luz", pausa: 0.3, som: [[0.3, "coro"], [0.6, "vento"]] }),
  L24(83, 49, "Enquanto isso, permanecei na cidade", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 860);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900) + clarao(860, 360, 260, 0.6) + `<circle cx="860" cy="360" r="66" fill="#fff6d8"/>`, 0.1) + cam(c, monte(980, 60, 1.3, "#2f3560"), 0.4) + cam(c, g(540, 1110, 1.2, cidade15("#5a5f8f", "#4c5080", 0.8)), 0.7) + cam(c, `<path d="M-1200 1150 H2300 V2400 H-1200Z" fill="#3a4068"/><rect x="250" y="700" width="580" height="460" fill="#7a7299"/><rect x="230" y="676" width="620" height="38" rx="8" fill="#938ab3"/>` + clarao(540, 860, 520, 0.95) + [350, 540, 730].map((x, i) => `<path d="M${x - 58} 950 V826 Q${x} 740 ${x + 58} 826 V950Z" fill="#ffd98a"/>` + g(0, 0, 1, `<clipPath id="jan24${i}"><path d="M${x - 58} 950 V826 Q${x} 740 ${x + 58} 826 V950Z"/></clipPath><g clip-path="url(#jan24${i})">${vulto(D(["pedro", "joao", "andre"][i], x, 1030, 0.72, t, { pose: "ora" }), "#8a5a3a")}</g>`)).join("") + `<path d="M480 1160 V1040 Q540 980 600 1040 V1160Z" fill="#5a4a6a"/>`);
  }, { tr: "funde" }),
  L24(83, 49, "até que sejais revestidos do poder do alto.”", (t, d) => {
    const u = ease((t - 0.3) / 1.1), c = zum(t, d, 1.08, 1);
    return cenaculoNoite(c, t, { escuro: 0.45 * (1 - u) }) + cam(c, doAlto(t, 540, u, 1.6) + P("maria", 540, 1230, 2.2, t, { pose: "ora", cara: "sereno", cima: 0.7 }) + [["pedro", 220, 1290, 2], ["joao", 860, 1290, 2], ["tiago", -110, 1245, 1.9], ["andre", 1190, 1245, 1.9]].map(([n, x, y, s], i) => D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: i % 2 ? "reza" : "feliz", olhar: 0.3, cima: 0.8 })).join("") + clarao(540, 900, 800 * u, 0.35));
  }, { tr: "luz", pausa: 0.7, som: [[0.4, "vento"], [0.8, "coro"]] }),
  L24(84, 50, "Depois os levou para fora, até Betânia,", (t, d) => {
    const u = t / d, x = lerp(420, 620, u), c = [lerp(480, 600, u), 780, 1.03];
    return betania24(c, t, "ouro") + cam(c, trilha + D("tome", x - 830, 1225, 1.8, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + D("filipe", x - 590, 1235, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + D("joao", x - 320, 1245, 1.95, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + D("pedro", x - 60, 1255, 2, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + jesus(x + 240, 1240, 2.25, t, { anda: "anda", cara: "feliz", olhar: -0.5, luz: 0.7 }) + D("tiago", x + 560, 1245, 1.9, t, { dir: 1, anda: "anda", cara: "feliz", olhar: -0.5 }));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [1.1, "passos"], [0.6, "passaros"]] }),
  L24(84, 50, "e, erguendo as mãos, os abençoou.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.12], [d, 540, 760, 1]]);
    return betania24(c, t, "ouro") + cam(c, jesus(540, 1150, 2.35, t, { pose: [[0, "acolhe"], [0.6, "bencao"]], cara: "riso", olhar: S(t * 1.6) * 0.4, luz: 1 }) + op((t - 0.9) / 0.4, chagasNoAlto(540, 1150, 2.35, t)) + [["pedro", 160, 1320, 2, 1], ["joao", 920, 1320, 2, 1], ["andre", -170, 1290, 1.85, 1], ["natanael", 1250, 1290, 1.85, 1]].map(([n, x, y, s], i) => D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, ajoelha: 1, pose: "ora", cara: i % 2 ? "reza" : "feliz", olhar: 0.6, cima: 0.7 })).join(""));
  }, { tr: "luz", musica: "gloria", pausa: 0.7, som: [[0.4, "coro"]] }),
  L24(85, 51, "Enquanto os abençoava, afastou-se deles", (t, d) => {
    const u = ease((t - 0.2) / (d - 0.2)), y = lerp(1120, 930, u), c = [540, lerp(790, 750, u), 1.04];
    return betania24(c, t, "ouro") + cam(c, feixe(540, -200, 540, 1240, 120, 420, 0.5 * u) + jesus(540, y, lerp(2.1, 1.85, u), t, { pose: "bencao", cara: "riso", cima: -0.3, voa: 1, luz: 1 }) + chagasNoAlto(540, y, lerp(2.1, 1.85, u), t) + [-1, 0, 1].map((i) => nuvem(540 + i * 140 + S(t + i) * 8, y + 34 + Math.abs(i) * 14, 1.05, 1.0 * u)).join("") + [["pedro", 150, 1310, 2], ["joao", 930, 1310, 2], ["tiago", -170, 1280, 1.85], ["mateus", 1250, 1280, 1.85]].map(([n, x, yy, s], i) => D(n, x, yy, s, t, { dir: x < 540 ? 1 : -1, pose: ["cobre", "ergue", "maos", "peito"][i], cara: "surpresa", olhar: 0.4, cima: 1 })).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L24(85, 51, "e foi elevado ao céu.", VIV("foi elevado ao céu,"), { tr: "sobe", pausa: 0.9, som: [[0.2, "coro"], [0.6, "vento"]] }),
  L24(86, 52, "Eles o adoraram", (t, d) => {
    const c = chaves(t, [[0, 540, 740, 1.02], [d, 540, 800, 1.08]]);
    return betania24(c, t, "ouro") + cam(c, feixe(540, -200, 540, 1300, 160, 480, 0.6) + clarao(540, 420, 620, 1) + raios(540, 420, 1000, t, 28, 0.45) + [-1, 0, 1].map((i) => nuvem(540 + i * 150, 470 + Math.abs(i) * 16, 1.3, 1)).join("") + [["pedro", 200, 1290, 2.05], ["joao", 480, 1320, 2.05], ["andre", 800, 1290, 2.05], ["tome", -130, 1275, 1.95], ["simao", 1120, 1320, 1.95], ["menor", 1380, 1280, 1.9], ["filipe", -390, 1310, 1.9]].map(([n, x, y, s], i) => D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, ajoelha: 1, inclina: i % 2 ? 10 : 4, pose: "ora", cara: i % 3 === 1 ? "reza" : "feliz", olhar: 0.4, cima: 0.8 })).join(""));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L24(86, 52, "e voltaram para Jerusalém com grande alegria.", (t, d) => {
    const u = t / d, x = lerp(330, 540, u), c = [lerp(500, 580, u), 780, 1.03];
    return cam(c, ceu("dia"), 0.08) + cam(c, clarao(860, 420, 620, 0.9) + nuvens15(t, "#fff", 0.95, 280), 0.2) + cam(c, monte(980, 60, 1.3, "#b9d3a0"), 0.4) + cam(c, g(960, 1100, 0.95, cidade15("#f0d9a6", "#dcbf8a")), 0.6) + cam(c, `<path d="M-1200 1130 Q540 1080 2300 1130 V2400 H-1200Z" fill="#9cc76c"/>` + trilha + [["filipe", -560, 1.85], ["joao", -290, 2], ["pedro", 0, 2.1], ["tiago", 290, 2], ["tadeu", 570, 1.85]].map(([n, q, s], i) => D(n, x + q, 1255 + (i % 2) * 14 - Math.abs(S(t * 6 + i)) * 22, s, t, { anda: "anda", pose: i % 2 ? "ergue" : "alegria", cara: "riso", olhar: 0.4, cima: 0.4 })).join("") + florido(t, 1380, 14, 1.3)) + bando(180 + t * 190, 380, t, 6, "#fff");
  }, { tr: "funde", pausa: 0.6, som: [[0.1, "passos"], [0.7, "passos"], [0.5, "risada"]] }),
  L24(87, 53, "E estavam continuamente no templo,", (t, d) => {
    const c = chaves(t, [[0, 540, 700, 1.0], [d, 540, 800, 1.1]]);
    return templo24(c, t, "ouro") + cam(c, [["menor", -150, 1], ["mateus", 170, 1], ["simao", 890, -1], ["natanael", 1210, -1]].map(([n, x, l], i) => D(n, x, 1240 + (i % 2) * 20, 1.8, t, { dir: l, pose: "ora", cara: i % 2 ? "reza" : "feliz", olhar: 0.4, cima: 0.6 })).join("")) + bando(180 + t * 130, 380, t, 4, "#fff");
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L24(87, 53, "louvando e bendizendo a Deus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return templo24([540, 720, 1.2], t, "ouro") + cam(c, doAlto(t, 540, 1, 1.2) + P("maria", 540, 1245, 2.2, t, { pose: "ora", cara: "feliz", cima: 0.8 }) + [["pedro", 230, 1300, 2.1, "ergue"], ["joao", 855, 1300, 2.1, "ergue"], ["andre", -110, 1255, 1.95, "bencao"], ["tiago", 1190, 1255, 1.95, "bencao"]].map(([n, x, y, s, p]) => D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: p, cara: "riso", fala: S(t * 4 + x) > 0 ? 1 : 0, olhar: 0.3, cima: 0.8 })).join(""));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L24(87, 53, "Amém.", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1200, 1) + raios(540, 700, 1700, t, 36, 0.5) + cam(c, [[-120, 1130, 2.4], [330, 1220, 2.6], [780, 1220, 2.6], [1230, 1130, 2.4]].map(([x, y, s], i) => nuvem(x + S(t * 0.6 + i) * 20, y, s, 1, "#fffaf0")).join("") + jesus(540, 1160, 2.5, t, { pose: "bencao", cara: "riso", luz: 1.1 }) + chagasNoAlto(540, 1160, 2.5, t) + [[120, 1190, 1.9], [960, 1190, 1.9]].map(([x, y, s], i) => nuvem(x + S(t + i) * 14, y, s, 1, "#ffffff")).join(""));
  }, { tr: "luz", pausa: 1.4, som: [[0.1, "coro"]] }),
];
