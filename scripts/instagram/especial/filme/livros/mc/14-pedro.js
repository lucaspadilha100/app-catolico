// inclui: 14-pecas.js
const brasa = (t, x = 540, y = 1000, o = 0.6, r = 760) => clarao(x, y, r, o + 0.05 * S(t * 11));
const gente = (t, o = {}) => guarda(0, 1030, 1200, 1.85, t, { dir: -1, pose: "maos", olhar: 0.7, ...o }) + guarda(4, 860, 1180, 1.75, t, { dir: -1, pose: "maos", olhar: 0.7, ...o });
const muro = (c, t, ceuN, o = {}) => cam(c, ceu(ceuN), 0.08) + op(o.claro ?? 0, cam(c, ceu("ouro"), 0.08)) + op(o.estrelas ?? 1, estrelas(t, 80, 900)) + (o.lua ? cam(c, lua(...o.lua), 0.12) : "") + cam(c, vezes(8, (i) => g(-520 + i * 290, 1010, 0.8, casa(220, 300 + (i % 3) * 70, "#3f4474", { luz: i % 4 === 1 ? 0.5 : 0 }))), 0.5) + cam(c, `<rect x="-900" y="1000" width="2900" height="1400" fill="#4c4f7c"/><rect x="-900" y="976" width="2900" height="40" fill="#6d70a2"/>${vezes(18, (i) => `<rect x="${-860 + (i % 9) * 320 + (i > 8 ? 150 : 0)}" y="${i > 8 ? 1190 : 1070}" width="190" height="64" rx="10" fill="#000" opacity=".09"/>`)}`);
const portico = (c, t, o = {}) => cam(c, ceu(o.ceu ?? "noite"), 0.08) + cam(c, estrelas(t, 70, 700), 0.1) + cam(c, lua(...(o.lua ?? [540, 640, 76])), 0.12) + cam(c, `<path d="M-900 -300 H2000 V1130 H800 V720 Q540 420 280 720 V1130 H-900Z" fill="#4c4f7c"/><path d="M280 1130 V720 Q540 420 800 720 V1130" fill="none" stroke="#6d70a2" stroke-width="34"/>${vezes(16, (i) => { const x = -840 + (i % 8) * 390, y = 300 + Math.floor(i / 8) * 330; return x > 130 && x < 830 ? "" : `<rect x="${x}" y="${y}" width="210" height="80" rx="12" fill="#000" opacity=".08"/>`; })}<path d="M-900 1120 H2100 V2400 H-900Z" fill="#474b75"/><path d="M280 1120 H800 L980 2300 H100Z" fill="#59608f" opacity=".6"/>`) + (o.semTocha ? "" : cam(c, [100, 980].map((x, i) => g(x, 800, 1.2, tocha(t + i))).join("")));

