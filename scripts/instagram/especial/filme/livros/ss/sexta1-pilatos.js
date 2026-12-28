// inclui: sexta1-dia.js
const PORTA_OURO = (u) => cam([540, 780, 1], op(u, ceu("ouro")), 0.08);
const presepio = (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.1) + cam(c, clarao(540, 300, 420, 0.95) + estrelinha(540, 300, 3.4 + 0.3 * S(t * 3), t * 6), 0.2) + cam(c, `<path d="M-1200 1000 Q300 900 2300 1010 V2400 H-1200Z" fill="#2c3a66"/><path d="M90 1130 V640 L540 440 L990 640 V1130Z" fill="#5a4030"/><path d="M150 1130 V680 L540 510 L930 680 V1130Z" fill="#8a6242"/><path d="M50 660 L540 430 L1030 660" stroke="#c99a52" stroke-width="42" fill="none" stroke-linejoin="round"/><path d="M-1200 1120 H2300 V2400 H-1200Z" fill="#4a5a58"/><ellipse cx="540" cy="1140" rx="420" ry="34" fill="#d9b060"/>` + clarao(540, 960, 560, 0.95) + P("maria", 300, 1150, 1.85, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: -0.5 }) + P("jose", 790, 1150, 1.95, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "feliz", olhar: 0.7, cima: -0.5 }) + g(540, 1130, 1.25, `<path d="M-110 -70 L-70 10 M110 -70 L70 10" stroke="#6b4426" stroke-width="18" stroke-linecap="round"/><path d="M-120 -78 H120 L92 -20 H-92Z" fill="#8a5a2e"/>${vezes(13, (i) => `<path d="M${-108 + i * 18} -74 l${(i % 3) * 7 - 7} -26" stroke="#f0cf7a" stroke-width="8" stroke-linecap="round"/>`)}<path d="M-70 -84 Q-10 -128 62 -92 Q50 -66 0 -66 Q-50 -64 -70 -84Z" fill="#fffaf0"/><path d="M-40 -100 L-20 -70 M0 -110 L14 -70" stroke="#d9cdb8" stroke-width="6"/><circle cx="66" cy="-108" r="42" fill="none" stroke="${OURO}" stroke-width="5"/><circle cx="66" cy="-106" r="28" fill="${PELE[0]}"/><path d="M38 -110 Q42 -138 68 -136 Q96 -134 94 -108 Q80 -124 66 -122 Q50 -122 38 -110Z" fill="#8a5a2b"/><path d="M50 -102 q6 6 12 0 M70 -102 q6 6 12 0" stroke="${TINTA}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M60 -90 q6 5 12 0" stroke="${TINTA}" stroke-width="3" fill="none" stroke-linecap="round"/>`)); 

