// inclui: 6-pecas.js
const sin6 = (c, t, dentro = "") => sinag(c, t, "dia") + cam(c, dentro);
const olhar6 = (t, k) => [[0, -0.7], [1.2 + k * 0.1, 0.7]];

const planos = [
  L6("a", 1, "Num sábado, o segundo depois do primeiro,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return trigal6(c, t, "ouro", g(800, 1210, 1.4, vaca(t)) + g(300, 1180, 1.1, `<path d="M-120 0 L60 -120 M20 -94 L120 0 M60 -120 L150 -176" stroke="#7d5230" stroke-width="22" stroke-linecap="round"/><path d="M-120 0 l-50 30 l70 10Z" fill="#8a8f9c"/>`)) + clarao(540, 620, 520, 0.7) + bando(200 + 300 * t / d, 420, t, 5, "#8a5a34");
  }, { tr: "luz", musica: "caminho", som: [[0.3, "passaros"], [1, "vento"]] }),
  L6("a", 1, "Jesus passava pelas plantações de trigo.", (t, d) => {
    const u = 130 * t / d, c = [540, 780, 1.03];
    return trigal6(c, t, "dia", J(590 + u, 1250, 2.35, t, { anda: "anda", pose: "lado6", cara: "riso", olhar: 0.4 }) + ap("andre", 285 + u, 1250, 2.15, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + ap("tiago", -190 + u, 1250, 2.15, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + ap("tadeu", -440 + u, 1250, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.5 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "vento"]] }),
  L6("b", 1, "Os seus discípulos colhiam espigas,", (t, d) => {
    const c = vai(t, d, 510, 570, 1.03), p = (k) => g(0, -30, 0.55, trigo(t, k), S(t * 6 + k) * 12);
    return trigal6(c, t, "dia", ap("pedro", 250, 1250, 2.3, t, { pose: "leva7", mao: p(1), cara: "riso", olhar: 0.4 }) + ap("filipe", 545, 1250, 2.25, t, { pose: "ergue7", mao: p(3), cara: "riso", olhar: -0.4 }) + ap("menor", 840, 1250, 2.2, t, { dir: -1, pose: "leva7", mao: p(5), cara: "feliz", olhar: 0.4 }) + ap("mateus", -130, 1250, 2.15, t, { pose: "leva7", mao: p(2), cara: "feliz" }) + ap("simao", 1200, 1250, 2.15, t, { dir: -1, pose: "leva7", mao: p(4), cara: "riso" }));
  }, { som: [[0.3, "vento"], [0.9, "papel"]] }),
  L6("b", 1, "debulhavam as espigas com as mãos", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), k = S(t * 9) * 26;
    return trigal6(c, t, "dia", "", { trilha: 0 }) + clarao(540, 760, 520, 0.7) + cam(c, maozona(330, 860 + k * 0.4, -8, 2.5, "#5f7fae", PELE[1]) + vezes(16, (i) => `<ellipse cx="${n1(470 + (i % 8) * 24 + k * 0.4)}" cy="${n1(770 - (i % 3) * 16)}" rx="15" ry="9" fill="${i % 2 ? "#f0c964" : "#d99f38"}" transform="rotate(${i * 40} ${470 + (i % 8) * 24} ${770 - (i % 3) * 16})"/>`) + maozona(760, 750 - k * 0.4, 172, 2.5, "#5f7fae", PELE[1]) + vezes(18, (i) => { const u = (t * 0.7 + i / 18) % 1; return `<path d="M${n1(560 + 480 * u + S(i * 3) * 60)} ${n1(700 - 420 * u * (0.4 + sem(i)))} l16 -8" stroke="#f7e3a0" stroke-width="8" stroke-linecap="round" opacity="${n1(10 * (1 - u)) / 10}"/>`; }));
  }, { tr: "funde", som: [[0.2, "papel"], [0.8, "papel"]] }),
  L6("b", 1, "e comiam os grãos.", (t, d) => {
    const c = zum(t, d, 1.03, 1.09);
    return trigal6(c, t, "dia", ap("tome", 340, 1270, 2.6, t, { pose: "boca", cara: "feliz", olhar: 0.6 }) + ap("joao", 760, 1270, 2.6, t, { dir: -1, pose: "boca", cara: "reza", olhar: 0.5 }) + ap("bartolomeu", -130, 1250, 2.2, t, { pose: "barriga", cara: "riso", olhar: 0.6 }) + ap("andre", 1240, 1250, 2.2, t, { dir: -1, pose: "boca", cara: "riso", olhar: 0.6 })) + g(lerp(700, 560, t / d), 420, 0.8, ave(t, "#8a5a34"));
  }, { som: [[0.3, "risada"]] }),
  L6("a", 2, "Alguns dos fariseus lhes disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return trigal6(c, t, "dia", doutores(t, [[1, 330], [3, 740]], 1250, 2.4, (i) => ({ dir: i ? -1 : 1, pose: i ? "queixo" : "fala7", fala: i ? 0 : 1, cara: "surpresa", olhar: 0.3 })) + doutores(t, [[0, 1230]], 1250, 2.2, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.4 }) + ap("tome", -140, 1250, 2.2, t, { pose: "boca", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  L6("b", 2, "“Por que fazeis o que não é permitido", (t, d) => {
    const c = vai(t, d, 580, 510, 1.05);
    return trigal6(c, t, "dia", doutores(t, [[1, 760]], 1250, 2.45, { dir: -1, pose: "aponta7", fala: 1, cara: "surpresa", olhar: 0.6, cima: -0.7 }) + ap("pedro", 280, 1250, 2.35, t, { pose: "leva7", mao: g(0, -30, 0.55, trigo(t, 1)), cara: "surpresa", olhar: 0.6 }) + ap("filipe", -200, 1250, 2.15, t, { pose: "maos", cara: "surpresa", olhar: 0.6 }) + vezes(6, (i) => g(420 + i * 36, 1262 + (i % 2) * 12, 0.4, trigo(t, i), 80 + i * 12)), { yf: 1480 });
  }, {}),
  L6("b", 2, "no sábado?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaZ(c, t, "noite") + cam(c, clarao(540, 960, 520, 0.8) + quem("mara", 250, 1200, 2.2, t, { pose: "ora", cara: "reza", olhar: 0.6 }) + quem("eli", 830, 1200, 2.2, t, { dir: -1, pose: "peito", cara: "reza", olhar: 0.6 }) + quem("menina2", 540, 1200, 2.2, t, { pose: "maos", cara: "feliz", olhar: S(t * 2) * 0.5 }) + g(540, 1220, 1.5, mesa(330, g(-90, -30, 1, vela(t, 1, 1)) + g(90, -30, 1, vela(t + 1, 1, 1)) + g(0, -30, 0.9, pao6(1)))));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L6("a", 3, "Jesus lhes respondeu: “Não lestes", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return trigal6(c, t, "dia", clarao(420, 820, 520, 0.5) + J(400, 1290, 2.8, t, { pose: "leva7", fala: 1, cara: "feliz", olhar: 0.6, mao: g(10, 40, 0.24, rolo(t + 3, 1, 0.8)) }) + doutores(t, [[1, 850]], 1260, 2.3, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }) + doutores(t, [[3, 1250]], 1250, 2.2, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno", som: [[0.6, "papel"]] }),
  L6("b", 3, "o que Davi fez quando teve fome,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return deserto(c, t, "tarde") + cam(c, davi6(540, 1235, 2.35, t, { pose: "barriga", cara: "triste", olhar: S(t * 1.8) * 0.6 }) + g(300, 1225, 1, saco(1, "#9a7b5a")) + g(840, 1230, 0.9, pedra(1)) + g(-170, 1220, 1.3, palmeira(t))) + nomeL("Davi", 540, 370, 140, t, 0.4);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L6("b", 3, "ele e os que estavam com ele?", (t, d) => {
    const c = vai(t, d, 510, 570, 1.03);
    return ermo(c, t, "noite") + cam(c, clarao(540, 1130, 520, 0.8) + cia6(0, 220, 1215, 2.1, t, { ajoelha: 1, pose: "queixo", cara: "triste", olhar: 0.6 }) + cia6(1, 860, 1215, 2.1, t, { dir: -1, ajoelha: 1, pose: "barriga", cara: "triste", olhar: 0.6 }) + davi6(540, 1170, 2.2, t, { pose: "maos", cara: "triste", olhar: S(t * 2) * 0.5 }) + g(540, 1255, 1.25, fogueira2(t)) + cia6(2, -150, 1215, 2, t, { ajoelha: 1, pose: "peito", cara: "reza" }) + cia6(0, 1230, 1215, 2, t, { dir: -1, ajoelha: 1, pose: "barriga", cara: "triste" }));
  }, { som: [[0.2, "vento"]] }),
  L6("a", 4, "Ele entrou na casa de Deus,", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.1, u)];
    return ermo(c, t, "noite") + cam(c, clarao(540, 900, 760, 0.9) + `<path d="M140 1180 L220 470 Q540 300 860 470 L940 1180Z" fill="#8a4a5a"/><path d="M220 470 Q540 300 860 470 L878 640 Q540 500 202 640Z" fill="#6a4a80"/>${vezes(7, (i) => `<path d="M${n1(250 + i * 97)} ${n1(452 - 70 * S(PI * (i + 0.5) / 7))} L${n1(180 + i * 120)} 1180" stroke="${OURO}" stroke-width="6" opacity=".5"/>`)}<path d="M400 1180 Q430 760 540 700 Q650 760 680 1180Z" fill="#ffe7a8"/>` + davi6(lerp(300, 520, u), 1240, lerp(2.2, 1.8, u), t, { anda: "anda", pose: "peito", cara: "feliz", cima: 0.4, olhar: 0.4 }));
  }, { tr: "luz", som: [[0.2, "passos"], [0.8, "coro"]] }),
  L6("a", 4, "tomou os pães da proposição,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.7) / 0.7);
    return tendaSanta6(c, t, g(540, 1130, 1.25, mesaPaes6(t, 11)) + quem("sacer", 840, 1250, 2.15, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.6 }) + davi6(230, 1250, 2.2, t, { pose: [[0, "maos"], [0.7, "oferece"]], cara: "surpresa", olhar: 0.7 }) + g(lerp(700, 375, u), lerp(930, 965, u) - 90 * S(PI * u), 1.15, pao6(1)) + g(-190, 1240, 1.2, menora(t)) + g(1270, 1240, 1.2, menora(t + 1)));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  L6("a", 4, "comeu e deu aos que estavam com ele,", (t, d) => {
    const c = vai(t, d, 510, 570, 1.03);
    return ermo(c, t, "noite") + cam(c, clarao(540, 1080, 520, 0.8) + davi6(540, 1235, 2.3, t, { pose: [[0, "boca"], [1.1, "oferece"]], cara: "riso", olhar: [[0, 0], [1.1, 0.7]], mao: g(20, -10, 0.55, pao6(1)) }) + cia6(0, 235, 1240, 2.15, t, { pose: "leva7", mao: g(0, -10, 0.55, pao6(1)), cara: "riso", olhar: 0.6 }) + cia6(1, 850, 1240, 2.15, t, { dir: -1, pose: "leva7", mao: g(0, -10, 0.55, pao6(1)), cara: "riso", olhar: 0.6 }) + cia6(2, -140, 1240, 2.1, t, { pose: "boca", cara: "riso" }) + cia6(0, 1220, 1240, 2.1, t, { dir: -1, pose: "boca", cara: "riso" }));
  }, { tr: "desliza", som: [[0.6, "risada"]] }),
  L6("a", 4, "embora só os sacerdotes pudessem comer esses pães.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return tendaSanta6(c, t, g(540, 1090, 1.05, mesaPaes6(t, 12)) + quem("sacer", 235, 1250, 2.25, t, { pose: "ora", cara: "reza", olhar: 0.5 }) + quem("levita", 850, 1250, 2.2, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.5 }) + g(-190, 1240, 1.2, menora(t)) + g(1270, 1240, 1.2, menora(t + 1)) + fumo(540, 760, t, 420, 0.35, 5));
  }, { som: [[0.3, "coro"]] }),
  L6("b", 5, "E acrescentou: “O Filho do Homem", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return trigal6(c, t, "ouro", clarao(540, 720, 760, 0.9) + raios(540, 720, 1100, t, 26, 0.3) + J(540, 1300, 2.9, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: S(t * 1.8) * 0.5 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L6("b", 5, "é Senhor também do sábado.”", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return planicie6(c, t, "ouro", g(-60, 1120, 1.5, arvore(t, 1)) + g(1130, 1120, 1.5, arvore(t, 3)) + clarao(540, 820, 620, 0.8) + J(540, 1200, 2.4, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }) + quem("noe", 215, 1262, 2.05, t, { ajoelha: 1, pose: "peito", cara: "riso", olhar: 0.5 }) + quem("menina", 860, 1265, 2.2, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.5, cima: 0.4 }) + g(-240, 1245, 1.4, vaca(t)) + quem("rute", 1210, 1240, 2, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "reza" })) + bando(160 + 260 * t / d, 420, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "passaros"], [0.9, "coro"]] }),
  L6("a", 6, "Noutro sábado, Jesus entrou na sinagoga e ensinava.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sin6(c, t, degrau(540, 1220, 520) + J(540, 1180, 2.4, t, { pose: "leva7", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6, mao: g(10, 40, 0.24, rolo(t + 3, 1, 0.8)) }) + quem("mulher2", 200, 1290, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + quem("idoso", 885, 1290, 2, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7 }) + alas(t, ["dan", "rute", "eli", "noe"], 1270, 2, { cara: "feliz" }));
  }, { tr: "funde", som: [[0.3, "passos"], [0.9, "papel"]] }),
  L6("a", 6, "Estava ali um homem", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sin6(c, t, colunaT(210, 1230, 1500, 1.5) + ele6(520, 1245, 2.4, t, { pose: "noPeito5", cara: "triste", olhar: S(t * 2) * 0.5 }) + quem("menina2", 820, 1262, 2.25, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: 0.5 }) + quem("moco", 1230, 1240, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.3, "passos"]] }),
  L6("a", 6, "que tinha a mão direita paralisada.", (t, d) => {
    const c = vai(t, d, 590, 500, 1.05);
    return salaZ(c, t, "dia") + multiplica("#8a86a8", 0.35) + cam(c, ele6(330, 1240, 2.6, t, { pose: "leva7", cara: "triste", olhar: 0.4, cima: -0.7 }) + `<rect x="560" y="1010" width="620" height="40" rx="10" fill="#8a5a34"/><path d="M610 1050 V1240 M1120 1050 V1240" stroke="#6b4426" stroke-width="30"/>` + g(720, 960, 1.1, `<rect x="-14" y="-90" width="28" height="140" rx="10" fill="#a56d3f"/><rect x="-60" y="-120" width="120" height="52" rx="10" fill="#8a8f9c"/>`, 84) + g(960, 990, 1, `<path d="M-120 0 H60 L120 -30 V20 H-120Z" fill="#b9bcc6"/><path d="M60 -20 h60 v50 h-60Z" fill="#8a5a34"/>`) + `<path d="M600 1010 L690 880 M600 1010 L640 850 M600 960 Q640 950 660 900" stroke="#fff" stroke-width="4" opacity=".6" fill="none"/>`);
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  L6("a", 7, "Os escribas e os fariseus observavam Jesus", (t, d) => {
    const c = vai(t, d, 515, 565, 1.03);
    return sin6(c, t, doutores(t, [[0, 235], [4, 540], [2, 845], [1, -110], [3, 1190]], 1240, 2.2, (i) => ({ pose: ["maos", "queixo", "peito", "queixo", "maos"][i % 5], cara: "surpresa", olhar: olhar6(t, i) })));
  }, { tr: "desliza", musica: "tenso", som: [[0.3, "sombra"]] }),
  L6("a", 7, "para ver se ele curaria no sábado,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), b = pop(t, 0.4, 0.5);
    return sin6(c, t, doutores(t, [[2, 330], [1, 720]], 1290, 2.55, (i) => ({ dir: i ? -1 : 1, pose: i ? "queixo" : "cochicha", cara: "surpresa", olhar: 0.6 }))) + balao(800, 370, 0.95 * b, g(-10, -30, 1, `<path d="M-64 60 V-30 M-22 60 V-70 M20 60 V-66 M60 60 V-26" stroke="${PELE[1]}" stroke-width="32" stroke-linecap="round"/><rect x="-80" y="10" width="156" height="84" rx="34" fill="${PELE[1]}"/><path d="M-84 60 L-120 10" stroke="${PELE[1]}" stroke-width="30" stroke-linecap="round"/>`) + estrelinha(96, -110, 1.6, t * 60) + estrelinha(-104, -100, 1.2, -t * 60));
  }, { tr: "funde", som: [[0.4, "estouro"]] }),
  L6("a", 7, "porque queriam um motivo para acusá-lo.", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return sin6(c, t, doutores(t, [[4, 540]], 1270, 2.7, { pose: "escreve", cara: "triste", olhar: S(t * 2) * 0.4, cima: -0.7 }) + g(560, 1090, 1.5, `<path d="M-190 -60 H190 L220 70 H-220Z" fill="#8a5a34"/><path d="M-160 -42 H160 L182 52 H-182Z" fill="#4a3a34"/>${vezes(4, (i) => `<path d="M${-140 - i * 5} ${-24 + i * 22} H${n1(-140 + cl(t * 1.3 - i * 0.4) * (250 - i * 20))}" stroke="#d9c9a8" stroke-width="7" stroke-linecap="round"/>`)}`) + g(lerp(560, 700, (t * 1.2) % 1), 1050, 1.1, `<path d="M0 0 L46 -150" stroke="#d9a94a" stroke-width="15" stroke-linecap="round"/>`));
  }, { som: [[0.3, "papel"], [1, "papel"]] }),
  L6("a", 8, "Mas Jesus conhecia os pensamentos deles", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), f = (x, y) => `<path d="M${x} ${y} Q${(x + 540) / 2} ${y - 160} 540 700" stroke="#ffe9a8" stroke-width="7" fill="none" stroke-dasharray="4 22" stroke-linecap="round" stroke-dashoffset="${n1(-t * 60)}" opacity=".9"/>`;
    return sin6(c, t, doutores(t, [[0, -120], [3, 1190], [2, -380], [1, 1440]], 1235, 2, { pose: "maos", cara: "surpresa", olhar: 0.5 }) + f(-120, 760) + f(1190, 760) + f(180, 620) + f(900, 620) + clarao(540, 700, 460, 0.7) + J(540, 1300, 2.8, t, { pose: "peito", cara: "feliz", olhar: [[0, -0.7], [d * 0.55, 0.7]] }));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "vento"]] }),
  L6("a", 8, "e disse ao homem da mão paralisada:", (t, d) => {
    const c = zum(t, d, 1.03, 1.09);
    return sin6(c, t, clarao(330, 800, 420, 0.5) + J(300, 1250, 2.45, t, { pose: "maos", fala: 1, cara: "riso", olhar: 0.7 }) + ele6(790, 1250, 2.3, t, { dir: -1, ajoelha: 0.6, pose: "noPeito5", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + quem("menina2", 1240, 1262, 2.1, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.7 }) + doutores(t, [[1, -120]], 1240, 2.1, { pose: "queixo", cara: "surpresa" }));
  }, {}),
  L6("b", 8, "“Levanta-te e fica de pé aqui no meio.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1);
    return sin6(c, t, `<ellipse cx="650" cy="1235" rx="${n1(300 * u)}" ry="${n1(60 * u)}" fill="#ffe7a8" opacity=".85"/><ellipse cx="650" cy="1235" rx="${n1(230 * u)}" ry="${n1(44 * u)}" fill="none" stroke="#c9704a" stroke-width="12" stroke-dasharray="30 18"/>` + feixe(650, -200, 650, 1235, 120, 300 * u, 0.5) + J(260, 1250, 2.4, t, { pose: "aponta7", fala: 1, cara: "riso", olhar: 0.7, cima: -0.3 }) + quem("idosa", -150, 1240, 2.1, t, { pose: "maos", olhar: 0.7 }) + ele6(1205, 1245, 2.2, t, { dir: -1, pose: "noPeito5", cara: "surpresa", olhar: 0.7 }) + quem("menina2", 1412, 1262, 2.1, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L6("b", 8, "Ele se levantou e ficou de pé.", (t, d) => {
    const u = ease(t / (d * 0.6)), c = [540, 780, lerp(1.02, 1.1, t / d)];
    return sin6(c, t, `<ellipse cx="540" cy="1235" rx="300" ry="60" fill="#ffe7a8" opacity=".85"/><ellipse cx="540" cy="1235" rx="230" ry="44" fill="none" stroke="#c9704a" stroke-width="12" stroke-dasharray="30 18"/>` + feixe(540, -200, 540, 1235, 120, 300, 0.5) + ele6(lerp(900, 540, u), 1240, 2.5, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "noPeito5", cara: "surpresa", olhar: 0.4 }) + J(-60, 1240, 2.2, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + quem("menina2", 1170, 1262, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + quem("eli", -330, 1240, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.5, "passos"]] }),
  L6("a", 9, "Então Jesus lhes disse: “Eu vos pergunto:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return sin6(c, t, clarao(540, 760, 520, 0.6) + J(540, 1300, 2.85, t, { pose: "fala7", fala: 1, cara: "feliz", olhar: S(t * 1.8) * 0.7 }) + doutores(t, [[1, -100], [3, 1190]], 1240, 2.1, { pose: "peito", cara: "surpresa" }));
  }, { tr: "funde" }),
  L6("a", 9, "no sábado é permitido fazer o bem ou o mal,", (t, d) => {
    const c = zum(t, d, 1, 1.05), h = d * 0.62, u = ease(t / 1.2), v = ease((t - h) / 0.7);
    const pl = (cr, mur, cor, fl) => `<path d="M0 0 Q${n1(10 + 40 * mur)} ${n1(-120 * cr)} ${n1(90 * mur)} ${n1(-260 * cr + 120 * mur)}" stroke="${cor}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M4 ${n1(-90 * cr)} q-90 -50 -110 10 q60 40 110 -10Z M6 ${n1(-150 * cr)} q90 -60 116 0 q-56 46 -116 0Z" fill="${cor}"/>${fl}`;
    return cam(c, `<rect x="-1500" y="-500" width="2040" height="3200" fill="#bfe3f2"/><rect x="540" y="-500" width="2040" height="3200" fill="#5a5470"/><rect x="-1500" y="1080" width="2040" height="1600" fill="#8cc063"/><rect x="540" y="1080" width="2040" height="1600" fill="#6b5f5a"/><path d="M540 -500 V2600" stroke="#fff" stroke-width="16"/>`) + cam(c, g(290, 1130, 1.3, pl(0.5 + 0.5 * u, 0, "#4f9a55", g(0, -270 * (0.5 + 0.5 * u), 1.1 * u, flor(t, 1, "#e8737a", 1.6)))) + g(120, 620, 1, vaso(1, "#7fa8b8"), 58) + vezes(9, (i) => { const q = (t * 1.6 + i / 9) % 1; return `<ellipse cx="${n1(196 + 60 * q)}" cy="${n1(660 + 380 * q * q)}" rx="9" ry="15" fill="#4aa9d8"/>`; }) + op(cl((t - h + 0.4) * 3), g(800, 1130, 1.3, pl(0.95, v, v > 0.5 ? "#8a7a5a" : "#6f8a5a", "")) + g(960, 1080, 1, vaso(1, "#8a7a72")))) + op(cl((h - t) * 3), `<rect x="548" y="0" width="1200" height="2000" fill="#3a3550" opacity=".5"/>`);
  }, { som: [[0.2, "agua"], [1.8, "sombra"]] }),
  L6("a", 9, "salvar uma vida ou tirá-la?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), v = S(t * 9) * 12;
    return ret("#2a2740") + clarao(540, 700, 620, 0.9) + vento6(t) + cam(c, g(540 + v * 0.4, 850, 2.4, chama(t), v) + `<path d="M470 900 H610 V1160 H470Z" fill="#fdf0cf"/><path d="M540 900 V866" stroke="#3a2a1c" stroke-width="10"/>` + maozona(350, 860, 78 - 78, 1.5, "#b5332f", PELE[0]) + maozona(740, 850, 180, 1.5, "#f7f1e6", PELE[0]));
  }, { tr: "funde", som: [[0.1, "vento"], [0.9, "vento"]] }),
  L6("a", 10, "Jesus olhou para todos ao redor", (t, d) => {
    const x = lerp(260, 820, ease(t / d)), c = [x, 780, 1.12];
    return sin6(c, t, [["mestre", -120], ["idosa", 150], ["noe", 420], ["rute", 690], ["eli", 960], ["moco", 1220]].map(([n, q], i) => (n === "mestre" ? doutores(t, [[1, q]], 1240, 2.2, { cara: "surpresa", pose: "maos", olhar: 0 }) : quem(n, q, 1240, 2.2, t, { pose: ["maos", "peito", "queixo"][i % 3], cara: ["surpresa", "feliz"][i % 2], olhar: 0 }))).join("") + doutores(t, [[2, 1480]], 1240, 2.2, { cara: "triste", pose: "peito", olhar: 0 }));
  }, { tr: "desliza", som: [[0.3, "vento"]] }),
  L6("a", 10, "e disse ao homem: “Estende a tua mão.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sin6(c, t, clarao(540, 820, 560, 0.7) + J(290, 1270, 2.6, t, { pose: [[0, "maos"], [0.6, "toma"]], fala: [[0, 0], [0.4, 1]], cara: "riso", olhar: 0.7 }) + ele6(790, 1270, 2.5, t, { dir: -1, pose: "noPeito5", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  L6("a", 10, "Ele a estendeu,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.02], [d, 620, 740, 1.2]]), u = ease((t - 0.2) / 0.8);
    return sin6(c, t, clarao(lerp(560, 760, u), 760, 300 + 460 * u, 0.6) + raios(760, 760, 760 * u, t, 24, 0.4) + ele6(460, 1270, 2.6, t, { curado: u > 0.8, pose: [[0, "noPeito5"], [0.3, "estende"]], cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L6("a", 10, "e a mão ficou curada.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), b = Math.abs(S(t * 4)) * 24;
    return sin6(c, t, clarao(540, 760, 620, 0.8) + raios(540, 760, 900, t, 24, 0.3) + quem("menina2", 545, 670 - b, 1.6, t, { pose: "alegria", cara: "riso", olhar: S(t * 3) * 0.4 }) + ele6(540, 1250, 2.1, t, { curado: 1, pose: "ergue", cara: "riso", olhar: 0.2, cima: 0.5 }) + J(-60, 1245, 2.3, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + quem("mulher2", 1130, 1245, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "risada"], [0.7, "coro"]] }),
  L6("b", 11, "Eles ficaram furiosos", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), k = S(t * 22) * 5;
    return sin6(c, t, "") + multiplica("#c9666a", 0.6) + cam(c, vezes(5, (i) => `<path d="M${540 - 420 + i * 210} ${520 + (i % 2) * 40} q60 -80 0 -140 q-60 -70 10 -130" stroke="#8a2f3a" stroke-width="20" fill="none" stroke-linecap="round" opacity="${n1((0.3 + 0.25 * S(t * 7 + i)) * 10) / 10}"/>`) + doutores(t, [[1, 320 + k], [4, 750 - k]], 1270, 2.5, (i) => ({ dir: i ? -1 : 1, pose: i ? "cruzados" : "grita", cara: "serio", olhar: 0.5 })));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "trovao"]] }),
  L6("b", 11, "e discutiam entre si", (t, d) => {
    const c = vai(t, d, 515, 565, 1.03);
    return vila(c, t, "noite") + cam(c, clarao(540, 1000, 460, 0.7) + doutores(t, [[0, 230], [2, 540], [3, 850], [4, -150], [1, 1230]], 1235, 2.2, (i) => ({ dir: i > 1 ? -1 : 1, pose: ["fala7", "queixo", "maos"][i % 3], fala: i % 2 ? 0 : 1, cara: ["surpresa", "triste", "serio"][i % 3], olhar: 0.5 })) + g(540, 1290, 1.3, lamparina(t)));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  L6("b", 11, "o que poderiam fazer contra Jesus.", (t, d) => {
    const u = 90 * t / d, c = [540, 780, lerp(1.06, 1, t / d)];
    return vila(c, t, "ouro") + cam(c, clarao(560 + u, 960, 460, 0.8) + J(500 + u, 1180, 1.7, t, { anda: "anda", cara: "riso", olhar: 0.4 }) + ele6(720 + u, 1185, 1.65, t, { curado: 1, anda: "anda", cara: "riso", olhar: -0.4 }) + quem("menina2", 860 + u, 1195, 1.7, t, { anda: "corre", cara: "riso", pose: "alegria" })) + sombraDe(cam(c, doutores(t, [[0, 170], [2, -200]], 1400, 2.7, { pose: "queixo" })), 1, "#2c2440");
  }, { tr: "desliza", som: [[0.3, "passos"], [0.9, "sombra"]] }),
];
