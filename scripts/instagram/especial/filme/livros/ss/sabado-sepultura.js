// inclui: sabado-pecas.js
const mesaDoConselho = (t, l, f = () => ({})) => l.map(([i, x, y, s], k) => chefe(i, x, y, s, t + k, { dir: x < 540 ? 1 : -1, pose: "maos", olhar: 0.6, ...f(k, x) })).join("");
const CONSELHO = [[2, -300, 1120, 1.5], [0, -130, 1130, 1.6], [3, 40, 1120, 1.5], [4, 1040, 1120, 1.5], [1, 1210, 1130, 1.6], [2, 1380, 1120, 1.5]];
const doisLevam = (x, y, s, t, o = {}) => nicodemos(x + 215 * s, y - 8, s * 0.98, t, { dir: 1, anda: o.anda, pose: "levanta", olhar: 0.4, cima: -0.3 }) + g(x, y - 88 * s, 0.95 * s, envolto(1, S(t * 2.2) * 0.8)) + jose(x - 215 * s, y, s, t, { anda: o.anda, pose: "junto", olhar: 0.6, cima: -0.3 });

const planos = [
  Q(0, "Lc 23,50", "Havia um homem chamado José,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return calvario([lerp(620, 560, t / d), 770, 1.02], t, "tarde", { luz: [700, 700, 620] }) + cam([lerp(620, 560, t / d), 770, 1.02], crucificado(880, 990, 0.62, t, { quieto: 1, rosto: 0 })) + cam(c, clarao(400, 900, 520, 0.6) + jose(400, 1360, 2.7, t, { pose: [[0, "maos"], [0.7, "noPeito"]], cara: "triste", olhar: [[0, 0.8], [1.4, 0.2]], cima: [[0, 0.4], [1.4, -0.2]] })) + nome("José", 390, 340, t, 0.35, 120);
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  Q(0, "Lc 23,50", "membro do sinédrio, homem bom e justo,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return conselho(c, t) + cam(c, mesaDoConselho(t, CONSELHO, (k) => ({ fala: Math.floor(t * 2 + k) % 3 === 0 ? 1 : 0 })) + clarao(540, 880, 480, 0.85) + jose(540, 1200, 2.15, t, { pose: "peito", cara: "sereno", olhar: [[0, -0.4], [1.3, 0.4]], cima: 0.1 }));
  }, { tr: "funde" }),
  Q(2, "Lc 23,51", "que não tinha concordado com a decisão dos outros", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return conselho([540, 740, 1.2], t, { semLuz: 1 }) + multiplica("#4a4a80", 0.35) + cam(c, mesaDoConselho(t, [[4, -330, 1200, 1.9], [0, -120, 1190, 1.9], [3, 90, 1200, 1.9], [1, 1000, 1200, 1.9], [2, 1210, 1190, 1.9], [4, 1420, 1200, 1.9]], (k) => ({ pose: [[0, "maos"], [0.3 + k * 0.12, "alto15"]] })) + clarao(540, 900, 520, 0.8) + jose(540, 1330, 2.6, t, { pose: [[0, "maos"], [0.9, "pare"], [2.1, "noPeito"]], cara: "triste", olhar: [[0, -0.7], [1, 0.7], [1.9, 0]] }));
  }, { som: [[0.6, "batida"]] }),
  Q(2, "Lc 23,51", "nem com o que eles tinham feito.", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.03], x = lerp(560, 330, u);
    return viela(c, t, "noite", { luz: 0.4 }) + cam(c, `<rect x="760" y="380" width="1400" height="780" fill="#5c5276"/><path d="M850 1160 V760 Q960 620 1070 760 V1160Z" fill="#ffcf78"/>` + clarao(960, 960, 460, 0.8) + vulto(chefe(0, 930, 1155, 1.4, t, { pose: "maos" }) + chefe(3, 1010, 1160, 1.3, t, { dir: -1, pose: "maos" }), "#4a3448") + `<path d="M850 1160 H1070 L820 1420 H260Z" fill="#ffd27a" opacity=".25"/>` + jose(x, 1240, 2.2, t, { dir: -1, anda: "anda", cara: "triste", olhar: 0.3, cima: -0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  Q(4, "Lc 23,52", "Este homem foi até Pilatos", (t, d) => {
    const u = ease(t / d), c = [540, lerp(810, 770, u), lerp(1.1, 1.02, u)];
    return pretorio(c, t, "tarde") + crepusculo(0.2) + cam(c, vigia(1, 190, 1062, 1.6, t, { olhar: 0.4 }) + vigia(4, 890, 1062, 1.6, t, { dir: -1, olhar: 0.4 }) + clarao(540, 900, 380, 0.7) + jose(540, lerp(1290, 1130, u), lerp(2.3, 1.75, u), t, { anda: "anda", cara: "sereno", cima: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  Q(4, "Lc 23,52", "e lhe pediu o corpo de Jesus.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 560, 790);
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, pilatosSentado(250, 1130, 2.1, t, { pose: [[0, "maos"], [1.2, "queixo"]], olhar: 0.7 }) + clarao(760, 900, 520, 0.7) + jose(760, 1225, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.4, "oferece"], [1.5, "noPeito"]], cara: "triste", fala: [[0, 1], [d - 0.4, 0]], olhar: 0.7, cima: [[0, 0.1], [1.6, -0.3]] }));
  }),
  Q(6, "Jo 19,39", "Veio também Nicodemos,", (t, d) => {
    const x = lerp(560, 740, t / d), c = [540, 780, 1.04];
    return viela([lerp(480, 580, t / d), 780, 1.04], t, "tarde") + crepusculo(0.4) + cam(c, clarao(x - 100, 900, 620, 0.75) + g(x - 390, 1235, [1.85, 1.85], jumento(t, 1)) + g(x - 470, 1070, 0.85, vaso("#c2703f")) + g(x - 330, 1070, 0.85, vaso("#8a5a7a")) + nicodemos(x, 1235, 2.2, t, { anda: "anda", pose: "lampada", mao: lanterna(t, 0.8), cara: "triste", olhar: 0.6 })) + nome("Nicodemos", 540, 340, t, 0.4, 104);
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  Q(6, "Jo 19,39", "aquele que antes tinha ido de noite procurar Jesus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return lembranca(aldeia([540, 760, 1.05], t, "noite", 0.5) + clarao(540, 930, 700, 0.8) + cam(c, J(330, 1290, 2.4, t, { ajoelha: 1, pose: "prega", fala: 1, cara: "feliz", olhar: 0.7 }) + nicodemos(780, 1290, 2.35, t, { dir: -1, ajoelha: 1, pose: [[0, "maos"], [1, "queixo"]], cara: "feliz", olhar: 0.7, cima: 0.1 }) + g(555, 1235, 1.5, vela15(t))), 0.75);
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  Q(8, "Jo 19,39", "trazendo uma mistura de mirra e aloés,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820);
    return viela([540, 740, 1.25], t, "tarde") + crepusculo(0.45) + cam(c, clarao(560, 900, 600, 0.8) + nicodemos(300, 1360, 2.6, t, { pose: [[0, "maos"], [0.6, "leva"]], cara: "triste", olhar: 0.7, cima: -0.3 }) + g(690, 1250, 1.75, vaso("#c2703f")) + g(960, 1265, 1.5, vaso("#8a5a7a")) + g(1250, 1250, 1.6, vaso("#5f8f9a")) + aroma(820, 960, t, 8, 460, 240));
  }),
  Q(8, "Jo 19,39", "de quase cem medidas.", (t, d) => {
    const u = ease(t / (d * 0.7)), c = [540, 780, lerp(1, 1.06, t / d)];
    return calvario(c, t, "tarde", { semCidade: 1, luz: [540, 760, 700] }) + crepusculo(0.35) + cam(c, clarao(540, 900, 520, 0.8) + vezes(5, (i) => g([850, 990, 1130, 920, 1070][i], [1215, 1225, 1215, 1255, 1262][i], 1 * pop(t, 0.05 + i * 0.12, 0.35), vaso(["#c2703f", "#8a5a7a", "#5f8f9a", "#b5894a", "#a8643a"][i]))) + jose(lerp(160, 260, u), 1235, 2.15, t, { anda: u < 0.95 ? "anda" : 0, pose: "oferece", cara: "triste", olhar: 0.7 }) + nicodemos(lerp(760, 640, u), 1240, 2.1, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: "oferece", cara: "triste", olhar: 0.7 }));
  }, { som: [[0.2, "batida"]] }),
  Q(10, "Lc 23,53", "Depois de descê-lo da cruz,", (t, d) => {
    const c = [540, 760, lerp(1.12, 1, ease(t / d))];
    return calvario(c, t, "tarde", { luz: [540, 520, 1000] }) + crepusculo(0.25) + cam(c, clarao(540, 540, 680, 0.8) + g(420, 1012, 1.05, escada(500), -12) + g(660, 1012, 1.05, escada(500), 12) + crucificado(540, 1000, 1.1, t, { vazia: 1, lencol: 1 }) + vulto(jose(210, 1115, 1.05, t, { pose: "suspende", cima: 0.8 }) + nicodemos(870, 1115, 1.05, t, { dir: -1, pose: "suspende", cima: 0.8 }) + P("maria", 60, 1135, 0.95, t, { pose: "ora", inclina: 8, roupa: { aureola: 0 } }) + P("evangelista", -60, 1135, 1, t, { pose: "abraca", roupa: { aureola: 0 } }) + dama(0, 1010, 1135, 0.95, t, { dir: -1, ajoelha: 1, pose: "ora" }), "#3a2438"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(10, "Lc 23,53", "envolveu-o num lençol", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860), u = ease((t - 0.1) / 0.8);
    return horto(c, t, "tarde", { flor: 0.7 }) + crepusculo(0.4) + cam(c, clarao(540, 980, 640, 0.9) + jose(270, 1150, 2, t, { ajoelha: 1, pose: "junto", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 8 }) + nicodemos(810, 1150, 2, t, { dir: -1, ajoelha: 1, pose: "junto", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 8 }) + g(540, 1120, 1.75, `<ellipse cy="40" rx="230" ry="22" fill="#000" opacity=".16"/><rect x="-220" y="14" width="440" height="40" rx="12" fill="#b8a39c"/>` + envolto()) + op(1 - u, g(540, 780 + 260 * u, 1.15, lencolAberto(t, 300, 210 * (1 - u) + 60))) + g(-40, 1220, 1, vaso("#c2703f")) + g(1120, 1220, 1, vaso("#8a5a7a")));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(10, "Lc 23,53", "e o colocou num sepulcro cavado na rocha,", (t, d) => {
    const u = ease(t / d), c = [lerp(500, 580, u), 790, 1.02], x = lerp(270, 420, u);
    return horto(c, t, "tarde", { tumulo: [1010, 1160, 1.45, 1, 0], semCruz: 0, flor: 0.7 }) + crepusculo(0.45) + cam(c, clarao(980, 1010, 330, 0.75) + g(890, 1205, 1.1, lanterna(t)) + clarao(x, 960, 520, 0.7) + doisLevam(x, 1245, 1.65, t, { anda: "anda" }));
  }, { tr: "funde", som: [[0.3, "passos"], [1.3, "passos"]] }),
  Q(10, "Lc 23,53", "onde ninguém ainda tinha sido posto.", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.12], [d, 790, 830, 1]]);
    return dentro(c, t, { semPanos: 1, luz: 0.45 }) + multiplica("#6a5f9a", 0.55) + cam(c, clarao(920, 940, 640, 0.9) + g(920, 960, 1.5, envolto()) + g(540, 975, 1.1, lanterna(t)) + clarao(540, 960, 240, 0.7) + nicodemos(300, 1240, 1.9, t, { pose: "ora", cara: "triste", olhar: 0.6, inclina: 9 }) + jose(530, 1260, 1.95, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.6, inclina: 8 }));
  }, { tr: "funde" }),
  Q(14, "Mt 27,60", "Depois rolou uma grande pedra", (t, d) => {
    const u = ease(t / (d * 1.05)), px = lerp(1180, 660, u);
    const c = [540, 780, lerp(1.04, 1.1, t / d)];
    return ret("#191430") + cam(c, `<clipPath id="porta-s"><path d="M240 1200 V640 Q250 380 540 380 Q830 380 840 640 V1200Z"/></clipPath><g clip-path="url(#porta-s)">` + horto([540, 780, 1], t, "tarde", { flor: 0.6 }) + jose(px + 330, 1235, 2, t, { dir: -1, anda: "anda", pose: "empurra", cara: "triste", tomba: 8, olhar: 0.6 }) + g(px, 850, 2.75, rochedo(1, -px * 0.3)) + `</g><path d="M240 1200 V640 Q250 380 540 380 Q830 380 840 640 V1200" fill="none" stroke="#40355c" stroke-width="44"/>` + `<path d="M260 1200 H820 L${n1(1050)} 1700 H30Z" fill="#ffd9a0" opacity="${n1(0.34 * (1 - u))}"/>` + vezes(7, (i) => `<path d="M${i % 2 ? 930 + (i % 3) * 170 : -60 - (i % 3) * 160} ${430 + i * 100} q50 -30 110 0" stroke="#2c2549" stroke-width="16" fill="none" stroke-linecap="round"/>`)) + clarao(540, 820, 620 * (1 - 0.75 * u), 0.5);
  }, { tr: "funde", som: [[0.2, "batida"], [1.2, "batida"]] }),
  Q(14, "Mt 27,60", "até a entrada do sepulcro e retirou-se.", (t, d) => {
    const u = ease((t - 0.5) / (d - 0.5)), c = [540, 790, lerp(1.1, 1, t / d)];
    return horto(c, t, "madrugada", { tumulo: [430, 1165, 1.5, 0, 0], semCruz: 0, flor: 0.7 }) + noiteFunda(0.35) + cam(c, clarao(860, 940, 420, 0.5) + estrelinha(250, 330, 1.6 + 0.2 * S(t * 3), 0, 0.9) + nicodemos(lerp(1010, 1210, u), 1230, 1.7, t, { anda: "anda", pose: "lampada", mao: lanterna(t, 0.8), olhar: 0.4, cima: -0.4 }) + jose(lerp(800, 1010, u), 1240, 1.75, t, { anda: t > 0.5 ? "anda" : 0, cara: "triste", olhar: [[0, -0.8], [1, -0.8], [1.6, 0.4]], cima: -0.3 }));
  }, { tr: "funde", som: [[0.3, "batida"], [1.4, "passos"]] }),
  Q(16, "Lc 23,55", "As mulheres que tinham vindo com Jesus da Galileia", (t, d) => {
    const c = [540, 780, 1.03], x = lerp(-10, 90, t / d);
    return calvario([lerp(520, 580, t / d), 780, 1.03], t, "tarde", { semCidade: 1, luz: [840, 760, 620] }) + crepusculo(0.4) + cam(c, clarao(540, 900, 640, 0.75) + ["mulher2", "idosa"].map((q, i) => P(q, x - 120 + i * 1010, 1205, 1.75, t, { anda: "anda", cara: "triste", olhar: 0.4, cima: -0.3, k: i })).join("") + dama(2, x + 180, 1230, 2, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + dama(1, x + 620, 1230, 2, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + dama(0, x + 400, 1250, 2.15, t, { anda: "anda", cara: "triste", lagrima: 1, olhar: 0.5, cima: 0.1 }));
  }, { tr: "funde", som: [[0.3, "passos"], [1.4, "passos"]] }),
  Q(16, "Lc 23,55", "acompanharam José e observaram o sepulcro", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)];
    return horto(c, t, "tarde", { tumulo: [840, 1130, 1.15, 1, 0], semCruz: 0, flor: 0.7 }) + crepusculo(0.45) + cam(c, clarao(820, 1000, 300, 0.85) + vulto(jose(790, 1130, 1.05, t, { pose: "lampada", mao: lanterna(t, 0.7), dir: -1 }), "#4a3448") + g(150, 1290, 2.2, oliveira15(t, 1, ["#5f7a5c", "#6f8a68", "#84a07a"])) + clarao(330, 960, 420, 0.5) + dama(1, 170, 1290, 2, t, { cara: "triste", pose: "abraca", olhar: 0.8 }) + dama(0, 390, 1300, 2.1, t, { cara: "triste", pose: "noPeito", olhar: 0.8 }));
  }, { tr: "funde" }),
  Q(16, "Lc 23,55", "e como o corpo de Jesus tinha sido colocado nele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return horto([540, 740, 1.3], t, "tarde", { flor: 0 }) + crepusculo(0.6) + cam(c, clarao(900, 900, 720, 0.75) + dama(1, 230, 1420, 2.7, t, { cara: "triste", pose: "abraca", olhar: 0.8 }) + dama(0, 680, 1440, 2.9, t, { cara: "triste", lagrima: 1, pose: "ora", olhar: 0.8, cima: [[0, 0.1], [1.6, -0.4]] }));
  }),
  Q(19, "Lc 23,56", "Depois voltaram e prepararam aromas e bálsamos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 830);
    return casinhaDentro(c, t) + cam(c, clarao(540, 940, 620, 0.9) + dama(2, 170, 1195, 1.95, t, { pose: "carrega", mao: "", cara: "triste", olhar: 0.6, cima: -0.4 }) + g(178, 1025, 1, jarro("#b06a94", 0.9)) + dama(1, 910, 1195, 1.95, t, { dir: -1, pose: "amassa15", cara: "triste", olhar: 0.6, cima: -0.5 }) + dama(0, 540, 1200, 2.1, t, { pose: "amassa15", cara: "triste", olhar: S(t) * 0.3, cima: -0.6 }) + P("idosa", -190, 1190, 1.75, t, { pose: "maos", cara: "triste", olhar: 0.6 }) + P("mulher2", 1270, 1190, 1.8, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6 }) + g(540, 1220, 1, mesa(520, g(-380, -24, 0.9, jarro("#5f9fb0", 1) ) + g(-250, -20, 1, vela15(t)) + g(0, -20, 1.15, `<path d="M-62 -52 H62 Q58 0 24 4 H-24 Q-58 0 -62 -52Z" fill="#b5a89c"/><ellipse cy="-52" rx="62" ry="15" fill="#d6cabc"/><ellipse cy="-50" rx="46" ry="9" fill="#a8743a"/><path d="M8 -52 L${n1(34 + S(t * 5) * 14)} -124" stroke="#8a7a6c" stroke-width="16" stroke-linecap="round"/>`) + g(220, -62, 1, jarro("#d98a4a", 0.9)) + g(370, -20, 1, `<path d="M-50 0 Q-46 -40 0 -44 Q46 -40 50 0Z" fill="#6fa85a"/><path d="M-24 -34 l-8 -34 M0 -42 l4 -40 M22 -36 l14 -32" stroke="#5f8f4a" stroke-width="8" stroke-linecap="round"/>`))) + aroma(540, 990, t, 6, 260, 200));
  }, { tr: "funde", som: [[0.6, "batida"]] }),
  Q(20, "Lc 23,56", "E no sábado ficaram sem fazer coisa alguma,", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return casaDentro(c, t) + multiplica("#8f8fc4", 0.35) + cam(c, feixe(860, 560, 420, 1300, 90, 330, 0.4) + dama(1, 200, 1215, 1.95, t, { ajoelha: 1, pose: "maos", cara: "triste", olhar: 0.3, cima: -0.5 }) + dama(0, 480, 1225, 2.05, t, { ajoelha: 1, pose: "noPeito", cara: "triste", olhar: 0.5, cima: 0.3 }) + g(850, 1210, 1, mesa(210, [0, 1, 2].map((i) => g(-120 + i * 120, -52, 0.9, jarro(JARROS[i], 1))).join("")))) + poeira(t * 0.4, 16, "#fff3d0");
  }, { tr: "funde", som: [[0.5, "passaros"]] }),
  Q(20, "Lc 23,56", "segundo a Lei.", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return ret("#3a2c4c") + cam(c, clarao(540, 820, 900, 0.9) + g(540, 780, 1.55, rolo(t + 2, 1, 1, 6)) + g(130, 1130, 2.1, vela15(t)) + g(950, 1130, 2.1, vela15(t + 1)) + clarao(130, 950, 260, 0.7) + clarao(950, 950, 260, 0.7) + `<path d="M-900 1130 H2100 V2400 H-900Z" fill="#efe6d6"/><path d="M-900 1130 H2100 V1150 H-900Z" fill="#fffaf0"/>`);
  }, { tr: "funde" }),
];
