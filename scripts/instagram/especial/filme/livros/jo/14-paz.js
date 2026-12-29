// inclui: 14-pecas.js
const planos = [
  Q14(1, 27, "Eu vos deixo a paz,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 810);
    return mar(c, t, { ceu: "ouro", x: LARGO ? 1120 : 900, barco: 0.8, atras: clarao(540, 960, 800, 0.9) }) + cam(c, `<path d="M-900 1190 Q300 1160 2100 1200 V2400 H-900Z" fill="#e2bd80"/>` + clarao(440, 860, 560, 0.8) + J(430, 1250, 2.35, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: 0.3 })) + g(LARGO ? 900 : 820, 520 + S(t * 2) * 24, 1.3, ave(t * 0.6, "#fff"));
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q14(1, 27, "eu vos dou a minha paz.", (t, d) => {
    const c = zum(t, d, 1.04, 1.18, 540, LARGO ? 850 : 820);
    return campo(c, t, "madrugada", { luz: 0.8 }) + cam(c, clarao(540, 880, 700, 0.9) + J(380, 1235, 2.3, t, { pose: "sobre14", cara: "feliz", fala: 1, olhar: 0.7 }) + ap("tome", 710, 1245, 2.1, t, { dir: -1, pose: "peito", cara: [[0, "triste"], [0.7, "reza"]], olhar: 0.7, cima: 0.2 }) + peitoAceso(710, 1245, 2.1, 0.9 * ease((t - 0.5) / 0.7)));
  }, { tr: "luz" }),
  Q14(1, 27, "Não vos dou a paz como o mundo a dá.", (t, d) => {
    const c = chaves(t, [[0, 420, LARGO ? 850 : 830, 1.04], [d, 640, LARGO ? 850 : 830, 1.1]]);
    return cam(c, ceu("tarde"), 0.08) + cam(c, nuvem(100 + t * 10, 280, 1, 0.7, "#ffd9b8"), 0.2) + cam(c, `<rect x="-900" y="560" width="2900" height="600" fill="#b98f6a"/>${vezes(17, (i) => `<rect x="${-880 + i * 170}" y="500" width="90" height="70" fill="#b98f6a"/>`)}${vezes(28, (i) => `<rect x="${-860 + (i % 14) * 210 + (i > 13 ? 100 : 0)}" y="${i > 13 ? 820 : 680}" width="140" height="60" rx="10" fill="#000" opacity=".06"/>`)}<path d="M380 1150 V760 Q540 600 700 760 V1150Z" fill="#6b4426"/><path d="M540 680 V1150 M460 720 V1150 M620 720 V1150" stroke="#4a2c20" stroke-width="10"/>`, 0.85) + cam(c, `<path d="M-900 1130 H2100 V2400 H-900Z" fill="#c99a6a"/>` + [-140, 110, 330, 760, 980, 1220].map((x, i) => P("soldado", x, 1230, 1.85, t, { dir: x < 540 ? 1 : -1, pose: "alto", cara: "parado", olhar: 0.3, k: i * 2, mao: g(0, 30, 0.8, `<path d="M0 210 V-190" stroke="#6b4426" stroke-width="16" stroke-linecap="round"/><path d="M-20 -186 L0 -250 L20 -186Z" fill="#c9d0da"/>`), roupa: { pele: i % 4 } })).join(""));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  Q14(1, 27, "Não se perturbe o vosso coração,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 840);
    return mar(c, t, { tempestade: 1, atras: g(540, 1130 + S(t * 3) * 14, 1.6, barco(t, clarao(0, -200, 260, 0.9) + ap("pedro", -190, -20, 1.05, t, { pose: "tapa", cara: "surpresa" }) + ap("joao", 190, -20, 1.05, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + J(0, -20, 1.3, t, { pose: "acolhe", cara: "feliz", olhar: [[0, -0.6], [1, 0.5]] }), { semVela: 1 }), S(t * 3) * 4) }) + chuva(t, 40, 0.4);
  }, { tr: "luz", som: [[0, "vento"], [0.5, "trovao"]] }),
  Q14(1, 27, "nem tenha medo.", (t, d) => {
    const c = zum(t, d, 1.05, 1.2, 540, LARGO ? 900 : 930);
    return campo(c, t, "ouro", { luz: 0.7 }) + cam(c, clarao(540, 1000, 480, 0.7) + g(540, 1225, 2.3, ninhada14(t)));
  }, { tr: "luz", som: [[0, "passaros"]], pausa: 0.5 }),
  Q14(2, 28, "Ouvistes o que eu vos disse:", (t, d) => salaPerto(t) + clarao(540, 800, 860, 0.8) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.9, 0.5]] }), { tr: "funde", musica: "caminho" }),
  Q14(2, 28, "‘Eu vou, e volto para vós.’", (t, d) => {
    const v = t > d * 0.5, c = zum(t, d, 1, 1.04, 540, LARGO ? 880 : 850), u = v ? ease((t - d * 0.5) / (d * 0.5)) : 1 - ease(t / (d * 0.5));
    return campo(c, t, v ? "ouro" : "tarde", { luz: v ? 1 : 0.4 }) + cam(c, viaDeLuz(540, 1104, 1, v ? 0.8 : 0.45) + clarao(540, lerp(980, 860, u), v ? 560 : 260, 0.9) + (v ? J(540, lerp(1130, 1235, u), lerp(0.95, 2.2, u), t, { anda: "anda", pose: "acolhe", cara: "feliz", olhar: 0, roupa: VESTE }) : J(540, lerp(1130, 1220, u), lerp(0.95, 1.9, u), t, { anda: "anda", pose: "acena", cara: "feliz", olhar: 0 })));
  }, { tr: "luz", som: [[0, "passos"]] }),
  Q14(2, 28, "Se me amásseis, ficaríeis alegres", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 810), q = 1.2;
    return cenaculo(c, t) + cam(c, clarao(540, 860, 640, 0.9) + G14(t, [["andre", 60, 1200, 1.8], ["filipe", 1030, 1200, 1.8, { pose: "queixo14" }], ["tadeu", -130, 1190, 1.75], ["simao", 1210, 1190, 1.75]].map(([n, x, y, s, o = {}], i) => [n, x, y, s, { cara: [[0, "triste"], [q + i * 0.2, "feliz"]], ...o }])) + J(540, 1230, 2.35, t, { pose: [[0, "peito"], [1, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [1.2, 0.5]] }) + G14(t, [["joao", 270, 1245, 2.05, { pose: "ora", cara: [[0, "triste"], [q, "riso"]] }], ["pedro", 820, 1245, 2.05, { pose: "peito", cara: [[0, "triste"], [q + 0.3, "riso"]] }]]));
  }, { tr: "funde" }),
  Q14(2, 28, "porque vou para o Pai,", (t, d) => {
    const u = ease(t / d), y = lerp(960, LARGO ? 740 : 620, u), c = [540, LARGO ? 800 : 780, 1.02];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 100, 1200, 1) + raios(540, 100, 1700, t, 38, 0.6) + cam(c, monte(1120, 40, 1, "#c99a4a") + nuvem(300, y + 10, 1.4) + nuvem(500, y + 24, 1.4) + J(540, y, 1.5, t, { pose: "acolhe", cara: "riso", olhar: 0, cima: 0.8, roupa: VESTE }) + G14(t, [["pedro", 190, 1240, 1.7], ["joao", 370, 1255, 1.75], ["tome", 720, 1255, 1.75], ["filipe", 890, 1240, 1.7], ["andre", 20, 1225, 1.6], ["tiago", 1060, 1225, 1.6]].map(([n, x, yy, s], i) => [n, x, yy, s, { pose: i % 2 ? "peito" : "ora", cara: "riso", cima: 1, olhar: 0.4 }])));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q14(2, 28, "porque o Pai é maior do que eu.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(LARGO ? 900 : 900, LARGO ? 800 : 740, u), lerp(1.15, 1, u)];
    return campo(c, t, "noite", { semArvore: 1 }) + clarao(540, 60, 1500, 1) + raios(540, 60, 2000, t, 44, 0.55) + feixe(540, -200, 540, 1300, 200, 620, 0.75) + cam(c, clarao(540, 1060, 320, 0.6) + rezando(540, 1220, 1.5, t, { cara: "feliz", olhar: 0.2, cima: 1 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q14(3, 29, "Eu vos disse isto agora,", (t, d) => salaPerto(t) + clarao(540, 800, 820, 0.75) + J(380, 1460, lerp(2.85, 3, ease(t / d)), t, { pose: [[0, "maos"], [0.4, "sobre14"]], fala: 1, cara: "feliz", olhar: 0.7 }) + ap("pedro", 860, 1490, 2.6, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: 0.3 }), { tr: "funde", musica: "noite" }),
  Q14(3, 29, "antes que aconteça,", (t, d) => {
    const c = chaves(t, [[0, 640, LARGO ? 860 : 820, 1.1], [d, 440, LARGO ? 840 : 800, 1.02]]);
    return cam(c, ceu("tarde"), 0.08) + cam(c, nuvem(-60 + t * 30, 330, 1.2, 0.6, "#ffcfa8") + nuvem(860 + t * 24, 260, 1, 0.6, "#ffcfa8") + clarao(540, 940, 900, 0.8), 0.3) + cam(c, calvario(540, 1000, 1.7, "#4f2b3a"), 0.7) + cam(c, `<path d="M-900 1120 Q300 1060 2100 1130 V2400 H-900Z" fill="#38202e"/>` + g(60, 1140, 1.5, oliveira(t, 1, 1)) + g(1080, 1140, 1.5, oliveira(t, 2, 1)));
  }, { tr: "luz", som: [[0, "vento"]] }),
  Q14(3, 29, "para que, quando acontecer, acrediteis.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, LARGO ? 850 : 830), q = 1;
    return campo(c, t, "madrugada", { luz: 1 }) + cam(c, sepulcro(690, 1140, 1.2, 1, t, 0.95) + `<path d="M560 1150 q50 -34 110 0 t120 -4" stroke="#fffaf0" stroke-width="26" fill="none" stroke-linecap="round"/>` + ap("joao", lerp(60, 330, ease(t / 0.9)), 1240, 2.1, t, { anda: t < 0.9 ? "corre" : undefined, pose: t < 0.9 ? "maos" : "ora", cara: [[0, "surpresa"], [q, "riso"]], olhar: 0.7 }) + ap("pedro", lerp(-240, 90, ease(t / 1.1)), 1235, 2.05, t, { anda: t < 1.1 ? "corre" : undefined, pose: "peito", cara: [[0, "surpresa"], [q + 0.4, "riso"]], olhar: 0.7 }));
  }, { tr: "luz", musica: "gloria", som: [[0, "passos"], [0.6, "coro"]], pausa: 0.6 }),
  Q14(4, 30, "Já não falarei muito convosco,", (t, d) => {
    const u = cl(t / d), c = zum(t, d, 1.1, 1.02, 540, LARGO ? 850 : 820);
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#4a4a7a", 0.2 + 0.35 * u) + cam(c, clarao(540, 900, 520, 0.8) + G14(t, [["bartolomeu", -40, 1190, 1.7], ["menor", 1130, 1190, 1.7], ["tiago", 130, 1200, 1.8, { pose: "queixo14" }], ["mateus", 950, 1200, 1.8]].map(([n, x, y, s, o = {}]) => [n, x, y, s, { cara: "triste", ...o }])) + J(540, 1230, 2.3, t, { pose: [[0, "maos"], [0.6, "peito"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [1.2, 0.5]] }) + toalha(1090, g(260, 1080, 1, vela(t, 1 - ease((t - 0.6) / 0.3))) + g(820, 1080, 1, vela(t + 1, 1 - ease((t - 1.3) / 0.3))) + g(540, 1080, 1.1, vela(t + 2))));
  }, { tr: "funde", musica: "tenso" }),
  Q14(4, 30, "porque vem o príncipe deste mundo.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 840 : 810), u = ease(t / d);
    return jerusalem(c, t, "noite", { semTrilha: 1 }) + cam(c, vezes(12, (i) => { const x = 1500 - i * 95 - u * 320, y = 1010 + S(i * 0.7 + t) * 16; return clarao(x, y, 60, 0.8) + g(x, y + 16, 0.42, tocha(t + i)); })) + op(0.2 + 0.7 * u, vezes(9, (i) => nuvem(1500 - i * 250 - u * 260, 250 + (i % 3) * 120 + S(t + i) * 20, 2.3, 0.9, "#0c0a1c"))) + multiplica("#2a2450", 0.45 * u);
  }, { tr: "luz", som: [[0, "sombra"], [0.4, "vento"]] }),
  Q14(4, 30, "Ele não tem nada em mim.", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = zum(t, d, 1.04, 1.16, 540, LARGO ? 850 : 810);
    return campo(c, t, "noite", { semFlor: 1 }) + clarao(540, 820, 400 + 900 * u, 1) + raios(540, 820, 1300 * u + 1, t, 34, 0.45) + [-1, 1].map((l) => vezes(6, (i) => nuvem(540 + l * (330 + i * 170 + 520 * u) - 140, 430 + i * 130 + S(t * 2 + i) * 14, 2, 0.92, "#0c0a1c"))).join("") + cam(c, clarao(540, 880, 480, 0.8) + J(540, 1235, 2.4, t, { pose: "parado", cara: "feliz", fala: 1, olhar: 0 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q14(5, 31, "Mas é preciso que o mundo saiba que eu amo o Pai", (t, d) => salaPerto(t, { luz: 0.4 }) + feixe(540, -200, 540, 1400, 150, 620, 0.6) + clarao(540, 60, 1000, 0.9) + J(540, 1450, lerp(2.95, 3.15, ease(t / d)), t, { pose: [[0, "peito"], [1.3, "ora"]], fala: 1, cara: "feliz", olhar: 0, cima: [[0, 0], [1.1, 0.9]] }), { tr: "funde", musica: "sereno" }),
  Q14(5, 31, "e que faço como ele me mandou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 850 : 810), u = ease(t / d);
    return getsemani(c, t, { semArvore: 1 }) + feixe(540, -200, 540, 1300, 90, 380, 0.8) + clarao(540, 40, 800, 0.9) + sombraDaCruz(540, 980, 1.25, 0.28 * u) + cam(c, clarao(540, 900, 460, 0.8) + J(540, 1235, 2.3, t, { pose: "ceu14", cara: "feliz", fala: 1, olhar: 0, cima: 1 }));
  }, { tr: "luz" }),
  Q14(5, 31, "Levantai-vos,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, LARGO ? 850 : 810), s0 = (i) => lerp(1370, 1240, ease((t - 0.2 - i * 0.08) / 0.5));
    return cenaculo(c, t) + cam(c, clarao(540, 860, 640, 0.8) + G14(t, [["filipe", 20, s0(0) - 40, 1.8], ["tiago", 1060, s0(1) - 40, 1.8], ["mateus", -160, s0(2) - 45, 1.75], ["tome", 1230, s0(3) - 45, 1.75]]) + J(540, 1230, 2.4, t, { pose: [[0, "maos"], [0.2, "bencao"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.6, 0.5]] }) + G14(t, [["joao", 240, s0(4), 2.05, { cara: "surpresa" }], ["pedro", 840, s0(5), 2.05, { cara: "feliz" }]]) + (t < 0.75 ? toalha(lerp(1100, 1300, ease(t / 0.7)), servida(t, lerp(1100, 1300, ease(t / 0.7)))) : ""));
  }, { tr: "funde" }),
  Q14(5, 31, "vamos embora daqui.”", (t, d) => {
    const c = chaves(t, [[0, 420, LARGO ? 850 : 820, 1.1], [d, 640, LARGO ? 850 : 810, 1]]), x = lerp(700, 860, t / d);
    return jerusalem(c, t, "noite", { semTrilha: 1, lua: [860, 360, 84] }) + cam(c, `<path d="M-900 1165 Q300 1130 2100 1170 V1350 H-900Z" fill="#4f5a8a"/>` + clarao(x, 920, 460, 0.8) + ["mateus", "tome", "filipe", "andre", "tiago", "joao", "pedro"].map((n, i) => ap(n, x - 40 - 190 * (7 - i), 1225 + (i % 2) * 24, 1.8, t, { anda: "anda", cara: "triste", olhar: 0.6, pose: n === "pedro" || n === "filipe" ? "leva" : "maos", mao: n === "pedro" || n === "filipe" ? g(4, 6, 0.8, lanterna(t + i)) : "" })).join("") + J(x, 1240, 2.1, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", som: [[0, "passos"], [0.3, "vento"]], pausa: 0.8 }),
];
function ninhada14(t) {
  const pinto = (x, y, k) => g(x, y - Math.abs(S(t * 6 + k)) * 5, 1, `<circle cy="-20" r="20" fill="#ffd95a"/><circle cy="-46" r="15" fill="#ffe27a"/><path d="M12 -48 l12 5 l-12 5Z" fill="#f09a3a"/><circle cx="4" cy="-50" r="3" fill="${TINTA}"/><path d="M-6 0 v8 M6 0 v8" stroke="#f09a3a" stroke-width="4"/>`);
  return `<ellipse cy="6" rx="150" ry="16" fill="#000" opacity=".15"/>${pinto(-96, 0, 1)}${pinto(104, 0, 2)}<path d="M-120 -80 Q-176 -130 -150 -176 Q-110 -170 -96 -120Z" fill="#c98a5a"/><path d="M-126 -70 Q-120 -4 0 -2 Q120 -4 118 -80 Q112 -128 74 -128 Q30 -84 -40 -100 Q-110 -112 -126 -70Z" fill="#e8b27a"/><path d="M-96 -70 Q-60 -8 40 -30 Q10 -96 -40 -96 Q-84 -98 -96 -70Z" fill="#d1935a"/><path d="M-70 -50 q20 20 50 14 M-50 -72 q24 16 54 8" stroke="#b5773f" stroke-width="6" fill="none" stroke-linecap="round"/>${g(92, -150, 1, `<circle r="34" fill="#e8b27a"/><path d="M-16 -28 Q-18 -56 -2 -40 Q6 -62 14 -40 Q28 -50 22 -24Z" fill="#d9525c"/><path d="M30 -4 l26 8 l-26 8Z" fill="#f0a03a"/><path d="M22 16 q10 22 -6 24 q-10 -6 -4 -22Z" fill="#d9525c"/><path d="M4 -8 q7 -8 14 0" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/>`, S(t * 2) * 4)}${pinto(-34, 4, 3)}${pinto(34, 6, 4)}`;
}
