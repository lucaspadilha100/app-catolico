// inclui: 17-pecas.js
const planos = [
  { d: (t, d, x = 540) => {
    const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 130, DEITADO ? 1000 : 1300) + coluna(t, x, 0.9, 1.1) + cam(c, `<g transform="translate(0 ${pe})">${vezes(12, (i) => g(-760 + i * 230, 1100, 0.8, casa(200, 200 + ((i * 7) % 5) * 40, ["#3d4680", "#46508c", "#363f76"][i % 3], { luz: i % 3 === 1 ? 0.9 : 0.25 })))}<path d="M-900 1090 Q300 1040 2100 1090 V2600 H-900Z" fill="#39396e"/></g>` + g(x - 440, 1230 + pe, 1.5, oliveira(t, 1, 1)) + g(x + 440, 1230 + pe, 1.5, oliveira(t, 2, 1)) + J(x, 1250 + pe, 2.85, t, { pose: [[0, "peito"], [0.7, "reza17"]], cara: "feliz", cima: 0.8, olhar: 0.1 }));
  } },
  { d: (t, d) => {
    const c = pan(t, d, 440, 640, 1.04);
    return ceuAberto(t, "ouro", 420, 0.5) + bando(200 + t * 120, 420, t, 6, "#fff") + cam(c, monte(1000, 80, 1.3, "#d9a85a"), 0.5) + cam(c, chao17(1100, "#b98a4a") + g(60, 1190, 1.5, oliveira(t, 1)) + g(1080, 1190, 1.5, oliveira(t, 2)) + (LARGO ? g(-330, 1200, 1.4, oliveira(t, 3)) + g(1420, 1200, 1.4, oliveira(t, 4)) : "") + G14(t, [["J", 560 + t * 40, 1200, 1.8, { dir: 1, anda: "anda", pose: undefined }], ["joao", 380 + t * 40, 1215, 1.65, { dir: 1, anda: "anda", pose: undefined }], ["pedro", 210 + t * 40, 1205, 1.65, { dir: 1, anda: "anda", pose: undefined }]]) + vezes(20, (i) => g(-460 + i * 105, 1360 + sem(i) * 260, 1.2 + sem(i + 2) * 0.5, flor(t, i, ["#fff3c0", "#fff", "#ffd27a"][i % 3]))));
  } },
  { d: (t, d) => {
    const c = pan(t, d, 620, 470, 1.04);
    return cam(c, ceu("noite"), 0.1) + estrelas(t, 160, 1000) + lua(300, 360, 70, 0.6) + cam(c, monte(980, 90, 0.7, "#34407a"), 0.5) + cam(c, chao17(1120, "#2b3566") + vezes(9, (i) => { const x = -420 + i * 240; return clarao(x + 30, 1040, 130, 0.5) + g(x, 1140 + (i % 2) * 26, 0.62, casa(230, 230 + (i % 3) * 50, "#56609c", { luz: 1 })); }) + g(560, 1130, 0.72, `<path d="M-150 10 V-250 L0 -370 L150 -250 V10Z" fill="#7f88c4"/><path d="M-60 -330 V-520 H60 V-330Z" fill="#8f98d2"/><path d="M-78 -516 L0 -610 L78 -516Z" fill="#6a74b0"/><path d="M0 -690 V-606 M-28 -662 H28" stroke="${OURO}" stroke-width="13" stroke-linecap="round"/><path d="M-46 10 V-110 Q0 -170 46 -110 V10Z" fill="#ffdf8f"/><circle cx="0" cy="-226" r="30" fill="#ffdf8f"/>`) + vezes(16, (i) => g(-440 + i * 130, 1330 + sem(i) * 250, 1.1 + sem(i + 2) * 0.5, flor(t, i, ["#aab6f0", "#c9d2ff", "#8f9be0"][i % 3]))));
  } },
];
