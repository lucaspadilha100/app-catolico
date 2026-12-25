// inclui: pascoa-pecas.js
const rua = (c, t) => vila(c, t);
const po = (x, y, t, l = -1) => vezes(5, (i) => { const v = (t * 2.2 + i / 5) % 1; return `<circle cx="${n1(x + l * (30 + v * 150))}" cy="${n1(y - 14 - v * 44 - (i % 2) * 16)}" r="${n1(16 + v * 26)}" fill="#fff3da" opacity="${(0.7 * (1 - v)).toFixed(2)}"/>`; });
const cansado = (t) => vezes(3, (i) => { const v = (t * 1.3 + i / 3) % 1; return `<path d="M${-90 + i * 80} ${n1(-250 - v * 60)} q-10 18 0 26 q10 -8 0 -26Z" fill="#a9def5" opacity="${(1 - v).toFixed(2)}"/>`; });
const LEN = [755, 992, 1.7];

const planos = [
  Q(25, "Jo 20,3", "Pedro e o outro discípulo saíram, então,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 780, 1.04];
    return rua(c, t) + cam(c, g(300, 1140, 1.9, casa(420, 440, "#f1dcb8")) + `<path d="M210 1140 V850 Q300 760 390 850 V1140Z" fill="#6b4426"/><path d="M222 1140 V858 Q300 780 378 858 V1140Z" fill="#ffd98a"/>` + dama(0, 80, 1215, 1.75, t, { pose: "aponta", cara: "riso", olhar: 0.8 }) + apostolo(3, lerp(320, 860, u), 1230, 2.1, t, { anda: "corre", cara: "surpresa", olhar: 0.7 }) + apostolo(0, lerp(300, 580, u), 1250, 2.15, t, { anda: "corre", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0, "porta"], [0.4, "passos"]] }),
  Q(25, "Jo 20,3", "e foram ao sepulcro.", (t, d) => {
    const x = lerp(260, 560, t / d), c = [lerp(480, 620, t / d), 780, 1.03];
    return rua(c, t) + cam(c, g(980, 1225 - Math.abs(S(t * 11)) * 60, 1.2, galinha(t, 0, { corre: 1, susto: 1 })) + apostolo(0, x - 170, 1240, 2, t, { anda: "corre", cara: "surpresa", olhar: 0.7 }) + apostolo(3, x + 150, 1225, 2, t, { anda: "corre", cara: "feliz", olhar: 0.7 }) + po(x - 260, 1245, t));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
  Q(27, "Jo 20,4", "Os dois corriam juntos,", (t, d) => {
    const c = [540 + t * 170, 780, 1.04], x = 540 + t * 170;
    return horto(c, t, "ouro", { semCruz: 1 }) + cam(c, vezes(16, (i) => g(-500 + i * 190, 1320 + (i % 2) * 30, 1.6, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4]))) + po(x - 260, 1240, t) + apostolo(3, x + 180, 1225, 2.3, t, { anda: "corre", cara: "riso", olhar: -0.6 }) + apostolo(0, x - 170, 1245, 2.35, t, { anda: "corre", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q(27, "Jo 20,4", "mas o outro discípulo correu mais depressa do que Pedro,", (t, d) => {
    const u = ease(t / d), c = [560 + t * 150, 780, 1.03], x = 560 + t * 150;
    return horto(c, t, "ouro", { semCruz: 1 }) + cam(c, florido(t, 1320, 16) + apostolo(3, x + lerp(-40, 330, u), 1222, 2.15, t, { anda: "corre", cara: "riso", olhar: 0.7 }) + po(x + lerp(-140, 230, u), 1230, t) + g(x - 240, 1250, 2.2, cansado(t)) + apostolo(0, x - lerp(170, 250, u), 1250, 2.25, t, { anda: "corre", cara: [[0, "riso"], [1, "surpresa"]], fala: 1, olhar: 0.8 }));
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q(27, "Jo 20,4", "passou-lhe à frente e chegou primeiro ao sepulcro.", (t, d) => {
    const k = d * 0.6, x = lerp(-120, 420, sai(t / k)), c = [lerp(500, 600, ease(t / d)), 790, 1.02];
    return horto(c, t, "ouro", { tumulo: [830, 1155, 1.35, 1, 0.5], semCruz: 1 }) + cam(c, florido(t, 1320) + apostolo(0, lerp(-720, -230, t / d), 1230, 1.7, t, { anda: "corre", cara: "surpresa", olhar: 0.8 }) + g(lerp(-720, -230, t / d), 1230, 1.7, cansado(t)) + apostolo(3, x, 1240, 2.05, t, { anda: t < k ? "corre" : 0, pose: t < k ? undefined : "peito", inclina: t < k ? 0 : 10, cara: t < k ? "riso" : "surpresa", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1.6, "vento"]] }),
  Q(30, "Jo 20,6", "Chegou, então, Simão Pedro, que vinha atrás dele,", (t, d) => {
    const k = d * 0.55, x = lerp(-420, 300, sai(t / k)), c = zum(t, d, 1, 1.06, 560, 790);
    return horto(c, t, "ouro", { tumulo: [900, 1155, 1.4, 1, 0.5], semCruz: 1 }) + cam(c, florido(t, 1330) + apostolo(3, 610, 1225, 1.95, t, { dir: -1, pose: [[0, "peito"], [0.8, "leva"]], cara: "feliz", olhar: 0.7 }) + (t < k ? po(x - 90, 1240, t) : "") + apostolo(0, x, 1250, 2.2, t, { anda: t < k ? "corre" : 0, pose: t < k ? undefined : "joelhos", inclina: t < k ? 0 : 13, cara: "surpresa", fala: t < k ? 0 : 1, olhar: 0.6 }) + (t < k ? "" : g(x, 1250, 2.2, cansado(t))));
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q(30, "Jo 20,6", "entrou no sepulcro", (t, d) => {
    const u = ease(t / d), c = [lerp(80, 200, u), 810, 1.08];
    return dentro(c, t, { semPanos: 1, luz: 0.7 }) + cam(c, g(...LEN, lencois) + apostolo(0, lerp(-150, 210, u), 1235, 2.15, t, { anda: "anda", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  Q(30, "Jo 20,6", "e viu os lençóis postos no chão,", (t, d) => {
    const c = chaves(t, [[0, 640, 900, 1.12], [d, 640, 940, 1.24]]);
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + cam(c, feixe(760, 200, 700, 1200, 90, 330, 0.55) + clarao(700, 1140, 480, 0.8) + `<path d="M470 1196 Q500 1140 590 1156 Q660 1112 760 1150 Q860 1128 900 1190 Q800 1214 690 1206 Q560 1216 470 1196Z" fill="#fffdf4"/><path d="M520 1186 Q600 1158 680 1182 M700 1166 Q780 1156 850 1184" stroke="#dccfb0" stroke-width="7" fill="none" stroke-linecap="round"/>` + apostolo(0, 330, 1290, 2.3, t, { ajoelha: 1, pose: "estende", cara: "surpresa", olhar: 0.7, cima: -0.5 }));
  }, { som: [[0.3, "vento"]] }),
  Q(33, "Jo 20,8", "Então entrou também o outro discípulo,", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [lerp(160, 260, u), 810, 1.05];
    return dentro(c, t, { semPanos: 1, luz: 0.8 }) + cam(c, apostolo(0, 480, 1230, 2, t, { dir: -1, pose: "leva", cara: "surpresa", olhar: 0.7 }) + apostolo(3, lerp(-230, 150, u), 1245, 2.1, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "peito", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  Q(33, "Jo 20,8", "que tinha chegado primeiro ao sepulcro;", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 420, 800);
    return dentro([500, 790, 1.1], t, { semPanos: 1, luz: 0.8 }) + cam(c, apostolo(0, 150, 1300, 2.35, t, { pose: "queixo", cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.7 }) + apostolo(3, 640, 1300, 2.45, t, { pose: "noPeito", cara: "surpresa", olhar: 0.8, cima: -0.3 }));
  }),
  Q(33, "Jo 20,8", "e viu, e creu.", (t, d) => {
    const k = 0.9, u = ease((t - k) / 0.7);
    return dentro([700, 780, 1.45], t, { semPanos: 1, semLeito: 1, luz: 0.6 + 0.4 * u }) + clarao(540, 740, 900, 0.4 + 0.6 * u) + raios(540, 740, 1300 * u, t, 26, 0.5 * u) + apostolo(3, 540, 1490, lerp(3.2, 3.4, ease(t / d)), t, { pose: [[0, "peito"], [k, "noPeito"]], cara: [[0, "surpresa"], [k + 0.1, "riso"]], lagrima: 1, olhar: [[0, 0.7], [k, 0.1]], cima: [[0, -0.3], [k, 0.8]] }) + poeira(t, 22);
  }, { tr: "luz", pausa: 0.5, som: [[0.8, "coro"]] }),
];
