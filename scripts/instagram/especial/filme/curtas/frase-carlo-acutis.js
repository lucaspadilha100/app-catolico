// inclui: pecas-frase.js
const TITULO = "O olhar voltado para Deus";
const retratinho = (id, t, cara, s = 1, o = {}) => g(0, 0, s, `<rect x="-92" y="-112" width="184" height="224" rx="12" fill="#fffdf6"/><clipPath id="${id}"><rect x="-78" y="-98" width="156" height="164" rx="6"/></clipPath><g clip-path="url(#${id})"><rect x="-78" y="-98" width="156" height="164" fill="${o.fundo ?? "#8fa6d0"}"/>${bia(0, 206, 0.98, t, { cara, olhar: o.olhar ?? 0, pose: "parado", k: o.k ?? 3 })}</g>`);
const espelho = (i, t, x, y, s, u) => { const id = `esp${i}`; return g(x, y + S(t * 1.8 + i) * 8, s, `<ellipse rx="150" ry="190" fill="#c9a05a"/><clipPath id="${id}"><ellipse rx="130" ry="170"/></clipPath><g clip-path="url(#${id})"><rect x="-140" y="-180" width="280" height="360" fill="#7f8aa8"/>${op(1 - u, bia(0, 310, 1.5, t, { cara: "triste", cima: -0.5, olhar: (540 - x) / 500, pose: "parado", k: 3.1 }) + `<path d="M-120 60 L20 -190 M-60 130 L110 -170" stroke="#fff" stroke-opacity=".22" stroke-width="22"/>`)}${op(u, `<rect x="-140" y="-180" width="280" height="360" fill="#8fd4f5"/><circle cy="-60" r="230" fill="url(#clarao)"/>` + nuvem(-90 + t * 14, 90, 0.6) + g(30, 20, 0.6, ave(t, "#fff", i)))}</g><ellipse rx="140" ry="180" fill="none" stroke="#a87a34" stroke-width="7"/>`, S(t * 1.4 + i) * 3); };
const LUGARES = [[170, 420, 0.92], [540, 330, 0.86], [910, 420, 0.92], [150, 850, 1], [930, 850, 1]];
const rodaDeEspelhos = (t, perto, virou) => LUGARES.map(([x, y, s], i) => espelho(i, t, lerp(x + (x - 540) * 0.7, x, perto), lerp(y - (740 - y) * 0.4, y, perto), s * lerp(0.7, 1, perto), virou(i))).join("");
const sala = (c, t, u) => ret("#3f4566") + op(u, ret("#f3cf86")) + cam(c, op(1 - u, vezes(9, (i) => `<path d="M540 740 L${n1(540 + C(i * 0.7 + t * 0.12) * 2200)} ${n1(740 + S(i * 0.7 + t * 0.12) * 2200)} L${n1(540 + C(i * 0.7 + 0.3 + t * 0.12) * 2200)} ${n1(740 + S(i * 0.7 + 0.3 + t * 0.12) * 2200)}Z" fill="#fff" opacity=".045"/>`)) + op(u, clarao(540, 560, 1100, 0.9) + raios(540, 560, 1500, t, 26, 0.4)));
const flashes = [0.18, 0.62, 1.06, 1.5, 1.94];
const POUSO = [[170, 1010, -12], [905, 1180, 11], [150, 1290, 8], [930, 1480, -9], [190, 1580, -6]];
const capelinha = (c, t) => igreja(c, t) + multiplica("#8a6fae", 0.42) + cam(c, clarao(540, 620, 900, 0.7));
const naAdoracao = (t, y = 1230) => g(540, 1010, 1.18, ostensorio(t)) + `<rect x="270" y="1010" width="540" height="${y - 1020}" fill="#fffaf0"/><rect x="250" y="992" width="580" height="34" rx="6" fill="#fff"/><path d="M270 ${y - 52} H810" stroke="${OURO}" stroke-width="12"/>` + [[312, 0], [378, 1], [702, 2], [768, 3]].map(([x, i]) => g(x, 994, i === 1 || i === 2 ? 0.95 : 1.25, vela(t + i))).join("");

