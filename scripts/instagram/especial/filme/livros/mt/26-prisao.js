// inclui: 26-pecas.js
const P14 = "14-prisao";
const fogo26 = (x, o = 0.55, r = 620) => clarao(x, 760, r, o);
const deLuta = (x, y, s, t, o = {}) => recorte(P("homem", x, y, s, t, { pose: "alto", mao: g(0, 0, 0.9, espada(1.2)), ...o }), "#10163a");
const planos = [
  M26("a", 47, "Ele ainda falava,", 0, { usa: [P14, "Jesus ainda estava falando"], tr: "funde", som: [[0.7, "passos"]] }),
  M26("a", 47, "quando chegou Judas, um dos doze,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease(t / 1);
    return noJardim(c, t, { luar: 0.35, lua: [900, 520, 60] }) + cam(c, tropa2(t, [[40, "t"], [290, "l"], [800, "r"], [1040, "tr"], [-230, ""], [1300, "p"]], 1130, 1.3, () => ({ anda: "anda", olhar: 0 })) + judas26(540, lerp(1170, 1250, u), lerp(1.9, 2.35, u), t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "abraca", olhar: [[0, 0.3], [1.2, -0.3]], cima: -0.5 }));
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  M26("a", 47, "e com ele uma grande multidão", 0, { usa: [P14, "Com ele vinha uma grande multidão"], som: [[0.1, "passos"], [0.7, "passos"], [1.3, "passos"]] }),
  M26("a", 47, "com espadas e paus:", 0, { usa: [P14, "armada de espadas e paus,"], som: [[0.3, "batida"]] }),
  M26("a", 47, "eram os servidores enviados", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.1], [d, 640, 800, 1.1]]);
    return noJardim(c, t, { luar: 0.35 }) + fogo26(300, 0.4) + cam(c, tropa2(t, [[-60, "p"], [210, "l"], [480, "tr"], [760, "e"], [1030, "l"], [1300, "r"], [-330, "t"]], 1270, 2.05, (i) => ({ anda: "anda", olhar: 0.4, cara: "serio" })));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  M26("a", 47, "pelos chefes dos sacerdotes", 0, { usa: [P14, "enviada pelos chefes dos sacerdotes,"], tr: "funde" }),
  M26("a", 47, "e pelos anciãos do povo.", 0, { usa: [P14, "pelos escribas e pelos anciãos."] }),
  M26("b", 48, "O traidor tinha-lhes dado este sinal:", (t, d) => {
    const c = zum(t, d, 1.03, 1.11);
    return noJardim(c, t, { luar: 0.4 }) + fogo26(540, 0.35) + cam(c, tropa2(t, [[720, "r"], [980, "l"], [1240, "t"], [110, ""], [-150, "t"]], 1210, 1.9, (i) => ({ dir: i < 3 ? -1 : 1, olhar: 0.7 })) + judas26(420, 1250, 2.25, t, { pose: [[0, "maos"], [0.6, "peito"]], fala: [[0, 0], [0.8, 1]], olhar: 0.6, cima: -0.2 }));
  }, { tr: "funde" }),
  M26("b", 48, "“Aquele a quem eu der um beijo, é esse.", (t, d) => jardimPerto(t, 640) + luar(0.42) + fogo26(1100, 0.45) + judas26(400, 1460, 3, t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], olhar: [[0, 0.7], [1.4, -0.3]], cima: [[0, 0], [1.5, -0.7]] }) + legionario(2, 960, 1440, 2.7, t, { dir: -1, pose: "queixo", olhar: 0.7 }), {}),
  M26("b", 48, "Prendei-o.”", (t) => {
    const u = ease((t - 0.2) / 0.6);
    return jardimPerto(t, 640) + luar(0.45) + fogo26(540, 0.6) + maozona(lerp(60, 330, u), 860, 14, 1.15, "#6f6c56", PELE[0]) + maozona(lerp(1030, 760, u), 900, 168, 1.15, "#3f4a63", PELE[2], { polegarBaixo: 1 }) + g(545, 880, 2.6, corda(t));
  }, { som: [[0.4, "sombra"]] }),
  M26("c", 50, "Jesus lhe disse: “Amigo,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return jardimPerto(t, 640) + luar(0.32) + cam(c, halo(700, 1370, 2.8, 0.95) + judas26(330, 1380, 2.45, t, { dir: 1, pose: "maos", olhar: [[0, 0.6], [1, 0.1]], cima: [[0, 0.3], [1, -0.7]] }) + J(720, 1370, 2.75, t, { dir: -1, pose: [[0, "maos"], [0.4, "ombro"]], cara: "triste", fala: [[0, 0], [0.8, 1]], olhar: 0.7, cima: -0.2 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M26("c", 50, "a que vieste?”", (t, d) => jardimPerto(t, 420) + luar(0.45) + clarao(1000, 620, 760, 0.7) + judas26(500, 1500, lerp(3.3, 3.5, ease(t / d)), t, { dir: 1, pose: "peito", olhar: [[0, 0.7], [0.8, 0]], cima: [[0, 0.3], [0.8, -0.9]], inclina: [[0.6, 0], [1.5, 7]] }), { tr: "funde", silencio: 0.9 }),
  M26("d", 51, "Nisso, um dos que estavam com Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noJardim(c, t, { luar: 0.36 }) + cam(c, halo(700, 1230, 2.3, 0.85) + ["tiago", "joao", "andre"].map((n, i) => ap(n, [-150, 80, 1250][i], 1215, 1.85, t, { dir: i < 2 ? 1 : -1, pose: ["maos", "cobre", "maos"][i], cara: "surpresa", olhar: 0.6 })).join("") + preso(700, 1235, 2.3, t, { cara: "triste", olhar: [[0, 0.5], [0.8, -0.7]] }) + tropa2(t, [[1010, "t"]], 1225, 1.95, () => ({ dir: -1, olhar: 0.7 })) + recorte(P("homem", 330, 1262, 2.15, t, { dir: 1, pose: [[0, "peito"], [0.8, "maos"]], tomba: 5 * ease(t / 1) }), "#10163a"));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "passos"]] }),
  M26("d", 51, "levou a mão à espada que trazia,", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.02, 1.12);
    return getsemani([540, 900, 1.7], t, { semArvore: 1, semLua: 1 }) + luar(0.42) + cam(c, clarao(600, 860, 620, 0.55) + g(700, 1080, 3, `<path d="M-15 -34 H15 L9 120 L0 138 L-9 120Z" fill="#5a3a24"/><path d="M-15 -34 H15 L14 -14 H-14Z M-11 74 H11 L10 92 H-10Z" fill="${OURO}"/><path d="M-30 -44 H30" stroke="#b5822a" stroke-width="13" stroke-linecap="round"/><path d="M0 -44 V-90" stroke="#4a2f1c" stroke-width="15" stroke-linecap="round"/><circle cy="-94" r="11" fill="#b5822a"/>`, 24) + maozona(lerp(120, 585, u), lerp(1000, 880, u), -6, 1.2, "#3b4270", PELE[1]));
  }, { som: [[0.5, "batida"]] }),
  M26("d", 51, "desembainhou-a", 0, { usa: [P14, "Um dos que estavam ali tirou a espada,"], som: [[0.6, "batida"]] }),
  M26("d", 51, "e, ferindo um servo do sumo sacerdote,", 0, { usa: [P14, "feriu um servo do sumo sacerdote"], som: [[0.1, "vento"], [0.4, "batida"]] }),
  M26("d", 51, "cortou-lhe uma orelha.", 0, { usa: [P14, "e lhe cortou uma orelha."], som: [[0.45, "batida"]] }),
  M26("e", 52, "Então Jesus lhe disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.11), b = ease((t - 0.9) / 0.7);
    return noJardim(c, t, { luar: 0.34 }) + cam(c, halo(640, 1250, 2.5, 0.95) + deLuta(230, 1250, 2.1, t, { dir: -1, pose: [[0, "alto"], [1, "leva"]], inclina: 6 * b }) + tropa2(t, [[1040, "t"], [1290, "e"]], 1220, 1.9, () => ({ dir: -1, cara: "surpresa", olhar: 0.7 })) + J(640, 1262, 2.45, t, { dir: -1, pose: [[0, "maos"], [0.3, "guarda26"]], cara: "sereno", fala: [[0, 0], [0.5, 1]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M26("e", 52, "“Guarda a tua espada no seu lugar,", 0, { usa: ["quinta-prisao", "“Mete a tua espada na bainha."] }),
  M26("e", 52, "porque todos os que tomarem a espada", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return ret("#3a2a40") + clarao(540, 760, 900, 0.5) + cam(c, vezes(7, (i) => { const u = ease((t - i * 0.12) / 0.6), x = -240 + i * 260; return g(x, lerp(1500, 1010 + (i % 2) * 40, u), 2.3, espada(1.25), (i % 2 ? 14 : -14) + S(t * 3 + i) * 2); }) + vezes(7, (i) => { const u = ease((t - i * 0.12) / 0.6), x = -240 + i * 260; return g(x, lerp(1560, 1070 + (i % 2) * 40, u), 1, `<path d="M0 0 L${(i % 2 ? -1 : 1) * 60} 760" stroke="#241a30" stroke-width="92" stroke-linecap="round"/><circle r="52" fill="#241a30"/>`); }));
  }, { tr: "funde", som: [[0.2, "batida"], [0.6, "batida"]] }),
  M26("e", 52, "morrerão pela espada.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 900), u = sai((t - 0.7) / 1.2);
    return cam(c, ceu("tarde"), 0.1) + clarao(540, 780, 900, 0.8) + cam(c, `<path d="M-900 1060 Q400 990 2000 1070 V2500 H-900Z" fill="#7a5a4a"/>` + vezes(6, (i) => g(-300 + i * 340, 1070 + (i % 2) * 60, 0.8, pedra(1))) + g(330, 1120, 2.5, espada(1.2), 78) + g(690, 1140, 2.2, `<path d="M-9 0 L-9 -76 L-2 -92 L4 -78 L9 -84 V0Z" fill="#97a1b0"/>`, 100) + g(560, 1130, 2 * u, `<path d="M0 0 Q-6 -50 0 -100" stroke="#5f8f4a" stroke-width="9" fill="none"/><path d="M0 -30 q30 -22 42 4 q-26 14 -42 -4Z" fill="#7fae5f"/>${vezes(5, (i) => `<ellipse cy="-124" rx="13" ry="22" fill="#fff" transform="rotate(${i * 72} 0 -104)"/>`)}<circle cy="-104" r="12" fill="${OURO}"/>`)) + poeira(t, 14);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M26("f", 53, "Ou pensas que eu não posso rogar a meu Pai,", (t, d) => jardimPerto(t, 640) + luar(0.25) + feixe(540, -200, 540, 1400, 130, 620, 0.65 * ease(t / 0.8)) + clarao(540, 260, 700, 0.75 * ease(t / 0.8)) + clarao(540, 780, 760, 0.7) + J(540, 1470, lerp(3.05, 3.2, ease(t / d)), t, { pose: [[0, "peito"], [0.5, "ora"]], cara: "sereno", fala: 1, olhar: 0.2, cima: [[0, 0.1], [0.5, 0.9]] }), { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  M26("f", 53, "e que ele não poria aqui agora mesmo", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.03], u = ease((t - 0.2) / 1.3);
    return noJardim(c, t, { semLua: 1 }) + op(u, clarao(540, 260, 1200, 1) + raios(540, 200, 1700, t, 34, 0.5)) + op(u, [-1, 1].map((l) => vezes(4, (i) => nuvem(540 + l * (180 + 330 * u + i * 170) - 90, 330 + i * 70, 1.6, 0.8, "#fff3d0"))).join("")) + cam(c, halo(540, 1230, 1.9, 0.9) + J(540, 1230, 1.9, t, { pose: "peito", cara: "sereno", cima: 0.9 }) + tropa2(t, [[130, ""], [950, "r"], [-130, "t"], [1220, "t"]], 1200, 1.55, (i) => ({ dir: i % 2 ? -1 : 1, cara: "surpresa", olhar: 0.6 })));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  M26("f", 53, "à minha disposição", (t, d) => ret("#e9c77a") + clarao(540, 480, 1300, 1) + raios(540, 300, 1700, t, 36, 0.55) + legioes26(t + 3, 1.4, 250) + op(0.5, clarao(540, 900, 700, 1)) + J(540, 1440, lerp(2.7, 2.85, ease(t / d)), t, { pose: "peito", cara: "sereno", fala: 1, olhar: 0, cima: 0.1 }), { tr: "luz" }),
  M26("f", 53, "mais de doze legiões de anjos?", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return ret("#f0d391") + clarao(540, 300, 1500, 1) + raios(540, 240, 1900, t, 40, 0.6) + cam(c, legioes26(t, t / 0.9, 190) + [[170, 1130, 1], [910, 1130, -1], [540, 1180, 1], [-200, 1170, 1], [1280, 1170, -1]].map(([x, y, l], i) => P("anjo", x, y + S(t * 1.5 + i) * 9, 1.75, t, { dir: l, voa: 1, pose: i % 2 ? "ora" : "peito", cara: "feliz", olhar: 0.3, cima: 0.2, k: i * 1.7 + 1 })).join("")) + nuvens(t, 1230, 9);
  }, { tr: "luz", som: [[0.2, "coro"]], silencio: 0.8 }),
  M26("g", 54, "Como, então, se cumpririam as Escrituras,", (t, d) => escritura(t, d, "e26", `<rect x="-250" y="-200" width="500" height="400" fill="#4a3f74"/><circle cy="-30" r="230" fill="url(#clarao)"/><path d="M-250 120 Q0 40 250 120 V200 H-250Z" fill="#6f5a7a"/>${g(0, 100, 0.72, cruz())}`), { tr: "funde", musica: "noite", som: [[0.3, "papel"]] }),
  M26("g", 54, "que dizem que assim deve acontecer?”", 0, { usa: ["14-ceia", "O Filho do Homem vai partir,"], tr: "funde", som: [[0.4, "vento"]] }),
  M26("h", 55, "Naquela hora, Jesus disse à multidão:", 0, { usa: [P14, "Jesus lhes disse:"], tr: "funde" }),
  M26("h", 55, "“Viestes armados de espadas e paus", 0, { usa: [P14, "“Viestes prender-me com espadas e paus,"] }),
  M26("h", 55, "para me prender, como se eu fosse um ladrão.", 0, { usa: [P14, "como se eu fosse um ladrão?"] }),
  M26("i", 55, "Todos os dias eu estava sentado entre vós,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return templo(c, t) + cam(c, clarao(540, 820, 600, 0.75) + multidao(t, [70, 1010, -130, 1210], 1200, 1.7, ["idosa", "homem", "mulher", "homem2"], (i) => ({ dir: i % 2 ? -1 : 1, cara: "feliz", olhar: 0.7, pose: i % 2 ? "maos" : "peito" })) + `<path d="M330 1220 V1090 Q330 1064 356 1064 H724 Q750 1064 750 1090 V1220Z" fill="#cdb48a"/><rect x="306" y="1054" width="468" height="34" rx="14" fill="#e6d2a8"/>` + J(540, 1225, 2.3, t, { ajoelha: 1, pose: [[0, "maos"], [0.4, "acolhe"]], cara: "riso", fala: 1, olhar: S(t * 2) * 0.7 }) + multidao(t, [270, 800], 1290, 1.6, ["menino2", "menina"], (i) => ({ ajoelha: 1, dir: i ? -1 : 1, cara: "riso", olhar: 0.7, cima: 0.5, pose: "maos" })));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  M26("i", 55, "ensinando no templo,", 0, { usa: [P14, "ensinando no Templo,"], tr: "funde" }),
  M26("i", 55, "e não me prendestes.", 0, { usa: [P14, "e não me prendestes."], tr: "funde" }),
  M26("j", 56, "Mas tudo isto aconteceu para que se cumprissem", 0, { usa: [P14, "Mas isto acontece para que"], tr: "luz" }),
  M26("j", 56, "as Escrituras dos profetas.”", 0, { usa: [P14, "se cumpram as Escrituras.”"], tr: "luz", som: [[0.3, "coro"]] }),
];
