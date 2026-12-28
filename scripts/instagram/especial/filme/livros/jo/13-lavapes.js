// inclui: ../ss/quinta-lavapes.js
// João 13,1-20: o lava-pés, o que Jesus fez e o exemplo que deixou
const outra = (d0, o = {}) => (t, d) => { const [a, b] = Array.isArray(o.z) ? o.z : [o.z ?? 1.15, (o.z ?? 1.15) + 0.06], z = lerp(a, b, ease(t / d)), [x, y] = o.em ?? [540, 820], [X, Y] = o.vai ?? [540, y], l = o.igual ? 1 : -1, t0 = o.t0 ?? 0; return `<g transform="translate(${X} ${Y}) scale(${n1(l * z * 1000) / 1000} ${n1(z * 1000) / 1000}) translate(${-x} ${-y})">${d0(t + t0, d + t0)}</g>`; };
const ve = (i, o) => outra(planosBase[i].d, o);
const Q13 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 13,${v}`, t, d, ...o });
const turma = (t, l, o = {}) => l.map(([n, x, y, s, q], i) => { const p = { dir: x < 540 ? 1 : -1, olhar: 0.7, cara: "feliz", pose: i % 2 ? "peito" : "maos", k: i * 1.7 + 1, ...o, ...(q ?? {}) }; return DOZE[n] ? ap(n, x, y, s, t, p) : P(n, x, y, s, t, p); }).join("");
const nuvensO = (t, y, n = 9) => vezes(n, (i) => nuvem(-640 + i * 290 + S(t * 0.6 + i) * 20, y + (i % 2) * 46, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8"));
const escuro = (x, y, r, o = 0.85, cor = "#0b0a22") => `<radialGradient id="esc13" gradientUnits="userSpaceOnUse" cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(1, r))}"><stop offset=".25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${o}"/></radialGradient><rect x="-1500" y="-1500" width="4080" height="4920" fill="url(#esc13)"/>`;
const BRANCO = { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" };
// qualquer pessoa sentada, com os pés na bacia ou não
const sentadoP = (n, x, y, s, t, o = {}) => {
  const T = { ...TIPOS[n], ...(o.roupa ?? {}) }, pele = PELE[T.pele ?? 1], e = o.dir ?? 1;
  const pernas = [-1, 1].map((l) => g(l * 24, -2 + S(t * 1.6 + l) * 0.8, 1, pe(pele, l))).join("");
  return g(x, y, s, `<ellipse cy="4" rx="92" ry="13" fill="#000" opacity=".2"/><path d="M-70 -46 V2 M70 -46 V2" stroke="#4a2c20" stroke-width="15" stroke-linecap="round"/><rect x="-96" y="-62" width="192" height="20" rx="8" fill="#7d4f2a"/>`)
    + g(x, y, s, o.bacia ? g(0, 30, 0.78, baciaAtras(t)) + pernas + `<ellipse cy="-14" rx="72" ry="9" fill="#a9dcf0" opacity=".5"/>` : pernas)
    + P(n, x, y - 126 * s, s, t, { pose: "colo", ...o, ajoelha: 1 })
    + g(x, y, [s * e, s], `<path d="M-60 -112 Q-86 -84 -78 -42 Q-40 -24 0 -30 Q40 -24 78 -42 Q86 -84 60 -112 Q0 -92 -60 -112Z" fill="${T.tunica}"/><path d="M-60 -112 Q-86 -84 -78 -42 Q-52 -30 -22 -30 Q-14 -70 -20 -102 Q-40 -104 -60 -112Z" fill="${T.manto ?? T.tunica}"/>`)
    + (o.bacia ? g(x, y + 30 * s, 0.78 * s, baciaFrente) : "");
};
const deJoelhosP = (n, x, y, s, t, o = {}) => { const T = { ...TIPOS[n], ...(o.roupa ?? {}) }; return joelho(x, y, s, o.dir ?? 1, T.tunica, PELE[T.pele ?? 1], P(n, 0, 0, 1, t, { pose: "lavaPe", ...o, ajoelha: 1 })); };
const casaPobre = (c, t, o = {}) => casaDentro(c, t, o);
const planos = [
  Q13(1, 1, "Antes da festa da Páscoa,", (t, d) => {
    const c = [lerp(500, 580, ease(t / d)), 800, 1.06];
    return jerusalem(c, t, "noite", { luz: 0.8 }) + cam(c, P("homem", 200, 1250, 2.1, t, { pose: "carrega", cara: "feliz", olhar: 0.6, mao: "" }) + g(230, 1110, 0.95, ovelha(t)) + P("menino", 420, 1275, 2.1, t, { pose: "ora", cara: "riso", olhar: -0.5, cima: 0.2 }) + P("mulher", 60 - 90, 1245, 2, t, { pose: "peito", cara: "feliz", olhar: 0.6 }) + g(900, 1255, 1.5, vira(ovelha(t, 2))) + g(1110, 1240, 1.3, ovelha(t, 3)));
  }, { tr: "luz", musica: "noite", som: [[0.3, "vento"]] }),
  Q13(1, 1, "sabendo Jesus que tinha chegado a sua hora", ve(1, { z: [0.96, 1.04], em: [540, 900] }), {}),
  Q13(1, 1, "de passar deste mundo para o Pai,", ve(2, { z: [1.18, 1.04], em: [540, 860] }), { tr: "luz", som: [[0.2, "coro"]] }),
  Q13(1, 1, "ele, que tinha amado os seus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praia(c, t, "tarde") + multiplica("#8a6a9a", 0.25) + cam(c, g(250, 1240, 1.1, fogueira(t)) + turma(t, [["pedro", -150, 1230, 1.95, { cara: "riso" }], ["joao", 70, 1245, 2, { cara: "riso" }], ["andre", 960, 1245, 2, { cara: "riso" }], ["filipe", 1160, 1230, 1.95, { cara: "riso" }]]) + clarao(540, 880, 460, 0.6) + J(560, 1210, 2.2, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "agua"]] }),
  Q13(1, 1, "que estavam no mundo,", ve(4, { z: [1.12, 1.02], em: [540, 860] }), { tr: "funde", som: [[0.4, "passaros"]] }),
  Q13(1, 1, "amou-os até o fim.", (t, d) => {
    const u = ease(t / d);
    return salaPerto(t, { luz: 0.35 }) + clarao(540, 760, 1000, 0.85) + sombraDaCruz(720, 900, 1.9, 0.4 * ease((t - 0.2) / 1)) + J(470, 1450, lerp(3, 3.2, u), t, { pose: [[0, "maos"], [0.4, "peito"]], cara: "feliz", olhar: [[0, 0.5], [1, 0]] });
  }, { tr: "luz", som: [[0.3, "coro"]] }),

  Q13(2, 2, "Terminada a ceia,", ve(6, { z: [1.1, 1.02], em: [540, 900] }), { tr: "funde", musica: "tenso" }),
  Q13(2, 2, "quando o diabo já tinha posto", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 880), u = ease(t / d);
    return cenaculo(c, t, { semLampada: 1, luz: 0.2 }) + multiplica("#3a3560", 0.3 + 0.3 * u) + cam(c, toalha(1050, [[60, () => copo()], [220, () => prato(0.9)], [700, () => meio(1, 0.6)], [880, () => copo()], [1080, () => chato()], [-120, () => chato()]].map(([x, f]) => g(x, 1046, 1, f())).join("")) + clarao(450, 960, 360 * (1 - 0.5 * u), 0.9) + g(450, 1030, 1.7, vela(t, 1, 1))) + `<g transform="translate(${n1(lerp(900, 120, u))} 0)">${vezes(9, (i) => `<ellipse cx="${n1(700 + (i % 3) * 260 + S(t * 1.4 + i) * 20)}" cy="${n1(520 + i * 80)}" rx="420" ry="230" fill="url(#treva)" opacity=".6"/>`)}</g>`;
  }, { tr: "funde", som: [[0.4, "sombra"], [0.6, "vento"]] }),
  Q13(2, 2, "no coração de Judas,", ve(7, { z: [1, 1.06], em: [540, 860], t0: 0.9 }), {}),
  Q13(2, 2, "filho de Simão Iscariotes,", ve(8, { z: [1.14, 1.04] }), {}),
  Q13(2, 2, "a decisão de entregá-lo,", ve(9, { z: [1.02, 1.1] }), { som: [[0.4, "sombra"]] }),

  Q13(3, 3, "sabendo Jesus que o Pai", ve(10, { z: [0.94, 1] }), { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q13(3, 3, "tinha posto todas as coisas em suas mãos,", ve(11, { z: [1.08, 0.98] }), { tr: "luz" }),
  Q13(3, 3, "e que ele tinha saído de Deus", ve(12, { z: [1.16, 1.04], em: [540, 880] }), { tr: "luz", som: [[0.2, "coro"]] }),
  Q13(3, 3, "e voltava para Deus,", ve(13, { z: [1.04, 1.14], em: [540, 760] }), { tr: "luz" }),

  Q13(4, 4, "levantou-se da ceia,", ve(14, { z: [1.14, 1.04], em: [540, 860] }), { tr: "funde", musica: "sereno", som: [[0.2, "passos"]] }),
  Q13(4, 4, "tirou as suas vestes,", ve(15, { z: [1.02, 1.1], em: [540, 860] }), { som: [[0.4, "vento"]] }),
  Q13(4, 4, "pegou uma toalha", (t, d) => {
    const u = ease(t / 0.7), c = zum(t, d, 1.02, 1.1);
    return lavandoPes(t, c, { luz: 0.8 }) + cam(c, banquinho(540, 1230, 3) + pano(540, lerp(1030, 860, u), 1.9, t, S(t * 3) * 3) + maozona(230, lerp(1040, 870, u), 4, 1.25, SERVO.tunica, PELE[0]) + maozona(850, lerp(1040, 870, u), 176, 1.25, SERVO.tunica, PELE[0], { polegarBaixo: 1 }));
  }, { tr: "funde" }),
  Q13(4, 4, "e a amarrou na cintura.", ve(16, { z: [1, 1.08], em: [540, 860], t0: 0.9 }), {}),
  Q13(5, 5, "Depois derramou água numa bacia", ve(17, { z: [1.02, 1.1], em: [540, 860] }), { tr: "funde", som: [[0.3, "agua"], [1.2, "agua"]] }),
  Q13(5, 5, "e começou a lavar os pés dos discípulos", ve(18, { z: [1.12, 1.02], em: [540, 900] }), { som: [[0.2, "agua"], [1.3, "agua"]] }),
  Q13(5, 5, "e a enxugá-los com a toalha que tinha na cintura.", ve(19, { z: [0.96, 1.02], em: [540, 860] }), {}),

  Q13(6, 6, "Chegou então a Simão Pedro.", ve(21, { z: [1.02, 1.12], em: [540, 900] }), { tr: "funde", musica: "caminho", som: [[0.3, "passos"]] }),
  Q13(6, 6, "Pedro lhe disse:", ve(22, { z: [1.14, 1.2], em: [600, 860], vai: [520, 860] }), {}),
  Q13(6, 6, "“Senhor, tu vais lavar os meus pés?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return lavandoPes(t, c, { luz: 0.7 }) + cam(c, g(560, 1090, 3, baciaAtras(t) + baciaFrente) + [-1, 1].map((l) => g(560 + l * 66, 760 - 26 * ease(t / 0.4) + S(t * 9 + l) * 5, 2.6, pe(PELE[1], l))).join("") + `<path d="M300 -300 H820 L720 610 Q560 640 400 610Z" fill="#4d7396"/><path d="M300 -300 H500 L494 622 Q440 620 400 610Z" fill="#d9b257"/>` + maozona(lerp(60, 150, ease(t / 0.8)), 930, -8, 1.15, SERVO.tunica, PELE[0]));
  }, { som: [[0.3, "agua"]] }),
  Q13(7, 7, "Jesus lhe respondeu:", ve(24, { z: [1.02, 1.08], em: [540, 860] }), { tr: "funde", musica: "sereno" }),
  Q13(7, 7, "“O que eu faço, tu não o sabes agora,", ve(25, { z: [0.92, 0.98], em: [540, 880] }), {}),
  Q13(7, 7, "mas o saberás depois.”", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.12, 540, 820);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(700, 640, 900 * u + 200, 0.9) + raios(700, 640, 1200 * u, t, 28, 0.4), 0.6) + cam(c, `<path d="M-1200 1130 Q300 1120 700 960 Q960 1080 2300 1130 V2400 H-1200Z" fill="#7d6a4a"/>` + g(700, 985, 1.15, cruz(1, "#7a5236", "#5a3b26")) + ap("pedro", 260, 1260, 2.4, t, { pose: [[0, "maos"], [0.9, "peito"]], cara: [[0, "sereno"], [0.9, "feliz"]], olhar: 0.7, cima: 0.6 }));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  Q13(8, 8, "Pedro lhe disse: “Tu nunca me lavarás os pés!”", ve(27, { z: [1.02, 1.08], em: [540, 860] }), { som: [[0.7, "agua"]] }),
  Q13(8, 8, "Jesus respondeu:", ve(28, { z: [1.08, 1.12], em: [540, 860] }), { tr: "funde" }),
  Q13(8, 8, "“Se eu não te lavar, não terás parte comigo.”", ve(29, { z: [0.92, 1], em: [540, 860] }), { som: [[0.8, "vento"]] }),
  Q13(9, 9, "Simão Pedro lhe disse:", ve(30, { z: [0.94, 1], em: [540, 860] }), { tr: "funde" }),
  Q13(9, 9, "“Senhor, não só os meus pés,", ve(31, { z: [1.06, 1.1], em: [540, 880] }), { som: [[0.7, "agua"]] }),
  Q13(9, 9, "mas também as mãos e a cabeça.”", ve(32, { z: [0.98, 1.04], em: [540, 880] }), { som: [[0.6, "agua"]] }),

  Q13(10, 10, "Jesus lhe disse:", (t, d) => {
    const c = chao(t, d, 1.1, 1.18, 540);
    return sala(c, t) + cam(c, clarao(680, 1000, 560, 0.8) + sentado("pedro", 360, 1215, 2.05, t, { bacia: 1, cara: "riso", olhar: 0.7, cima: -0.3, pose: "peito" }) + servoDeJoelhos(745, 1225, 2.1, t, { dir: -1, pose: "ombro", fala: [[0, 0], [0.3, 1]], cara: "riso", olhar: 0.7, cima: 0.7 }));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  Q13(10, 10, "“Quem já está lavado", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jordao(c, t, "ouro") + clarao(540, 640, 900, 0.8) + cam(c, clarao(540, 940, 460, 0.8) + P("homem2", 540, 1250, 2.35, t, { pose: [[0, "maos"], [0.5, "ora"]], cara: "riso", olhar: 0, cima: 0.7, roupa: BRANCO }) + vezes(9, (i) => { const v = (t * 0.8 + i / 9) % 1; return `<ellipse cx="${n1(400 + ((i * 67) % 290))}" cy="${n1(760 + 460 * v)}" rx="7" ry="12" fill="#c5eafa" opacity="${(1 - v).toFixed(2)}"/>`; }) + P("mulher2", 180, 1235, 2, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + P("idoso", 910, 1235, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "agua"], [0.6, "coro"]] }),
  Q13(10, 10, "só precisa lavar os pés,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 900);
    return lavandoPes(t, c, { luz: 0.9 }) + cam(c, clarao(540, 960, 520, 0.7) + g(540, 1110, 3.3, baciaAtras(t) + g(-34, -48, 1.5, pe(PELE[2], -1)) + g(36, -48, 1.5, pe(PELE[2], 1)) + `<ellipse cy="-42" rx="96" ry="13" fill="#7cc0e0" opacity=".4"/><path d="M-124 -400 H126 L84 -128 Q2 -112 -80 -128Z" fill="#ffffff"/><path d="M-124 -400 H-30 L-34 -121 Q-60 -122 -80 -128Z" fill="#f2ead2"/>` + baciaFrente) + `<path d="M860 560 Q${n1(740 + S(t * 13) * 4)} 600 ${n1(706 + S(t * 11) * 4)} 930 L738 934 Q770 640 872 600Z" fill="#a9dcf0"/>` + g(960, 540, 2.2, jarro("#c9784a"), -70));
  }, { tr: "funde", som: [[0.2, "agua"], [1, "agua"]] }),
  Q13(10, 10, "pois de resto está todo limpo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1100, 1) + raios(540, 700, 1500, t, 34, 0.5) + cam(c, `<path d="M-1200 1130 Q540 1080 2300 1130 V2400 H-1200Z" fill="#a8b06a"/>` + P("homem2", 540, 1250, 2.45, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.4, cima: [[0, -0.7], [0.8, 0.4]], roupa: BRANCO }) + vezes(8, (i) => g(-200 + i * 210, 1230 + (i % 2) * 40, 1.2 * pop(t, 0.1 + i * 0.06, 0.4), flor(t, i, ["#fff", "#ffd98a", "#ffb9cb"][i % 3])))) + poeira(t, 20, "#fff8dc");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q13(10, 10, "E vós estais limpos,", (t, d) => {
    const c = chaves(t, [[0, 400, 900, 1.1], [d, 640, 900, 1.06]]);
    return sala(c, t) + cam(c, clarao(540, 980, 700, 0.8) + [["joao", 90], ["andre", 390], ["tome", 690], ["mateus", 990], ["filipe", -210], ["tadeu", 1290]].map(([n, x], i) => sentado(n, x, 1205, 1.8, t, { dir: i % 2 ? -1 : 1, cara: "riso", olhar: 0.5, cima: [[0, 0], [0.3 + i * 0.1, -0.6], [1 + i * 0.1, 0.1]], pose: i % 2 ? "peito" : "colo" })).join(""));
  }, { tr: "funde" }),
  Q13(10, 10, "mas não todos.”", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 420, 880, 1.1], [d, 680, 880, 1.26]]);
    return sala(c, t, { semLampada: 1, luz: 0.25 }) + multiplica("#4a4468", 0.4) + cam(c, clarao(200, 960, 520, 0.7) + sentado("tiago", 210, 1205, 1.85, t, { cara: "feliz", olhar: 0.3 }) + sentado("judas", 720, 1205, 1.95, t, { dir: 1, cara: "triste", olhar: [[0, -0.6], [0.7, 0.4]], cima: -0.6, pose: "abraca" })) + escuro(560, 860, lerp(1300, 860, u), 0.7);
  }, { som: [[0.3, "sombra"]] }),
  Q13(11, 11, "Pois ele sabia", (t, d) => salaPerto(t, { luz: 0.35 }) + multiplica("#5a5480", 0.25) + clarao(540, 800, 820, 0.8) + J(560, 1460, lerp(3.1, 3.3, ease(t / d)), t, { dir: -1, pose: "maos", cara: "triste", olhar: [[0, 0], [0.5, 0.6]], cima: -0.4, roupa: SERVO }) + g(560, 1460, [-lerp(3.1, 3.3, ease(t / d)), lerp(3.1, 3.3, ease(t / d))], toalhaPosta), { tr: "funde", musica: "tenso" }),
  Q13(11, 11, "quem o havia de entregar;", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return cenaculo(c, t, { semLampada: 1, luz: 0.2 }) + multiplica("#3a3560", 0.45) + cam(c, clarao(140, 860, 460, 0.7) + g(640, 1290, 1, `<ellipse cx="60" cy="0" rx="260" ry="26" fill="#0f0d26" opacity=".5"/>`) + ap("judas", 600, 1290, 2.6, t, { dir: 1, pose: "abraca", cara: "triste", olhar: [[0, 0.5], [0.9, -0.7]], cima: -0.5 }) + ap("menor", 90, 1240, 1.95, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { som: [[0.3, "sombra"]] }),
  Q13(11, 11, "por isso disse:", (t, d) => {
    const c = chao(t, d, 1.08, 1.14, 540);
    return sala(c, t, { semLampada: 1, luz: 0.4 }) + cam(c, clarao(540, 960, 620, 0.85) + sentado("bartolomeu", 130, 1195, 1.75, t, { cara: "feliz", olhar: 0.7 }) + sentado("simao", 960, 1195, 1.75, t, { dir: -1, cara: "feliz", olhar: 0.7 }) + g(735, 1258, 1.3, bacia(t, 1)) + servo(500, 1230, 2.15, t, { pose: "maos", cara: "triste", olhar: S(t * 2) * 0.6, fala: [[0, 0], [0.4, 1]] }));
  }, { tr: "funde" }),
  Q13(11, 11, "“Nem todos estais limpos.”", ve(34, { z: [1.02, 1.1], em: [540, 880] }), { som: [[0.3, "agua"]] }),

  Q13(12, 12, "Depois de lavar-lhes os pés,", ve(35, { z: [1.12, 1.02], em: [540, 860] }), { tr: "luz", musica: "caminho", som: [[0.3, "agua"]] }),
  Q13(12, 12, "tomou de novo as suas vestes,", ve(36, { z: [0.94, 1], em: [540, 860] }), { som: [[0.2, "vento"]] }),
  Q13(12, 12, "voltou a pôr-se à mesa e lhes disse:", ve(37, { z: [1.12, 1.02], em: [540, 860] }), {}),
  Q13(12, 12, "“Sabeis o que vos fiz?", ve(38, { z: [0.92, 0.98], em: [540, 860] }), {}),
  Q13(13, 13, "Vós me chamais Mestre e Senhor,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praia(c, t, "ouro") + cam(c, clarao(540, 860, 620, 0.8) + J(560, 1215, 2.3, t, { pose: "acolhe", cara: "riso", fala: 1, olhar: S(t * 2) * 0.5 }) + turma(t, [["pedro", 120, 1270, 2.05, { pose: "ora" }], ["tiago", 310, 1290, 2, {}], ["joao", 830, 1290, 2, { pose: "ora" }], ["andre", 1010, 1270, 2.05, {}], ["tadeu", -80, 1260, 1.95, {}], ["mateus", 1200, 1260, 1.95, {}]], { cara: "riso", cima: 0.4 }));
  }, { tr: "luz", som: [[0.3, "agua"]] }),
  Q13(13, 13, "e dizeis bem, porque eu o sou.", ve(40, { z: [0.96, 1.04], em: [540, 860] }), { tr: "funde", som: [[0.4, "coro"]] }),
  Q13(14, 14, "Se eu, então, que sou o Senhor e o Mestre,", ve(41, { z: [1.02, 1.12], em: [540, 860] }), {}),
  Q13(14, 14, "vos lavei os pés,", ve(42, { z: [1.1, 1.16], em: [540, 900] }), { tr: "luz", som: [[0.2, "agua"]] }),
  Q13(14, 14, "também vós deveis lavar os pés uns dos outros.", ve(43, { z: [1.02, 1.06], em: [540, 900] }), { tr: "funde", som: [[0.2, "agua"], [1.3, "agua"]] }),

  Q13(15, 15, "Porque eu vos dei o exemplo,", (t, d) => salaPerto(t) + clarao(540, 820, 820, 0.75) + J(480, 1450, lerp(3, 3.1, t / d), t, { pose: [[0, "peito"], [0.6, "oferece"]], fala: 1, cara: "feliz", olhar: 0.6 }) + (t > 0.5 ? op(ease((t - 0.5) / 0.4), clarao(700, 1120, 260, 0.8) + pano(700, 1130, 0.95, t, S(t * 3) * 4)) : ""), { tr: "funde", musica: "sereno" }),
  Q13(15, 15, "para que, como eu vos fiz,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 900);
    return lavandoPes(t, c, { luz: 0.9 }) + cam(c, clarao(540, 960, 560, 0.9) + raios(540, 960, 700, t, 24, 0.3) + g(480, 1130, 2.7, bacia(t, 1)) + pano(800, 1080, 1.15, t, 14 + S(t * 2) * 2) + g(170, 1080, 2.2, jarro("#c9784a"))) + poeira(t, 16, "#fff3c8");
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  Q13(15, 15, "assim façais também vós.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 860);
    return casaPobre(c, t) + cam(c, clarao(540, 940, 560, 0.6) + sentadoP("idosa", 700, 1215, 2.05, t, { dir: -1, bacia: 1, cara: "riso", olhar: 0.7, cima: -0.4, pose: "peito" }) + deJoelhosP("mulher2", 360, 1225, 2, t, { cara: "feliz", olhar: 0.7 }) + P("menina", 60, 1240, 2, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(8, -40, 0.7, jarro("#5f9fb0")) }) + P("homem", 1060, 1220, 1.95, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, mao: g(0, -14, 0.8, pano(0, 0, 0.45, t)) }));
  }, { tr: "luz", som: [[0.2, "agua"], [1, "risada"]] }),
  Q13(16, 16, "Em verdade, em verdade vos digo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return ceia(t, [540, 800, 1.12], { pose: [[0, "maos"], [0.4, "peito"]], fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }, (n, i) => ({ cara: n === "judas" ? "triste" : "feliz", olhar: n === "judas" ? -0.3 : 0.7, pose: i % 2 ? "maos" : "peito", cima: n === "judas" ? -0.6 : 0.2 }), { luz: 0.8 });
  }, { tr: "funde" }),
  Q13(16, 16, "o servo não é maior do que o seu senhor,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), x = t * 34;
    return rua(c, t, "ouro", 0) + cam(c, P("homem", 700 + x, 1240, 2.35, t, { anda: "anda", cara: "feliz", olhar: 0.4, roupa: { tunica: "#efe0bd", manto: "#7a3f6a", faixa: OURO, turbante: "#f7efdc" } }) + P("homem2", 330 + x, 1260, 2.1, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6 }) + g(350 + x, 1060, 0.95, cesto(vezes(4, (i) => g(-56 + i * 38, -34, 0.75, pao())))));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q13(16, 16, "nem o enviado é maior do que aquele que o enviou.", (t, d) => {
    const u = ease((t - 1) / 0.6), c = zum(t, d, 1.02, 1.1), x = 680 + 200 * ease((t - 1.3) / 1.6);
    return casaPobre(c, t) + cam(c, clarao(300, 860, 460, 0.6) + P("rei", 300, 1260, 2.35, t, { pose: [[0, "oferece"], [1, "acena"]], cara: "feliz", olhar: 0.7 }) + P("menino2", x, 1280, 2.4, t, { dir: t < 1.3 ? -1 : 1, anda: t > 1.3 ? "corre" : 0, pose: t > 1.3 ? undefined : "oferece", cara: "riso", olhar: 0.6 }) + g(lerp(440, x - 40, ease(t / 0.9)), 1090, 0.62, `<rect x="-120" y="-24" width="240" height="48" rx="24" fill="#f8ecc9"/><rect x="-18" y="-28" width="36" height="56" rx="8" fill="#c2453f"/>`, -8));
  }, { som: [[1.3, "passos"]] }),
  Q13(17, 17, "Se sabeis estas coisas,", (t, d) => {
    const c = chaves(t, [[0, 420, 820, 1.12], [d, 640, 820, 1.06]]);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 640, 0.6) + turma(t, [["andre", 130, 1250, 2.2, { pose: "queixo" }], ["joao", 400, 1265, 2.25, { pose: "peito", cara: [[0, "surpresa"], [0.8, "riso"]] }], ["tome", 690, 1260, 2.2, { pose: "queixo", cara: [[0, "feliz"], [1, "riso"]] }], ["tiago", 960, 1250, 2.15, {}], ["filipe", -130, 1240, 2.1, {}], ["bartolomeu", 1210, 1240, 2.1, {}]]) + toalha(1130, servida(t, 1130)));
  }, { tr: "funde" }),
  Q13(17, 17, "sereis bem-aventurados", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return colinas(c, t, "ouro") + clarao(540, 560, 1100, 0.9) + raios(540, 520, 1400, t, 30, 0.4) + cam(c, turma(t, [["pedro", 90, 1235, 2.05, { pose: "alegria" }], ["andre", 320, 1250, 2.1, { pose: "ora", cima: 0.5 }], ["joao", 545, 1260, 2.15, { pose: "alegria", cima: 0.4 }], ["tadeu", 780, 1250, 2.1, { pose: "ora", cima: 0.5 }], ["simao", 1000, 1235, 2.05, { pose: "peito" }], ["mateus", -140, 1230, 2, {}], ["tiago", 1220, 1230, 2, {}]], { cara: "riso" }));
  }, { tr: "luz", som: [[0.2, "coro"], [0.7, "passaros"]] }),
  Q13(17, 17, "se as praticardes.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rua(c, t, "ouro", 0) + cam(c, clarao(540, 900, 560, 0.5) + ap("tome", 300, 1255, 2.2, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(10, -20, 0.95, pao()) }) + P("leproso", 640, 1260, 2.05, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, roupa: { faixas: 0 } }) + ap("filipe", 1120, 1245, 2, t, { dir: -1, pose: "acolhe", cara: "feliz", olhar: 0.7 }) + P("idoso", 930, 1250, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("menina2", 80, 1275, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + ap("menor", -120, 1245, 2, t, { pose: "bencao", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
];
