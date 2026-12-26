// inclui: 22-pecas.js
// a capa: o rei recebe na festa quem foi buscado nas ruas
const capaM22 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], X = x - 540;
  return cam(c, ceu("ouro"), 0.08) + sala22(c, t) + cam(c, `<g transform="translate(${X} ${pe})">` + clarao(540, 760, 640, 0.8) + cv22(5)(790, 1050, 1.6, t, { dir: -1, pose: "maos", olhar: 0.6 }) + cv22(1)(300, 1050, 1.6, t, { pose: "maos", olhar: 0.6 }) + rei22(540, 1090, 2.05, t, { pose: "recebe", cara: "riso", olhar: S(t * 1.4) * 0.5 }) + g(540, 1290, 1.02, banquete20(t)) + cv22(3)(830, 1330, 1.5, t, { dir: -1, pose: "ora", olhar: 0.6 }) + `</g>`);
};
const planos = [
  { d: capaM22 },
  { d: C22((c, t) => colinas(c, t, "dia"), [1.02, 1.1], (t) => g(400, DEITADO ? 1100 : 1230, 1.4, ovelha(t, 1)) + g(680, DEITADO ? 1090 : 1220, 1.5, flor(t, 1, "#ff8fa6")) + g(760, DEITADO ? 1100 : 1240, 1.2, flor(t, 2, "#ffd95a")) + g(560, 620, 1, ave(t, "#fff"))) },
  { d: C22(sala22, [1.02, 1.1], (t) => clarao(540, 820, 520, 0.8) + g(540, DEITADO ? 470 : 600, 1.1, veste22(), S(t * 1.4) * 2)) },
  { d: C22((c, t) => vila(c, t, "tarde"), [1.02, 1.1], (t) => g(540, DEITADO ? 1110 : 1240, 1.3, `<path d="M-150 0 V-90 M150 0 V-90" stroke="#6b4426" stroke-width="22"/><rect x="-190" y="-116" width="380" height="32" rx="10" fill="#a56d3f"/>`) + vezes(4, (i) => pratinha20(430 + i * 62, (DEITADO ? 1110 : 1240) - 180, 1.4, S(t * 2 + i) * 8)) + g(700, (DEITADO ? 1110 : 1240) - 152, 1, passaro12(t, 1))) },
  { d: C22((c, t) => colinas(c, t, "madrugada"), [1.02, 1.12], (t) => clarao(540, 820, 620, 1) + raios(540, 860, 700, t, 22, 0.25) + vezes(7, (i) => g(250 + i * 98, (DEITADO ? 1110 : 1230) + (i % 2) * 24, 1.5, flor(t, i, ["#fff", "#ffd95a", "#ff8fa6", "#f0a05a"][i % 4])))) },
  { d: C22((c, t) => casaDentro(c, t, { noite: 1 }), [1.02, 1.1, 540, 860], (t) => clarao(540, 860, 460, 0.8) + g(540, DEITADO ? 1100 : 1230, 1.4, `<path d="M-190 0 V-110 M190 0 V-110" stroke="#6b4426" stroke-width="22"/><rect x="-230" y="-140" width="460" height="34" rx="10" fill="#a56d3f"/>`) + g(460, (DEITADO ? 1100 : 1230) - 250, 0.75, rolinho21) + g(700, (DEITADO ? 1100 : 1230) - 230, 1.4, lanterna(t, 1))) },
];
