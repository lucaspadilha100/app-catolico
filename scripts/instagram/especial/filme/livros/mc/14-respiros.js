// inclui: 14-pecas.js
const mesaDaCeia = (t, d, x = 540, pe = 330) => {
  const c = [x, 780, 1], y = 1230 + pe, s = pe ? 2.2 : 2.35, u = ease(t / 1.1);
  return cenaculo([540, 760, 1.02], t, { alto: 330 }) + clarao(x, y - 480, 1000, 0.95) + raios(x, y - 480, 1200, t, 34, 0.32 * u) +
    [["pedro", 1, 0], ["joao", -1, 0], ["tiago", 1, 1], ["andre", -1, 1], ["mateus", 1, 2], ["tome", -1, 2]].sort((a, b) => b[2] - a[2]).map(([n, l, i]) => ap(n, x + l * (pe ? 305 : 285) * (1 + i * 0.62), y - 20 - i * 14, s * (0.76 - i * 0.05), t, { dir: -l, pose: i % 2 ? "peito" : "ora", cara: i === 1 ? "reza" : "feliz", olhar: 0.7, cima: 0.3 })).join("") +
    J(x, y, s, t, { pose: "parte1", cara: "feliz", olhar: 0, cima: 0.1 }) + toalha(y - 150, "") + g(x - 74 * s, y - 118 * s, 0.98 * s / 2.2, azimo()) + clarao(x - 74 * s, y - 118 * s, 170, 0.5) + g(x + 76 * s, y - 88 * s, 1.05 * s / 2.2, calice()) + clarao(x + 76 * s, y - 118 * s, 150, 0.45) +
    [[-420, 0], [-250, 1], [250, 0], [430, 1]].map(([k, i]) => g(x + k, y - 154, 1, i ? copo(0.9) : chato(1))).join("");
};
const calmo = (d) => ({ t: "", d });
const planos = [
  calmo((t, d, x, pe) => mesaDaCeia(t, d, x, pe)),
  calmo((t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / 1);
    return ret("#e6bd86") + cam(c, `<rect x="-900" y="-300" width="2900" height="1450" fill="#ecc998"/><path d="M180 1010 V560 Q540 230 900 560 V1010Z" fill="url(#ceu-ouro)"/>` + clarao(540, 640, 520, 0.9) + `<path d="M180 1010 V560 Q540 230 900 560 V1010" fill="none" stroke="#a5703f" stroke-width="40"/><rect x="60" y="1000" width="960" height="56" rx="14" fill="#a5703f"/>` + g(330, 1002, 1.7, frasco(1, 1)) + g(lerp(1050, 700, u), lerp(500, 1002, u) - 60 * S(u * PI), [-1.5, 1.5], pombaP(t)) + vezes(9, (i) => { const v = (t * 0.16 + i / 9) % 1; return `<ellipse cx="${n1(330 + v * 560 + S(t * 1.6 + i) * 30)}" cy="${n1(960 - 420 * S(v * PI * 0.8))}" rx="16" ry="9" fill="${i % 2 ? "#ffb9cb" : "#ffd9e2"}" transform="rotate(${n1(t * 50 + i * 40)} ${n1(330 + v * 560 + S(t * 1.6 + i) * 30)} ${n1(960 - 420 * S(v * PI * 0.8))})" opacity="${S(v * PI).toFixed(2)}"/>`; }));
  }),
  calmo((t, d) => {
    const c = [540, 780, lerp(1, 1.07, t / d)];
    return jerusalem(c, t, "ouro", {}) + clarao(540, 700, 700, 0.6) + bando(-60 + t * 170, 420, t, 6, "#fff");
  }),
  calmo((t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 880);
    return cenaculo(c, t, { semLampada: 1 }) + cam(c, clarao(540, 900, 520, 0.85) + toalha(1050, "") + clarao(540, 960, 300, 0.6) + g(540, 1046, 1.5, calice()) + g(300, 1046, 1.25, vela(t, 1, 1)) + g(760, 1050, 1.1, prato(1, "")) + g(740, 1010, 0.75, meio(1)) + vezes(6, (i) => `<circle cx="${620 + i * 22}" cy="${1064 + (i % 2) * 10}" r="${4 + (i % 3)}" fill="#c98a4a"/>`)) + poeira(t, 20);
  }),
  calmo((t, d) => {
    const c = [540, lerp(800, 740, t / d), 1.04];
    return getsemani(c, t, { lua: [540, 400, 92] }) + luar(0.3) + cam(c, clarao(330, 1100, 240, 0.4) + g(330, 1130, 1.5, lamparina(t, 0.4), -30)) + op(0.7, nuvem(-300 + t * 60, 500, 1.4, 0.6, "#4a5a94")) + folhas(t, 12, "#6f8a90");
  }),
  calmo((t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 720);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 1000), 0.1) + cam(c, lua(800, 330, 84), 0.12) + op(0.85, nuvem(lerp(420, 640, t / d), 350, 1.5, 0.85, "#3a477c")) + cam(c, vezes(9, (i) => g(-560 + i * 270, 1010, 1, casa(230, 330 + (i % 3) * 80, ["#3f4474", "#454a7c", "#393e6b"][i % 3]))), 0.6) + cam(c, `<rect x="180" y="560" width="720" height="560" fill="#575a8a"/><rect x="150" y="530" width="780" height="40" rx="8" fill="#6d70a2"/><path d="M470 860 V730 Q540 650 610 730 V860Z" fill="#ffd27a"/><path d="M540 676 V860 M470 780 H610" stroke="#8a6a3a" stroke-width="10"/>` + clarao(540, 780, 320, 0.7 + 0.08 * S(t * 5)) + `<path d="M-900 1100 H2100 V2400 H-900Z" fill="#3b4270"/>` + [40, 1060].map((x, i) => g(x, 1140, 1.8, oliveira(t, i, 1))).join(""));
  }),
  calmo((t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.06, u)];
    return cam(c, ceu("madrugada"), 0.08) + op(u * 0.75, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(540, lerp(900, 820, u), 800, 1) + `<circle cx="540" cy="${n1(lerp(960, 850, u))}" r="92" fill="#fff1c4"/>`, 0.3) + jerusalemAoSol(c, t) + g(lerp(-80, 760, u), 560 - 90 * S(u * PI), 1.3, ave(t));
  }),
];
const jerusalemAoSol = (c, t) => cam(c, `<path d="M-900 1010 Q100 880 540 872 Q1000 880 2000 1010 V2400 H-900Z" fill="#7a6a94"/>` + vezes(9, (i) => g(60 + i * 120, 930 - 60 * S(PI * (i / 8)), 0.5, casa(170, 200 + (i % 3) * 60, "#a08aa8"))) + g(540, 872, 0.95, temploLonge(1, 0)), 0.6) + cam(c, `<path d="M-900 1110 Q300 1060 2000 1120 V2400 H-900Z" fill="#5f6a86"/>` + [-380, -60, 1130, 1460].map((x, i) => g(x, 1150, 1.7, oliveira(t, i, 1))).join(""));
