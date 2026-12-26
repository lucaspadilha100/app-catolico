// inclui: 21-pecas.js
// a capa: de dia, a jumenta e o jumentinho chegando à porta da cidade
const capaM21 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], X = x - 540;
  return cam(c, ceu("dia"), 0.08) + cam(c, clarao(760, 560, 700, 0.9), 0.2) + cam(c, `<g transform="translate(${X} ${pe})"><path d="M-2400 940 Q540 860 3400 940 V3000 H-2400Z" fill="#bcd08a"/>` + g(880, 930, 0.62, cidade(1, "dia")) + `<path d="M-2400 1060 Q540 1020 3400 1060 V3000 H-2400Z" fill="#ecd3a0"/>` + clarao(600, 860, 560, 0.7) + [["#d9583c", 250], ["#7a5aa0", 520], ["#5f9a6a", 800]].map(([cor, px], i) => capaNoChao(px, 1262 + (i % 2) * 24, 1.5, cor)).join("") + rei21(610, 1225, 1.95, t, { cara: "riso", olhar: 0.3, mx: -190 * 1.45 }) + ramo21("menina2", 960, 1290, 1.7, t, { dir: -1 }) + `</g>`);
};
const planos = [
  { d: capaM21 },
  { d: C21((c, t) => vila(c, t, "dia"), [1.02, 1.1], (t) => g(420, DEITADO ? 1110 : 1235, 1.7, burrico(t, { baixa: 40, come: 1 })) + g(620, DEITADO ? 1110 : 1240, 1, `<path d="M-70 0 Q0 -60 70 0Z" fill="#d9b45a"/><path d="M-50 -10 L-60 -40 M-10 -26 L-6 -60 M34 -20 L50 -50" stroke="#c49a3a" stroke-width="8" stroke-linecap="round"/>`) + g(800, DEITADO ? 1118 : 1248, 1.05, `<g transform="scale(-1 1)">${burrico(t, { k: 1.3, cabresto: 0 })}</g>`)) },
  { d: C21((c, t) => vila(c, t, "tarde"), [1.02, 1.1, 540, 880], (t) => vezes(4, (i) => palmaNoChao(260 + i * 190, (DEITADO ? 1090 : 1210) + (i % 2) * 40, 1.7, 50 + i * 40)) + capaNoChao(560, DEITADO ? 1090 : 1220, 1.6, "#3f8fb0") + g(560, (DEITADO ? 1070 : 1200) - Math.abs(S(t * 5)) * 16, 1.1, passaro12(t, 1))) },
  { d: C21((c, t) => campo(c, t, "noite", { luz: 1, cidade: [860, 850, 0.8] }), [1.02, 1.1], (t) => g(340, DEITADO ? 1100 : 1230, 1.4, ovelha(t, 1)) + g(540, DEITADO ? 1110 : 1245, 1.15, ovelha(t, 2))) },
  { d: C21((c, t) => campo(c, t, "ouro"), [1.02, 1.1, 540, 760], (t) => `<path d="M-900 560 Q300 640 1900 520" stroke="#8a6f52" stroke-width="42" fill="none" stroke-linecap="round"/>` + vezes(11, (i) => g(-60 + i * 120, 620 + S(i * 1.7) * 50 + S(t * 2 + i) * 6, 1.4, folhaFigo(["#5fa052", "#4f8f4a", "#74b061"][i % 3], 1, i * 47 + S(t * 2 + i) * 8))) + g(520, 560, 1.3, passaro12(t, 2))) },
  { d: C21((c, t) => galeria(c, t, "ouro"), [1.02, 1.1], (t) => vezes(4, (i) => g(300 + i * 150, (DEITADO ? 1090 : 1220) + (i % 2) * 26, 1.2, pomba(t + i, i)))) },
  { d: C21((c, t) => vinha20(c, t, "tarde", { tx: 860 }), [1.02, 1.1], (t) => g(420, DEITADO ? 1100 : 1230, 1.4, cestoUva20()) + bando(260 + t * 90, 430, t, 5, "#6a4058")) },
];
