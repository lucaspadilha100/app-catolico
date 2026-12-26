// inclui: 6-pecas.js
const casebre6 = (t, luz = 0) => `<path d="M-250 0 V-240 L-10 -330 L250 -240 V0Z" fill="#b99468"/><path d="M-290 -226 L-10 -352 L290 -226 L270 -196 L-10 -314 L-270 -196Z" fill="#8a6a40"/>${vezes(12, (i) => `<path d="M${-270 + i * 48} ${-206 - (i < 6 ? i : 11 - i) * 19} l-6 30" stroke="#6b5230" stroke-width="8"/>`)}<path d="M-70 0 V-150 Q0 -200 70 -150 V0Z" fill="${luz ? "#ffe7a8" : "#5c3b22"}"/><path d="M130 -170 h70 v60 h-70Z" fill="${luz ? "#ffe7a8" : "#33405f"}"/><path d="M-190 -190 l40 10 M-200 -90 l50 8" stroke="#8a6a40" stroke-width="8"/>`;
const costas6 = (t, x, y, s, i) => sombraDe(quem(["dan", "rute", "moco", "eli", "mulher2"][i % 5], x, y, s, t, { dir: x < 540 ? -1 : 1, pose: "cruzados" }), 1, ["#5a5470", "#4d4a66", "#635a78"][i % 3]);
const palma6 = (x, y, s, k, t) => { const a = 7 + 7 * S(t * 11 + k), cor = ["#5a7fae", "#c98a3a", "#6b9a6a", "#a85f7a", "#7a6fae"][k % 5]; return maozona(x - 34 * s, y, -90 - a, s * 0.62, cor, PELE[k % 5]) + maozona(x + 34 * s, y, -90 + a, s * 0.62, cor, PELE[k % 5]); };
const profeta6 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 2, ...o, roupa: { tunica: "#c9b48a", manto: "#6a5a3a", faixa: "#4a3a24", pele: 1, cabelo: "#d8d2c4", calvo: 0, longo: 1 } });

