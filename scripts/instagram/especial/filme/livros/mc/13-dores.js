// inclui: 13-pecas.js
const lobo = (t) => `<path d="M-60 -44 Q${n1(-128 + S(t * 7) * 12)} -66 -140 -20 Q-104 -2 -56 -24Z" fill="#8a7d86"/><path d="M-140 -20 Q-120 -34 -108 -14 Q-118 -8 -140 -20Z" fill="#f3ede2"/>${ovelha(t)}${g(62, -56, 1, `<path d="M-34 -16 L-30 -58 L-8 -32 L14 -58 L26 -18 Q30 6 62 14 Q50 34 12 30 Q-30 26 -34 -16Z" fill="#8a7d86"/><path d="M26 2 Q36 10 62 14 Q50 34 12 30 Q8 14 26 2Z" fill="#f3ede2"/><circle cx="62" cy="15" r="7" fill="#2a1f26"/><ellipse cx="${n1(8 + S(t * 3) * 4)}" cy="-8" rx="6" ry="8" fill="#2a1f26"/><path d="M-4 -24 l20 8" stroke="#5f5460" stroke-width="6" stroke-linecap="round"/><g fill="#fdf8ee"><circle cx="-20" cy="-46" r="17"/><circle cx="2" cy="-54" r="19"/><circle cx="22" cy="-44" r="15"/></g>`, S(t * 3) * 3)}`;
const VAIDOSO = [{ tunica: "#b06ac9", manto: "#f0c04a", faixa: "#e5744f", pele: 0, cabelo: "#2a1a0c", barba: 1 }, { tunica: "#e5744f", manto: "#3fa0a8", faixa: "#f0c04a", pele: 1, cabelo: "#6b3f22", barba: 1 }, { tunica: "#4f9a6a", manto: "#d46a9a", faixa: "#f0c04a", pele: 2, cabelo: "#17100a", barba: 1 }];
// o que se apresenta como o Cristo: roupa vistosa e um arco de papelão preso numa vareta
const vaidoso = (i, x, y, s, t, o = {}) => g(x, y, s, `<path d="M${-40 * (o.dir ?? 1)} -150 V-330" stroke="#8a5a2e" stroke-width="9"/>` + g(-14 * (o.dir ?? 1), -330, 1, `<circle r="62" fill="none" stroke="#d9a94a" stroke-width="20"/><circle r="62" fill="none" stroke="#8a5a2e" stroke-width="4" stroke-dasharray="14 12"/>`, S(t * 5 + i) * 13 + 8)) + P("homem", x, y, s, t, { k: i * 2 + 1, ...o, roupa: VAIDOSO[i] });
const lanca = `<path d="M0 -190 V230" stroke="#2c2238" stroke-width="10"/><path d="M-15 -190 L0 -236 L15 -190Z" fill="#2c2238"/>`;
const estandarte = (cor, t, k = 0) => `<path d="M0 0 V-330" stroke="#3a2c3a" stroke-width="13" stroke-linecap="round"/><path d="M4 -326 Q60 ${n1(-346 + S(t * 5 + k) * 12)} 130 ${n1(-318 + S(t * 5 + k + 1) * 12)} L${n1(104)} ${n1(-274 + S(t * 5 + k + 1) * 10)} L130 -232 Q60 ${n1(-252 + S(t * 5 + k) * 12)} 4 -238Z" fill="${cor}"/>`;
const tropa = (t, x0, n, passo, y, s, cor, k, o = {}) => silh(cor, vezes(n, (i) => P("soldado", x0 + i * passo, y + (i % 2) * 14 * s, s, t, { k: i * 1.3 + k, pose: "lampada", mao: lanca, ...o })), k);
const pedro = (x, y, s, t, o = {}) => ap("pedro", x, y, s, t, o);
const torre = (x, y, w, h, cor, cor2) => `<path d="M${x - w / 2} ${y} V${y - h} h${w / 5} v-34 h${w / 5} v34 h${w / 5} v-34 h${w / 5} v34 h${w / 5} V${y}Z" fill="${cor}"/><rect x="${x - 26}" y="${y - h + 130}" width="52" height="96" rx="26" fill="${cor2}"/><rect x="${x + w * 0.2}" y="${y - h}" width="${w * 0.3}" height="${h}" fill="#000" opacity=".09"/>`;
const REIS = [{ tunica: "#7a3f96", manto: "#53286b" }, { tunica: "#2f7a6a", manto: "#1f5548", pele: 2, cabelo: "#17100a" }];
const tremor = (t, f) => { const [a, b] = treme(t, f); return [540 + a, 790 + b, 1.08]; };
const interior = (c, t, luz = 1) => ret("#3f3350") + cam(c, `<rect x="-900" y="-300" width="2900" height="1430" fill="#5b4a6e"/>${vezes(24, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${180 + Math.floor(i / 6) * 230}" width="250" height="96" rx="16" fill="#fff" opacity=".04"/>`)}<rect x="-900" y="1110" width="2900" height="1300" fill="#483a5c"/>`) + (luz ? cam(c, clarao(540, 900, 760, 0.5)) : "");
const sala = (c, t) => palacio(c, t);
const vela = (x, y, t, acesa = 1, alt = 170) => g(x, y, 1, `<rect x="-26" y="${-alt}" width="52" height="${alt}" rx="10" fill="#f6ead0"/><path d="M-26 ${-alt + 12} q10 40 18 6 V${-alt} H-20 Q-26 ${-alt} -26 ${-alt + 12}Z" fill="#fff"/><path d="M0 ${-alt} v-16" stroke="#4a3a2c" stroke-width="6"/><ellipse cy="4" rx="58" ry="14" fill="#8a5a34"/>${acesa > 0 ? g(0, -alt - 14, acesa, chama(t)) : ""}`);
const retrato = (t, u, dentro, k) => `<clipPath id="rA${k}"><path d="M-300 -300 H20 L-24 -120 L30 10 L-20 130 L14 300 H-300Z"/></clipPath><clipPath id="rB${k}"><path d="M20 -300 H300 V300 H14 L-20 130 L30 10 L-24 -120Z"/></clipPath>` + g(-70 * u, 30 * u, 1, `<g clip-path="url(#rA${k})">${dentro}</g>`, -9 * u) + g(70 * u, 30 * u, 1, `<g clip-path="url(#rB${k})">${dentro}</g>`, 9 * u);
const moldura = (c) => cartela(0, 0, 1, 0, c, "#f3dfb0");
const ladeira = (c, t, n) => cam(c, ceu(n), 0.08) + nuvens11(c, t, n) + cam(c, monte(980, 60, 1.2, CAMPO[n][0]), 0.4) + cam(c, `<path d="M-1200 1420 L300 1190 Q760 1110 1100 800 Q1300 640 2300 600 V2400 H-1200Z" fill="${CAMPO[n][2]}"/><path d="M-1200 1470 L300 1250 Q800 1160 1150 830 Q1320 690 2300 650 V760 Q1360 760 1220 880 Q860 1240 320 1340 L-1200 1580Z" fill="${CAMPO[n][3]}"/>`);

const planos = [
  V13(5, 5, "Jesus começou então a dizer-lhes:", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.14, t / d)];
    return morro(c, t, "ouro", { s: 1.1, x: 860 }) + cam(c, clarao(560, 860, 520, 0.8) + sentado(560, 1220, 2.5, t, { pose: [[0, "maos"], [0.5, "prega"]], fala: [[0, 0], [0.5, 1]], olhar: S(t * 2.4) * 0.6 }) + noChao("joao", 130, 1280, 2, t) + noChao("andre", 990, 1280, 2, t, { dir: -1 }));
  }, { tr: "funde", musica: "sereno" }),
  V13(5, 5, "“Cuidado para que ninguém vos engane.", (t, d) => {
    const c = chaves(t, [[0, 440, 880, 1.12], [d, 550, 860, 1.03]]), x = lerp(1250, 900, sai(t / 1.4));
    return campo(c, t, "dia") + cam(c, [[60, 1200, 1.7], [250, 1240, 2], [470, 1215, 1.8]].map(([a, y, s], i) => g(a + (t > 1.2 ? -26 * ease((t - 1.2 - i * 0.05) / 0.3) : 0), y + salto(t, 1.2 + i * 0.08, 60, 0.35), s, ovelha(t, i))).join("") + g(x, 1230, [-1.9, 1.9], lobo(t)) + P("pastor", 200, 1130, 1.9, t, { pose: [[0, "maos"], [1.3, "aponta"]], cara: [[0, "feliz"], [1.2, "serio"]], olhar: 0.7 }));
  }, { som: [[0.2, "passos"], [1.3, "batida"]] }),
  V13(6, 6, "Muitos virão em meu nome,", (t, d) => {
    const c = [540, 800, 1.04], u = t / d;
    return vila(c, t, "tarde") + cam(c, [0, 1, 2].map((i) => vaidoso(i, lerp(-120, 230, u) + i * 290, 1210 + (i % 2) * 20, 2, t, { anda: "anda", pose: i === 1 ? "acena" : undefined, cara: "riso", olhar: 0.3 })).join("") + g(lerp(1000, 1120, u), 1275, 1.3, galinha(t, 1, { anda: 1 })));
  }, { tr: "desliza", musica: "tenso", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V13(6, 6, "dizendo: ‘Sou eu’,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return vila(c, t, "tarde") + cam(c, `<rect x="400" y="1090" width="280" height="140" rx="12" fill="#8a5a34"/><path d="M400 1130 H680 M400 1180 H680" stroke="#6b4426" stroke-width="7"/>` + vaidoso(0, 540, 1096, 1.95, t, { pose: [[0, "abre"], [0.8, "peito"]], fala: 1, cara: "riso", olhar: S(t * 3) * 0.5 }) + g(270, 1235, 1, lanterna(t, 1)) + g(810, 1235, 1, lanterna(t, 1)) + povo(t, 1300, 1330, 1, 1.25, 1.3, { ...LADOS, boca: "a" }));
  }, { som: [[0.5, "batida"]] }),
  V13(6, 6, "e enganarão a muitos.", (t, d) => {
    const c = chaves(t, [[0, 700, 790, 1.12], [d, 420, 800, 1.04]]);
    return vila(c, t, "tarde") + cam(c, vaidoso(0, 1090 + t * 60, 1160, 1.75, t, { anda: "anda", pose: "acena", cara: "riso" }) + ["homem2", "mulher", "idoso"].map((n, i) => P(n, 900 - i * 145 + t * 60, 1185 + (i % 2) * 18, 1.6, t, { anda: "anda", cara: "surpresa", olhar: 0.7, k: i * 2 })).join("") + P("idosa", 270, 1250, 2.1, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.4 }) + P("menina", 80, 1270, 2.2, t, { pose: [[0, "maos"], [0.9, "nega"]], cara: "serio", olhar: 0.6 }));
  }, { som: [[0.2, "passos"]] }),
  V13(7, 7, "Quando ouvirdes falar de guerras", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.06], [d, 640, 780, 1.06]]);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 900, 760, 0.8) + `<circle cx="540" cy="820" r="150" fill="#ffd9a0"/>`, 0.2) + cam(c, tropa(t, -260 + t * 26, 9, 150, 960, 0.95, "#6f3f3a", 1, { anda: "anda" }) + `<path d="M-1200 960 Q500 910 2300 970 V2400 H-1200Z" fill="#6f3f3a"/>`, 0.6) + cam(c, `<path d="M-1200 1120 Q500 1060 2300 1140 V2400 H-1200Z" fill="#4a2f34"/>` + noChao("joao", 540, 1240, 1.9, t, { pose: "ouvido", cara: "surpresa", olhar: 0.7 })) + multiplica("#c98a7a", 0.25);
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "sombra"]] }),
  V13(7, 7, "e de rumores de guerras,", (t, d) => {
    const c = [540, 800, 1.04], q = d / 4;
    return vila(c, t, "tarde") + cam(c, [["homem", 110], ["mulher2", 390], ["idoso", 670]].map(([n, x], i) => P(n, x, 1215 + (i % 2) * 18, 2, t, { pose: [[0, i ? "maos" : "cochicha"], [i * q + 0.01, "cochicha"]], cara: [[0, i ? "feliz" : "surpresa"], [i * q, "surpresa"]], olhar: [[0, i ? -0.6 : 0.7], [i * q + 0.2, i ? -0.6 : 0.7], [i * q + 0.45, 0.7]], tomba: 5, k: i * 2 })).join("") + g(960, 1225, 1.75, vira(cabra(t, 0, { susto: t > 3 * q ? 1 : 0 })))) + (t > 3 * q ? pergunta(960, 800, 170, t, 3 * q) : "");
  }, { som: [[0.3, "sombra"], [1.4, "batida"]] }),
  V13(7, 7, "não tenhais medo;", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.16, t / d)];
    return campo(c, t, "ouro") + raios(540, 760, 1100, t, 26, 0.45) + cam(c, clarao(540, 850, 640, 0.95) + P("jesus", 540, 1220, 2.45, t, { pose: "abraco", fala: 1, cara: "feliz", olhar: S(t * 1.6) * 0.5, cima: -0.2 }) + P("menina2", 290, 1275, 2.2, t, { pose: "maos", cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7, cima: 0.7 }) + P("menino", 800, 1275, 2.2, t, { dir: -1, pose: "peito", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7, cima: 0.7 }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "coro"]] }),
  V13(7, 7, "é preciso que essas coisas aconteçam,", (t, d) => {
    const c = [540, 800, lerp(1.12, 1.03, t / d)];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(-420 + t * 90, 330, 2.4, 0.9, "#565e78") + nuvem(300 + t * 70, 250, 2.7, 0.95, "#4a5168") + nuvem(1000 + t * 80, 360, 2.3, 0.9, "#5d6580"), 0.5) + cam(c, monte(1000, 40, 1.2, "#5f7a6a"), 0.5) + cam(c, `<path d="M-1200 1130 Q500 1050 2300 1130 V2400 H-1200Z" fill="#7f9a72"/>` + g(560, 1110, 1.6, casa(240, 260, "#e8cfa6", { luz: 1 })) + clarao(560, 1060, 420, 0.35) + g(250, 1130, 2.1, oliveira(t * 3, 1)) + g(900, 1140, 1.2, ovelha(t)) + g(1030, 1160, 1.1, ovelha(t, 2))) + rajada(t, 9) + chuva(t, 45, 0.4);
  }, { som: [[0.2, "vento"], [1, "trovao"]] }),
  V13(7, 7, "mas ainda não será o fim.", (t, d) => {
    const u = ease(t / d), c = [540, 820, lerp(1.04, 1.12, u)];
    return campo(c, t, "madrugada", { semArvore: 1, atras: clarao(540, lerp(980, 780, u), 900 * u + 200, 1) + raios(540, lerp(980, 780, u), 1100 * u, t, 24, 0.5) + `<circle cx="540" cy="${n1(lerp(980, 780, u))}" r="110" fill="#ffe9b0"/>` }) + cam(c, `<path d="M300 1230 Q540 1150 780 1230Z" fill="#8a6248"/>` + g(540, 1195, 0.25 + 1.5 * sai(t / 1.4), `<path d="M0 0 Q-8 -60 0 -110" stroke="#4f8f4a" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0 -60 q46 -40 64 -10 q-24 30 -64 10Z M0 -84 q-46 -40 -64 -10 q24 30 64 10Z M0 -108 q-20 -34 0 -54 q20 20 0 54Z" fill="#74b061"/>`));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V13(8, 8, "Pois nação se levantará contra nação", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], u = sai(t / 1);
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(-300 + t * 40, 330, 2.2, 0.9, "#565e78") + nuvem(700 - t * 40, 280, 2.4, 0.95, "#4a5168"), 0.4) + cam(c, `<path d="M-1200 2400 V1010 Q-100 950 330 1050 Q440 1120 450 2400Z" fill="#4c4a63"/><path d="M2300 2400 V1010 Q1180 950 750 1050 Q640 1120 630 2400Z" fill="#57506a"/><path d="M440 2400 Q450 1200 500 1180 H580 Q630 1200 640 2400Z" fill="#2b2740"/>` + [[-330, 0], [-130, 1], [70, 2]].map(([x, i]) => g(x - 260 * (1 - u), 1030, 1.15, estandarte("#c9563f", t, i))).join("") + [[1010, 0], [1210, 1], [1410, 2]].map(([x, i]) => g(x + 260 * (1 - u), 1030, [-1.15, 1.15], estandarte("#3f7fb0", t, i))).join("") + tropa(t, -420 - 260 * (1 - u), 5, 165, 1070, 1, "#2f2b45", 2) + g(1080 + 260 * (1 - u), 0, [-1, 1], tropa(t, -420, 5, 165, 1070, 1, "#2f2b45", 3)));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "sombra"], [0.7, "passos"]] }),
  V13(8, 8, "e reino contra reino.", (t, d) => {
    const c = [540, 780, lerp(1.06, 1.14, t / d)];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(-200 + t * 40, 350, 2, 0.9, "#565e78") + nuvem(620 - t * 30, 260, 2.4, 0.95, "#4a5168"), 0.4) + cam(c, [[250, 0, 1], [830, 1, -1]].map(([x, i, e]) => P("rei", x, 960, 1.9, t, { dir: e, pose: [[0, "cruzados"], [0.7, "ergue"]], cara: "bravo", olhar: 0.7, k: i * 3, roupa: REIS[i] })).join("") + torre(250, 1300, 380, 440, "#8f86a8", "#3a3350") + torre(830, 1300, 380, 440, "#7f94a8", "#33405a") + `<path d="M-1200 1270 H2300 V2400 H-1200Z" fill="#4c4a63"/>`) + (((t * 1.1) % 1) < 0.1 ? ret("#dfe6ff", 0.25) : "");
  }, { som: [[0.6, "trovao"]] }),
  V13(8, 8, "Haverá terremotos em vários lugares,", (t, d) => {
    const f = 9 * cl(t / 0.3) * (1 - cl((t - d + 0.5) / 0.5)), c = tremor(t, f);
    return vila(c, t, "tarde", { casas: [-560, -240, 1290, 1600] }) + cam(c, `<path d="M560 1070 l-44 50 l76 44 l-64 60 l84 70 l-50 100" stroke="#5f3f34" stroke-width="${n1(26 * cl(t / 0.8))}" fill="none" stroke-linejoin="round"/>` + [[230, 0], [860, 1]].map(([x, i]) => g(x, 1090, 1.1, casa(230, 270, CASAS11.tarde[i * 2], { luz: 0.6 }), S(t * 31 + i) * 1.6)).join("") + [[90, "#c9663f"], [330, "#b5763f"], [740, "#d98a4a"]].map(([x, cor], i) => g(x, 1165 - Math.abs(S(t * 19 + i)) * 30, 0.85, `<path d="M-34 -150 H34 V-126 Q82 -90 70 -36 Q60 6 0 6 Q-60 6 -70 -36 Q-82 -90 -34 -126Z" fill="${cor}"/>`, S(t * 23 + i) * 9)).join("") + [0, 1, 2].map((i) => g(330 + i * 120 + t * 170, 1215 - (i % 2) * 20, 1.3, galinha(t * 1.4, i, { anda: 1, cor: ["#f3e6cf", "#d98f5a", "#8a5a3c"][i] }))).join("")) + po11(300, 1130, t, 0.5, 9, 1.3, "#e8b684") + po11(850, 1130, t, 1.1, 9, 1.3, "#e8b684");
  }, { som: [[0.1, "estouro"], [0.7, "batida"], [1.3, "batida"]] }),
  V13(8, 8, "e fomes.", (t, d) => {
    const c = [540, 860, lerp(1.06, 1.14, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 960, 640, 0.6) + P("mulher", 210, 1220, 1.95, t, { pose: "peito", cara: "triste", olhar: 0.6, cima: -0.3 }) + P("homem", 880, 1220, 1.95, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6, cima: -0.3 }) + P("menino2", 440, 1200, 2, t, { pose: "barriga", cara: "triste", olhar: 0.2 }) + P("menina", 650, 1200, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.2, cima: -0.4 }) + g(540, 1160, 1, mesa(330, "") + [-210, 0, 210].map((x) => `<path d="M${x - 62} -62 H${x + 62} Q${x + 50} -20 ${x} -20 Q${x - 50} -20 ${x - 62} -62Z" fill="#b5763f"/><ellipse cx="${x}" cy="-62" rx="62" ry="13" fill="#7d4f2a"/>`).join("")));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  V13(8, 8, "Isso será apenas o começo das dores.", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.16, t / d)];
    return morro(c, t, "tarde", { s: 1.1, x: 860 }) + cam(c, clarao(560, 860, 560, 0.85) + ap("andre", 950, 1200, 1.9, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.6 }) + P("jesus", 600, 1225, 2.45, t, { dir: -1, pose: "abraco", fala: 1, cara: "feliz", olhar: 0.5, cima: -0.1 }) + ap("joao", 270, 1245, 2.1, t, { pose: "peito", cara: [[0, "triste"], [d * 0.7, "feliz"]], olhar: 0.7, cima: 0.4 }));
  }, { musica: "sereno" }),
  V13(9, 9, "Ficai atentos a vós mesmos.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return morro(c, t, "noite", { s: 1.1, luz: 0.8 }) + cam(c, clarao(540, 860, 560, 0.8) + P("jesus", 540, 1215, 2.35, t, { pose: [[0, "peito"], [0.5, "oferece"]], fala: 1, cara: "feliz", olhar: S(t * 2) * 0.5 }) + [["tiago", 60, 1200, 1], ["pedro", 255, 1260, 1], ["joao", 830, 1260, -1], ["andre", 1020, 1200, -1]].map(([n, x, y, e], i) => ap(n, x, y, 1.9, t, { dir: e, pose: "lampada", cara: i % 2 ? "serio" : "feliz", olhar: 0.6, mao: g(0, 6, 0.75, lanterna(t + i, 1)) })).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V13(9, 9, "Pois vos entregarão aos tribunais,", (t, d) => {
    const c = chaves(t, [[0, 540, 640, 1.02], [d, 540, 820, 1.12]]);
    return sala(c, t) + cam(c, silh("#3a2048", [[190, 0], [890, 2]].map(([x, i]) => g(x, 900, 1, P("fariseu", 0, 0, 1.9, t, { pose: "cruzados", k: i }))).join(""), 4) + `<path d="M-900 900 H2000 V1010 H-900Z" fill="#5a3470"/><path d="M-900 1000 H2000 V1110 H-900Z" fill="#6d4284"/><path d="M-900 1100 H2000 V2400 H-900Z" fill="#7a4d92"/>` + feixe(540, -300, 540, 1300, 30, 230, 0.6) + clarao(540, 1130, 420, 0.7) + pedro(540, 1240, 1.6, t, { pose: "ora", cara: [[0, "surpresa"], [d * 0.6, "feliz"]], cima: 0.6 }));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "porta"], [0.8, "sombra"]] }),
  V13(9, 9, "sereis açoitados nas sinagogas", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)], u = ease(t / 0.9);
    return interior(c, t, 0) + cam(c, `<path d="M250 1110 V570 Q540 330 830 570 V1110Z" fill="#33283f"/><path d="M250 1110 V570 Q540 330 830 570 V1110Z" fill="#8f6243" opacity="${u.toFixed(2)}"/><path d="M540 452 V1110" stroke="#4f342a" stroke-width="9" opacity="${u.toFixed(2)}"/>` + clarao(540, 1090, 520, 0.8) + noChao("andre", 370, 1290, 2.1, t, { pose: "ora", cara: "reza", cima: 0.5, olhar: 0.3 }) + noChao("joao", 700, 1290, 2.1, t, { dir: -1, pose: "abraco", cara: "triste", olhar: 0.6, cima: 0 }) + g(530, 1310, 1.3, lamparina(t))) + feixe(860, -300, 480, 1300, 30, 190, 0.35);
  }, { som: [[0.5, "porta"]] }),
  V13(9, 9, "e, por minha causa, sereis levados", (t, d) => {
    const c = [540, 800, 1.06], x = lerp(330, 640, t / d);
    return vila(c, t, "tarde") + cam(c, silh("#4a2f3a", P("soldado", x + 270, 1195, 2, t, { anda: "anda", pose: "lampada", mao: lanca }) + P("soldado", x - 420, 1195, 2, t, { anda: "anda", pose: "lampada", mao: lanca, k: 3 }), 5) + clarao(x - 80, 900, 520, 0.8) + ap("tiago", x - 200, 1210, 1.95, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: 0.4, cima: 0.6 }) + pedro(x + 20, 1235, 2.05, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: 0.4, cima: 0.7 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V13(9, 9, "diante de governadores e reis,", (t, d) => {
    const c = chaves(t, [[0, 780, 720, 1.12], [d, 540, 790, 1]]);
    return sala(c, t) + cam(c, `<path d="M600 1130 H1500 V1060 H680 V1130Z M680 1070 H1500 V1000 H760 V1070Z" fill="#8a5fa0"/>` + g(930, 1010, 1.35, trono) + P("rei", 930, 1010, 2, t, { dir: -1, ajoelha: 0.4, pose: [[0, "cruzados"], [0.8, "queixo"]], cara: "serio", olhar: 0.7, cima: -0.4 }) + clarao(220, 1000, 440, 0.8) + pedro(170, 1240, 1.8, t, { pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.7 }) + ap("joao", 380, 1260, 1.7, t, { pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.7 }));
  }, { som: [[0.3, "batida"]] }),
  V13(9, 9, "para dardes testemunho de mim diante deles.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.14, t / d)];
    return sala(c, t) + raios(400, 760, 1000, t, 24, 0.4) + cam(c, clarao(400, 850, 640, 1) + P("rei", 1010, 1200, 1.95, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + P("soldado", 760, 1190, 1.85, t, { dir: -1, pose: "peito", cara: [[0, "serio"], [d * 0.5, "surpresa"]], olhar: 0.7, roupa: { elmo: 1 } }) + pedro(400, 1230, 2.45, t, { pose: [[0, "peito"], [0.5, "oferece"]], fala: 1, cara: "riso", olhar: 0.5 }) + ap("joao", 110, 1210, 2, t, { pose: "ora", cara: "feliz", olhar: 0.5, cima: 0.4 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V13(10, 10, "Mas antes é preciso", (t, d) => {
    const u = sai(t / 0.9), c = [540, 790, lerp(1.04, 1.14, t / d)];
    return cam(c, ceu("ouro"), 0.08) + raios(540, 760, 1300, t, 30, 0.55) + cam(c, clarao(540, 760, 800, 1) + g(540, 780, 1.9, rolo(t * 1.4, 1, lerp(0.12, 1, u), 6)) + vezes(5, (i) => nuvem(-300 + i * 340 + S(t + i) * 14, 1180 + (i % 2) * 40, 1.7, 1, i % 2 ? "#fff6dc" : "#fff")));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "vento"]] }),
  V13(10, 10, "que o Evangelho seja pregado", (t, d) => {
    const u = t / d, c = [540, 790, 1.04];
    return noMar(c, t, "dia", aBordo(t, [["pedro", -120, { pose: "rema", cara: "riso", olhar: 0.6 }], ["joao", 40, { pose: "prega", fala: 1, cara: "riso", olhar: 0.6 }]], 1), { x: lerp(180, 420, u), semVela: 0 }) + cam(c, `<path d="M760 1260 Q880 1090 1400 1080 H2300 V2400 H700Z" fill="#e6cd9a"/>` + [["mulher2", 900, 1.55], ["menino", 1010, 1.7], ["homem2", 1130, 1.5], ["idosa", 1290, 1.5]].map(([n, x, s], i) => P(n, x, 1170 + (i % 2) * 24, s, t, { dir: -1, pose: i % 2 ? "maos" : "acena", cara: "riso", olhar: 0.7, k: i * 2 })).join("")) + bando(700 - t * 100, 380, t, 5, "#fff");
  }, { som: [[0.2, "agua"], [1, "risada"]] }),
  V13(10, 10, "a todas as nações.", (t, d) => {
    const u = sai(t / (d * 0.8)), c = [540, 800, lerp(1.14, 1, t / d)];
    return terra(c, t, "ouro", u, { atras: clarao(540, 700, 1000 * u, 0.9) + raios(540, 760, 1300 * u, t, 30, 0.45) }) + cam(c, roda11(t, 540, 1235, 420, 8, 1.6)) + vezes(5, (i) => g(240 + i * 150, 420 + S(t * 3 + i) * 22, 0.8, ave(t, "#fff", i)));
  }, { som: [[0.2, "coro"], [0.6, "risada"]] }),
  V13(11, 11, "Quando vos levarem para vos entregar,", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.02, t / d)], x = lerp(420, 600, t / d);
    return vila(c, t, "noite", { luz: 0.8 }) + cam(c, silh("#1d2350", P("soldado", x + 290, 1200, 2.1, t, { anda: "anda", pose: "lampada", mao: lanca }) + P("soldado", x - 290, 1200, 2.1, t, { anda: "anda", pose: "lampada", mao: lanca, k: 2 }), 6) + clarao(x, 880, 420, 0.7) + ap("andre", x, 1235, 2.15, t, { anda: "anda", pose: "carrega", cara: "surpresa", olhar: [[0, 0.7], [d * 0.5, -0.7]] }));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V13(11, 11, "não vos preocupeis de antemão", (t, d) => {
    const c = [540, 800, 1.1], h = d * 0.5;
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 560, 0.7) + vezes(7, (i) => { const v = Math.max(0, t - h - i * 0.04), a = i / 7 * 2 * PI + t * 1.3; return g(540 + C(a) * (330 + 700 * v), 640 + S(a) * 100 - 500 * v, 0.34, rolo(9, 1, 1, 5), S(t * 4 + i) * 20 + v * 300); }) + ap("andre", 540, 1250, 2.4, t, { pose: [[0, "cobre"], [h, "maos"]], cara: [[0, "surpresa"], [h + 0.2, "feliz"]], olhar: [[0, 0.7], [h * 0.5, -0.7], [h, 0]] }));
  }, { som: [[1.1, "vento"]] }),
  V13(11, 11, "com o que haveis de dizer.", (t, d) => {
    const c = [540, 810, lerp(1.04, 1.12, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(400, 900, 560, 0.7) + pedro(330, 1240, 2.25, t, { pose: "abraco", fala: 1, cara: "serio", olhar: 0.4, cima: -0.4 }) + g(455, 1010, 1, `<path d="M-70 -80 H90 V60 Q90 130 140 170 Q220 220 330 224 L330 262 Q190 262 110 210 Q50 160 50 70 H-70Z" fill="#f8ecc9"/>${vezes(4, (i) => `<path d="M-46 ${-52 + i * 30} H${64 - (i % 2) * 24}" stroke="#7d5a38" stroke-width="8" stroke-linecap="round"/>`)}<rect x="-84" y="-96" width="186" height="24" rx="12" fill="#a56d3f"/>`) + g(890, 1240, 2, vira(cabra(t, 0, { come: t > 1 ? 1 : 0 }))));
  }, { som: [[1.1, "risada"]] }),
  V13(11, 11, "Dizei o que vos for inspirado naquela hora,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)], u = ease((t - 0.3) / 1);
    return sala(c, t) + feixe(360, -300, 360, 1300, 30, 280, 0.65 * u) + cam(c, silh("#3a2048", P("fariseu", 930, 1180, 2.2, t, { dir: -1, pose: "cruzados" }), 7) + clarao(360, 850, 560 * u, 1) + ap("andre", 360, 1240, 2.4, t, { pose: [[0, "maos"], [1, "oferece"]], fala: [[0, 0], [1.1, 1]], cara: [[0, "surpresa"], [1, "riso"]], olhar: [[0, 0], [1.2, 0.6]], cima: [[0, 0.2], [0.6, 0.9], [1.2, 0.1]] }));
  }, { tr: "funde", musica: "gloria", som: [[0.3, "coro"]] }),
  V13(11, 11, "pois não sereis vós que falareis,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1.2, t / d)];
    return sala(c, t) + clarao(540, 700, 900, 0.9) + raios(540, 420, 1200, t, 26, 0.4) + cam(c, ap("andre", 540, 1300, 3, t, { pose: "peito", cara: "riso", olhar: 0.1, cima: [[0, 0], [0.7, 0.8]] })) + g(850, lerp(330, 430, sai(t / d)), 0.62, pombaLuz(t));
  }, { som: [[0.2, "coro"]] }),
  V13(11, 11, "mas o Espírito Santo.", (t, d) => {
    const c = [540, 740, lerp(1, 1.12, t / d)];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 640, 1000, 0.7) + cam(c, vezes(8, (i) => nuvem(-520 + i * 280 + S(t * 0.7 + i) * 14, 1120 + (i % 2) * 60, 1.8, 1, i % 2 ? "#fff6dc" : "#fff")) + espirito(540, 640, 1.7, t));
  }, { tr: "luz", som: [[0.1, "coro"], [0.4, "passaros"]] }),
  V13(12, 12, "O irmão entregará o irmão à morte,", (t, d) => {
    const u = ease((t - 0.7) / 0.7), c = [540, 780, 1.06];
    return interior(c, t) + cam(c, g(540, 720, 1.25, retrato(t, u, moldura(g(-88, 200, 1.35, boneco({ tipo: "homem", pose: "maos", cara: "feliz", olhar: 0.2 }, 1)) + g(96, 200, 1.35, boneco({ tipo: "homem2", pose: "maos", cara: "feliz", olhar: -0.2, k: 3, roupa: { barba: 1 } }, 1))), 1)) + vela(200, 1210, t) + vela(880, 1210, t + 1, 1, 130)) + multiplica("#5a5a90", 0.4 * u);
  }, { tr: "funde", musica: "noite", som: [[0.7, "batida"], [1, "sombra"]] }),
  V13(12, 12, "e o pai, o filho.", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 800, 1.06];
    return interior(c, t, 0) + cam(c, clarao(250, 900, 420, 0.6) + clarao(830, 900, 420, 0.6) + P("idoso", 230, 1230, 2.2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.3, cima: -0.4 }) + P("homem2", 850, 1230, 2.2, t, { pose: "peito", cara: "triste", olhar: 0.3, cima: -0.4 }) + `<rect x="${n1(500)}" y="${n1(1240 - 900 * u)}" width="80" height="${n1(900 * u)}" fill="#7d6a8f"/><rect x="556" y="${n1(1240 - 900 * u)}" width="24" height="${n1(900 * u)}" fill="#000" opacity=".14"/>` + vezes(7, (i) => (i * 130 < 900 * u - 60 ? `<path d="M500 ${1140 - i * 130} H580" stroke="#483a5c" stroke-width="8"/>` : "")));
  }, { som: [[0.2, "sombra"]] }),
  V13(12, 12, "Os filhos se levantarão contra os pais", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.12], [d, 540, 800, 1.02]]);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 980, 520, 0.6) + P("mulher", 430, 1200, 1.95, t, { pose: "oferece", cara: "triste", olhar: 0.7 }) + P("homem", 180, 1210, 2, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + [["mulher2", 830, 1], ["homem2", 1020, 1]].map(([n, x, e], i) => P(n, x + t * 40, 1215 + i * 16, 1.95, t, { dir: e, anda: "anda", pose: "cruzados", cara: "bravo", olhar: 0.5, k: i * 3 })).join("") + g(300, 1290, 0.8, mesa(200, pao(1))));
  }, { som: [[0.2, "batida"], [0.8, "porta"]] }),
  V13(12, 12, "e os farão morrer.", (t, d) => {
    const h = d * 0.42, u = ease((t - h) / (d - h)), c = [540, 780, lerp(1.04, 1.12, t / d)];
    return ret("#1f1c38") + cam(c, estrelas(t, 60, 900) + `<path d="M-1200 1040 H2300 V2400 H-1200Z" fill="#2c284a"/>` + vela(260, 1090, t) + vela(820, 1090, t + 2) + vela(540, 1090, t, cl(1 - (t - h + 0.2) / 0.25), 210) + (t > h ? luzViva(540, lerp(860, 400, u), 34 + 26 * u, t) + `<path d="M540 860 q-24 -60 6 -110 q24 -50 -6 -110" stroke="#fff" stroke-opacity="${(0.4 * (1 - u)).toFixed(2)}" stroke-width="12" fill="none" stroke-linecap="round"/>` : ""));
  }, { tr: "funde", som: [[0.7, "vento"], [1.1, "coro"]] }),
  V13(13, 13, "E sereis odiados por todos por causa do meu nome.", (t, d) => {
    const c = [540, 800, lerp(1, 1.14, t / d)];
    return vila(c, t, "noite", { luz: 0.5 }) + cam(c, [["homem", 20, -1], ["mulher", 210, -1], ["homem2", 880, 1], ["idosa", 1060, 1]].map(([n, x, e], i) => P(n, x + e * sai(t / 1.4) * 60, 1165 + (i % 2) * 20, 1.8, t, { dir: e, pose: "cruzados", cara: "serio", olhar: 0.5, k: i * 2 })).join("") + multiplica("#4a4f8a", 0.35) + clarao(540, 900, 620, 1) + ap("joao", 540, 1245, 2.35, t, { pose: "vela13", cara: [[0, "triste"], [d * 0.55, "feliz"]], olhar: 0, cima: [[0, -0.3], [d * 0.6, 0.6]], mao: g(-10, 0, 1.1, lamparina(t)) }));
  }, { tr: "funde", som: [[0.3, "sombra"], [1.4, "vento"]] }),
  V13(13, 13, "Mas quem perseverar até o fim,", (t, d) => {
    const u = t / d, x = lerp(330, 640, u), y = lerp(1215, 1165, u), c = [540, 800, 1.06];
    return ladeira(c, t, "madrugada") + cam(c, clarao(1100, 520, 640, 0.8) + clarao(x, y - 300, 460, 0.8) + ap("joao", x, y, 2.05, t, { anda: "anda", pose: "vela13", cara: "serio", olhar: 0.7, cima: 0.4, balanca: 0.9, tomba: 6, mao: g(-10, 0, 1.1, lamparina(t)) })) + rajada(t, 11);
  }, { tr: "funde", musica: "gloria", som: [[0.1, "vento"], [0.8, "passos"]] }),
  V13(13, 13, "esse será salvo.", (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, lerp(1.04, 1.14, t / d)];
    return campo(c, t, "ouro", { atras: clarao(540, 620, 1000, 1) + raios(540, 640, 1500, t, 34, 0.7) }) + cam(c, clarao(560, 850, 700, 1) + P("jesus", 680, 1225, 2.45, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.5 }) + ap("joao", lerp(140, 370, u), 1235, 2.15, t, { anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? "alegria" : "abraco", cara: "riso", olhar: 0.7, cima: 0.3 })) + vezes(4, (i) => g(220 + i * 210, 420 + S(t * 3 + i) * 24, 0.8, ave(t, "#fff", i)));
  }, { tr: "luz", som: [[0.1, "coro"], [0.6, "risada"]] }),
];