const planos = [
  S1(84, 84, "Lc 23,2", "“Descobrimos que este homem está pervertendo a nossa nação.", (t, d) => {
    const c = chaves(t, [[0, 460, 790, 1.12], [d, 540, 780, 1.02]]);
    return pretorio(c, t, "dia") + sombrear(0.2) + cam(c, pilatos(900, 1062, 1.95, t, { dir: -1, pose: "cruzados", olhar: 0.6 }) + chefe(2, -200, 1210, 2, t, { pose: "cruzados", olhar: 0.7 }) + chefe(1, 10, 1215, 2.05, t, { pose: "maos", olhar: 0.7 }) + clarao(560, 820, 420, 0.7) + preso(620, 1200, 2.1, t, { olhar: 0, cima: -0.2 }) + chefe(0, 235, 1235, 2.3, t, { pose: [[0, "leva"], [1.5, "estende"]], fala: 1, olhar: 0.7 }) + sold(1, 1180, 1200, 1.95, t, { dir: -1, olhar: 0.5 }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "passos"]] }),
  S1(85, 84, "Lc 23,2", "Ele proíbe pagar o imposto a César", (t, d) => pretorio([420, 740, 1.4], t, "dia") + sombrear(0.2) + chefe(2, VISTA[0] ? 40 : 90, 1420, 2.5, t, { pose: "maos", olhar: 0.7 }) + chefe(1, 520, 1450, 2.85, t, { pose: "oferece", fala: 1, olhar: 0.7, mao: g(10, -18, 1.1, `<circle r="30" fill="#e3e7ec" stroke="#8f98a4" stroke-width="6"/><path d="M-10 14 Q-14 -14 4 -16 Q16 -12 12 2 L6 14Z" fill="#8f98a4"/><path d="M-10 -12 Q4 -26 16 -12" stroke="#6f7884" stroke-width="5" fill="none"/>`) })),
  S1(86, 84, "Lc 23,2", "e diz que é o Cristo Rei.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([600, 740, 1.2], t, "dia") + sombrear(0.25) + cam(c, clarao(760, 780, 520, 0.8) + pilatos(1130, 1210, 2.1, t, { dir: -1, pose: "queixo", olhar: 0.7, cara: "surpresa" }) + preso(810, 1290, 2.4, t, { dir: -1, olhar: 0.2, cima: 0 }) + chefe(1, 60, 1260, 2.2, t, { pose: "maos", olhar: 0.7 }) + chefe(2, 300, 1290, 2.4, t, { pose: [[0, "maos"], [0.9, "leva"]], fala: 1, cara: "bravo", olhar: 0.7 }));
  }, { pausa: 0.6 }),
  S1(87, 87, "Jo 18,33", "Pilatos entrou de novo no palácio,", (t, d) => {
    const u = sai(t / (d * 0.9)), c = [lerp(480, 560, u), 790, 1.05];
    return sala(c, t) + cam(c, cadeira(980, 1190, 2) + pilatos(lerp(60, 700, u), 1210, 2.25, t, { dir: u > 0.96 ? -1 : 1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "maos", olhar: 0.5 }) + sold(0, -170, 1200, 2, t, { olhar: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  S1(88, 87, "Jo 18,33", "chamou Jesus e lhe perguntou:", (t, d) => {
    const u = ease(t / 1.2), c = [560, 790, 1.06];
    return sala(c, t) + cam(c, cadeira(980, 1190, 2) + pilatos(770, 1210, 2.3, t, { dir: -1, pose: "estende", fala: [[0, 0], [0.8, 1]], olhar: 0.7 }) + clarao(lerp(0, 290, u), 800, 420, 0.6) + preso(lerp(0, 290, u), 1220, 2.3, t, { anda: u < 0.96 ? "anda" : 0, olhar: 0.6 }));
  }, { som: [[0.1, "passos"]] }),
  S1(89, 87, "Jo 18,33", "“Tu és o rei dos judeus?”", (t, d) => {
    const c = [lerp(540, 600, t / d), 780, 1.1];
    return sala(c, t) + cam(c, pilatos(800, 1290, 2.65, t, { dir: -1, pose: [[0, "queixo"], [0.6, "estende"]], fala: 1, olhar: 0.7, cima: [[0, 0.3], [0.8, -0.2]] }) + clarao(300, 760, 460, 0.55) + preso(290, 1300, 2.6, t, { olhar: 0.7 }));
  }, { pausa: 0.6 }),
  S1(90, 90, "Jo 18,36", "Jesus respondeu: “O meu reino não é deste mundo.”", (t, d) => {
    const u = ease((t - 0.9) / 1.6);
    return sala([260, 700, 1.7], t) + op(u, ceu("ouro") + clarao(540, 560, 1300, 1) + raios(540, 600, 1700, t, 34, 0.55) + nuvem(-260 + t * 10, 980, 2.1, 0.95) + nuvem(260, 1080, 2.2, 0.95) + nuvem(900 - t * 8, 1010, 2.2, 0.95) + nuvem(1400, 1070, 2.2, 0.95)) + clarao(540, 760, 800, 0.8) + preso(540, lerp(1480, 1520, t / d), lerp(3.2, 3.5, ease(t / d)), t, { fala: [[0, 0], [1.1, 1], [d - 0.4, 0]], olhar: [[0, 0.4], [1.8, 0]], cima: [[0, 0], [1.5, 0.4]] });
  }, { tr: "funde", musica: "sereno", pausa: 0.6, som: [[1.2, "coro"]] }),
  S1(91, 91, "Jo 18,37", "Pilatos lhe disse: “Então tu és rei?”", (t, d) => sala([660, 740, 1.5], t) + clarao(200, 760, 640, 0.45) + pilatos(560, 1470, lerp(3, 3.15, ease(t / d)), t, { dir: -1, pose: [[0, "queixo"], [1.4, "maos"]], fala: [[0, 0], [1.3, 1]], cara: "surpresa", olhar: 0.7 }), { tr: "funde" }),
  S1(92, 92, "Jo 18,37", "Jesus respondeu: “Tu o dizes:", (t, d) => {
    const c = zum(t, d, 1.03, 1.08);
    return sala(c, t) + cam(c, pilatos(860, 1280, 2.4, t, { dir: -1, pose: "maos", olhar: 0.7 }) + clarao(330, 760, 620, 0.75) + preso(340, 1290, 2.6, t, { fala: [[0, 0], [0.9, 1]], olhar: 0.7 }));
  }),
  S1(92.5, 92, "Jo 18,37", "eu sou rei.", (t, d) => { const u = ease(t / 1.2); return sala([260, 700, 1.7], t) + clarao(540, 720, 1000, 0.6 + 0.4 * u) + raios(540, 740, 1300 * u, t, 30, 0.35) + feixe(60, 100, 620, 1500, 90, 460, 0.4) + preso(540, 1560, lerp(3.7, 3.9, ease(t / d)), t, { fala: [[0, 1], [d - 0.3, 0]], olhar: 0, cima: 0.15 }); }, { som: [[0.2, "coro"]] }),
  S1(93, 93, "Jo 18,37", "Para isso eu nasci e para isso vim ao mundo:", (t, d) => presepio(zum(t, d, 1.02, 1.14, 540, 830), t), { tr: "luz" }),
  S1(94, 93, "Jo 18,37", "para dar testemunho da verdade.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return aldeia(c, t, "ouro") + cam(c, clarao(540, 760, 640, 0.9) + J(540, 1200, 2.45, t, { pose: "abre", cara: "feliz", olhar: S(t * 1.6) * 0.4 }) + um(7, 230, 1240, 2, t, { cara: "feliz", olhar: 0.7, cima: 0.5 }) + um(8, 860, 1240, 2, t, { dir: -1, cara: "feliz", olhar: 0.7, cima: 0.5 }) + um(6, -40, 1200, 2, t, { cara: "feliz", olhar: 0.7, cima: 0.2 }) + um(5, 1120, 1200, 2.1, t, { dir: -1, cara: "feliz", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  S1(95, 95, "Jo 18,37", "Todo aquele que é da verdade ouve a minha voz.”", (t, d) => {
    const u = ease(t / d);
    return sala([380, 720, 1.45], t) + clarao(400, 760, 900, 0.85) + feixe(60, 100, 620, 1500, 90, 460, 0.35) + sold(3, 960, 1330, 2.35, t, { dir: -1, cara: [[0, "serio"], [1.4, "surpresa"]], olhar: 0.7, pose: [[0, "cruzados"], [1.6, "noPeito"]] }) + preso(440, 1450, lerp(3, 3.15, u), t, { fala: [[0, 1], [d - 0.5, 0]], olhar: [[0, 0.6], [1.6, 0]], cima: 0 });
  }, { pausa: 0.5 }),
  S1(96, 96, "Jo 18,38", "Pilatos lhe disse: “O que é a verdade?”", (t, d) => {
    const v = t > 1, c = [lerp(520, 580, t / d), 780, lerp(1, 1.08, t / d)];
    return sala(c, t, "madrugada", { luz: 0.6 }) + cam(c, clarao(290, 800, 620, 0.95) + preso(290, 1230, 2.4, t, { olhar: 0.6 }) + pilatos(850 + Math.max(0, t - 2) * 60, 1220, 2.35, t, { dir: v ? 1 : -1, anda: t > 2 ? "anda" : 0, pose: [[0, "maos"], [1, "abre"], [2.4, "maos"]], fala: [[0, 0], [1, 1], [2.3, 0]], olhar: v ? 0.4 : 0.7 }));
  }, { tr: "funde", pausa: 1.3 }),
  S1(97, 97, "Lc 23,4", "Então Pilatos disse", (t, d) => pretorio([540, 720, 1.5], t, "dia") + pilatos(540, 1480, 3.1, t, { pose: [[0, "maos"], [0.4, "pare"]], fala: [[0, 0], [0.7, 1]], olhar: 0, cima: -0.3 }), { tr: "funde", musica: "tenso", som: [[0.1, "passos"]] }),
  S1(98, 97, "Lc 23,4", "aos chefes dos sacerdotes e ao povo:", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.12], [d, 540, 780, 1]]);
    return pretorio(c, t, "dia") + cam(c, pilatos(540, 1060, 1.95, t, { pose: "pare", fala: 1, olhar: S(t * 1.6) * 0.5, cima: -0.3 }) + clarao(300, 860, 300, 0.6) + preso(300, 1062, 1.95, t, { olhar: 0 }) + sold(2, 810, 1062, 1.75, t, { dir: -1, pose: "cruzados" }) + sold(0, 80, 1062, 1.75, t, { pose: "cruzados" }) + plateia(t, FILAS));
  }),
  S1(99, 97, "Lc 23,4", "“Não encontro nenhum crime neste homem.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([540, 740, 1.3], t, "dia") + cam(c, clarao(330, 760, 520, 0.8) + preso(330, 1300, 2.55, t, { olhar: 0.2 }) + pilatos(760, 1300, 2.55, t, { dir: -1, pose: [[0, "leva"], [1.4, "maos"]], fala: 1, olhar: [[0, 0.7], [1, -0.6]] }));
  }, { pausa: 0.6 }),
];