const planos = [
  V(1, 66, "Enquanto Pedro estava embaixo, no pátio,", (t, d) => {
    const c = chaves(t, [[0, 540, 620, 1], [d, 500, 800, 1.1]]);
    return patio(c, t, { topo: 420, lua: [840, 260, 60] }) + cam(c, `<path d="M640 700 V610 Q700 550 760 610 V700Z" fill="#ffd27a"/>` + clarao(700, 640, 180, 0.7) + guarda(4, 860, 1190, 1.75, t, { dir: -1, ajoelha: 1, pose: "maos", olhar: 0.7 }) + guarda(1, 1050, 1210, 1.8, t, { dir: -1, ajoelha: 1, pose: "maos", olhar: 0.7 }) + ap("pedro", 320, 1200, 2, t, { ajoelha: 1, pose: "abraca", cara: "triste", olhar: [[0, 0.8], [1.2, 0.5]], cima: [[0, 0.8], [1.2, -0.3]] }) + g(590, 1100, 0.9, fogueira(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(1, 66, "chegou uma das criadas do sumo sacerdote.", (t, d) => {
    const u = ease(t / (d * 0.75)), c = zum(t, d, 1.02, 1.1);
    return patio(c, t) + cam(c, brasa(t, 300, 1050, 0.5, 520) + g(230, 1100, 0.9, fogueira(t)) + criada(lerp(1120, 640, u), 1230, 2.1, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: "lampada", cara: "feliz", olhar: 0.6, mao: g(0, -12, 0.75, lamparina(t)) }) + guarda(1, -60, 1200, 1.85, t, { pose: "maos", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
  V(2, 67, "Quando viu Pedro, que se aquecia,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patio(c, t) + cam(c, ap("pedro", 280, 1200, 2.1, t, { ajoelha: 1, pose: "estende", cara: "triste", olhar: 0.5, cima: -0.4 }) + g(575, 1100, 0.9, fogueira(t)) + criada(880, 1225, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.8 }));
  }),
  V(2, 67, "olhou bem para ele e disse:", (t, d) => patio([540, 740, 1.3], t) + brasa(t, 200, 1100, 0.6) + criada(540, 1450, lerp(2.9, 3.1, ease(t / d)), t, { dir: -1, pose: [[0, "queixo"], [1.1, "maos"]], cara: "surpresa", fala: [[0, 0], [1.2, 1]], olhar: 0.7, cima: 0.1, tomba: 3 })),
  V(2, 67, "“Tu também estavas com Jesus Nazareno.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return patio([540, 740, 1.2], t) + cam(c, brasa(t, 560, 1150, 0.6) + ap("pedro", 270, 1330, 2.5, t, { pose: [[0, "maos"], [0.7, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [1.2, -0.6]] }) + criada(820, 1320, 2.4, t, { dir: -1, pose: "acolhe", fala: 1, cara: "feliz", olhar: 0.7 }) + g(545, 1105, 0.62, fogueira(t)));
  }),
  V(3, 68, "Mas ele negou, dizendo:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return patio(c, t) + cam(c, brasa(t, 600, 1100, 0.5) + gente(t, { cara: "firme" }) + criada(690, 1240, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 280, 1250, 2.2, t, { pose: [[0, "peito"], [0.4, "nega"]], fala: [[0, 0], [0.6, 1]], cara: "triste", olhar: [[0, 0.6], [0.7, -0.6]] }));
  }, { tr: "funde" }),
  V(3, 68, "“Nem o conheço, nem sei o que dizes.”", (t, d) => patio([540, 740, 1.35], t) + brasa(t, 900, 1100, 0.55) + ap("pedro", 540, 1480, lerp(3.1, 3.25, ease(t / d)), t, { pose: [[0, "nega"], [1.5, "abraca"]], fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, 0.5], [0.8, -0.6], [1.6, 0]], cima: [[0, 0], [1.6, -0.6]] })),
  V(4, 68, "E saiu para a entrada do pátio.", (t, d) => {
    const u = t / d, c = zum(t, d, 1, 1.05);
    return portico(c, t) + cam(c, ap("pedro", lerp(140, 520, u), lerp(1260, 1210, u), lerp(2.1, 1.85, u), t, { anda: "anda", pose: "abraca", cara: "triste", olhar: [[0, -0.6], [1, 0.4]], cima: -0.4 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  V(5, 68, "Nesse momento, o galo cantou.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 800), k = t > 0.6 ? 1 : 0;
    return muro(c, t, "noite", { lua: [820, 400, 100] }) + cam(c, g(480, 976, 2.7, galo(t, 0, k), k ? -7 * S(cl((t - 0.6) / 1.6) * PI) : 0) + (k ? ondas(690, 700, t - 0.6, 4, 1) : ""));
  }, { tr: "luz", som: [[0.6, "vento"], [0.9, "coro"]] }),
  V(6, 69, "A criada o viu outra vez", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return portico(c, t, { lua: [760, 540, 60] }) + cam(c, ap("pedro", 330, 1240, 2.1, t, { pose: "abraca", cara: [[0, "triste"], [1, "surpresa"]], olhar: [[0, -0.6], [1, 0.7]] }) + criada(lerp(1100, 800, ease(t / 0.9)), 1235, 2.05, t, { dir: -1, anda: t < 0.9 ? "anda" : 0, pose: "lampada", cara: "surpresa", olhar: 0.7, mao: g(0, -12, 0.75, lamparina(t)) }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  V(6, 69, "e começou a dizer aos que estavam ali:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return portico([540, 740, 1.1], t, { semTocha: 1 }) + cam(c, brasa(t, 540, 1100, 0.4) + guarda(0, 90, 1240, 2, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + guarda(1, 300, 1255, 2.05, t, { pose: "queixo", cara: "firme", olhar: 0.7 }) + P("homem2", 1000, 1240, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + criada(640, 1250, 2.2, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, -0.7], [1, 0.7]] }));
  }),
  V(6, 69, "“Este é um deles.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return portico([540, 740, 1.15], t, { semTocha: 1 }) + cam(c, clarao(260, 900, 460, 0.4) + ap("pedro", 220, 1310, 2.35, t, { pose: "abraca", cara: "surpresa", olhar: [[0, 0.7], [0.8, 0]], cima: [[0, 0], [0.8, -0.6]] }) + criada(870, 1310, 2.35, t, { dir: -1, pose: "estende", fala: 1, cara: "feliz", olhar: 0.7 }));
  }),
  V(7, 70, "Mas ele negou de novo.", (t, d) => portico([540, 740, 1.3], t, { semTocha: 1, lua: [860, 420, 80] }) + clarao(540, 820, 560, 0.35) + ap("pedro", 540, 1480, lerp(3, 3.15, ease(t / d)), t, { pose: "nega", fala: 1, cara: "triste", olhar: S(t * 4) * 0.6, inclina: S(t * 7) * 4 }), { som: [[0.3, "sombra"]] }),
  V(8, 70, "Pouco depois, os que estavam ali", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return patio(c, t, { lua: [240, 330, 60] }) + cam(c, brasa(t, 540, 1100, 0.45) + ap("pedro", 540, 1220, 2.05, t, { pose: "abraca", cara: "triste", olhar: S(t * 2.4) * 0.7 }) + [[0, 130, 1], [1, 950, -1]].map(([k, x, l], i) => { const u = ease((t - 0.2 * i) / 1.2); return guarda(k, lerp(x - l * 260, x, u), 1240, 2, t, { dir: l, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", cara: "firme", olhar: 0.7 }); }).join("") + P("homem2", lerp(1330, 1150, ease(t / 1.2)), 1220, 1.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(8, 70, "disseram outra vez a Pedro:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return patio([540, 740, 1.15], t) + cam(c, brasa(t, 540, 1150, 0.45) + ap("pedro", 260, 1300, 2.35, t, { pose: "abraca", cara: "triste", olhar: 0.7, cima: 0.1 }) + guarda(3, 1070, 1280, 2.15, t, { dir: -1, pose: "maos", cara: "firme", olhar: 0.7 }) + guarda(0, 780, 1310, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.4, "acolhe"]], fala: [[0, 0], [0.5, 1]], cara: "firme", olhar: 0.7 }));
  }),
  V(8, 70, "“Na verdade, tu és um deles,", (t, d) => patio([540, 740, 1.35], t) + brasa(t, 200, 1100, 0.5) + guarda(0, 560, 1470, lerp(2.9, 3.05, ease(t / d)), t, { dir: -1, pose: "oferece", fala: 1, cara: "firme", olhar: 0.7 }), {}),
  V(8, 70, "pois também és galileu.”", (t, d) => {
    const n = pop(t, 0.2, 0.4);
    return patio([540, 740, 1.2], t) + brasa(t, 540, 1100, 0.4) + ap("pedro", 330, 1370, 2.4, t, { pose: "peito", cara: "surpresa", olhar: 0.6, cima: 0.4 }) + guarda(1, 860, 1370, 2.35, t, { dir: -1, pose: "maos", fala: 1, cara: "firme", olhar: 0.7 }) + sonho(480, 425, 0.84 * n, "s14p", `<rect x="-300" y="-220" width="600" height="250" fill="#bfe6f5"/><path d="M-300 30 Q-120 -80 60 -10 Q180 -70 300 20 V60 H-300Z" fill="#9cc47a"/><rect x="-300" y="30" width="600" height="200" fill="#4a9cc4"/>${vezes(6, (i) => `<path d="M${n1(-280 + i * 100 + S(t * 2 + i) * 8)} ${70 + (i % 3) * 40} q24 -8 48 0" stroke="#fff" stroke-opacity=".6" stroke-width="6" fill="none" stroke-linecap="round"/>`)}${g(20 + S(t) * 12, 110, 0.42, barco(t))}`);
  }),
  V(9, 71, "Ele começou então a rogar pragas contra si mesmo", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return patio(c, t) + multiplica("#5a5490", 0.25) + cam(c, brasa(t, 540, 1050, 0.4) + guarda(0, 110, 1220, 1.9, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + guarda(4, 980, 1220, 1.9, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 540, 1250, 2.35, t, { pose: [[0, "nega"], [1, "peito"], [1.9, "nega"]], fala: 1, cara: "triste", olhar: S(t * 4) * 0.7 }));
  }, { tr: "funde" }),
  V(9, 71, "e a jurar: “Não conheço esse homem de quem falais.”", (t, d) => patio([540, 740, 1.4], t) + multiplica("#5a5490", 0.35) + clarao(540, 800, 620, 0.45) + ap("pedro", 540, 1500, lerp(3.4, 3.6, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.5, 0]], cara: "triste", olhar: [[0, 0.6], [1.2, -0.5], [2, 0]], cima: [[0, 0], [2, -0.7]] }), { som: [[1.2, "sombra"]] }),
  V(10, 72, "No mesmo instante o galo cantou pela segunda vez.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 800), k = t > 0.5 ? 1 : 0;
    return muro(c, t, "madrugada", { estrelas: 0.5, claro: 0.25 * t / d }) + cam(c, clarao(800, 900, 620, 0.7), 0.5) + cam(c, g(460, 976, 2.9, galo(t, 1, k), k ? -8 * S(cl((t - 0.5) / 2) * PI) : 0) + (k ? ondas(690, 680, t - 0.5, 5, 1) : ""));
  }, { tr: "luz", som: [[0.5, "vento"], [0.9, "coro"]] }),
  V(11, 72, "Pedro se lembrou da palavra", (t, d) => patio([540, 740, 1.35], t, { ceu: "madrugada" }) + clarao(800, 520, 700 * ease(t / 1.2), 0.75) + ap("pedro", 500, 1470, lerp(3.1, 3.25, ease(t / d)), t, { pose: [[0, "maos"], [0.6, "peito"]], cara: [[0, "surpresa"], [1.1, "triste"]], olhar: [[0, 0], [0.5, 0.6]], cima: [[0, 0], [0.5, 0.8]] }), { musica: "sereno" }),
  V(11, 72, "que Jesus lhe tinha dito:", (t, d) => ret("#20264f") + clarao(540, 740, 1100, 0.9) + raios(540, 740, 1300, t, 26, 0.25) + jardimLembrado(t) + J(540, 1450, 3, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: 0.2 }) + nuvens(t, 1230, 9, "#8d8fc4"), { tr: "luz" }),
  V(11, 72, "“Antes que o galo cante duas vezes,", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return ret("#20264f") + clarao(540, 740, 1100, 0.85) + jardimLembrado(t) + cam(c, halo(720, 1330, 2.6, 0.9) + ap("pedro", 280, 1340, 2.35, t, { pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + J(740, 1330, 2.6, t, { dir: -1, pose: "maos", fala: 1, cara: "feliz", olhar: 0.7 })) + nuvens(t, 1250, 9, "#8d8fc4");
  }, { tr: "funde" }),
  V(11, 72, "tu me negarás três vezes.”", (t, d) => patio([540, 740, 1.4], t, { ceu: "madrugada" }) + clarao(760, 480, 680, 0.6) + ap("pedro", 540, 1490, lerp(3.4, 3.55, ease(t / d)), t, { pose: [[0, "peito"], [0.8, "cobre"]], cara: "triste", lagrima: 1, olhar: [[0, 0.5], [0.9, 0]], cima: [[0, 0.6], [0.9, -0.6]] }), { tr: "funde", som: [[0.8, "vento"]] }),
  V(12, 72, "E começou a chorar.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 800, u), lerp(1.14, 1.04, u)];
    return muro(c, t, "madrugada", { estrelas: 0.5 * (1 - u), claro: 0.55 * u }) + clarao(860, 640, 900 * (0.5 + 0.5 * u), 0.9) + raios(860, 640, 1300 * u, t, 24, 0.3) + cam(c, `<path d="M-900 1130 H2100 V2400 H-900Z" fill="#59608f"/>` + clarao(480, 1000, 460, 0.55 + 0.3 * u) + feixe(860, 520, 470, 1240, 60, 330, 0.4 * u) + ap("pedro", 470, 1230, 2.25, t, { ajoelha: 1, pose: "tapaChoro", cara: "triste", lagrima: 1, olhar: 0.2, inclina: 6 + S(t * 5) * 1.5, cima: [[0, -0.8], [d * 0.6, 0.5]] }) + vezes(4, (i) => { const v = (t * 0.7 + i / 4) % 1; return `<path d="M0 -14 Q11 4 0 10 Q-11 4 0 -14Z" fill="#8fd3f5" opacity="${(0.9 * (1 - v)).toFixed(2)}" transform="translate(${n1(470 + (i % 2 ? 78 : -34))} ${n1(860 + 190 * v)}) scale(1.5)"/>`; }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
];
POSES.tapaChoro = (t) => ({ d: [30, -128 + S(t * 5) * 2], e: [-30, -128 + S(t * 5) * 2], frente: 1 });
const jardimLembrado = (t) => op(0.45, getsemani([540, 740, 1.3], t, { semArvore: 1 }));