const planos = [
  { f: 0, t: "Ela tirou vinte fotos e não gostou de nenhuma.", limpo: 1, som: flashes.slice(0, 4).map((q) => [q, "papel"]), d: (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 550, 800, 1.13]]), f = flashes.reduce((m, q) => Math.max(m, t >= q ? 1 - (t - q) / 0.22 : 0), 0), n = flashes.filter((q) => t >= q).length;
    const poses = [["riso", 0.5, -8], ["feliz", 0.7, 9], ["surpresa", 0.4, -12], ["riso", 0.6, 10], ["triste", 0.5, 0], ["triste", 0.4, 4]][n];
    return quartoHoje([c[0], c[1] - 330, c[2]], t, { dia: 1, parede: "#d8a9b4", chao: "#b98a78", cortina: "#f3e0c8" }) + cam(c, flashes.map((q, i) => { const u = sai((t - q - 0.05) / 0.4), [x, y, r] = POUSO[i]; return t < q + 0.05 ? "" : g(lerp(800, x, u), lerp(900, y, u) - S(u * PI) * 80, lerp(0.3, 1.25, u), retratinho(`foto${i}`, q * 3 + i, ["riso", "feliz", "surpresa", "riso", "triste"][i], 1, { k: i, fundo: ["#8fa6d0", "#a8c9a0", "#e2b98a", "#b9a2d6", "#8fa6d0"][i] }) + op((t - q - 0.4) / 0.12, `<circle cx="66" cy="-88" r="33" fill="#d9483f"/><path d="M53 -101 L79 -75 M79 -101 L53 -75" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`), r * u); }).join("") + bia(520, 1540, 2.95, t, { cara: poses[0], olhar: poses[1], cima: 0.1, inclina: poses[2], pose: "selfie", mao: g(8, -26, 0.46, celular(1), 8) }) + clarao(815, 850, 520 * f, f)) + ret("#fff", 0.3 * f) + gancho(["Tirou vinte fotos", "e não gostou", "de nenhuma"])(t);
  } },
  { f: 1, t: "O jovem São Carlo Acutis dizia:", tr: "luz", pausa: 0.34, som: [[0.1, "passos"], [0.7, "passaros"]], d: (t, d) => {
    const h = 0.8, x = lerp(40, 520, cl(t / h)), c = chaves(t, [[0, 540, 760, 1], [h, 560, 780, 1.04], [d, 530, 760, 1.2]]);
    return adro(c, t, "dia", 830, 0.92) + cam(c, clarao(x, 760, 420, 0.5) + (t < h ? carlo(x, 1250, 2.65, t, { anda: "anda", cara: "riso", olhar: 0.5 }) : carlo(520, 1250, 2.65, t, { cara: [[0, "riso"], [1.9, "feliz"]], olhar: [[0, 0.5], [h, 0.5], [h + 0.4, 0]], pose: [[0, "parado"], [h + 0.02, "acena"], [1.9, "peito"]] }))) + placa(t, "São Carlo Acutis", "Citado pelo Papa Leão XIV na canonização, 7/9/2025", 1150, 0.75);
  } },
  { f: 2, t: "“A tristeza é o olhar", tr: "desliza", som: [[0.1, "sombra"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 850, 1.24]]);
    return sala(c, t, 0) + cam(c, bia(540, 1760, 4.7, t, { cara: "triste", lagrima: 1, cima: [[0, -0.3], [0.5, -1]], inclina: [[0, 0], [0.7, 7]], pose: "maos" }) + clarao(540, 1060, 420, 0.35) + g(540, 1236 - 30 * sai(t / 0.4), 1.6, celular(1, `<clipPath id="visor"><rect x="-54" y="-98" width="108" height="190" rx="8"/></clipPath><g clip-path="url(#visor)"><rect x="-54" y="-98" width="108" height="190" fill="#7f94c0"/>${bia(0, 168, 0.86, t, { cara: "triste", cima: 0.4, pose: "parado" })}</g>`), S(t * 1.5) * 2)) + multiplica("#5a6494", 0.32);
  } },
  { f: 2, t: "voltado para si mesmo,", som: [[0, "vento"]], d: (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.7], [0.55, 540, 700, 1], [d, 540, 720, 1.08]]);
    return sala(c, t, 0) + cam(c, g(540, 740, 1, g(-540, -740, 1, rodaDeEspelhos(t, ease(t / 0.7), () => 0)), -5 + 5 * ease(t / d)) + bia(540, 1240, 2.35, t, { cara: "triste", cima: -0.9, olhar: S(t * 3) * 0.4, pose: "encolhe", inclina: 5 })) + multiplica("#5a6494", 0.3);
  } },
  { f: 2, t: "a felicidade é o olhar", som: [[0.1, "vento"], [0.35, "coro"]], d: (t, d) => {
    const u = ease((t - 0.15) / 0.9), c = chaves(t, [[0, 540, 720, 1.08], [d, 540, 690, 1.02]]);
    return sala(c, t, u) + cam(c, rodaDeEspelhos(t, 1, (i) => ease((t - 0.12 - [3, 1, 2, 0, 4][i] * 0.13) / 0.35)) + op(u, feixe(540, -700, 540, 1240, 60, 330, 0.6)) + faiscas(540, 760, t, 0.5, 20, 520) + bia(540, 1240, 2.35, t, { cara: [[0, "triste"], [0.4, "feliz"], [0.8, "riso"]], cima: [[0, -0.9], [0.25, -0.9], [0.85, 1]], olhar: 0, pose: [[0, "encolhe"], [0.45, "peito"]], inclina: [[0, 5], [0.8, -5]] })) + multiplica("#5a6494", 0.3 * (1 - u));
  } },
  { f: 2, t: "voltado para Deus.”", tr: "luz", pausa: 0.4, som: [[0, "coro"]], d: (t, d) => {
    const c = chaves(t, [[0, 320, 930, 1.95], [0.35, 320, 930, 1.95], [1.25, 540, 780, 1], [d + 0.4, 540, 740, 1.06]]);
    return capelinha(c, t) + cam(c, naAdoracao(t) + bia(225, 1270, 2.3, t, { ajoelha: 1, cara: "feliz", olhar: 0.5, cima: 0.8, pose: "ora" }) + carlo(855, 1270, 2.3, t, { dir: -1, ajoelha: 1, mochila: 0, cara: "feliz", olhar: 0.5, cima: 0.7, pose: "ora" })) + poeira(t, 22);
  } },
  fimComRecado(3, santinho((t) => {
    const c = [540, 836, 0.98 + 0.015 * t];
    return capelinha(c, t) + cam(c, naAdoracao(t, 1300) + bia(255, 1120, 1.9, t, { ajoelha: 1, cara: "feliz", olhar: 0.5, cima: 0.8, pose: "ora" }) + carlo(825, 1120, 1.9, t, { dir: -1, ajoelha: 1, mochila: 0, cara: "feliz", olhar: 0.5, cima: 0.7, pose: "ora" }));
  }, ["“A tristeza é o olhar", "voltado para si mesmo,", "a felicidade é o olhar", "voltado para Deus.”"], "São Carlo Acutis", ["Citado pelo Papa Leão XIV na homilia", "da canonização, 7 de setembro de 2025"], 64)),
];
