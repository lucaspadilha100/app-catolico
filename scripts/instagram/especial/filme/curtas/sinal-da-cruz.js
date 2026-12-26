// inclui: pecas.js
const TITULO = "O sinal da cruz";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const PAI = { tunica: "#5d86b5", manto: "#5d86b5", faixa: "#33507a", pele: 1, cabelo: "#2e1d10", barba: 1 };
const pai = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 2.7, ...o, roupa: PAI });
const rastro = (pts, u) => { const n = pts.length - 1, q = cl(u) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i; if (u <= 0) return ""; const p = [...pts.slice(0, i + 1), [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]]; const dd = p.map((a, j) => `${j ? "L" : "M"}${n1(a[0])} ${n1(a[1])}`).join(" "); return `<path d="${dd}" stroke="${OURO}" stroke-width="30" stroke-opacity=".35" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${dd}" stroke="#fff6d0" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + clarao(...p[p.length - 1], 90, 0.95); };
const FUNDO = { pai: "#2f4f8a", filho: "#8a3f3a", espirito: "#b5782a" };
// de perto, com a mão direita: testa, peito, ombros
const perto = (cor, t, tempos, o = {}) => (c, extra = "") => ret(cor) + cam(c, clarao(540, 760, 1000, 0.55) + raios(540, 780, 1200, t, 26, 0.28), 0.4) + cam(c, benze("mulher2", 540, 1500, 3.7, t, tempos, { k: 2.2, cara: "reza", ...o }) + extra);

const planos = [
  { f: 0, t: "Você faz o sinal da cruz correndo?", limpo: 1, som: [[0.5, "vento"], [1.2, "vento"]], d: abertura("O sinal", "da cruz", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1], [d, 560, 930, 1.12]]), q = 0.35 + Math.floor(t / 0.95) * 0.95, x = 380;
    const tt = t % 0.95, a = tt < 0.95;
    return igreja(c, t) + cam(c, altar(t) + P("idosa", 860, 1440, 2.3, t, { dir: -1, cara: "surpresa", olhar: 0.7, pose: [[0, "parado"], [0.9, "peito"]], k: 4 }) + benze("menino", x + S(t * 26) * 7, 1500, 3.4, t, [q, q + 0.12, q + 0.24, q + 0.36, q + 0.5].map((v) => v), { cara: "riso", olhar: S(t * 7) * 0.5, k: 1.3 }) + (a ? vezes(3, (i) => `<path d="M${200 - i * 34} ${1050 + i * 70} q-50 ${n1(S(t * 20 + i) * 22)} -110 0" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none" opacity=".75"/>`) : ""));
  }, "Você sabia? Em desenho") },
  Q(1, "Vá devagar: ele é uma oração!", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 500, 840, 1.13]]);
    return casaDentro(c, t) + cam(c, pai(760, 1240, 2.8, t, { dir: -1, fala: 1, olhar: 0.6, cima: -0.4, pose: [[0, "nega"], [0.9, "oferece"]], cara: "feliz" }) + P("menino", 330, 1290, 3, t, { cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: 0.6, cima: 0.5, pose: "maos", k: 1.3 }));
  }),
  Q(2, "Em nome do Pai,", (t, d) => perto(FUNDO.pai, t, [0.45], { cima: 0.3 })(chaves(t, [[0, 540, 820, 1], [d, 540, 760, 1.12]]), feixe(540, -200, 540, 760, 60, 260, 0.75 * ease((t - 0.2) / 0.5)) + faiscas(520, 540, t, 0.45, 12, 260)), { som: [[0.2, "coro"]] }),
  Q(2, "e do Filho,", (t, d) => { const c = chaves(t, [[0, 540, 760, 1.12], [d, 540, 900, 1.12]]); return perto(FUNDO.filho, t, [-0.5, 0.45])(c, rastro([[540, 560], [540, 1080]], (t - 0.1) / 0.4) + faiscas(540, 1080, t, 0.45, 12, 240)); }),
  Q(2, "e do Espírito Santo.", (t, d) => { const c = chaves(t, [[0, 540, 860, 1.12], [d, 540, 860, 1]]); return perto(FUNDO.espirito, t, [-1, -0.6, 0.4, 0.95])(c, rastro([[540, 560], [540, 1080]], 1) + rastro([[700, 945], [380, 945]], (t - 0.4) / 0.6) + clarao(850, 400, 300, 0.8) + g(850, 400 + S(t * 2) * 12, 1.4, ave(t))); }, { som: [[0.3, "vento"]] }),
  Q(2, "Amém!", (t, d) => { const c = chaves(t, [[0, 540, 820, 1], [d, 540, 820, 1.14]]); return perto("#3f7f6a", t, [-2, -1.6, -1.2, -0.8, 0.3], { cara: [[0, "reza"], [0.5, "riso"]] })(c, op(1 - t / 0.9, rastro([[540, 560], [540, 1080]], 1) + rastro([[700, 945], [380, 945]], 1)) + faiscas(540, 860, t, 0.1, 18, 460)); }, { som: [[0, "coro"]] }),
  Q(3, "Foi com essas mesmas palavras", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 860, 1.12]]);
    return igreja(c, t) + cam(c, g(540, 1230, 1.15, pia(t)) + casula(ALVO, 800, 1220, 2.6, t, { dir: -1, fala: 1, olhar: 0.5, cima: -0.3, pose: [[0, "abre"], [0.8, "oferece"]] }) + P("mulher", 270, 1230, 2.6, t, { pose: "carrega", colo: { acordado: 1, manta: "#ffffff" }, cara: "riso", olhar: 0.4, cima: -0.4, k: 6 }));
  }, { tr: "funde" }),
  Q(3, "que nós fomos batizados.", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1], [d, 540, 920, 1.16]]), cai = (t * 1.6) % 1;
    return igreja(c, t) + cam(c, clarao(540, 820, 620, 0.85) + raios(540, 860, 760, t, 20, 0.35) + g(540, 1330, 1.9, pia(t)) + g(560, 700, 3.4, nenem(t, { acordado: 1, manta: "#ffffff" }), -4) + g(250, 520, 2, `<path d="M-60 -30 Q20 -50 60 0 Q30 46 -40 30 Q-76 10 -60 -30Z" fill="#fffdf4"/><path d="M-60 -30 Q20 -50 60 0 Q36 6 -40 8Z" fill="#e9dcc0"/><path d="M-52 -26 L-150 -70" stroke="${PELE[2]}" stroke-width="34" stroke-linecap="round"/><path d="M-120 -56 L-200 -96" stroke="#fffaf0" stroke-width="52" stroke-linecap="round"/>`, 14) + vezes(7, (i) => { const v = (t * 1.5 + i / 7) % 1; return gota(372 + v * 40 + S(i * 3) * 10, 540 + v * v * 130, 1.5, 1.3 - v); }) + respingo(440, 690, (t * 1) % 1.1, 0.15, 10, 170));
  }, { som: [[0.2, "agua"]] }),
  Q(4, "E a cruz é o sinal do amor de Jesus,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 540, 780, 1.12]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 620, 1000, 1) + raios(540, 620, 1400, t, 30, 0.5), 0.4) + cam(c, `<path d="M-1200 1200 Q240 1160 540 1060 Q840 1160 2300 1200 V2400 H-1200Z" fill="#b98a58"/>` + g(540, 1080, 1.15, crucifixo(1, t)) + [["mulher", 170], ["homem2", 910]].map(([p, x], i) => P(p, x, 1230, 1.9, t, { dir: i ? -1 : 1, ajoelha: [[0, 0], [0.9, 1]], cara: "reza", pose: "ora", olhar: 0.4, cima: 0.5, k: i * 3 + 1 })).join(""));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(4, "que deu a vida por nós.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.1], [d, 540, 800, 1]]);
    return colinas(c, t, "dia") + cam(c, clarao(540, 740, 800, 0.9) + raios(540, 740, 1000, t, 24, 0.4) + P("jesus", 540, 1370, 3.1, t, { pose: [[0, "peito"], [0.7, "abre"]], cara: "feliz" }) + P("menina", 190, 1270, 2.5, t, { cara: "riso", olhar: 0.6, cima: 0.4, pose: "alegria", k: 3 }) + P("menino2", 900, 1270, 2.5, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.4, pose: "alegria", k: 6 }) + coracao(540, 940, 1.1, t));
  }),
  Q(5, "Faça ao acordar,", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 540, 840, 1.12]]);
    return casaDentro(c, t) + cam(c, clarao(800, 560, 620, 0.95) + raios(800, 560, 900, t, 20, 0.45) + benze("menino", 470, 1300, 3.5, t, [0.45, 0.75, 1.05, 1.35], { cara: "feliz", k: 1.3 }) + `<path d="M-200 1230 Q540 1140 1300 1230 V2300 H-200Z" fill="#7fa6d6"/><path d="M-200 1230 Q540 1140 1300 1230 V1276 Q540 1186 -200 1276Z" fill="#fff" opacity=".7"/>`);
  }, { som: [[0, "passaros"]], tr: "desliza" }),
  Q(5, "antes de comer,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.12], [d, 540, 860, 1]]);
    return casaDentro(c, t) + cam(c, benze("mulher", 250, 1190, 2.5, t, [0.3, 0.6, 0.9, 1.2], { cara: "reza", k: 4 }) + benze("menina", 560, 1200, 2.9, t, [0.4, 0.7, 1, 1.3], { cara: "feliz", olhar: 0.3, k: 2 }) + benze("idoso", 860, 1190, 2.4, t, [0.35, 0.65, 0.95, 1.25], { cara: "reza", k: 6 }) + g(540, 1180, 1.1, mesa(440, g(-190, -48, 1, pao(1.4)) + g(170, -54, 1, `<path d="M-80 0 H80 Q70 40 0 40 Q-70 40 -80 0Z" fill="#fffaf0"/>${vezes(3, (i) => `<path d="M${-30 + i * 30} -14 q${n1(S(t * 4 + i) * 12)} -26 0 -54" stroke="#fff" stroke-width="8" stroke-opacity=".7" fill="none" stroke-linecap="round"/>`)}`))));
  }),
  Q(5, "na hora do medo", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 540, 820, 1.14]]), r = t > 0.35 && t < 0.5 ? 1 : 0, u = ease((t - 0.7) / 0.6);
    return cam(c, ceu("tempestade"), 0.08) + chuva(t, 60, 0.4) + (r ? ret("#fff", 0.5) : "") + cam(c, monte(1140, 20, 2, "#3f4d58") + clarao(480, 800, 620 * u, 0.9) + pai(760, 1240, 2.7, t, { dir: -1, olhar: 0.6, cima: -0.3, pose: "estende", cara: "feliz" }) + benze("menina", 420, 1290, 3.2, t, [0.6, 0.85, 1.1, 1.35], { cara: [[0, "surpresa"], [0.9, "feliz"]], olhar: 0, cima: 0.2, k: 2 }));
  }, { som: [[0.3, "trovao"]] }),
  Q(5, "e à noite, antes de dormir.", (t, d) => {
    const c = chaves(t, [[0, 500, 840, 1.12], [d, 580, 840, 1]]);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(420, 820, 500, 0.6) + benze("menino2", 420, 1290, 3.3, t, [0.5, 0.85, 1.2, 1.5], { cara: "reza", k: 5 }) + P("mulher", 800, 1230, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: -0.4, pose: "ora", k: 3 }));
  }),
  Q(6, "Assim mostramos a todos de quem nós somos.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.16], [d, 540, 820, 1]]);
    return adro(c, t, "ouro", 540, 1) + cam(c, clarao(540, 900, 700, 0.6) + [["idosa", 130, 2.1], ["homem2", 340, 2.1], ["menina2", 545, 2.7], ["mulher", 750, 2.1], ["homem", 950, 2.1]].map(([p, x, s], i) => benze(p, x, 1225 + (i % 2) * 20, s, t, [0.5, 0.95, 1.4, 1.8, 2.3].map((q) => q + i * 0.06), { k: i * 1.7 + 1, cara: [[0, "reza"], [2.2, "riso"]] })).join(""));
  }, { tr: "funde" }),
  Q(7, "Hoje, ensine uma criança a fazer bem!", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 560, 880, 1.14]]);
    return casaDentro(c, t) + cam(c, clarao(540, 420, 420, 0.6) + g(540, 620, 0.36, crucifixo(1, t, { halo: 0 })) + benze("idosa", 780, 1240, 2.7, t, [0.4, 0.9, 1.4, 1.9, 2.4], { k: 4, olhar: 0.6, cima: -0.3, cara: "feliz" }) + benze("menino", 320, 1290, 3.1, t, [0.6, 1.1, 1.6, 2.1, 2.6], { k: 1.3, olhar: -0.5, cima: 0.3, cara: [[0, "feliz"], [2, "riso"]] }));
  }, { tr: "desliza" }),
  { f: 8, ...fecho((t, d) => colinas([540, 820, 1.05], t, "ouro") + raios(540, 760, 900, t, 20, 0.4) + benze("menino", 540, 1400, 4, t, [0.3, 0.6, 0.9, 1.2], { cara: "riso" }), "As orações de sempre no app."), t: "Faça agora, bem devagar!" },
];
