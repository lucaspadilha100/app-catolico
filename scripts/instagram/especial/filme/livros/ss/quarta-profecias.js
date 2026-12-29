// inclui: quarta-antigo.js
const zac = (x, y, s, t, o = {}) => autor("zacarias", x, y, s, t, o);
const bordao = (s = 1) => g(0, 0, s, `<path d="M0 -190 V170" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/><path d="M0 -186 Q-2 -262 46 -258 Q84 -248 70 -206" stroke="#8a5a34" stroke-width="16" fill="none" stroke-linecap="round"/>`);
const CORDEIROS = [[-330, 1250, 1.25], [-150, 1215, 1.05], [30, 1262, 1.4], [1210, 1230, 1.2], [1400, 1255, 1.35]];
const rebanho = (t, l = CORDEIROS) => l.map(([x, y, s], i) => g(x, y, [i % 2 ? -s : s, s], ovelha(t, i))).join("");
const compradores = (t, x, y, s, o = {}) => [["homem2", { tunica: "#a99ac0", manto: "#4c5a86", turbante: "#e6dcc6", pele: 0, barba: 1, faixa: "#4c5a86" }, 0], ["homem", { tunica: "#d9b98a", manto: "#8a4f4a", turbante: "#efe3c8", pele: 1, faixa: "#8a4f4a" }, 170], ["idoso", { tunica: "#cfc6b0", manto: "#6a6f4a", calvo: 0, turbante: "#e9dcc0", pele: 1 }, 330]].map(([q, r, dx], i) => P(q, x + dx * s * 0.5, y - i * 14, s, t, { dir: -1, k: i * 2 + 4, cara: "serio", pose: ["queixo", "maos", "maos"][i], olhar: 0.7, roupa: r, ...(o.f?.(i) ?? {}) })).reverse().join("");
const harpista = (x, y, s, t, o = {}) => autor("davi", x, y, s, t, { pose: "carrega", ...o }) + g(x + 34 * s, y - 92 * s, 0.86 * s, harpa(1)) + `<circle cx="${n1(x + (58 + 10 * S(t * 3.2)) * s)}" cy="${n1(y - (96 + 14 * C(t * 3.2)) * s)}" r="${n1(15 * s)}" fill="${PELE[0]}"/>`;
const notas = (x, y, t, n = 4) => vezes(n, (i) => { const v = (t * 0.32 + i / n) % 1; return op(S(v * PI) * 0.9, g(x + v * 210 + S(v * 7) * 22, y - 260 * v, 0.8, `<ellipse cx="-12" cy="16" rx="17" ry="12" fill="#ffe9ae"/><path d="M3 16 V-42 Q26 -34 30 -12" stroke="#ffe9ae" stroke-width="7" fill="none"/>`)); });
const lembranca = (c, f = 0.8) => c + `<radialGradient id="lemb-q" cx=".5" cy=".42" r=".74"><stop offset=".45" stop-color="#ffe9b8" stop-opacity="0"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="${f}"/></radialGradient><rect ${QUADRO} fill="url(#lemb-q)"/>`;
const olivais = (c, t, n = "madrugada", o = {}) => { const cs = { madrugada: ["#5d6f86", "#6f8296", "#8fa0ab"], ouro: ["#7b9468", "#8fa676", "#a7bb8d"] }[n] ?? ["#7b9468", "#8fa676", "#a7bb8d"], ch = { madrugada: ["#7a6a94", "#665a88", "#544c78"], ouro: ["#d9a864", "#c3955a", "#a9874f"] }[n];
  return cam(c, ceu(n), 0.06) + (n === "madrugada" ? op(o.astros ?? 0.6, cam(c, estrelas(t, 60, 620), 0.1)) : "") + (o.sol ? cam(c, clarao(o.sol[0], o.sol[1], o.sol[2] ?? 620, 1) + raios(o.sol[0], o.sol[1], 980, t, 26, 0.35) + `<circle cx="${n1(o.sol[0])}" cy="${n1(o.sol[1])}" r="92" fill="#fff3c8"/>`, 0.2) : "") + cam(c, monte(1000, 50, 1.3, ch[0]) + g(o.cidade ?? 700, 985, 0.62, cidade15(ch[0], ch[1], n === "madrugada" ? 0.6 : 0)), 0.35) + cam(c, `<path d="M-1200 1110 Q300 1040 2300 1120 V2400 H-1200Z" fill="${ch[1]}"/>` + (o.semArvore ? "" : g(-300, 1130, 2.3, oliveira15(t, 1, cs)) + g(1420, 1130, 2.4, oliveira15(t, 2, cs)) + g(960, 1090, 1.3, oliveira15(t, 3, cs))) + `<path d="M-1200 1180 Q700 1130 2300 1190 V2400 H-1200Z" fill="${ch[2]}"/>`); };
