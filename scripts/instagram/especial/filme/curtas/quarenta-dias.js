// inclui: pecas-quaresma.js
const TITULO = "Por que quarenta dias?";
const ELIAS = { cabelo: "#6b5d50", tunica: "#c79a62", manto: "#8f6a96", bagunca: 0 };
const NOE = { tunica: "#e9dcc0", manto: "#7a5a8a", faixa: "#8a5a2e", calvo: 0, cabelo: "#f3f0e8", longo: 1, pele: 1 };
const cajado = `<path d="M34 100 V-150 q0 -34 30 -34 q26 0 26 26" stroke="#7d5230" stroke-width="13" fill="none" stroke-linecap="round"/>`;
const lei = (s) => g(0, 0, s, `<path d="M-62 50 V-40 Q-62 -72 -31 -72 Q0 -72 0 -40 V50Z M4 50 V-40 Q4 -72 35 -72 Q66 -72 66 -40 V50Z" fill="#cfc6b8" stroke="#8d8374" stroke-width="5"/>${vezes(4, (i) => `<path d="M-50 ${-34 + i * 20} H-12 M16 ${-34 + i * 20} H54" stroke="#8d8374" stroke-width="5" stroke-linecap="round"/>`)}`);
const arcaDeNoe = (t) => g(-300, -226, 0.95, girafa(t)) + g(310, -226, [-0.85, 0.85], elefante(t)) + P("idoso", 0, -200, 1.75, t, { pose: "ora", cara: "feliz", cima: 0.6, k: 6, roupa: NOE }) + `<path d="M-520 -240 Q-470 60 -330 70 H330 Q470 60 520 -240 Q300 -200 0 -200 T-520 -240Z" fill="#a56d3f"/><path d="M-505 -160 Q-280 -120 0 -120 T505 -160 M-470 -70 Q-260 -36 0 -36 T470 -70" stroke="#7d4f2a" stroke-width="9" fill="none"/>${[-250, 0, 250].map((x) => `<circle cx="${x}" cy="-84" r="34" fill="#5a3420"/>`).join("")}` + g(-250, -72, 0.42, ovelha(t)) + g(250, -66, 0.4, leao(t));
// 40 no meio da tela, contando
const conta = (n, x, y, s) => g(x, y, s, `<circle r="170" fill="${ROXO}"/><circle r="170" fill="none" stroke="${OURO}" stroke-width="16"/>` + txt(0, 4, 190, n, "#fff"));

