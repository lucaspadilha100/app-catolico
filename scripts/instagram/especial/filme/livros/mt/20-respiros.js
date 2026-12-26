// inclui: 20-pecas.js
// a capa: o dono da vinha paga o último trabalhador
const capaM20 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], X = x - 540;
  return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(800, 620, 700, 1), 0.2) + cam(c, `<g transform="translate(${X} ${pe})"><path d="M-2400 900 Q540 800 3400 900 V3000 H-2400Z" fill="#8fc06a"/>` + g(880, 960, 0.95, torre20()) + vezes(2, (l) => vezes(16, (i) => videira20(-1300 + i * 230 + l * 110, 960 + l * 60, 0.66 + l * 0.14, t, i + l * 3))) + `<path d="M-2400 1060 Q540 1020 3400 1060 V3000 H-2400Z" fill="#79b35a"/>` + clarao(560, 940, 560, 0.8) + dono20M(400, 1250, 2.45, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + tr20(6)(730, 1250, 2.3, t, { dir: -1, pose: "recebe", cara: "riso", olhar: 0.5 }) + den20(655, 885, 1.5, t) + g(180, 1240, 1.1, cestoUva20()) + `</g>`);
};
const planos = [
  { d: capaM20 },
  { d: C20(vinhaF20("dia", { tx: 760 }), [1.02, 1.1], (t) => g(300 + t * 40, 560 + S(t * 3) * 26, 1, ave(t, "#fff")) + g(420, DEITADO ? 1090 : 1220, 1.3, cestoUva20(1, 0)) + g(540, DEITADO ? 1080 : 1200, 1.1, enxada20, 10)) },
  { d: C20(comSol20(vinhaF20("tarde", { tx: 860 }), 300, 560, 80), [1.02, 1.1], (t) => g(470, DEITADO ? 1100 : 1230, 1.4, cestoUva20()) + g(470, (DEITADO ? 1100 : 1230) - 130 - Math.abs(S(t * 5)) * 18, 1.1, passaro12(t, 1))) },
  { d: C20((c, t) => poente20(c, t), [1.02, 1.12, 540, 900], (t) => clarao(540, 1000, 420, 0.9) + g(540, DEITADO ? 1090 : 1220, 1.4, `<rect x="-150" y="-90" width="300" height="26" rx="8" fill="#a56d3f"/><path d="M-120 -64 V20 M120 -64 V20" stroke="#6b4426" stroke-width="20"/>` + pratinha20(-40, -112, 1.1) + pratinha20(40, -112, 1.1)) + bando(240 + t * 80, 470, t, 5, "#6a4058")) },
  { d: C20((c, t) => ruaDeFesta19(c, t, "tarde"), [1.02, 1.1], (t) => bando(260 + t * 90, 430, t, 5, "#6a4a5a") + g(300, DEITADO ? 1090 : 1230, 1.4, ovelha(t, 1)) + g(480, DEITADO ? 1100 : 1245, 1.1, ovelha(t, 2))) },
  { d: C20(rostoF20("ouro", "#d8b878"), [1.02, 1.12, 540, 900], (t) => clarao(540, 900, 560, 1) + g(540, DEITADO ? 1080 : 1160, 1.5, `<ellipse cy="10" rx="210" ry="46" fill="#c08a4a"/><ellipse rx="190" ry="36" fill="#dfeef5"/><path d="M-190 0 Q-160 110 -90 120 H90 Q160 110 190 0Z" fill="#b5714a"/><ellipse rx="190" ry="34" fill="#bfe3f2"/><path d="M-60 -4 q30 -12 60 0 q30 12 60 0" stroke="#fff" stroke-width="7" fill="none"/>`) + g(800, DEITADO ? 1090 : 1190, 1, `<path d="M-90 -60 Q0 -90 90 -60 L70 50 Q0 70 -76 50Z" fill="#f6efe0"/><path d="M-70 -20 Q0 -40 74 -20" stroke="#d9cbb0" stroke-width="8" fill="none"/>`)) },
  { d: C20(jericoF20("dia"), [1.02, 1.1], (t) => g(420 + t * 20, DEITADO ? 1090 : 1220, 1, galinha(t, 1, { anda: 1 })) + g(600 + t * 20, DEITADO ? 1100 : 1235, 0.9, galinha(t, 2, { anda: 1, cor: "#d9a46a" })) + g(780, 520 + S(t * 3) * 20, 0.9, ave(t, "#fff"))) },
];
