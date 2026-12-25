// inclui: sexta1-dia.js
// a capa é a cena 0, com x, o pé e a escala; as outras são os silêncios da primeira metade
const planos = [
  { d: (t, d, x = 540, pe = 1600, s = 2.55) => {
    const u = ease(t / 1.6), k = s / 2.75;
    return cam([540, 780, 1], ceu("tarde"), 0.08) + clarao(x, pe - 620 * k, 1050 * k, 0.95) + op(0.5 + 0.3 * u, raios(x, pe - 600 * k, 1500 * k, t, 30, 0.35)) + nuvens15(t, "#8a5f80", 0.6, 330) + `<path d="M-1200 ${pe - 260 * k} Q300 ${pe - 330 * k} 2300 ${pe - 250 * k} V2600 H-1200Z" fill="#7d4f55"/>` + g(x + 40, pe - 250 * k, 0.9 * k, cidade15("#8f5f62", "#7d5158")) + `<path d="M-1200 ${pe - 120 * k} Q500 ${pe - 200 * k} 2300 ${pe - 90 * k} V2600 H-1200Z" fill="#5f3c44"/>` + g(x + 215 * k, pe + 6, 1.35 * k, madeiro(1, 9)) + J(x - 30 * k, pe, s, t, { pose: "segura", olhar: 0, cima: 0.05, cara: "sereno", roupa: { coroa: 1 } }).replace(/<path d="M-46 -48 L-50 -100[^>]*\/>/, COROA1) + poeira(t, 24);
  } },
  { mudo: 2.4, o: { k: 11, som: [[0.3, "vento"]] }, d: (t, d) => {
    const c = [540, lerp(720, 790, ease(t / d)), 1.06];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.1) + cam(c, clarao(800, 420, 300, 0.7) + `<circle cx="800" cy="420" r="72" fill="#fff4d6"/>`, 0.15) + cam(c, monte(960, 50, 1, "#26315e"), 0.4) + cam(c, g(480, 1060, 1.05, cidade15("#3a4478", "#2f3868", 0.8)), 0.65) + cam(c, `<path d="M-1200 1120 Q540 1070 2300 1130 V2400 H-1200Z" fill="#161c3c"/>` + [[-330, 1.3], [80, 1.05], [1020, 1.15], [1400, 1.4]].map(([x, s], i) => g(x, 1150, s, oliveira15(t, i, ["#24345a", "#2c3e66", "#34486f"]))).join("") + vezes(5, (i) => { const x = 330 + i * 80 + t * 22; return clarao(x, 1010, 90, 0.7) + g(x, 1050, 0.55, `<path d="M0 60 V0" stroke="#4a3020" stroke-width="16" stroke-linecap="round"/>${chama(t + i, 1.2)}`); }));
  } },
];