const planos = [
  L6("a", 20, "Então, erguendo os olhos para os seus discípulos, ele dizia:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), h = d * 0.35;
    return planicie6(c, t, "ouro", clarao(540, 780, 620, 0.7) + J(540, 1270, 2.8, t, { pose: [[0, "peito"], [h, "acolhe"]], fala: [[0, 0], [d * 0.7, 1]], cara: "riso", olhar: [[0, 0], [h, 0.4]], cima: [[0, -1], [h, 0.2]] }) + ap("pedro", -90, 1250, 2.1, t, { pose: "peito", cara: "riso", olhar: 0.6 }) + ap("tome", 1180, 1250, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "vento"]] }),
  L6("b", 20, "“Bem-aventurados vós, os pobres,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return colinas(c, t, "dia") + cam(c, g(540, 1130, 1.5, casebre6(t)) + quem("dan", 300, 1245, 2.1, t, { pose: "oferece", cara: "riso", olhar: 0.6, mao: g(16, -8, 0.6, pao6(1)) }) + quem("rute", 790, 1245, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + quem("menino", 560, 1262, 2, t, { pose: "ombrinhos", cara: "riso", olhar: -0.4, cima: 0.4 }) + g(1080, 1250, 1.3, galinha(t, 1)));
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  L6("b", 20, "porque vosso é o Reino de Deus.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.14, u)];
    return cam(c, ceu("ouro"), 0.08) + ceuDoPai(t, 0.8) + cam(c, g(540, 990, 1.05, cidadeSanta6(t))) + cam(c, nuvens6(t, 1020, 11) + `<path d="M420 1010 Q540 980 660 1010 L820 1400 H260Z" fill="#fff6dc"/>` + quem("dan", 330, 1255, 1.95, t, { pose: "ora", cara: "riso", olhar: 0.5, cima: 0.8 }) + quem("rute", 750, 1255, 1.9, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.5, cima: 0.8 }) + quem("menino", 540, 1262, 1.9, t, { pose: "alegria", cara: "riso", cima: 0.8 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L6("a", 21, "Bem-aventurados vós, que agora tendes fome,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return vila(c, t, "noite", { luz: 0.8 }) + cam(c, quem("menino2", 540, 1250, 2.8, t, { pose: "oferece", cara: "triste", olhar: S(t * 1.6) * 0.5, cima: 0.7, mao: g(-10, -6, 0.75, prato5("", 1)) }) + quem("mulher2", 235, 1240, 2.2, t, { pose: "peito", cara: "triste", olhar: 0.6, cima: -0.3 }) + g(850, 1250, 1.2, vaso(1, "#8a6a52"), 74));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L6("a", 21, "porque sereis saciados.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cam(c, ceu("ouro"), 0.08) + ceuDoPai(t, 0.7) + cam(c, nuvens6(t, 1010, 11) + quem("mulher2", 215, 1180, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + J(530, 1180, 2.35, t, { pose: "oferece", cara: "riso", olhar: 0.6, mao: g(20, -10, 0.7, pao6(1)) }) + quem("menino2", 850, 1190, 2.25, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + quem("idoso", -130, 1180, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + quem("menina", 1190, 1190, 2.1, t, { dir: -1, pose: "boca", cara: "riso", olhar: 0.6 }) + g(540, 1215, 1.6, farta5(330, 7)));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "risada"]] }),
  L6("a", 21, "Bem-aventurados vós, que agora chorais,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), q = (i) => (t * 0.55 + i / 5) % 1;
    return quartoM(c, t, "noite") + multiplica("#7a86b0", 0.3) + cam(c, quem("mara", 540, 1280, 2.9, t, { pose: "noPeito5", cara: "triste", cima: -0.4, olhar: S(t) * 0.3 }) + vezes(5, (i) => `<path d="M0 -16 Q14 6 0 16 Q-14 6 0 -16Z" fill="#8fd3f5" opacity="${n1(10 * (1 - q(i))) / 10}" transform="translate(${490 + (i % 2) * 112} ${n1(690 + 260 * q(i))}) scale(1.4)"/>`));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  L6("a", 21, "porque haveis de rir.", (t, d) => {
    const c = zum(t, d, 1, 1.07), p = (k) => Math.abs(S(t * 5 + k)) * 30;
    return planicie6(c, t, "ouro", clarao(540, 700, 620, 0.8) + vezes(11, (i) => g(-420 + i * 190, 1290 + (i % 2) * 22, pop(t, 0.1 + i * 0.08, 0.4) * 1.5, flor(t, i, ["#8fd3f5", "#fff", "#f6c95c"][i % 3]))) + quem("mara", 540, 1245 - p(0), 2.45, t, { pose: "alegria", cara: "riso", olhar: S(t * 3) * 0.5 }) + quem("menina", 235, 1262 - p(1), 2.2, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + quem("rapaz", 845, 1262 - p(2), 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + quem("idoso", -140, 1245, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + quem("rute", 1220, 1245, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.1, "risada"], [0.8, "risada"]] }),
  L6("b", 22, "Bem-aventurados sereis quando os homens vos odiarem,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return vila(c, t, "dia") + multiplica("#8a7f9c", 0.45) + cam(c, clarao(540, 900, 380, 0.8) + costas6(t, 170, 1245, 2.3, 0) + costas6(t, 910, 1245, 2.3, 2) + costas6(t, -130, 1235, 2.2, 1) + costas6(t, 1220, 1235, 2.2, 3) + quem("noe", 540, 1245, 2.3, t, { pose: "peito", cara: "feliz", olhar: S(t * 1.6) * 0.6 }));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "sombra"]] }),
  L6("b", 22, "quando vos expulsarem,", (t, d) => {
    const c = vai(t, d, 500, 570, 1.03), u = ease(t / 0.5), x = 60 * t / d;
    return cam(c, `<rect x="-1200" y="-500" width="3500" height="1660" fill="#8f8aa0"/>${vezes(28, (i) => `<rect x="${-900 + (i % 7) * 420 + (Math.floor(i / 7) % 2) * 190}" y="${200 + Math.floor(i / 7) * 230}" width="260" height="110" rx="14" fill="#000" opacity=".06"/>`)}<path d="M20 1160 V640 Q190 500 360 640 V1160Z" fill="#ffd98a"/><g transform="translate(20 0) scale(${n1(0.16 + 0.84 * u)} 1)"><path d="M0 1160 V640 Q170 500 340 640 V1160Z" fill="#6b4426"/><path d="M80 1160 V580 M170 1160 V540 M260 1160 V580" stroke="#54351d" stroke-width="9"/><circle cx="300" cy="880" r="18" fill="#c9a062"/></g><path d="M-1200 1160 H2300 V2600 H-1200Z" fill="#6f6a84"/>`) + chuva(t, 60, 0.4) + cam(c, quem("noe", 380 + x, 1245, 2.3, t, { anda: "anda", pose: "leva7", cara: "feliz", olhar: 0.4, mao: g(0, 10, 0.75, saco(1, "#b98f5f")) }) + quem("rute", 660 + x, 1245, 2.15, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: -0.4 }) + quem("menino2", 890 + x, 1255, 2, t, { anda: "anda", cara: "feliz", olhar: -0.4 }));
  }, { tr: "desliza", som: [[0.3, "porta"], [0.7, "passos"]] }),
  L6("b", 22, "vos cobrirem de injúrias", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), b = (x, y, k, r) => { const u = pop(t, k, 0.35); return u <= 0 ? "" : g(x + S(t * 14 + k * 9) * 5, y, 0.82 * u, balao(0, 0, 1, g(0, -36, 1, riscos6(["#8a3f4a", "#5a5470", "#7a5a2a"][Math.floor(k * 10) % 3])), 0), r); };
    return vila(c, t, "dia") + multiplica("#8a7f9c", 0.4) + cam(c, quem("noe", 490, 1255, 2.4, t, { pose: "leva7", cara: "feliz", olhar: 0.4, cima: -0.4 }) + quem("menino2", 690, 1262, 2, t, { dir: -1, pose: "abraco", cara: "feliz", olhar: 0.5 }) + quem("rute", -140, 1245, 2.1, t, { pose: "ora", cara: "reza" })) + b(190, 440, 0.1, -8) + b(880, 420, 0.4, 9) + b(540, 330, 0.7, 2) + b(-240, 560, 0.5, -10) + b(1330, 520, 0.8, 8);
  }, { som: [[0.1, "sombra"], [0.4, "sombra"], [0.7, "sombra"]] }),
  L6("b", 22, "e rejeitarem o vosso nome como mau,", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), u = cl((t - 0.5) / 0.6);
    return cam(c, `<rect x="-1200" y="-500" width="3500" height="3200" fill="#6a6078"/>${vezes(18, (i) => `<rect x="${-900 + (i % 6) * 520}" y="${120 + Math.floor(i / 6) * 420}" width="460" height="360" rx="16" fill="#000" opacity=".06"/>`)}`) + cam(c, `<rect x="180" y="420" width="720" height="620" rx="20" fill="#e8cfa0"/><rect x="180" y="420" width="720" height="620" rx="20" fill="none" stroke="#8a5a34" stroke-width="26"/>${[0, 1, 2, 3].map((i) => `<path d="M270 ${530 + i * 130} h${i === 2 ? 360 : 420 + (i % 2) * 90}" stroke="#7d5a38" stroke-width="24" stroke-linecap="round"/><circle cx="238" cy="${530 + i * 130}" r="13" fill="#7d5a38"/>`).join("")}<path d="M250 ${n1(790 + 6 * S(t * 30) * (u < 1 ? 1 : 0))} H${n1(250 + 420 * u)}" stroke="#b5343f" stroke-width="26" stroke-linecap="round"/>` + (u > 0 ? maozona(250 + 420 * u + 110, 860, 215, 1.2, "#5a5470", PELE[1]) + g(250 + 420 * u, 796, 1, `<path d="M0 0 L64 60" stroke="#d9a94a" stroke-width="18" stroke-linecap="round"/>`) : ""));
  }, { tr: "funde", som: [[0.5, "papel"]] }),
  L6("b", 22, "por causa do Filho do Homem.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return vila(c, t, "ouro") + clarao(540, 760, 760, 0.8) + cam(c, J(370, 1260, 2.55, t, { pose: "ombro5", cara: "riso", olhar: 0.7 }) + quem("noe", 770, 1260, 2.35, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }) + quem("rute", 1170, 1250, 2.15, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + quem("menino2", -110, 1255, 2.1, t, { pose: "peito", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L6("a", 23, "Alegrai-vos naquele dia e exultai,", (t, d) => {
    const c = zum(t, d, 1, 1.06), p = (k) => Math.abs(S(t * 6 + k)) * 62;
    return colinas(c, t, "dia") + cam(c, `<path d="M-300 860 A840 840 0 0 1 1380 860" fill="none" stroke="#ff9b8a" stroke-width="34" opacity=".7"/><path d="M-260 870 A800 800 0 0 1 1340 870" fill="none" stroke="#ffe08a" stroke-width="34" opacity=".7"/><path d="M-220 880 A760 760 0 0 1 1300 880" fill="none" stroke="#8fd3f5" stroke-width="34" opacity=".7"/>`, 0.6) + cam(c, trilha5 + quem("noe", 540, 1240 - p(0), 2.3, t, { pose: "alegria", cara: "riso" }) + quem("rute", 215, 1240 - p(1.2), 2.15, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + quem("menino2", 860, 1255 - p(2.2), 2.25, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + quem("eli", 1230, 1240 - p(0.6), 2.1, t, { dir: -1, pose: "alegria", cara: "riso" }) + quem("menina", -140, 1255 - p(1.8), 2.1, t, { pose: "alegria", cara: "riso" }));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "risada"], [0.8, "passaros"]] }),
  L6("a", 23, "porque grande é a vossa recompensa no céu.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return ouroVivo(c, t, 540, 560) + cam(c, g(540, 900, 0.85, cidadeSanta6(t)) + nuvens6(t, 960, 11) + P("jesus", 540, 1220, 2.2, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.5 }) + quem("noe", 235, 1240, 1.95, t, { pose: "ora", cara: "riso", olhar: 0.6, cima: 0.4, roupa: BRANCA }) + quem("menino2", 850, 1250, 2.05, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, roupa: BRANCA }) + quem("rute", -110, 1240, 1.95, t, { pose: "ora", cara: "riso", olhar: 0.6, roupa: { ...BRANCA, veu: "#ffffff" } }) + quem("eli", 1190, 1240, 1.95, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6, roupa: BRANCA }) + nuvens6(t + 3, 1290, 9));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L6("a", 23, "Pois era assim que os pais deles tratavam os profetas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return vila(c, t, "ouro") + `<rect x="-1500" y="-500" width="4100" height="3200" fill="#c99a5a" opacity=".22"/>` + cam(c, degrau(540, 1200, 420) + profeta6(540, 1165, 2.35, t, { pose: "apontaAlto5", fala: 1, cara: "surpresa", olhar: S(t * 2) * 0.6 }) + costas6(t, 200, 1275, 2, 0) + costas6(t, 890, 1275, 2, 4));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L6("b", 24, "Mas ai de vós, os ricos,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return salaRica6(c, t, 1) + cam(c, vezes(7, (i) => g(-260 + i * 270, 1200, 1.05, torre6([9, 16, 24, 6, 8, 20, 12][i], i))) + rico6(540, 1250, 2.3, t, { pose: "conta", cara: "feliz", olhar: S(t * 2) * 0.5, cima: -0.4 }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "batida"], [0.8, "batida"]] }),
  L6("b", 24, "porque tendes a vossa consolação.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaRica6(c, t, 1) + cam(c, quem("menino", 760, 690, 1.3, t, { pose: "acena", cara: "feliz", olhar: -0.4 }) + `<path d="M640 640 H960 V720 H640Z" fill="#5a3a5c"/><path d="M620 640 H980" stroke="#d9a94a" stroke-width="22" stroke-linecap="round"/>` + rico6(400, 1250, 2.5, t, { dir: 1, pose: "abraco", cara: "reza", tomba: S(t * 2) * 3 }) + g(470, 1235, 1.5, `<path d="M-120 0 V-110 H120 V0Z" fill="#8a5a34"/><path d="M-120 -110 Q0 -190 120 -110Z" fill="#a5703f"/><path d="M-126 -108 H126 M-120 -4 H120" stroke="${OURO}" stroke-width="14"/><circle cy="-84" r="17" fill="${OURO}"/>`));
  }, { som: [[0.4, "sombra"]] }),
  L6("a", 25, "Ai de vós, que estais fartos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaRica6(c, t, 0) + cam(c, quem("idosa", 800, 700, 1.35, t, { pose: "ora", cara: "triste", olhar: -0.4 }) + `<path d="M640 640 H960 V730 H640Z" fill="#5a3a5c"/><path d="M620 640 H980" stroke="#d9a94a" stroke-width="22" stroke-linecap="round"/>` + rico6(330, 1190, 2.45, t, { pose: "barriga", cara: "reza" }) + g(540, 1220, 1.6, farta5(330, 7)) + g(760, 1130, 1.2, vezes(5, (i) => g(S(i * 2) * 8, -i * 34, 0.8, prato5(i === 4 ? pao(0.9) : "")))));
  }, { tr: "desliza", som: [[0.3, "batida"]] }),
  L6("a", 25, "porque haveis de ter fome.", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return ret("#3a3550") + cam(c, `<rect x="-1200" y="1160" width="3500" height="1500" fill="#2c2840"/><path d="M500 -500 H620 L860 1160 H280Z" fill="#c9c4e0" opacity=".14"/>` + rico6(540, 1190, 2.4, t, { pose: "barriga", cara: "triste", cima: -0.6, olhar: S(t * 1.6) * 0.5 }) + g(540, 1220, 1.6, mesa(330, g(-190, -34, 1, prato5()) + g(0, -34, 1.05, prato5()) + g(190, -40, 0.9, taca5(1, 0)))));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  L6("a", 25, "Ai de vós, que agora rides,", (t, d) => {
    const c = vai(t, d, 520, 560, 1.02), p = (k) => Math.abs(S(t * 7 + k)) * 26;
    return salaRica6(c, t, 0) + cam(c, vezes(7, (i) => g(-360 + i * 300, 400 + 40 * S(i * 2), 0.9, lanterna(t + i, 1))) + rico6(300, 1240 - p(0), 2.3, t, { pose: "ergue7", mao: g(0, -8, 0.6, taca5(1)), cara: "riso", olhar: 0.4 }) + P("mulher2", 620, 1240 - p(1), 2.2, t, { pose: "peito", cara: "riso", olhar: -0.4, roupa: { tunica: "#d9a94a", manto: "#8a3f5a" }, k: 4 }) + quem("idoso", 900, 1262, 1.75, t, { dir: 1, pose: "oferece", cara: "triste", olhar: -0.6 }) + P("homem2", -190, 1240 - p(2), 2.1, t, { pose: "alegria", cara: "riso", roupa: { tunica: "#3f7a8a", manto: "#d9a94a" }, k: 7 }));
  }, { tr: "desliza", som: [[0.1, "risada"], [0.7, "risada"]] }),
  L6("a", 25, "porque gemereis e chorareis.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return salaRica6(c, t, 0) + multiplica("#7a86b0", 0.5) + cam(c, vezes(6, (i) => `<path d="M${-260 + i * 300} 1262 q50 -26 90 0 t90 0" stroke="${["#e8737a", "#f6c95c", "#58b3a8"][i % 3]}" stroke-width="13" fill="none" stroke-linecap="round" opacity=".7"/>`) + g(800, 1245, 1.1, taca5(1, 0), 84) + rico6(520, 1250, 2.55, t, { ajoelha: 1, pose: "cabeca5", cara: "triste", cima: -0.6 }) + g(400, 860, 1, vezes(3, (i) => { const q = (t * 0.7 + i / 3) % 1; return `<path d="M0 -14 Q12 6 0 14 Q-12 6 0 -14Z" fill="#a9e2f9" opacity="${n1(10 * (1 - q)) / 10}" transform="translate(${70 + (i % 2) * 110} ${n1(80 + 190 * q)}) scale(1.3)"/>`; })));
  }, { tr: "funde", som: [[0.4, "agua"]] }),
  L6("a", 26, "Ai de vós quando os homens vos elogiarem,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cam(c, `<rect x="-1200" y="-500" width="3500" height="3200" fill="#7a3f52"/>${vezes(14, (i) => `<path d="M${-800 + i * 210} -500 Q${-740 + i * 210} 500 ${-800 + i * 210} 1500" stroke="#8f4f62" stroke-width="60" fill="none"/>`)}<rect x="-1200" y="1180" width="3500" height="1500" fill="#5a2f3f"/>`) + cam(c, feixe(540, -300, 540, 1240, 150, 480, 0.4) + `<ellipse cx="540" cy="860" rx="250" ry="330" fill="#bfd9e6" stroke="${OURO}" stroke-width="26"/>` + g(540, 0, 0.9, rico6(0, 1290, 2.2, t, { pose: "peito", cara: "riso", olhar: 0.2, cima: 0.5 })) + vezes(8, (i) => palma6([60, 210, 880, 1020, -200, -380, 1290, 1450][i], [1110, 1160, 1160, 1110, 1110, 1160, 1110, 1160][i] + S(t * 9 + i) * 14, 1.7, i % 5, t + i)));
  }, { tr: "funde", som: [[0.1, "batida"], [0.4, "batida"], [0.7, "batida"]] }),
  L6("a", 26, "porque assim os pais deles faziam com os falsos profetas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), k = S(t * 3) * 3;
    return palacio(c, t) + cam(c, `<path d="M560 700 V300 Q760 130 960 300 V700Z" fill="#4a5070"/>` + nuvemNegra6(760, 470, 1.5, t) + `<path d="M720 560 l-30 60 h40 l-24 60" stroke="#ffe08a" stroke-width="12" fill="none" opacity="${t % 1.1 < 0.16 ? 1 : 0.1}"/><path d="M560 700 V300 Q760 130 960 300 V700" fill="none" stroke="${OURO}" stroke-width="20"/>` + P("rei", 230, 1245, 2.3, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + P("homem", 850, 1250, 2.2, t, { dir: -1, pose: "leva7", cara: "riso", olhar: 0.6, k: 3, roupa: { tunica: "#d9c9a8", manto: "#5a7a6a", barba: 1, cabelo: "#3a2413" } }) + g(545, 1040, 0.95, `<path d="M0 130 V240" stroke="#8a5a34" stroke-width="20"/><rect x="-140" y="-140" width="280" height="270" rx="14" fill="#8fd3f5" stroke="#8a5a34" stroke-width="16"/><circle r="62" fill="${OURO}"/>${vezes(8, (i) => `<path d="M${n1(C(i * 0.785) * 78)} ${n1(S(i * 0.785) * 78)} L${n1(C(i * 0.785) * 108)} ${n1(S(i * 0.785) * 108)}" stroke="${OURO}" stroke-width="14" stroke-linecap="round"/>`)}`, k));
  }, { tr: "funde", som: [[0.3, "trovao"], [1, "risada"]] }),
];
