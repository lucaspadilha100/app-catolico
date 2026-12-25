// inclui: pascoa-pecas.js
const planos = [
  { d: (t, d, x = 540, em = 0) => {
    const y = em ? 330 : 0, v = sai((t + 0.2) / 1);
    return cam([540, 780, 1], ceu("ouro"), 0.06) + clarao(x, 640 + y, 1100, 1) + raios(x, 620 + y, 1900, t, 36, 0.55) + `<circle cx="${x}" cy="${620 + y}" r="${n1(250 * v)}" fill="#fff6d2" opacity=".8"/>` + monte(1050 + y * 0.8, 50, 1.6, "#c9a68c") + `<path d="M-900 ${1130 + y} Q540 ${1080 + y} 2300 ${1130 + y} V2500 H-900Z" fill="#84b862"/>`
      + sepulcro(x + (em ? 330 : 400), 1140 + y, 0.95, 1, t, 0.55) + jesus(x, 1265 + y, 2.85, t, { pose: [[0, "acolhe"], [0.6, "abre"]], cara: "riso", luz: 0.8 })
      + vezes(12, (i) => g(-460 + i * 190, 1300 + y + (i % 2) * 50, 1.6, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4]))) + [-330, -250, 260, 345].map((q, i) => lirio(x + q, 1320 + y + (i % 2) * 26, 1.6)).join("") + g(x - 330 + S(t * 1.6) * 30, 860 + y + C(t * 1.3) * 30, 1.1, borboleta(t)) + bando(x + 190 + t * 40, 320 + y * 1.1, t, 4, "#fff");
  } },
  { d: (t, d) => {
    const u = ease(t / d), c = [540, 770, lerp(1.06, 1, u)], y = lerp(1090, 760, u);
    return cam(c, ceu("madrugada"), 0.06) + op(1 - u, cam(c, estrelas(t, 60, 700), 0.1)) + op(u, cam(c, ceu("ouro"), 0.06)) + clarao(540, y, 900, 0.95) + raios(540, y, 1500, t, 30, 0.45 * u) + `<circle cx="540" cy="${n1(y)}" r="110" fill="#fff6d2"/>` + cam(c, monte(1050, 40, 1.4, "#b08aa0"), 0.4) + cam(c, g(540, 1130, 1.5, cidade15("#e8cfa6", "#d3b58c")) + `<path d="M-900 1120 Q540 1080 2300 1120 V2400 H-900Z" fill="#7faa66"/>` + florido(t, 1290, 12, 1.5 * u)) + bando(100 + 500 * u, 400, t, 6, "#fff");
  } },
  { d: (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return horto(c, t, "ouro", { tumulo: [560, 1150, 1.4, 1, 0.8], semCruz: 1 }) + cam(c, vezes(7, (i) => lirio(-240 + i * 260, 1300 + (i % 2) * 40, 1.6 * pop(t, 0.1 + i * 0.16, 0.6))) + g(170, 1255 - Math.abs(S(t * 5)) * 60, 1.4, ovelha(t * 2)) + g(330, 1290 - Math.abs(S(t * 5 + 1)) * 60, [-1.1, 1.1], ovelha(t * 2, 3)) + g(960, 1230, 1.2, pomba15(t)) + g(1080, 1240, [-1.2, 1.2], pomba15(t, 2))) + borboletas(t, 3, 220, 600);
  } },
  { d: (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 1000);
    return casaDentro([540, 760, 1.15], t, { noite: 1 }) + cam(c, clarao(540, 960, 640 + 40 * S(t * 2), 1) + raios(540, 990, 760, t, 24, 0.35) + g(540, 1140, 1.35, mesaDePao(520, g(-330, -20, 1.2, copo) + g(330, -20, 1.2, copo) + g(-210, -24, 1.2, vela15(t)) + paoPartido(0, -50, 1.3, 1)))) + poeira(t, 20);
  } },
];