const planos = [
  { f: 0, t: "Por que a Quaresma tem quarenta dias?", limpo: 1, som: [[0.2, "batida"], [0.6, "batida"], [1, "batida"]], d: abertura("Quaresma:", "por que 40 dias?", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960), n = Math.min(40, 1 + Math.floor((t / (d * 0.7)) * 40));
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 960, 560, 0.8) + conta(n, 540, 960, 1.05 + (n < 40 ? 0.04 * S(t * 30) : 0.08 * S(t * 6))) + P("menina", 220, 1600, 2.6, t, { olhar: 0.5, cima: 0.7, cara: "surpresa", pose: "maos" }) + P("menino2", 860, 1600, 2.6, t, { dir: -1, olhar: 0.5, cima: 0.7, cara: "surpresa", pose: "procura", k: 5 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Na Bíblia, esse número aparece muito!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 780);
    return ret("#6a4a7e") + clarao(540, 760, 1000, 0.7) + raios(540, 760, 1300, t, 28, 0.35) + cam(c, g(540, 930, 1.7, livro(1, t)) + [[250, 0.2], [540, 0.6], [830, 1]].map(([x, q], i) => conta(40, x, 470 + (i % 2) * -90 + S(t * 3 + i) * 12, 0.62 * pop(t, q, 0.5))).join("") + faiscas(540, 700, t, 0.4, 18, 460));
  }, { tr: "luz", som: [[0.2, "estouro"], [0.6, "estouro"], [1, "estouro"]] }),
  Q(2, "No dilúvio, choveu quarenta dias.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 800), b = S(t * 2.4) * 3;
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(-160 + t * 20, 330, 1.7, 0.9, "#5b6a80") + nuvem(420 - t * 14, 270, 2, 0.9, "#6c7a90") + nuvem(860 + t * 16, 360, 1.7, 0.9, "#5b6a80"), 0.3) + cam(c, `<rect x="-1500" y="1010" width="5000" height="400" fill="#3f6f94"/>` + g(540, 1130 + S(t * 2.4) * 16, 1, arcaDeNoe(t), b) + `<path d="M-1500 1160 ${vezes(26, (i) => `q50 ${n1(-34 * S(t * 3 + i))} 100 0`)} V2400 H-1500Z" fill="#2f5a7e"/>`) + chuva(t, 60, 0.6);
  }, { tr: "funde", som: [[0, "agua"], [0.4, "trovao"]] }),
  Q(3, "Moisés ficou quarenta dias com o Senhor.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 800, 540, 760);
    return cam(c, ceu("ouro"), 0.08) + clarao(760, 330, 900, 1) + raios(760, 330, 1300, t, 26, 0.5) + cam(c, `<path d="M-900 1500 L-260 900 L60 1040 L420 860 L900 1100 L1300 900 L2000 1500Z" fill="#b98a6a"/>`, 0.5) + cam(c, `<path d="M-700 2400 L120 1190 Q440 1130 760 1190 L1700 2400Z" fill="#8f6a50"/>` + nuvem(-60 + t * 16, 1260, 1.9, 0.9) + nuvem(690 - t * 12, 1280, 1.9, 0.9) + P("moises", 440, 1205, 2.5, t, { k: 3, olhar: 0.5, cima: 0.7, cara: "feliz", pose: [[0, "abre"], [1, "peito"]], mao: g(20, -10, 0.9, lei(1)) }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(4, "O profeta Elias caminhou quarenta dias", (t, d) => {
    const x = 300 + t * 130, c = [x + 200, 800, 1.04];
    return duna(c, t, "tarde", passadas(x, 1212) + P("joao", x, 1205, 2.4, t, { k: 8, anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.2, roupa: ELIAS, mao: cajado })) + rajada(t, 4);
  }, { tr: "desliza", som: [[0, "passos"], [0.3, "vento"]] }),
  Q(4, "até o monte de Deus.", (t, d) => {
    const c = zu(t, d, 1.12, 1, 540, 800);
    return duna(c, t, "madrugada", `<path d="M260 1150 L620 420 L720 520 L800 430 L1200 1150Z" fill="#a8765a"/><path d="M620 420 L720 520 L700 760 L560 1150 H260Z" fill="#000" opacity=".08"/>` + clarao(710, 400, 460, 1) + raios(710, 400, 700, t, 20, 0.5) + P("joao", lerp(140, 300, t / d), 1215, 1.8, t, { k: 8, anda: "anda", cara: "riso", olhar: 0.6, cima: 0.8, roupa: ELIAS, mao: cajado }));
  }, { som: [[0, "passos"], [0.5, "coro"]] }),
  Q(5, "E Jesus ficou quarenta dias no deserto,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800), n = Math.min(40, 1 + Math.floor((t / (d * 0.9)) * 40));
    return ret("#b98a66") + vezes(12, (i) => `<path d="M${(i % 3) * 420 - 100} ${200 + Math.floor(i / 3) * 330} q180 -50 360 20" stroke="#a87854" stroke-width="16" fill="none" stroke-linecap="round" opacity=".6"/>`) + clarao(560, 760, 800, 0.7) + cam(c, riscos(n) + `<path d="M-300 1190 H1400 V2300 H-300Z" fill="#8f6446"/>` + P("jesus", 540, 1290, 2.2, t, { ajoelha: 1, pose: "ora", cara: [[0, "reza"], [d * 0.6, "feliz"]], cima: 0.4 }));
  }, { tr: "funde", som: [[0.2, "batida"], [0.7, "batida"], [1.2, "batida"], [1.7, "batida"]] }),
  Q(5, "em jejum, antes de começar a pregar.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return colinas(c, t, "dia") + cam(c, clarao(540, 700, 560, 0.8) + P("jesus", 540, 1130, 2.3, t, { fala: 1, cara: "feliz", pose: [[0, "abre"], [0.8, "peito"]], olhar: S(t * 3) * 0.6 }) + [["homem2", 110, 1240, 1.9], ["mulher", 300, 1290, 1.9], ["idoso", 790, 1290, 1.9], ["menina", 980, 1270, 2.2]].map(([p, x, y, s], i) => P(p, x, y, s, t, { dir: x < 540 ? 1 : -1, cara: "feliz", olhar: 0.6, cima: 0.5, pose: i % 2 ? "maos" : "peito", k: i * 2 + 1 })).join(""));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q(6, "É um tempo de espera, de mudança", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 800), u = ease((t - 0.3) / (d - 0.6));
    return duna(c, t, "madrugada", clarao(540, 1100, 460, 0.7) + g(540, 1250, 1, `<path d="M0 0 Q${n1(S(t * 2) * 6)} ${n1(-160 * u)} ${n1(S(t * 2) * 10)} ${n1(-360 * u)}" stroke="#4f9a4a" stroke-width="20" fill="none" stroke-linecap="round"/>` + [0.35, 0.6, 0.85].map((q, i) => { const k = cl((u - q) / 0.15); return k ? g(S(t * 2) * 8 * q, -360 * q, k, `<path d="M0 0 Q${i % 2 ? 60 : -60} -16 ${i % 2 ? 104 : -104} -72 Q${i % 2 ? 20 : -20} -78 0 0Z" fill="#6cbf5a"/>`) : ""; }).join("")) + P("mulher2", 230, 1240, 2.2, t, { olhar: 0.6, cima: -0.2, cara: "feliz", pose: "maos" }) + P("menino", 850, 1270, 2.4, t, { dir: -1, olhar: 0.6, cima: -0.2, cara: [[0, "surpresa"], [d * 0.6, "riso"]], pose: "maos", k: 4 }));
  }, { tr: "funde", som: [[0.2, "agua"], [1, "passaros"]] }),
  Q(6, "e de voltar para Deus.", (t, d) => {
    const x = lerp(260, 560, t / d), c = zu(t, d, 1, 1.1, 500, 820, 600, 820);
    return adro(c, t, "ouro", 850, 1) + cam(c, clarao(850, 1030, 460, 0.9) + P("homem", x, 1235, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + P("menina2", x - 210, 1255, 2.4, t, { anda: "anda", cara: "riso", olhar: 0.5, k: 3 }));
  }, { som: [[0, "passos"], [0.4, "passaros"]] }),
  Q(7, "Por isso a Igreja nos dá esse caminho", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800), u = cl(t / (d * 0.8)), pts = vezes(11, (i) => { const q = i / 10, x = 160 + 760 * q + S(q * 9) * 60, y = 1130 - 620 * q, a = u >= q; return `<circle cx="${n1(x)}" cy="${n1(y)}" r="${a ? 30 : 18}" fill="${a ? "#a86cc8" : "#fff6d0"}" opacity="${a ? 1 : 0.6}"/>`; });
    return cam(c, ceu("madrugada"), 0.08) + cam(c, monte(1000, 60, 1, "#7a6a98"), 0.4) + cam(c, monte(1150, 16, 2, "#5f5488") + clarao(930, 480, 420, 0.9) + pts + P("mulher", 200, 1260, 2.1, t, { olhar: 0.6, cima: 0.7, cara: "riso", pose: "aponta" }) + P("menino2", 440, 1280, 2.2, t, { olhar: 0.6, cima: 0.7, cara: "surpresa", pose: "maos", k: 4 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  Q(7, "até a festa da Páscoa!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("ouro"), 0.08) + raios(540, 780, 1400, t, 30, 0.6) + cam(c, clarao(540, 780, 960, 1) + P("jesus", 540, 1330, 2.9, t, { cara: "riso", pose: "abre" }) + vezes(9, (i) => g(-60 + i * 150, 1240 + (i % 2) * 20, 1.3, flor(t, i, ["#fff", "#fff1a0"][i % 2]))));
  }, { tr: "luz", som: [[0, "coro"], [0.2, "passaros"]] }),
  Q(8, "Comece hoje com uma coisa só:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 620, 520, 0.8) + g(540, 610, 1.25 * pop(t, 0, 0.5), folhinha("11", "FEVEREIRO", ROXO, 1, S(t * 3) * 3)) + P("mulher2", 200, 1250, 2.4, t, { olhar: 0.5, cima: 0.4, cara: "riso", pose: "aponta" }) + P("homem2", 890, 1250, 2.4, t, { dir: -1, olhar: 0.5, cima: 0.4, cara: "feliz", pose: "maos", k: 5 }));
  }, { tr: "funde", som: [[0.1, "estouro"]] }),
  Q(8, "uma oração, uma renúncia,", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800), h = d * 0.5;
    return casaDentro(c, t) + cam(c, clarao(540, 900, 760, 0.7) + P("idosa", 270, 1240, 2.5, t, { cara: "reza", pose: "ora" }) + g(760, 1090, 0.8, mesa(300)) + g(lerp(690, 900, ease((t - h) / 0.6)), 1030, 1.1, `<ellipse cy="20" rx="80" ry="16" fill="#e9e2d6"/><path d="M-50 16 Q-50 -50 0 -54 Q50 -50 50 16Z" fill="#8a4a2a"/><path d="M-50 -14 Q-20 6 0 -10 T50 -14 Q50 -52 0 -54 Q-50 -52 -50 -14Z" fill="#fff0d6"/><circle cy="-60" r="11" fill="#c23a34"/>`) + P("menino", 640, 1300, 2.5, t, { dir: 1, cara: [[0, "surpresa"], [h + 0.4, "feliz"]], olhar: 0.7, cima: -0.2, pose: [[0, "maos"], [h, "estende"], [h + 0.7, "peito"]], k: 3 }) + coracao(270, 440 + S(t * 3) * 8, 1 * pop(t, 0.1, 0.45), t));
  }, { som: [[0.1, "estouro"], [0.9, "estouro"]] }),
  Q(8, "um gesto de amor.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 900, 700, 0.8) + P("homem", 280, 1235, 2.5, t, { cara: "riso", olhar: 0.6, pose: "oferece", k: 6, mao: g(20, -4, 0.8, cesto(g(-36, -36, 1, pao(1)) + g(30, -40, 1, pao(1)))) }) + P("idoso", 800, 1235, 2.4, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos", k: 2 }) + coracao(545, 500 + S(t * 3) * 8, 1.2 * pop(t, 0.2, 0.45), t));
  }, { som: [[0.2, "estouro"]] }),
  { f: 9, ...fecho((t, d) => duna([540, 800, 1.05], t, "ouro", clarao(540, 780, 860, 0.9) + P("jesus", 540, 1260, 2.7, t, { cara: "feliz", pose: "abre" })), "A Quaresma, dia a dia, no app."), t: "Jesus, caminhai conosco!" },
];
