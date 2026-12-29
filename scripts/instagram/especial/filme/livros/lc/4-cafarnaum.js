// inclui: ../../roteiros/mc-1-21-28.js
const K4 = (f, v, t, d, o = {}) => ({ f, ref: `Lc 4,${v}`, t, d, ...o });
const JA = (f, v, t, usa, o = {}) => ({ f, ref: `Lc 4,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const vem = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
POSES.noPeito = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
POSES.segura4 = (t) => ({ d: [64, -122 + S(t * 2) * 2], e: [-64, -122 - S(t * 2) * 2], frente: 1 });
POSES.puxa = (t) => ({ d: [98, -132 + S(t * 5) * 5], e: [60, -110 + S(t * 5) * 5], frente: 1 });
POSES.impoe = (t) => ({ d: [104, -190 + S(t * 2) * 3], e: [-62, -76] });
const DOI = { tunica: "#a9a398", manto: "#7d8a98", faixa: "#5f6672" };
const S1 = "mc-1-21-28", S2 = "mc-1-29-39";
// a cidade à beira do lago, vista de cima do caminho
const beiraLago = (c, t, n = "dia", quem = "", luz = 0) => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 70, 800), 0.12) : cam(c, nuvem(60 + t * 14, 320, 1) + nuvem(880 + t * 9, 240, 0.8), 0.2)) + cam(c, monte(880, 60, 1, n === "madrugada" ? "#6f6aa0" : "#9fc79a"), 0.35) + cam(c, `<rect x="-1200" y="930" width="3700" height="280" fill="${n === "madrugada" ? "#6a8ac0" : "#4aa9d8"}"/>${vezes(12, (i) => `<path d="M${n1(-800 + i * 240 + S(t * 2 + i) * 18)} ${970 + (i % 3) * 46} q28 -14 56 0 t56 0" stroke="#dff3fd" stroke-width="7" fill="none" stroke-linecap="round"/>`)}${g(250 + t * 12, 985, 0.42, barco(t))}${g(860 - t * 10, 960, 0.34, barco(t + 2))}`, 0.6) + cam(c, `<path d="M-1200 1130 Q540 1090 2400 1130 V2400 H-1200Z" fill="${n === "madrugada" ? "#b79a9c" : "#e8cf98"}"/>` + quem);
const vilaK = (luz = 0) => [[-360, 1.1], [-130, 1], [1010, 1.05], [1240, 1.1], [1450, 1]].map(([x, s], i) => g(x, 1140, s, casa(210, 240 + (i % 3) * 50, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3], { luz: luz * ((i + 1) % 2) }))).join("");
const leito = (t, o = {}) => cama(deitado("idosa", t, { cara: "triste", manta: "#d9886a", ...o }));
const febre = (x, y, t, u, foge = 0) => vezes(9, (i) => { const v = (t * 0.5 + i / 9) % 1; return `<circle cx="${n1(x + S(i * 2.3 + t) * 60 + foge * (260 + i * 60))}" cy="${n1(y - v * 170 - foge * 200)}" r="${n1((14 + (i % 3) * 9) * (1 - foge * 0.6))}" fill="#ff9a6a" opacity="${(0.6 * u * (1 - v)).toFixed(2)}"/>`; });
const talhaK = () => `<path d="M-52 40 Q-104 -50 -50 -116 H50 Q104 -50 52 40Z" fill="#b5653f"/><rect x="-60" y="-134" width="120" height="24" rx="10" fill="#8f4d2e"/><path d="M-70 -44 Q0 -26 70 -44" stroke="#f0c890" stroke-width="9" fill="none"/>`;
const mundo = [["mulher", 0, 0], ["homem2", 1, 1], ["idoso", 2, 0], ["mulher2", 3, 1], ["homem", 4, 0], ["idosa", 5, 1]];

const planos = [
  K4(1, 31, "Jesus desceu a Cafarnaum,", (t, d) => {
    const x = 250 + t * 150, h = (q) => 1010 + (q - 100) * 0.2, c = vem(t, d, 1.06, 1, 540, 790);
    return beiraLago(c, t, "dia", vilaK() + `<path d="M-1200 ${n1(h(-1200))} L${900} ${n1(h(900))} Q1100 1210 1500 1230 V2400 H-1200Z" fill="#7fbf6a"/><path d="M-1200 ${n1(h(-1200) + 24)} L900 ${n1(h(900) + 24)} Q1100 1226 1500 1240 V1300 Q1100 1300 860 ${n1(h(860) + 90)} L-1200 ${n1(h(-1200) + 96)}Z" fill="#efd9a0"/>` + g(-120, h(-120), 1.4, arvore(t, 2)) + P("jesus", x, h(x) + 60, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.6, tomba: 3 })) + letreiro("Cafarnaum", 540, 330, 112, t, 0.35, OURO);
  }, { tr: "desliza", som: [[0, "passos"], [0.4, "passaros"]] }),
  K4(1, 31, "cidade da Galileia,", (t, d) => {
    const c = vem(t, d, 1.12, 1, 540, 800);
    return beiraLago(c, t, "dia", vilaK() + P("homem", 180, 1210, 2, t, { pose: "puxa", cara: "riso", olhar: 0.6, k: 1 }) + g(470, 1215, 1.3, cesto(vezes(4, (i) => g(-50 + i * 34, -52 - (i % 2) * 12, 0.36, peixe(t + i), -70)))) + P("menina2", 730, 1230, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, k: 3 }) + P("mulher", 930, 1200, 1.95, t, { dir: -1, pose: "segura4", mao: "", cara: "feliz", olhar: 0.6, k: 5 })) + bando(200 + t * 140, 420, t, 6, "#fff");
  }, { tr: "funde", som: [[0.2, "agua"], [0.6, "risada"]] }),
  JA(1, 31, "e ali ensinava o povo aos sábados.", [S1, "e começou a ensinar o povo."]),
  JA(2, 32, "Todos ficavam admirados com o seu ensinamento,", [S1, "Os que o ouviam ficavam admirados com o seu ensinamento,"], { som: [[0.2, "coro"]] }),
  JA(2, 32, "porque a sua palavra tinha autoridade.", [S1, "porque ele ensinava como quem tem autoridade,"], { som: [[0.4, "coro"]] }),
  JA(3, 33, "Havia na sinagoga um homem possuído", [S1, "Havia na sinagoga um homem possuído"], { musica: "tenso", som: [[0.2, "sombra"]] }),
  JA(3, 33, "por um espírito impuro, que gritou em voz alta:", [S1, "por um espírito impuro, que gritou:"], { som: [[0.1, "vento"], [0.9, "trovao"]] }),
  K4(4, 34, "“Deixa-nos!", (t, d) => {
    const [x, y] = treme(t, 8);
    return salao([540 + x, 760 + y, 1.12], t, 0.25, [0, 0, 1, 1]) + fumaca(330, 1000, 2, t * 1.6, 1) + clarao(1000, 860, 420, 0.8) + P("homem", 420, 1290, 2.8, t, { roupa: AFLITO, pose: "nega", fala: 2, cara: "bravo", olhar: 0.8, tomba: -10 + S(t * 15) * 4 }) + rajada(t, 9);
  }, { tr: "desliza", som: [[0, "trovao"]] }),
  JA(4, 34, "Que queres conosco, Jesus Nazareno?", [S1, "“Que queres conosco, Jesus Nazareno?"], { som: [[0.1, "sombra"]] }),
  JA(4, 34, "Vieste para nos destruir?", [S1], { som: [[0, "vento"], [1, "coro"]] }),
  JA(4, 34, "Eu sei quem tu és: és o Santo Deus.”", [S1, "Eu sei quem tu és: és o Santo Deus.”"], { tr: "luz", som: [[0.7, "coro"]] }),
  JA(5, 35, "Jesus o repreendeu:", [S1, "Jesus o repreendeu:"], { tr: "desliza", som: [[0, "vento"], [0.4, "passos"]] }),
  JA(5, 35, "“Cala-te e sai desse homem!”", [S1], { som: [[0.45, "explosao"]] }),
  K4(6, 35, "O demônio jogou o homem no chão,", (t, d) => {
    const u = ease((t - 0.35) / 0.35), k = t < 0.7 ? S(t * 40) * 8 : 0, c = [540 + k, 800, lerp(1.05, 1.18, t / d)];
    return salao(c, t, 0.45, [1, 0, 0, 1]) + cam(c, fumaca(540, 940 - 160 * u, 1.9, t * 2, 1) + P("homem", 540, 1210, 2.35, t, { roupa: AFLITO, ajoelha: [[0, 0], [0.35, 0], [0.7, 1]], pose: [[0, "grita"], [0.4, "noPeito"]], cara: [[0, "bravo"], [0.5, "triste"]], tomba: 16 * u })) + rajada(t * 1.3, 11);
  }, { som: [[0, "vento"], [0.6, "batida"]] }),
  K4(6, 35, "no meio de todos,", (t, d) => {
    const c = vem(t, d, 1.12, 1);
    return salao(c, t, 0.6) + cam(c, clarao(540, 1060, 420, 0.5) + [["mulher", 110, 1180, 1.95], ["idoso", 300, 1120, 1.7], ["homem2", 790, 1120, 1.7], ["idosa", 970, 1180, 1.95], ["menina2", -110, 1210, 1.9], ["fariseu", 1190, 1200, 1.95]].map(([p, x, y, s], i) => P(p, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "noPeito" : "cobre", cara: "surpresa", olhar: 0.7, cima: -0.3, tomba: -4, k: i * 2 })).join("") + P("homem", 540, 1250, 2.1, t, { roupa: AFLITO, ajoelha: 1, pose: "noPeito", cara: "triste", tomba: 10 }) + fumaca(540, 760, 1.1, t * 1.5, 0.75));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  JA(6, 35, "e saiu dele", [S1, "deu um grande grito e saiu dele."], { som: [[0.1, "trovao"], [0.6, "vento"]] }),
  K4(6, 35, "sem lhe fazer mal nenhum.", (t, d) => {
    const u = ease((t - 0.3) / 0.7), c = vem(t, d, 1.05, 1.16);
    return salao(c, t) + cam(c, clarao(540, 880, 620, 0.95) + raios(540, 860, 800 * u, t, 20, 0.35) + P("jesus", 250, 1200, 2.35, t, { pose: "estende", cara: "feliz", olhar: 0.7 }) + P("homem", 640, 1215, 2.15, t, { roupa: LIVRE, dir: -1, ajoelha: [[0, 1], [0.3, 1], [1, 0]], pose: [[0, "noPeito"], [1, "maos"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7 }) + P("menino", 910, 1245, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.3, k: 4 })) + faiscas(640, 860, t, 0.5, 18, 320);
  }, { tr: "luz", som: [[0.3, "coro"]], musica: "sereno" }),
  JA(7, 36, "Todos ficaram cheios de medo", [S1, "Todos ficaram tão espantados"], { som: [[0.1, "estouro"], [0.32, "estouro"], [0.54, "estouro"]] }),
  JA(7, 36, "e diziam uns aos outros:", [S1, "que perguntavam uns aos outros:"], { som: [[0.1, "estouro"], [0.4, "estouro"]] }),
  JA(7, 36, "“Que é isto?", [S1], { tr: "desliza", som: [[0.2, "estouro"]] }),
  K4(7, 36, "Ele dá ordens com autoridade e com poder", (t, d) => {
    const c = vem(t, d, 1.02, 1.12), q = 0.9;
    return aldeia(c, t) + cam(c, P("menino", 540, 1210 - salto(t, q, 50, 0.5), 2.7, t, { pose: [[0, "peito"], [0.4, "apontaAlto"], [q, "estende"]], fala: 1, cara: "bravo", olhar: 0.6 }) + g(800, 1235, 1.15, ovelha(t)) + P("homem2", 190, 1200, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.7, k: 2 }) + P("mulher2", 985, 1190, 1.95, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7, k: 4 }));
  }, { som: [[0.9, "batida"], [1.3, "risada"]] }),
  JA(7, 36, "aos espíritos impuros,", [S1, "Ele dá ordens com autoridade até aos espíritos impuros,"], { tr: "desliza", som: [[0.5, "vento"]] }),
  JA(7, 36, "e eles saem!”", [S1, "e eles lhe obedecem!”"], { tr: "luz", som: [[0, "vento"], [0.5, "coro"]] }),
  JA(8, 37, "E a fama de Jesus corria", [S1, "E a sua fama logo se espalhou"], { tr: "desliza", som: [[0, "passos"], [0.5, "estouro"]] }),
  JA(8, 37, "por todos os lugares da região.", [S1, "por toda a região da Galileia."], { tr: "funde", som: [[0.3, "estouro"], [0.7, "estouro"], [1.1, "estouro"]] }),

  JA(9, 38, "Jesus saiu da sinagoga", [S2, "Assim que saíram da sinagoga,"], { tr: "desliza", musica: "caminho", som: [[0, "porta"], [0.4, "passos"]] }),
  JA(9, 38, "e entrou na casa de Simão.", [S2, "foram à casa de Simão e André,"], { som: [[0, "passos"]] }),
  JA(9, 38, "A sogra de Simão estava com muita febre,", [S2, "A sogra de Simão estava de cama, com febre,"], { tr: "funde", som: [[0.3, "sombra"]] }),
  JA(9, 38, "e pediram a Jesus que tivesse compaixão dela.", [S2, "e logo falaram dela a Jesus."], { som: [[0.2, "estouro"], [0.7, "estouro"]] }),
  JA(10, 39, "De pé, ele se inclinou sobre ela", [S2, "Ele se aproximou,"], { tr: "desliza", som: [[0.1, "passos"]] }),
  K4(10, 39, "e deu ordem à febre,", (t, d) => {
    const c = vem(t, d, 1.05, 1.16, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(480, 980, 480, 0.6) + g(430, 1200, 1.15, leito(t)) + febre(230, 1040, t, 1) + P("jesus", 800, 1215, 2.45, t, { dir: -1, pose: [[0, "peito"], [0.3, "impoe"]], fala: 1, cara: "sereno", olhar: 0.7, cima: -0.4, tomba: 6 }));
  }, { som: [[0.4, "coro"]] }),
  K4(10, 39, "e a febre passou.", (t, d) => {
    const u = ease(t / 0.9), c = vem(t, d, 1.16, 1.04, 540, 840);
    return casaDentro(c, t) + cam(c, clarao(420, 1000, 520, 0.9 * u) + raios(300, 1040, 600 * u, t, 18, 0.3) + g(430, 1200, 1.15, leito(t, { cara: [[0, "triste"], [0.6, "feliz"]] })) + febre(230, 1040, t, 1 - u * 0.6, u) + P("jesus", 830, 1215, 2.4, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.4 })) + faiscas(300, 1040, t, 0.4, 14, 260);
  }, { tr: "luz", som: [[0.1, "vento"], [0.5, "coro"]] }),
  JA(10, 39, "Ela se levantou logo", [S2, "Na mesma hora a febre a deixou,"], { som: [[0.2, "estouro"], [0.5, "risada"]] }),
  JA(10, 39, "e começou a servi-los.", [S2, "e ela começou a servi-los."], { tr: "desliza", som: [[0.3, "risada"]] }),

  JA(11, 40, "Ao pôr do sol,", [S2, "Ao entardecer, depois que o sol se pôs,"], { tr: "funde", musica: "noite", som: [[0.2, "vento"]] }),
  JA(11, 40, "todos os que tinham doentes, com várias enfermidades,", [S2, "trouxeram-lhe todos os doentes"], { som: [[0.1, "passos"], [0.8, "passos"]] }),
  JA(11, 40, "os levavam a Jesus.", [S2, "A cidade inteira se reuniu à porta."], { som: [[0.2, "passos"]] }),
  K4(12, 40, "Ele punha as mãos sobre cada um", (t, d) => {
    const n = 3, i = Math.min(n - 1, Math.floor(t / (d / n))), q = (t - i * (d / n)) / (d / n), x = lerp(Math.max(0, i - 1), i, i ? ease(q * 2.2) : 1) * 520, c = [540 + x, 780, 1.12];
    return aldeia(c, t, "noite", 1) + cam(c, clarao(540 + x, 900, 620, 0.95) + [["idosa", "#a9a398"], ["menino", "#7d8a98"], ["homem", "#a9a398"]].map(([p, m], k) => { const ok = t > (k + 0.45) * (d / n); return P(p, 690 + k * 520, p === "menino" ? 1230 : 1240, p === "menino" ? 1.9 : 1.85, t, { dir: -1, ajoelha: p === "menino" ? 0 : 1, pose: ok ? "maos" : "noPeito", cara: ok ? "riso" : "triste", olhar: 0.6, cima: 0.6, k: k * 3, ...(p === "homem" ? { roupa: DOI } : {}) }) + (ok ? faiscas(690 + k * 520, 900, t, (k + 0.45) * (d / n), 12, 200) : ""); }).join("") + P("jesus", 420 + x, 1210, 2.45, t, { pose: "impoe", cara: "feliz", olhar: 0.7, cima: -0.3 }));
  }, { som: [[0.4, "coro"], [1.2, "coro"], [2, "coro"]] }),
  JA(12, 40, "e os curava.", [S2, "Ele curou muitos que sofriam de várias doenças"], { som: [[0.2, "coro"], [0.5, "risada"]] }),
  JA(13, 41, "De muitos saíam demônios, gritando:", [S2, "e expulsou muitos demônios."], { som: [[0.1, "vento"], [0.6, "sombra"]] }),
  K4(13, 41, "“Tu és o Filho de Deus!”", (t, d) => {
    const u = ease(t / d), c = vem(t, d, 1, 1.08);
    return aldeia(c, t, "noite", 1) + cam(c, clarao(330, 820, 720, 1) + raios(330, 800, 900, t, 22, 0.4) + fumaca(800 + 60 * u, 1080, 1.5, t * 1.5, 1, 0.8) + fumaca(1010 + 60 * u, 900, 1.2, t * 1.5 + 3, 0.9, 0.8) + fumaca(1190 + 60 * u, 1080, 1.4, t * 1.5 + 6, 0.9, 0.8) + P("jesus", 330, 1215, 2.5, t, { pose: "noPeito", cara: "serio", olhar: 0.7 })) + rajada(t, 8);
  }, { som: [[0.1, "trovao"], [0.6, "vento"]] }),
  JA(14, 41, "Mas Jesus os repreendia", [S2, "E não deixava que os demônios"], { tr: "desliza", som: [[0.3, "sombra"]] }),
  JA(14, 41, "e não os deixava dizer isso,", [S2, "falassem, porque sabiam quem ele era."], { som: [[0.3, "batida"]] }),
  K4(14, 41, "porque eles sabiam que ele era o Cristo.", (t, d) => {
    const u = ease((t - 0.2) / 1), c = vem(t, d, 1.02, 1.16, 540, 740);
    return aldeia(c, t, "noite", 1) + cam(c, clarao(540, 780, 500 + 500 * u, 1) + raios(540, 760, 1100 * u, t, 28, 0.5) + fumaca(lerp(200, -200, u), 1050, 1.1, t, 0.8 - 0.4 * u, -1) + fumaca(lerp(880, 1280, u), 1050, 1.1, t + 4, 0.8 - 0.4 * u, 1) + P("jesus", 540, 1240, 2.8, t, { pose: [[0, "peito"], [0.6, "maos"]], cara: "sereno", olhar: 0, cima: 0.2 }));
  }, { tr: "luz", som: [[0.2, "coro"]], musica: "gloria" }),

  K4(15, 42, "Quando amanheceu,", (t, d) => {
    const u = ease(t / d), c = vem(t, d, 1.1, 1);
    return beiraLago(c, t, "madrugada", vilaK(1) + g(540, 1180, 1.2, casa(420, 330, "#e6c8a8", { luz: 1 })) + g(540, 785, 1.3, `<g>${t > 0.5 ? `<path d="M80 -120 q34 -14 44 -44 M92 -96 q42 -4 66 -30" stroke="#fff3c4" stroke-width="8" fill="none" stroke-linecap="round" opacity="${(0.5 + 0.5 * S(t * 14)).toFixed(2)}"/>` : ""}<path d="M-70 -40 Q-130 -110 -96 -150 Q-60 -130 -44 -80Z" fill="#8a4a3a"/><path d="M-70 -30 Q-70 -92 0 -84 Q24 -140 50 -134 Q82 -120 60 -60 Q40 0 -10 0 Q-60 0 -70 -30Z" fill="#fff"/><path d="M32 -140 q4 -30 16 -14 q8 -24 18 -4 q18 -14 12 14Z" fill="#d8483e"/><path d="M72 -118 L${t > 0.5 ? 104 : 98} -108 L70 -100Z" fill="#e8a33a"/><circle cx="54" cy="-116" r="5" fill="${TINTA}"/><path d="M-14 0 V22 M14 0 V22" stroke="#e8a33a" stroke-width="7"/></g>`)) + clarao(840, lerp(960, 640, u), 620, 0.95);
  }, { tr: "funde", som: [[0.5, "passaros"]] }),
  K4(15, 42, "Jesus saiu", (t, d) => {
    const x = 380 + t * 120, c = [x + 150, 790, 1.03];
    return beiraLago(c, t, "madrugada", `<path d="M-1200 1160 Q540 1120 2400 1160 V1300 Q540 1260 -1200 1300Z" fill="#d9bca8"/>` + g(-60, 1140, 1.2, casa(300, 330, "#dcb99a", { luz: 1 })) + g(880, 1140, 1.4, arvore(t, 1)) + clarao(x, 860, 480, 0.7) + P("jesus", x, 1215, 2.25, t, { anda: "anda", cara: "sereno", olhar: 0.6 }));
  }, { som: [[0, "passos"], [0.6, "passos"]] }),
  JA(15, 42, "e foi para um lugar deserto.", [S2, "onde ficou em oração."], { tr: "funde", som: [[0.3, "coro"]] }),
  K4(16, 42, "As multidões o procuravam,", (t, d) => {
    const c = vem(t, d, 1, 1.06);
    return aldeia(c, t, "ouro") + cam(c, P("homem2", 130, 1200, 1.95, t, { pose: "procura", cara: "surpresa", olhar: S(t * 3) * 0.8, k: 1 }) + P("mulher", 380, 1190, 1.9, t, { pose: "maos", fala: 1, cara: "surpresa", olhar: S(t * 3 + 1) * 0.8, k: 3 }) + P("idoso", 940, 1200, 1.95, t, { dir: -1, pose: "procura", cara: "surpresa", olhar: S(t * 3 + 2) * 0.8, k: 5 }) + P("mulher2", 1190, 1195, 1.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, k: 7 }) + P("menino", 670, 1330, 2, t, { pose: "alegria", cara: "surpresa", olhar: S(t * 4) * 0.9, k: 9, cima: 0.2 }) + g(670, 1290, 1.6, talhaK()));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "estouro"]] }),
  K4(16, 42, "foram até onde ele estava", (t, d) => {
    const x = 60 + t * 210, c = [540 + t * 40, 790, 1];
    return colinas(c, t, "ouro") + cam(c, `<path d="M-1200 1150 Q540 1110 2400 1150 V1330 Q540 1290 -1200 1330Z" fill="#efd9a0"/>` + clarao(960, 820, 460, 0.9) + P("jesus", 930, 1190, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + mundo.map(([p, i, y]) => P(p, x + 130 - i * 200, 1200 + y * 34, 1.85, t, { anda: "corre", cara: i % 2 ? "riso" : "feliz", olhar: 0.7, k: i * 2 })).join("") + P("menina", x + 300, 1260, 1.8, t, { anda: "corre", cara: "riso", olhar: 0.7, k: 13 }) + g(x - 60, 1300, 0.9, ovelha(t * 3)));
  }, { som: [[0, "passos"], [0.3, "passos"], [0.6, "risada"]] }),
  K4(16, 42, "e não o deixavam", (t, d) => {
    const c = vem(t, d, 1, 1.12), k = S(t * 5) * 5;
    return colinas(c, t, "ouro") + cam(c, clarao(540, 820, 620, 0.8) + P("mulher", 130, 1190, 1.95, t, { pose: "ora", cara: "feliz", olhar: 0.7, k: 1 }) + P("idoso", 950, 1190, 1.95, t, { dir: -1, pose: "maos", fala: 1, cara: "feliz", olhar: 0.7, k: 3 }) + P("homem2", -90, 1200, 1.9, t, { pose: "maos", cara: "feliz", olhar: 0.7, k: 5 }) + P("mulher2", 1170, 1200, 1.9, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, k: 7 }) + P("jesus", 540 + k, 1200, 2.4, t, { pose: "maos", cara: "riso", olhar: S(t * 3) * 0.7, cima: -0.4 }) + P("menina2", 330 + k, 1265, 1.85, t, { pose: "puxa", cara: "riso", olhar: 0.6, cima: 0.7, tomba: -8, k: 9 }) + P("menino", 750 + k, 1265, 1.85, t, { dir: -1, pose: "puxa", cara: "riso", olhar: 0.6, cima: 0.7, tomba: -8, k: 11 }));
  }, { som: [[0.3, "risada"]] }),
  K4(16, 42, "ir embora.", (t, d) => {
    const c = vem(t, d, 1.12, 1);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 820, 760, 0.9) + raios(540, 800, 900, t, 20, 0.25) + [["homem2", 130, 1140, 1.75], ["mulher", 330, 1110, 1.7], ["idoso", 750, 1110, 1.7], ["mulher2", 950, 1140, 1.75], ["homem", -70, 1160, 1.8], ["idosa", 1150, 1160, 1.8]].map(([p, x, y, s], i) => P(p, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "ora" : "maos", cara: i % 2 ? "feliz" : "riso", olhar: 0.7, k: i * 2 })).join("") + P("jesus", 540, 1190, 2.25, t, { pose: "maos", cara: "riso", olhar: S(t * 2) * 0.6 }) + P("menina", 250, 1290, 1.8, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.6, k: 13 }) + P("menino2", 830, 1290, 1.8, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.6, k: 15 })) + coracao(540, 330, 1.1, t);
  }, { som: [[0.2, "coro"]] }),
  K4(17, 43, "Mas ele lhes disse:", (t, d) => {
    const c = vem(t, d, 1.05, 1.18, 540, 760);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 800, 700, 0.9) + P("jesus", 540, 1240, 2.7, t, { pose: "maos", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }) + P("menina", 210, 1320, 2.1, t, { pose: "noPeito", cara: "surpresa", olhar: 0.7, cima: 0.6, k: 3 }) + P("idoso", 940, 1330, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.3, k: 5 }));
  }, { tr: "desliza", som: [[0.2, "passaros"]], musica: "caminho" }),
  K4(17, 43, "“Eu preciso anunciar o Reino de Deus", (t, d) => {
    const c = vem(t, d, 1, 1.08), e = (i) => pop(t, 0.2 + i * 0.13, 0.45);
    return colinas(c, t, "ouro") + cam(c, [[560, 930, 0.42], [760, 890, 0.36], [950, 950, 0.44], [1180, 900, 0.4], [1390, 950, 0.42], [380, 900, 0.34], [-60, 930, 0.4], [-300, 900, 0.4]].map(([x, y, s], i) => clarao(x, y - 50, 150 * e(i), 0.9) + g(x, y, s * e(i), casa(200, 230, "#f3dfb4", { luz: 1 }) + g(170, 10, 0.8, casa(180, 260, "#e8cd98", { luz: 1 })) + g(-150, 10, 0.75, casa(180, 210, "#fbecc8", { luz: 1 })))).join("") + P("jesus", 330, 1220, 2.45, t, { pose: "aponta", fala: 1, cara: "feliz", olhar: 0.7 }) + P("menino", 90, 1270, 1.9, t, { pose: "procura", cara: "surpresa", olhar: 0.7, k: 3 }));
  }, { som: [[0.2, "estouro"], [0.46, "estouro"], [0.72, "estouro"]] }),
  JA(17, 43, "também às outras cidades,", [S2, "para que eu pregue também lá;"], { tr: "luz", som: [[0.3, "coro"]] }),
  JA(17, 43, "porque foi para isso que eu fui enviado.”", [S2, "foi para isso que eu vim.”"], { som: [[0.2, "coro"]] }),
  JA(18, 44, "E ele pregava", [S2, "E andava por toda a Galileia,"], { tr: "funde", som: [[0.1, "passos"], [0.7, "estouro"]] }),
  JA(18, 44, "nas sinagogas da Galileia.", [S2, "pregando nas sinagogas"], { som: [[0.3, "coro"]] }),
];