const doAlto = (t, x, u = 1, r = 1) => `<g opacity="${cl(u).toFixed(2)}">` + feixe(x, -200, x, 1320, 80 * r, 340 * r, 0.62) + clarao(x, 180, 560 * r, 0.8) + `</g>`;
const falha = (x, y, s, t) => g(x, y, s, `<path d="M-620 460 L-560 -140 L-430 -300 L-300 -270 L-190 -480 L20 -560 L190 -500 L300 -270 L470 -190 L560 80 L640 460Z" fill="#8a8fae"/><path d="M-190 -480 L20 -560 L-10 -260 L-120 60 L-60 460 H-620 L-560 -140 L-430 -300 L-300 -270Z" fill="#a9aec8"/><path d="M20 -560 L190 -500 L120 -240 L200 40 L150 460 M-300 -270 L-260 -40 L-330 240" stroke="#6d7296" stroke-width="12" fill="none" stroke-linejoin="round"/>`);

const planos = [
  Q(16, "Zc 11,12", "“Se vos parece bem,", profecia("zacarias", (t, d) => {
    const c = [540, 780, 1.02];
    return [cam(c, monte(1000, 40, 1.2, "#cfc0a0") + `<path d="M-900 1130 H2000 V1600 H-900Z" fill="#b8a27a"/>` + rebanho(t, [[-150, 1140, 1.1], [30, 1165, 1.2], [180, 1130, 0.9]]) + zac(370, 1190, 2, t, { pose: [[0, "parado"], [1, "oferece"]], fala: 1, olhar: 0.7 }) + g(222, 1000, 1.3, bordao()) + compradores(t, 730, 1185, 1.85)), ""];
  }, { abre: 1 }), { tr: "luz", som: [[0.2, "vento"], [0.6, "porta"]] }),
  Q(16, "Zc 11,12", "dai-me o salário que me é devido;", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return noiteAntiga(c, t, { estrela: [860, 430] }) + cam(c, clarao(440, 960, 560, 0.6) + rebanho(t, [[-300, 1270, 1.5], [1130, 1290, 1.7], [1370, 1250, 1.4], [890, 1240, 1.2]]) + g(196, 1070, 1.8, bordao()) + zac(430, 1370, 2.75, t, { pose: [[0, "maos"], [0.5, "estende"]], fala: 1, olhar: 0.7 }));
  }),
  Q(16, "Zc 11,12", "se não, deixai isso.”", (t, d) => {
    const c = zum(t, d, 1.09, 1.02);
    return noiteAntiga([540, 760, 1.25], t, { semArvore: 1 }) + cam(c, clarao(540, 900, 620, 0.55) + g(262, 1090, 2.1, bordao()) + zac(540, 1500, 3.3, t, { pose: [[0, "nega"], [0.45, "peito"]], fala: [[0, 1], [d - 0.35, 0]], cara: "triste", olhar: [[0, 0.7], [0.8, 0.7], [1.3, 0.1]], cima: [[0, 0], [0.8, 0], [1.4, -0.6]] }));
  }),
  Q(19, "Zc 11,12", "Então me pagaram como salário trinta moedas de prata.", (t, d) => {
    const c = [540, 780, lerp(1.04, 1, ease(t / d))], u = ease((t - d * 0.42) / (d * 0.4)), mx = 300, my = 1005;
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, clarao(240, 900, 480, 0.6) + zac(190, 1330, 2.5, t, { pose: "concha", cara: "triste", olhar: 0.4, cima: -0.7 }) + `<g>${vezes(14, (i) => { const q = cl((t - 0.1 - i * 0.12) / 0.5); return q <= 0 ? "" : prata(mx - 50 + (i * 37) % 100, lerp(500, my - (i % 5) * 9 - Math.floor(i / 5) * 12, q * q), 0.95, i * 40 + t * 200 * (1 - q)); })}</g>` + op(ease((t - d * 0.38) / 0.6), clarao(880, 940, 420, 0.5) + judas(860, 1330, 2.4, t, { dir: -1, pose: "bolsaNaMao", mao: g(-34, 6, 0.7, bolsinha()), olhar: 0.2, cima: -0.6 })) + fioDeLuz(mx + 20, my - 30, 830, 1080, u, t, 230));
  }, { som: [[0.3, "batida"], [0.9, "batida"]] }),
  Q(20, "Sl 54(55),13", "Se o meu inimigo tivesse falado mal de mim,", profecia("davi", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return [cam(c, `<path d="M-900 1130 H2000 V1600 H-900Z" fill="#b8a27a"/>` + [["homem", 230, 1120, 1.45], ["homem2", 400, 1105, 1.35]].map(([q, x, y, s], i) => P(q, x, y, s, t, { k: i * 3, pose: "aponta", fala: 1, cara: "serio", olhar: 0.8, tomba: 3 + 3 * S(t * 5 + i) })).join("") + vezes(3, (i) => { const v = (t * 0.6 + i / 3) % 1; return op(S(v * PI) * 0.8, `<path d="M${n1(470 + v * 170)} ${n1(790 - i * 30)} q26 -22 0 -52 q-22 -26 4 -50" stroke="#5a3413" stroke-width="9" fill="none" stroke-linecap="round"/>`); }) + autor("davi", 790, 1185, 2, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.5 })), ""];
  }, { abre: 1 }), { tr: "funde", som: [[0.2, "vento"]] }),
  Q(20, "Sl 54(55),13", "eu certamente o teria suportado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noiteAntiga(c, t, { estrela: [800, 400] }) + cam(c, clarao(500, 900, 600, 0.6) + g(-190, 1290, 1.7, ovelha(t)) + g(1210, 1300, 1.8, ovelha(t, 2)) + harpista(500, 1400, 2.85, t, { cara: "triste", olhar: 0.2, cima: -0.3, fala: [[0, 1], [d - 0.4, 0]] })) + notas(720, 900, t);
  }),
  Q(22, "Sl 54(55),14", "Mas eras tu, homem igual a mim,", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return lembranca(colinas([540, 740, 1.15], t, "ouro") + cam(c, clarao(540, 840, 640, 0.85) + J(340, 1370, 2.65, t, { pose: [[0, "maos"], [0.6, "peito"]], cara: "feliz", olhar: 0.7 }) + judas(760, 1370, 2.6, t, { dir: -1, pose: [[0, "maos"], [1, "peito"]], cara: "feliz", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  Q(22, "Sl 54(55),14", "meu companheiro e meu confidente,", (t, d) => {
    const c = [540, 780, 1.03], x = lerp(400, 520, t / d);
    return lembranca(colinas([lerp(480, 620, t / d), 780, 1.03], t, "dia") + cam(c, `<path d="M-900 1150 Q300 1110 2300 1160 V1300 Q1100 1260 -900 1320Z" fill="#f0dba6"/>` + ["pedro", "andre"].map((q, i) => P(q, x - 420 - i * 200, 1215, 1.75, t, { k: i, anda: "anda", cara: "feliz", olhar: 0.6 })).join("") + clarao(x + 60, 900, 460, 0.7) + judas(x + 190, 1235, 2.1, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.5], [0.6, -0.8]] }) + J(x - 60, 1235, 2.15, t, { anda: "anda", pose: "abraca", cara: "feliz", olhar: 0.7 })), 0.7) + bando(260 + t * 110, 380, t, 5, "#fff");
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q(24, "Sl 54(55),15", "com quem eu partilhava uma doce amizade;", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return lembranca(casaDentro(c, t) + cam(c, clarao(540, 940, 600, 0.75) + P("evangelista", 1190, 1190, 1.8, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, roupa: { aureola: 0 } }) + P("pedro", -100, 1190, 1.85, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + J(330, 1230, 2.3, t, { pose: [[0, "maos"], [0.4, "oferece"]], cara: "feliz", olhar: 0.7 }) + judas(780, 1230, 2.25, t, { dir: -1, pose: [[0, "maos"], [0.7, "oferece"]], cara: "feliz", olhar: 0.7 }) + g(lerp(560, 590, ease((t - 0.6) / 0.8)), 945, 1.25, paes(1)) + g(540, 1215, 1, mesa(470, g(-300, -30, 1, paes(2)) + g(300, -30, 1, `<ellipse rx="96" ry="22" fill="#a8643a"/>${[[-46, -22], [-8, -30], [34, -22], [12, -50]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="24" fill="${i % 2 ? "#8a4f9a" : "#7a3f8a"}"/>`).join("")}`)))));
  }),
  Q(24, "Sl 54(55),15", "na casa de Deus andávamos no meio da multidão.", (t, d) => {
    const q = d * 0.6, u = ease((t - q) / 0.8), x = lerp(430, 500, cl(t / q)), c = [540, 780, lerp(1, 1.08, ease(t / d))];
    return templo(c, t) + clarao(540, 620, 800, 0.6 * (1 - u)) + cam(c, clarao(x, 900, 420, 0.7) + J(x, 1225, 2.05, t, { anda: t < q ? "anda" : 0, pose: t < q ? undefined : "maos", cara: [[0, "feliz"], [q + 0.25, "triste"]], olhar: [[0, 0.7], [q, 0.7], [q + 0.6, 0.8]], cima: [[0, 0], [q, 0], [q + 0.8, -0.2]] }) + op(1 - u, judas(x + 230, 1225, 2, t, { anda: t < q ? "anda" : 0, dir: 1, cara: "feliz", olhar: -0.7 }))) + multiplica("#4a4a86", 0.5 * u);
  }, { tr: "funde", som: [[0.2, "passos"], [2, "vento"]] }),

  Q(36, "Is 50,4", "O Senhor me deu uma língua instruída,", profecia("isaias", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return [cam(c, monte(980, 44, 1.2, "#cfc0a0") + `<path d="M-900 1120 H2000 V1600 H-900Z" fill="#b8a27a"/>` + [["mulher", 640, 1110, 1.25], ["homem", 800, 1110, 1.3], ["menino", 930, 1125, 1.3], ["idosa", 720, 1190, 1.45], ["homem2", 890, 1200, 1.5]].map(([q, x, y, s], i) => P(q, x, y, s, t, { k: i, dir: -1, ajoelha: 1, pose: "maos", olhar: 0.7, cima: 0.3 })).join("")), cam(c, clarao(370, 900, 420, 0.6) + J(370, 1200, 2.15, t, { pose: "prega", fala: 1, olhar: 0.7 }))];
  }, { abre: 1 }), { tr: "funde", som: [[0.2, "vento"], [0.6, "porta"]] }),
  Q(36, "Is 50,4", "para que eu saiba sustentar com a palavra", profecia("isaias", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 800);
    return [cam(c, `<path d="M-900 1130 H2000 V1600 H-900Z" fill="#b8a27a"/>` + g(140, 1130, 1.7, oliveira15(t, 1)) + g(960, 1140, 1.4, pedra())), cam(c, clarao(420, 880, 420, 0.6) + J(420, 1200, 2.2, t, { ajoelha: 1, pose: [[0, "maos"], [0.5, "estende"]], fala: 1, olhar: 0.8 }))].map((c1, i) => (i ? c1 : c1 + cam(c, P("idoso", 790, 1190, 2.1, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "triste", olhar: 0.2, cima: -0.7, inclina: 8 }))));
  }, { semMedalhao: 1 })),
  Q(36, "Is 50,4", "quem está cansado.", profecia("isaias", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 560, 800), u = ease((t - 0.25) / 0.8), v = P("idoso", 760, 1310, 2.7, t, { dir: -1, pose: [[0, "peito"], [0.6, "maos"]], cara: [[0, "triste"], [0.7, "feliz"]], olhar: 0.6, cima: [[0, -0.7], [0.4, -0.6], [1.1, 0.3]] });
    return [cam(c, `<path d="M-900 1130 H2000 V1600 H-900Z" fill="#b8a27a"/>` + v), cam(c, clarao(560, 850, 520, 0.4 + 0.4 * u) + op(u, v) + J(330, 1310, 2.75, t, { pose: "oferece", olhar: 0.8 }))];
  }, { semMedalhao: 1 }), { som: [[0.4, "coro"]] }),
  Q(39, "Is 50,4", "Ele me desperta de manhã;", (t, d) => {
    const u = ease(t / (d * 0.9)), c = zum(t, d, 1.06, 1, 540, 820);
    return olivais(c, t, "madrugada", { sol: [820, lerp(1090, 930, u), 380 + 300 * u], astros: 1 - u, cidade: 420 }) + cam(c, clarao(500, 1020, 420, 0.5 * u) + g(120, 1190, 2.6, oliveira15(t, 1, ["#5d6f86", "#6f8296", "#8fa0ab"])) + J(lerp(430, 450, u), 1215, 2.15, t, { ajoelha: 1, tomba: lerp(-13, 0, ease((t - 0.4) / 0.7)), pose: [[0, "peito"], [1.2, "maos"]], cara: [[0, "dorme"], [0.7, "feliz"]], olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde", som: [[0.6, "passaros"]] }),
  Q(39, "Is 50,4", "de manhã desperta o meu ouvido,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return olivais(c, t, "ouro", { sol: [540, 880, 560], cidade: 540 }) + cam(c, doAlto(t, 540, ease(t / 0.8)) + clarao(540, 900, 460, 0.8) + J(540, 1200, 2.3, t, { ajoelha: 1, pose: [[0, "maos"], [0.4, "ora"]], cara: "reza", cima: 0.6 }) + g(180, 1230, 1.1, pomba15(t)) + g(900, 1240, [-1.1, 1.1], pomba15(t, 2)));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  Q(39, "Is 50,4", "para que eu o ouça como um discípulo.", (t, d) => olivais([540, 700, 1.35], t, "ouro", { semArvore: 1, sol: [860, 640, 620], cidade: 300 }) + doAlto(t, 620) + clarao(560, 760, 700, 0.75) + J(500, 1500, lerp(3.35, 3.5, ease(t / d)), t, { pose: "peito", cara: [[0, "reza"], [0.7, "feliz"]], olhar: [[0, 0.4], [1, 0.6]], cima: 0.9 }) + poeira(t, 18, "#fff0c0")),
  Q(42, "Is 50,5", "O Senhor Deus abriu-me o ouvido,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / (d * 0.6));
    return noiteAntiga(c, t, { estrela: [860, 330] }) + cam(c, clarao(480, 900, 560, 0.6) + autor("isaias", 480, 1390, 2.8, t, { pose: [[0, "maos"], [0.5, "ora"]], cara: [[0, "reza"], [d * 0.55, "feliz"]], olhar: 0.7, cima: 0.8 }) + fioDeLuz(860, 330, 664, 800, u, t, 60)) + op(ease((t - d * 0.55) / 0.5), clarao(664, 800, 260, 0.8));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(42, "Is 50,5", "e eu não o contradigo; não recuei.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.02, 1.08, u)];
    return calvario([lerp(480, 560, u), 780, 1], t, "tarde", { semCidade: 1, luz: [540, 900, 420] }) + rajada(t, 7) + cam(c, clarao(400, 940, 460, 0.7) + J(lerp(290, 420, u), 1235, 2.2, t, { anda: "anda", pose: "parado", olhar: 0.7, tomba: 4 }));
  }, { tr: "funde", som: [[0.2, "vento"], [0.9, "passos"]] }),
  Q(44, "Is 50,7", "O Senhor Deus é o meu auxílio;", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = ease(t / 0.9);
    return olivais(c, t, "madrugada", { semArvore: 1, cidade: 540, astros: 1 }) + cam(c, doAlto(t, 540, u, 1.1) + clarao(540, 880, 300 + 380 * u, 0.9) + J(540, 1230, 2.4, t, { pose: [[0, "maos"], [0.5, "ora"]], cara: "feliz", cima: 0.8 })) + poeira(t, 26, "#ffe9ae");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q(44, "Is 50,7", "por isso não fui humilhado.", (t, d) => {
    const c = zum(t, d, 1.06, 1), u = ease((t - 0.2) / 1);
    return olivais([540, 760, 1.1], t, "madrugada", { semArvore: 1, cidade: 540, astros: 1 - u, sol: [540, lerp(960, 860, u), 300 + 400 * u] }) + `<g opacity="${n1(0.75 * (1 - u) + 0.15)}">${[-1, 1].map((l) => `<path d="M${540 + l * (330 + 260 * u)} 300 Q${540 + l * (240 + 300 * u)} 800 ${540 + l * (360 + 260 * u)} 1400 H${540 + l * 1700} V300Z" fill="#1d1a3f"/>`).join("")}</g>` + cam(c, clarao(540, 860, 520, 0.8) + J(540, 1300, 2.6, t, { pose: [[0, "peito"], [0.5, "acolhe"]], cara: "sereno", cima: 0.1 }));
  }),
  Q(46, "Is 50,7", "Por isso pus o meu rosto como uma pedra duríssima,", emDois(0.36, (t, d) => cam([540, 780, lerp(1.02, 1.1, t / d)], ceu("tempestade"), 0.06) + nuvens15(t * 3, "#4a5368") + cam([540, 780, lerp(1.02, 1.1, t / d)], falha(540, 1140, 1.35, t) + `<path d="M-900 1330 H2100 V2400 H-900Z" fill="#474c68"/>`) + rajada(t, 12) + chuva(t, 26), (t, d) => cam([540, 740, 1.3], ceu("madrugada"), 0.08) + cam([540, 740, 1.3], g(560, 1000, 1, cidade15("#6a5f8a", "#5a5280", 0.7)), 0.4) + rajada(t, 6) + clarao(560, 780, 720, 0.75) + J(540, 1510, lerp(3.4, 3.65, ease(t / d)), t, { pose: "peito", cara: "sereno", olhar: [[0, 0.5], [0.7, 0]], cima: 0 })), { tr: "funde", som: [[0.1, "vento"], [0.4, "trovao"]] }),
  Q(46, "Is 50,7", "e sei que não ficarei envergonhado.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 780, u), lerp(1.08, 1, u)];
    return olivais(c, t, "ouro", { sol: [540, lerp(900, 800, u), 760], cidade: 540 }) + cam(c, clarao(540, 900, 480, 0.8) + J(540, 1240, 2.2, t, { anda: t < d * 0.6 ? "anda" : 0, pose: t < d * 0.6 ? "parado" : "peito", cara: "feliz", cima: 0.3 })) + bando(300 + t * 90, 420, t, 6, "#fff6dc") + poeira(t, 16, "#fff0c0");
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
];
