// inclui: quinta-pecas.js
const praiaDeOntem = (t) => { const c = [540, 780, 1.05]; return praia(c, t, "ouro") + cam(c, clarao(540, 860, 620, 0.8) + ap("andre", 40, 1230, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + ap("tiago", 230, 1215, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + ap("joao", 880, 1225, 1.9, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("tome", 1080, 1215, 1.85, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("filipe", -160, 1215, 1.8, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + ap("menor", 1270, 1225, 1.8, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + J(560, 1235, 2.2, t, { pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: S(t * 2) * 0.7 }) + ap("pedro", 390, 1240, 1.95, t, { pose: "peito", cara: "riso", olhar: 0.6, cima: 0.2 })); };
const janelaGrande = (t, c) => ret("#5a3a34") + cam(c, `<rect x="-900" y="-500" width="2900" height="2900" fill="#7d5144"/>${vezes(24, (i) => `<rect x="${-760 + (i % 6) * 400 + (Math.floor(i / 6) % 2) * 190}" y="${220 + Math.floor(i / 6) * 230}" width="250" height="96" rx="16" fill="#000" opacity=".05"/>`)}<clipPath id="vaoDaNoite"><path d="M250 1300 V520 Q540 80 830 520 V1300Z"/></clipPath><g clip-path="url(#vaoDaNoite)"><rect x="200" y="100" width="700" height="1300" fill="url(#ceu-noite)"/>${estrelas(t, 90, 1100)}${lua(700, 420, 74, 0.6)}<path d="M200 1010 Q540 900 900 1000 V1400 H200Z" fill="#33406a"/>${vezes(6, (i) => g(270 + i * 112, 990 - (i % 2) * 22, 0.55, casa(170, 200 + (i % 3) * 50, TONS.noite[i % 4], { luz: i % 2 })))}</g><path d="M250 1300 V520 Q540 80 830 520 V1300" fill="none" stroke="#4a2c20" stroke-width="40"/>`);
const lavandoPes = (t, c, o = {}) => ret("#5f3d31") + cam(c, `<rect x="-900" y="-500" width="2900" height="1500" fill="#8a5a46"/><rect x="-900" y="990" width="2900" height="1500" fill="#6f4a38"/><path d="M-900 990 H2000" stroke="#4a2c20" stroke-width="16"/>`) + clarao(540, 700, 900, o.luz ?? 0.75);
const JUDAS = { cara: "triste", olhar: 0.5, cima: -0.5 };
const roda = (t, f = () => ({})) => [["bartolomeu", -330], ["mateus", -110], ["andre", 110], ["tiago", 970], ["tome", 1190], ["filipe", 1410]].map(([n, x], i) => sentado(n, x, 1150, 1.5, t, { dir: x < 540 ? 1 : -1, olhar: 0.7, cara: "feliz", ...f(n, i) })).join("");

const planos = [
  L(1, "Jo 13,1", "Era antes da festa da Páscoa.", (t, d) => {
    const u = ease(t / d), c = [lerp(540, 560, u), lerp(740, 690, u), lerp(1, 1.16, u)];
    return rua(c, t, "noite", 0.5) + cam(c, sobrado(t, 560, 1130, 1.2, lerp(0.6, 1, u)) + P("homem2", lerp(-120, 150, t / d), 1230, 1.6, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(lerp(-20, 250, t / d), 1236, 1, ovelha(t))) + cam(c, lua(880, 330, 66), 0.12);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L(1, "Jo 13,1", "Jesus sabia que tinha chegado a sua hora", (t, d) => janelaGrande(t, zum(t, d, 1, 1.07)) + clarao(420, 860, 620, 0.55) + J(420, 1450, 2.95, t, { pose: [[0, "maos"], [1, "peito"]], cara: [[0, "feliz"], [1.1, "serio"]], olhar: [[0, 0.1], [0.8, 0.8]], cima: [[0, 0], [0.8, 0.7]] })),
  L(1, "Jo 13,1", "de passar deste mundo para o Pai.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 720, u), 1.02];
    return jerusalem(c, t, "noite", { semLua: 1, semTrilha: 1, semArvore: 1 }) + clarao(540, 40, 1200 * (0.5 + 0.5 * u), 1) + raios(540, 40, 1500, t, 30, 0.4 * u) + cam(c, op(u, `<path d="M470 1240 Q600 1080 500 900 Q440 700 540 200 H556 Q500 700 580 900 Q680 1090 620 1240Z" fill="url(#feixe)" opacity=".85"/>`) + clarao(540, 1080, 360, 0.75) + J(540, 1230, 1.75, t, { pose: [[0, "maos"], [0.9, "acolhe"]], cara: "feliz", olhar: 0, cima: 1 })) + vezes(12, (i) => { const v = (t * 0.3 + i / 12) % 1; return estrelinha(540 + S(i * 2.4 + v * 3) * 120 * (1 - v * 0.6), 1100 - 900 * v, 0.7 * S(v * PI), i * 30); });
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L(2, "Jo 13,1", "Ele tinha amado os seus,", (t) => praiaDeOntem(t), { tr: "luz", som: [[0.3, "agua"]] }),
  L(2, "Jo 13,1", "que estavam no mundo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 900, 600, 0.8) + P("idosa", 130, 1220, 1.8, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + P("homem2", 940, 1210, 1.85, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + P("leproso", -80, 1215, 1.8, t, { pose: "maos", cara: "riso", olhar: 0.7, roupa: { faixas: 0 } }) + P("mulher2", 1150, 1220, 1.8, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + J(540, 1215, 2.2, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2.4) * 0.6, cima: -0.5 }) + P("menina", lerp(200, 340, sai(t / 0.8)), 1250, 2, t, { anda: t < 0.8 ? "corre" : 0, pose: t < 0.8 ? undefined : "alegria", cara: "riso", olhar: 0.7, cima: 0.6 }) + P("menino2", lerp(880, 740, sai(t / 0.9)), 1255, 2, t, { dir: -1, anda: t < 0.9 ? "corre" : 0, pose: t < 0.9 ? undefined : "peito", cara: "riso", olhar: 0.7, cima: 0.6 }));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  L(3, "Jo 13,1", "e os amou até o fim.", (t, d) => {
    const u = ease((t - 0.2) / 1.1), c = zum(t, d, 1, 1.07, 540, 800);
    return cenaculo(c, t, { semLampada: 1, luz: 0.2, cor: "#a8705a" }) + clarao(540, 760, 1000, 0.7) + cam(c, sombraDaCruz(540, 760, 1.55, 0.42 * u) + clarao(540, 1000, 520, 0.7) + J(540, 1240, 2.35, t, { pose: [[0, "peito"], [0.3, "abre"]], cara: "feliz", olhar: 0 }));
  }, { tr: "luz", silencio: 0.9, som: [[0.3, "coro"]] }),
  L(4, "Jo 13,2", "A ceia tinha acabado.", (t, d) => {
    const c = chaves(t, [[0, 420, 900, 1.35], [d, 640, 880, 1.3]]);
    return cenaculo(c, t, { semLampada: 1 }) + cam(c, clarao(560, 960, 460, 0.7) + toalha(1050, [[250, () => copo()], [390, () => prato(1, `<ellipse cx="-10" cy="0" rx="26" ry="7" fill="#b98a55"/>`)], [560, () => vela(t, 1, 0.85)], [690, () => meio(1, 0.6)], [820, () => copo(1)], [120, () => meio(-1, 0.6)], [980, () => prato(0.9)], [-60, () => copo()], [1130, () => copo()], [-230, () => chato()], [1290, () => chato()]].map(([x, f]) => g(x, 1046, 1, f())).join("") + vezes(9, (i) => `<circle cx="${640 + i * 26}" cy="${1062 + (i % 2) * 9}" r="${3 + (i % 3)}" fill="#c98a4a"/>`)) + maozona(lerp(1190, 900, ease(t / 0.9)), 1010, 178, 0.8, "#7a9b5f", PELE[1], { polegarBaixo: 1 }));
  }, { tr: "funde" }),
  L(5, "Jo 13,2", "O diabo já tinha posto no coração de Judas,", (t, d) => {
    const u = ease((t - 0.4) / (d * 0.7)), y = 1480, s = lerp(3.05, 3.25, ease(t / d));
    return salaPerto(t, { luz: 0.3 }) + multiplica("#3a3560", 0.25 + 0.4 * u) + clarao(-120, 640, 720, 0.6) + ap("judas", 560, y, s, t, { pose: "peito", cara: "triste", olhar: [[0, -0.7], [1.2, 0.2]], cima: [[0, 0.1], [1.3, -0.7]], inclina: 4 }) + op(0.85 * u, `<ellipse cx="${n1(lerp(1700, 900, u))}" cy="${n1(820 + S(t * 1.6) * 20)}" rx="620" ry="700" fill="url(#treva)" opacity=".55"/><ellipse cx="${n1(lerp(1300, 590, u))}" cy="${n1(lerp(900, 1110, u))}" rx="${n1(170 + S(t * 3) * 12)}" ry="${n1(140 + S(t * 3) * 10)}" fill="url(#treva)"/>`);
  }, { tr: "funde", som: [[0.5, "sombra"]] }),
  L(5, "Jo 13,2", "filho de Simão Iscariotes,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 860);
    return cenaculo(c, t, { semLampada: 1, luz: 0.2 }) + multiplica("#3a3560", 0.4) + cam(c, ap("tadeu", 60, 1180, 2, t, { pose: "maos", cara: "feliz", olhar: -0.6 }) + ap("simao", 1010, 1180, 2, t, { pose: "peito", cara: "feliz", olhar: 0.6 }) + ap("judas", 540, 1230, 2.4, t, { pose: [[0, "maos"], [0.5, "carrega"]], cara: "triste", olhar: [[0, -0.6], [0.7, 0]], cima: -0.8 }) + toalha(1130, servida(t, 1130)) + op(ease((t - 0.4) / 0.4), g(545, 1030, 0.95, bolsa())));
  }),
  L(5, "Jo 13,2", "a decisão de entregar Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cenaculo(c, t, { semLampada: 1, luz: 0.25 }) + multiplica("#3a3560", 0.42) + cam(c, clarao(200, 860, 620, 0.95) + J(220, 1250, 2.4, t, { pose: [[0, "maos"], [0.7, "estende"]], cara: "triste", olhar: 0.8 }) + ap("judas", 850, 1250, 2.2, t, { dir: 1, pose: "abraca", cara: "triste", olhar: [[0, -0.7], [0.8, 0.5]], cima: [[0, 0.2], [0.8, -0.6]], inclina: 5 }));
  }, { som: [[0.4, "sombra"]] }),
  L(6, "Jo 13,3", "Jesus sabia que o Pai", (t, d) => salaPerto(t, { luz: 0.4 }) + feixe(540, -200, 540, 1400, 130, 640, 0.85 * ease(t / 0.7)) + clarao(540, 120, 1000, 0.95 * ease(t / 0.7)) + J(540, 1460, 3.1, t, { pose: "maos", cara: "feliz", olhar: 0, cima: [[0, 0], [0.6, 1]] }), { tr: "luz", som: [[0.1, "coro"]] }),
  L(6, "Jo 13,3", "tinha posto todas as coisas nas suas mãos,", (t, d) => {
    const u = sai(t / 1.1), y = lerp(160, 800, u);
    return cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 130, 1500) + clarao(540, -20, 1200, 0.95) + feixe(540, -200, 540, 1300, 120, 520, 0.6) + clarao(540, 860, 760, 0.8) + J(370, 1440, 2.75, t, { pose: "oferece", cara: "feliz", olhar: [[0, 0.2], [1, 0.7]], cima: [[0, 0.9], [1, 0.1]] }) + clarao(700, y + 130, 330, 0.9) + g(700, y + 130, 1, mundo(0.72, t * 14)) + vezes(8, (i) => { const a = t * 0.9 + i * PI / 4; return estrelinha(700 + C(a) * 190, y + 130 + S(a) * 60, 0.8, t * 60 + i * 20, u); });
  }, { tr: "luz" }),
  L(6, "Jo 13,3", "e que ele tinha saído de Deus", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 940);
    return estabulo(c, t) + clarao(540, 140, 700, 0.9) + feixe(540, -200, 540, 1100, 40, 320, 0.75) + cam(c, clarao(540, 960, 420, 0.9) + P("maria", 330, 1200, 1.75, t, { pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.5 }) + P("jose", 760, 1200, 1.8, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: -0.5 }) + g(540, 1110, 1.15, cocho(t))) + estrelinha(540, 260, 2.6 + S(t * 4) * 0.3, t * 20);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  L(6, "Jo 13,3", "e voltava para Deus.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 720, u), 1.02], y = lerp(1180, 1010, u);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 60, 1300, 1) + raios(540, 60, 1700, t, 34, 0.55) + cam(c, clarao(540, y - 300, 640, 0.9) + J(540, y, 1.9, t, { voa: 1, pose: "bencao", cara: "feliz", olhar: 0, cima: 0.5, roupa: VESTE }) + nuvens(t, 1150, 9), 1);
  }, { tr: "luz" }),
  L(7, "Jo 13,4", "Então se levantou da mesa,", (t, d) => {
    const u = ease((t - 0.1) / 0.7), c = zum(t, d, 1.02, 1.12, 540, 830);
    return ceia(t, c, { pose: "maos", cara: "feliz", cima: 0.2 }, (n, i) => ({ cara: [[0, "feliz"], [0.6 + (i % 3) * 0.1, "surpresa"]], olhar: 0.8, cima: [[0, 0.1], [0.8, 0.7]], pose: i % 2 ? "maos" : "peito" }), { semJesus: 1, antes: J(540, lerp(1240, 1130, u), 2.05, t, { pose: "maos", cara: "feliz", olhar: [[0, -0.4], [0.9, 0.4]] }) });
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  L(7, "Jo 13,4", "tirou o manto,", (t, d) => {
    const c = chao(t, d, 1, 1.06), u = ease((t - 0.35) / 0.8);
    return sala(c, t) + cam(c, clarao(500, 900, 520, 0.7) + ap("tiago", -100, 1160, 1.55, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + sentado("joao", 120, 1200, 1.75, t, { cara: "surpresa", olhar: 0.7 }) + banquinho(880, 1210, 1.8) + (t < 0.35 ? J(480, 1220, 2.15, t, { pose: "maos", cara: "feliz", olhar: 0.4 }) : J(480, 1220, 2.15, t, { pose: [[0, "maos"], [0.4, "oferece"], [1.2, "colo"]], cara: "feliz", olhar: [[0, 0.7], [1.2, 0.2]], roupa: { ...SERVO, faixa: "#c9a874" } })) + g(lerp(620, 880, u), lerp(1020, 1210, u) - 120 * S(u * PI), 1.7 * Math.min(1, ease((t - 0.3) / 0.3)), mantoNoBanco, -16 * S(u * PI)) + ap("pedro", 1080, 1240, 1.85, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }));
  }, { som: [[0.4, "vento"]] }),
  L(8, "Jo 13,4", "pegou uma toalha e a amarrou na cintura.", (t, d) => {
    const u = ease((t - 0.8) / 0.6);
    return cenaculo([540, 840, 1.3], t, { semLampada: 1, luz: 0.6 }) + clarao(540, 820, 760, 0.7) + J(540, 1235, 2.5, t, { pose: [[0, "oferece"], [0.8, "amarra"], [d - 0.7, "maos"]], cara: "feliz", olhar: [[0, 0.5], [0.9, 0]], cima: -0.7, roupa: { ...SERVO, faixa: u > 0.5 ? "#fff" : "#c9a874" } }) + (u < 1 ? op(1 - u, pano(lerp(860, 620, ease(t / 0.8)), lerp(780, 950, ease(t / 0.8)), 1.1, t, S(t * 4) * 5)) : "") + op(u, g(540, 1235, 2.5, toalhaPosta)) + op(u, `<circle cx="${n1(540 + (26 + S(t * 6) * 9) * 2.5)}" cy="1025" r="38" fill="${PELE[0]}"/><circle cx="${n1(540 - (26 + S(t * 6) * 9) * 2.5)}" cy="1025" r="38" fill="${PELE[0]}"/>`);
  }, {}),
  L(9, "Jo 13,5", "Depois pôs água numa bacia", (t, d) => {
    const u = ease((t - 0.2) / 0.5), n = cl((t - 0.5) / 1);
    return lavandoPes(t, zum(t, d, 1, 1.05)) + clarao(520, 900, 520, 0.6) + bacia2(t, 540, 1050, 3, n) + (u > 0.6 ? `<path d="M700 640 Q${n1(570 + S(t * 13) * 5)} 640 ${n1(548 + S(t * 11) * 5)} 880 L${n1(586 + S(t * 9) * 6)} 882 Q610 690 716 676Z" fill="#a9dcf0"/><path d="M690 652 Q590 680 566 870" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>` + respingos(565, 890, (t * 1.1) % 0.8, 0, 8, 100) : "") + g(840, 560, 2.7, jarro("#c9784a"), lerp(0, -76, u)) + maozona(1010, 560, 180, 1.2, SERVO.tunica, PELE[0]);
  }, { tr: "funde", som: [[0.4, "agua"], [1.3, "agua"]] }),
  L(9, "Jo 13,5", "e começou a lavar os pés dos discípulos", (t, d) => {
    const c = chao(t, d, 1.02, 1.1, 500);
    return sala(c, t) + cam(c, clarao(500, 1000, 560, 0.7) + sentado("mateus", 1010, 1190, 1.65, t, { dir: -1, cara: "surpresa", olhar: 0.7, cima: -0.3 }) + sentado("andre", 1260, 1190, 1.6, t, { dir: -1, cara: "surpresa", olhar: 0.7, cima: -0.2 }) + ap("filipe", -210, 1160, 1.6, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + sentado("joao", 690, 1215, 1.95, t, { dir: -1, bacia: 1, cara: [[0, "surpresa"], [1.1, "feliz"]], olhar: 0.7, cima: -0.6, pose: "peito" }) + servoDeJoelhos(385, 1225, 2.05, t, { cara: "feliz", olhar: 0.7, cima: -0.3 }));
  }, { som: [[0.2, "agua"], [1.3, "agua"]] }),
  L(9, "Jo 13,5", "e a enxugá-los com a toalha que tinha na cintura.", (t, d) => {
    const k = S(t * 5) * 26, c = zum(t, d, 1, 1.08);
    return lavandoPes(t, c) + cam(c, clarao(540, 820, 620, 0.6) + g(545, 1030, 6.2, g(-24, 0, 1, pe(PELE[0], -1)) + g(26, 0, 1, pe(PELE[0], 1)) + `<path d="M-86 -230 H90 L58 -52 Q2 -40 -54 -52Z" fill="#c8453c"/><path d="M-30 -230 Q-26 -130 -18 -60 M34 -230 Q24 -130 22 -56" stroke="#000" stroke-opacity=".12" stroke-width="7" fill="none"/><path d="M-54 -52 Q2 -40 58 -52" stroke="#e8c46a" stroke-width="5" fill="none"/>`) + pano(420 + k, 985, 1.9, t, -14 + k * 0.2) + maozona(250 + k, 940, 8, 1.2, SERVO.tunica, PELE[0]) + maozona(820 + k * 0.6, 1010, 192, 1.1, SERVO.tunica, PELE[0]));
  }, { silencio: 0.7 }),
  calado(3.6, (t, d) => {
    const l = ["tiago", "andre", "tome", "bartolomeu", "filipe", "simao"], q = lerp(0.3, 3.6, ease(t / d)), c = [60 + q * 420 - 130, 920, 1.02];
    return sala([540 + (c[0] - 540) * 0.5, 920, 1.02], t, { semMesa: 1 }) + cam(c, g(1700, 0, 1, toalha(985, "")) + toalha(985, "") + vezes(20, (i) => g(-900 + i * 190, 980, 1, i % 3 ? copo(0.9) : chato())) + l.map((n, i) => sentado(n, 60 + i * 420, 1200, 1.7, t, { cara: i < q - 0.4 ? "feliz" : "surpresa", dir: i < q ? 1 : -1, bacia: Math.abs(i - q) < 0.5 ? 1 : 0, olhar: 0.7, cima: -0.4, pose: i < q ? "peito" : "colo" })).join("") + clarao(60 + q * 420 - 200, 1040, 420, 0.75) + servoDeJoelhos(60 + q * 420 - 262, 1235, 1.85, t, { cara: "feliz", olhar: 0.6, cima: 0.1 }));
  }, { tr: "funde", som: [[0.2, "agua"], [1.6, "agua"], [0.4, "coro"]] }),
  L(10, "Jo 13,6", "Quando chegou a Simão Pedro,", (t, d) => {
    const c = chao(t, d, 1.02, 1.12, 540), u = ease(t / 0.9);
    return sala(c, t) + cam(c, clarao(420, 1000, 540, 0.7) + sentado("tadeu", 1060, 1190, 1.65, t, { dir: -1, cara: "feliz", olhar: 0.7 }) + sentado("menor", 1300, 1190, 1.6, t, { dir: -1, cara: "feliz", olhar: 0.7 }) + sentado("simao", -170, 1190, 1.6, t, { cara: "feliz", olhar: 0.7 }) + sentado("pedro", 720, 1215, 2, t, { dir: -1, cara: [[0, "feliz"], [0.7, "surpresa"]], olhar: 0.7, cima: [[0, 0.1], [0.9, -0.4]], pose: [[0, "colo"], [1, "recua"]] }) + g(lerp(320, 540, u), 1262, 1.45, bacia(t, 1)) + servoDeJoelhos(lerp(120, 330, u), 1225, 2.05, t, { cara: "feliz", olhar: 0.7, cima: 0.4, pose: "lavaPe" }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  L(10, "Jo 13,6", "este lhe disse:", (t, d) => {
    const c = chao(t, d, 1.12, 1.2, 560, 580);
    return sala(c, t) + cam(c, clarao(420, 1000, 540, 0.7) + sentado("tadeu", 1080, 1190, 1.65, t, { dir: -1, cara: "surpresa", olhar: 0.7 }) + sentado("simao", -170, 1190, 1.6, t, { cara: "surpresa", olhar: 0.7 }) + sentado("pedro", 740, 1215, 2, t, { dir: -1, cara: "surpresa", olhar: 0.7, cima: -0.4, pose: [[0, "recua"], [0.6, "peito"]], fala: [[0, 0], [0.4, 1]] }) + g(560, 1262, 1.45, bacia(t, 1)) + servoDeJoelhos(350, 1225, 2.05, t, { cara: "feliz", olhar: 0.7, cima: 0.7, pose: "maos" }));
  }),
  L(11, "Jo 13,6", "“Senhor, tu vais lavar os meus pés?”", (t, d) => salaPerto(t) + clarao(200, 960, 620, 0.55) + ap("pedro", 560, 1470, lerp(3.05, 3.25, ease(t / d)), t, { dir: -1, pose: [[0, "peito"], [1.1, "abre"]], fala: 1, cara: "surpresa", olhar: 0.6, cima: [[0, -0.5], [0.8, -0.7]] })),
  L(12, "Jo 13,7", "Jesus respondeu:", (t, d) => {
    const c = chao(t, d, 1.14, 1.2, 520);
    return sala(c, t) + cam(c, clarao(380, 1000, 560, 0.75) + sentado("pedro", 730, 1210, 2, t, { dir: -1, cara: "surpresa", olhar: 0.7, cima: -0.5, pose: "peito" }) + g(545, 1262, 1.45, bacia(t, 1)) + servoDeJoelhos(330, 1225, 2.1, t, { pose: [[0, "lavaPe"], [0.3, "ombro"]], fala: [[0, 0], [0.4, 1]], cara: "feliz", olhar: 0.7, cima: 0.7 }));
  }),
  L(12, "Jo 13,7", "“O que eu faço, tu não entendes agora,", (t, d) => salaPerto(t) + clarao(540, 820, 820, 0.7) + J(520, 1440, lerp(3.05, 3.2, ease(t / d)), t, { pose: [[0, "peito"], [0.9, "oferece"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.7, roupa: SERVO }) + g(520, 1440, lerp(3.05, 3.2, ease(t / d)), toalhaPosta)),
  L(12, "Jo 13,7", "mas vais entender depois.”", (t, d) => {
    const c = chao(t, d, 1.14, 1.22, 600, 610);
    return sala(c, t) + cam(c, clarao(420, 1000, 560, 0.7) + sentado("pedro", 760, 1210, 2.05, t, { dir: -1, cara: [[0, "surpresa"], [0.8, "triste"]], olhar: 0.7, cima: [[0, -0.5], [0.9, 0.4], [1.5, -0.5]], pose: "queixo" }) + g(570, 1262, 1.45, bacia(t, 1)) + servoDeJoelhos(350, 1225, 2.1, t, { pose: "ombro", fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: 0.7, cima: 0.7 }));
  }),
  L(13, "Jo 13,8", "Pedro lhe disse: “Tu nunca vais lavar os meus pés!”", (t, d) => {
    const c = chao(t, d, 1.04, 1.1, 560), k = t > 0.7 ? S((t - 0.7) * 22) * 6 * Math.exp(-(t - 0.7) * 2.5) : 0;
    return sala(c, t) + cam(c, clarao(380, 1000, 540, 0.65) + sentado("tadeu", 1090, 1190, 1.6, t, { dir: -1, cara: "surpresa", olhar: 0.7 }) + sentado("menor", 1320, 1190, 1.6, t, { dir: -1, cara: "surpresa", olhar: 0.7 }) + sentado("simao", -170, 1190, 1.6, t, { cara: "surpresa", olhar: 0.7 }) + sentado("pedro", 770, 1210, 2.05, t, { dir: -1, tomba: k, pes: 34 * ease((t - 0.7) / 0.25), pesX: -34 * ease((t - 0.7) / 0.25), pose: [[0, "peito"], [0.7, "nega"]], fala: [[0, 0], [0.7, 2]], cara: [[0, "serio"], [0.7, "surpresa"]], olhar: 0.6, cima: -0.3 }) + g(540, 1262, 1.45, bacia(t, 1)) + servoDeJoelhos(320, 1225, 2.05, t, { pose: [[0, "lavaPe"], [0.8, "maos"]], cara: "feliz", olhar: 0.7, cima: 0.6 }) + respingos(560, 1160, t, 0.7, 12, 150));
  }, { som: [[0.7, "agua"]] }),
  L(14, "Jo 13,8", "Jesus respondeu:", (t, d) => {
    const c = chao(t, d, 1.08, 1.15, 570, 580);
    return sala(c, t) + cam(c, clarao(380, 1000, 620, 0.8) + sentado("pedro", 800, 1210, 2.05, t, { dir: -1, pose: "recua", cara: "surpresa", olhar: 0.7, cima: -0.5 }) + g(580, 1262, 1.45, bacia(t, 1)) + servoDeJoelhos(370, 1225, 2.15, t, { pose: [[0, "maos"], [0.3, "peito"]], fala: [[0, 0], [0.4, 1]], cara: "serio", olhar: 0.7, cima: 0.7 }));
  }),
  L(14, "Jo 13,8", "“Se eu não te lavar, não terás parte comigo.”", (t, d) => salaPerto(t, { luz: 0.4 }) + clarao(540, 800, 860, 0.8) + J(540, 1450, lerp(3.15, 3.4, ease(t / d)), t, { pose: [[0, "peito"], [1.3, "estende"]], fala: [[0, 1], [d - 0.4, 0]], cara: [[0, "serio"], [1.5, "feliz"]], olhar: 0.6, cima: 0.6, roupa: SERVO }), { silencio: 0.7 }),
  L(15, "Jo 13,9", "Então Simão Pedro lhe disse:", (t, d) => salaPerto(t) + clarao(200, 960, 620, 0.55) + ap("pedro", 560, 1470, lerp(3.2, 3.35, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.4, "tapa"], [1, "peito"]], fala: [[0, 0], [1, 1]], cara: [[0, "triste"]], olhar: 0.5, cima: [[0, -0.6], [1, -0.2]] })),
  L(15, "Jo 13,9", "“Senhor, lava não só os meus pés,", (t, d) => {
    const c = chao(t, d, 1.08, 1.14, 540), u = ease((t - 0.5) / 0.5);
    return sala(c, t) + cam(c, clarao(400, 1000, 560, 0.7) + sentado("tadeu", 1090, 1190, 1.6, t, { dir: -1, cara: "surpresa", olhar: 0.7 }) + sentado("menor", 1320, 1190, 1.6, t, { dir: -1, cara: "surpresa", olhar: 0.7 }) + (u < 0.5 ? g(560, 1262, 1.45, bacia(t, 1)) : "") + sentado("pedro", lerp(770, 690, u), 1215, 2.05, t, { dir: -1, bacia: u >= 0.5 ? 1 : 0, pes: 20 * S(u * PI), pose: [[0, "peito"], [0.4, "oferece"]], fala: 1, cara: "triste", olhar: 0.7, cima: -0.2 }) + servoDeJoelhos(330, 1225, 2.1, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.6 }) + respingos(690, 1170, t, 0.8, 10, 120));
  }, { som: [[0.8, "agua"]] }),
  L(15, "Jo 13,9", "mas também as mãos e a cabeça!”", (t, d) => {
    const c = chao(t, d, 1.16, 1.24, 560);
    return sala(c, t) + cam(c, clarao(400, 1000, 560, 0.8) + sentado("pedro", 690, 1215, 2.05, t, { dir: -1, bacia: 1, pose: [[0, "oferece"], [d * 0.6, "maos"]], fala: [[0, 1], [d - 0.4, 0]], cara: [[0, "triste"], [0.8, "riso"]], olhar: 0.6, cima: [[0, 0], [d * 0.6, -0.9]], tomba: [[0, 0]][0][1] + 11 * ease((t - d * 0.55) / 0.4), inclina: [[0, 0], [d * 0.6, 0], [d * 0.8, 14]] }) + servoDeJoelhos(330, 1225, 2.15, t, { pose: [[0, "peito"], [d * 0.6, "ombro"]], cara: [[0, "feliz"], [0.9, "riso"]], olhar: 0.7, cima: 0.6 }));
  }, { silencio: 0.6 }),
  calado(3.4, (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 800), k = S(t * 3) * 16;
    return lavandoPes(t, c, { luz: 0.9 }) + cam(c, santo(t, 540, 860, 520, 0.6) + g(540, 1110, 3.6, baciaAtras(t) + g(-34, -48, 1.5, pe(PELE[1], -1)) + g(36, -48, 1.5, pe(PELE[1], 1)) + `<ellipse cy="-42" rx="96" ry="13" fill="#7cc0e0" opacity=".4"/><path d="M-124 -400 H126 L84 -128 Q2 -112 -80 -128Z" fill="#4d7396"/><path d="M-124 -400 H-30 L-34 -121 Q-60 -122 -80 -128Z" fill="#d9b257"/><path d="M10 -400 Q6 -220 14 -124 M66 -400 Q54 -220 52 -126" stroke="#000" stroke-opacity=".12" stroke-width="8" fill="none"/>` + baciaFrente) + maozona(300 + k, 850, 22, 1.15, SERVO.tunica, PELE[0]) + maozona(800 - k, 850, 158, 1.15, SERVO.tunica, PELE[0], { polegarBaixo: 1 }) + vezes(7, (i) => { const u = (t * 0.9 + i / 7) % 1; return `<ellipse cx="${n1(400 + (i % 4) * 90 + sem(i) * 30)}" cy="${n1(860 + 90 * u * u)}" rx="7" ry="11" fill="#d6f1fc" opacity="${(1 - u).toFixed(2)}"/>`; }));
  }, { tr: "funde", som: [[0.2, "agua"], [1.4, "agua"]] }),
  calado(3.6, (t, d) => {
    const c = chao(t, d, 1.04, 1.16, 540);
    return sala(c, t, { semLampada: 1, luz: 0.25 }) + multiplica("#4a4468", 0.35) + cam(c, clarao(330, 960, 640, 0.95) + sentado("judas", 720, 1215, 2, t, { dir: -1, bacia: 1, cara: "triste", olhar: [[0, 0.6], [1, -0.4]], cima: [[0, -0.3], [1, -0.8]], pose: "abraca", inclina: 6 }) + servoDeJoelhos(350, 1225, 2.1, t, { cara: "triste", olhar: 0.7, cima: [[0, -0.4], [1.2, 0.6]], lagrima: 1 }));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  L(16, "Jo 13,12", "Depois de lavar os pés deles,", (t, d) => {
    const c = chao(t, d, 1, 1.06);
    return sala(c, t) + cam(c, clarao(540, 960, 620, 0.7) + roda(t, (n, i) => ({ cara: i % 2 ? "riso" : "feliz", pose: i % 2 ? "peito" : "maos" })) + g(760, 1250, 1.5, bacia(t, 1)) + servo(540, lerp(1240, 1225, t / d), 2.1, t, { pose: [[0, "colo"], [0.6, "enxuga"]], cara: "feliz", olhar: [[0, 0.5], [1, -0.5]] }) + pano(690, 1010, 0.7, t, S(t * 5) * 6));
  }, { tr: "funde", som: [[0.4, "agua"]] }),
  L(16, "Jo 13,12", "Jesus pôs de novo o manto,", (t, d) => {
    const u = ease((t - 0.2) / 0.7);
    return salaPerto(t) + clarao(540, 820, 780, 0.75) + (u > 0.6 ? op(1 - ease((t - 1.1) / 0.6), santo(t, 540, 860, 620, 0.8)) : "") + J(540, 1440, 3, t, { pose: [[0, "oferece"], [0.6, "peito"], [1.2, "maos"]], cara: "feliz", olhar: [[0, 0.5], [1, 0]], cima: -0.2, roupa: u > 0.75 ? {} : { ...SERVO, faixa: "#c9a874" } }) + (u < 1 ? op(1 - ease((u - 0.7) / 0.3), g(lerp(980, 450, u), lerp(1130, 1080, u), 3, mantoNoBanco, lerp(0, -40, u))) : "");
  }, { som: [[0.2, "vento"]] }),
  L(16, "Jo 13,12", "voltou à mesa e lhes disse:", (t, d) => ceia(t, zum(t, d, 1.02, 1.14, 540, 840), { pose: [[0, "maos"], [1, "acolhe"]], fala: [[0, 0], [1.5, 1]], cara: "feliz", olhar: [[0, 0.5], [1.2, -0.5]] }, (n, i) => ({ cara: n === "judas" ? "triste" : "feliz", olhar: n === "judas" ? -0.3 : 0.8, cima: n === "judas" ? -0.6 : 0.2, pose: i % 2 ? "peito" : "maos" }))),
  L(17, "Jo 13,12", "“Entendeis o que eu vos fiz?", (t, d) => salaPerto(t) + clarao(540, 800, 820, 0.75) + J(540, 1460, lerp(3.15, 3.3, ease(t / d)), t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.8, 0.5]] })),
  L(18, "Jo 13,13", "Vós me chamais Mestre e Senhor,", (t, d) => {
    const c = chaves(t, [[0, 420, 820, 1.08], [d, 660, 820, 1.08]]);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 620, 0.6) + ["tome", "joao", "pedro", "andre", "tiago", "filipe"].map((n, i) => ap(n, -130 + i * 268, 1250 + (i % 2) * 26, 2.2, t, { cara: "feliz", pose: ["peito", "ora"][i % 2], olhar: i < 3 ? 0.6 : -0.6, cima: chaves(t, [[0, 0.2], [0.3 + i * 0.15, 0.2], [0.5 + i * 0.15, -0.5], [0.8 + i * 0.15, 0.3]])[0] })).join("") + toalha(1110, servida(t, 1110)));
  }),
  L(18, "Jo 13,13", "e dizeis bem, porque eu o sou.", (t, d) => salaPerto(t, { luz: 0.4 }) + clarao(540, 700, 1000, 0.85) + raios(540, 800, 1200, t, 30, 0.3 * ease(t / 1)) + J(540, 1450, 3.1, t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: 0, cima: 0.1 }), { tr: "funde", som: [[0.4, "coro"]] }),
  L(19, "Jo 13,14", "Pois, se eu, o Senhor e o Mestre,", (t, d) => ceia(t, zum(t, d, 1.2, 1.08, 540, 840), { pose: [[0, "peito"], [1.5, "maos"]], fala: 1, cara: "feliz", olhar: S(t * 1.8) * 0.6 }, (n, i) => ({ cara: n === "judas" ? "triste" : "feliz", olhar: n === "judas" ? -0.3 : 0.8, cima: n === "judas" ? -0.6 : 0.2, pose: i % 2 ? "ora" : "maos" }))),
  L(19, "Jo 13,14", "lavei os vossos pés,", (t, d) => {
    const c = chao(t, d, 1.05, 1.12, 540);
    return sala(c, t, { semLampada: 1 }) + clarao(540, 820, 1000, 0.6) + cam(c, clarao(400, 1000, 560, 0.8) + sentado("tome", 710, 1215, 2, t, { dir: -1, bacia: 1, cara: "feliz", olhar: 0.7, cima: -0.5, pose: "peito" }) + servoDeJoelhos(340, 1225, 2.1, t, { cara: "feliz", olhar: 0.7, cima: -0.2 }) + sentado("bartolomeu", 1050, 1190, 1.65, t, { dir: -1, cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "agua"]] }),
  L(19, "Jo 13,14", "vós também deveis lavar os pés uns dos outros.”", (t, d) => {
    const c = chaves(t, [[0, 400, 920, 1.02], [d, 700, 920, 1.02]]);
    return sala([540, 920, 1.02], t) + cam(c, clarao(560, 980, 760, 0.6) + sentado("mateus", 330, 1200, 1.75, t, { dir: -1, bacia: 1, cara: "riso", olhar: 0.7, cima: -0.4, pose: "peito" }) + apDeJoelhos("pedro", 30, 1215, 1.85, t, { cara: "feliz", olhar: 0.7 }) + sentado("andre", 800, 1200, 1.75, t, { bacia: 1, cara: "riso", olhar: 0.7, cima: -0.4, pose: "maos" }) + apDeJoelhos("joao", 1100, 1215, 1.85, t, { dir: -1, cara: "feliz", olhar: 0.7 }) + sentado("simao", -330, 1190, 1.6, t, { cara: "riso", olhar: 0.7 }) + sentado("tiago", 1430, 1190, 1.6, t, { dir: -1, cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "agua"], [1.3, "agua"]] }),
];
const bacia2 = (t, x, y, s, n) => g(x, y, s, `<ellipse cy="12" rx="104" ry="14" fill="#000" opacity=".2"/><ellipse cy="-62" rx="122" ry="31" fill="#7a4526"/>${n > 0 ? g(0, lerp(18, 0, n), 1, `<ellipse cy="-54" rx="${n1(lerp(60, 108, n))}" ry="${n1(lerp(12, 24, n))}" fill="#6fb4d6"/><ellipse cy="-57" rx="${n1(lerp(50, 96, n))}" ry="${n1(lerp(9, 19, n))}" fill="#a9dcf0"/>${vezes(3, (i) => anel(t * 1.6, i, lerp(50, 98, n), lerp(10, 20, n)))}`) : ""}` + baciaFrente);
