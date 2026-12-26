// inclui: ../mc/15-pecas.js
const T3 = (f, v, t, d, o = {}) => ({ f, ref: `Lc 3,${v}`, t, d, ...o });
const LOURO3 = `<path d="M-58 -26 Q0 -58 58 -26" stroke="#5f8a3a" stroke-width="7" fill="none" stroke-linecap="round"/>${vezes(5, (i) => [-1, 1].map((l) => `<ellipse cx="${l * (12 + i * 11)}" cy="${n1(-52 + i * i * 1.5)}" rx="15" ry="7" fill="${i % 2 ? "#7fae4a" : "#97c45c"}" transform="rotate(${l * (24 + i * 9)} ${l * (12 + i * 11)} ${n1(-52 + i * i * 1.5)})"/>`).join("")).split("|").join("")}`;
const semRiso = (c) => c.replace("M-14 19 Q0 33 14 19", "M-11 23 Q0 25.500 11 23");
const tiberio = (x, y, s, t, o = {}) => semRiso(P("homem2", x, y, s, t, { k: 6.4, cara: "serio", ...o, roupa: { tunica: "#fbf6ea", manto: "#7a2f86", faixa: OURO, pele: 0, cabelo: "#b9ad9a", coroa: 1 } })).replace(/<path d="M-46 -48 L-50 -100[^>]*\/>/, LOURO3);
const herodes3 = (x, y, s, t, o = {}) => semRiso(P("rei", x, y, s, t, { k: 3, cara: "serio", ...o }));
const filipe3 = (x, y, s, t, o = {}) => semRiso(P("homem", x, y, s, t, { k: 5.1, ...o, roupa: { tunica: "#4f8f7a", manto: "#e0b45a", coroa: 1, pele: 0 } }));
const lisanias3 = (x, y, s, t, o = {}) => semRiso(P("homem2", x, y, s, t, { k: 7.7, ...o, roupa: { tunica: "#c9683f", manto: "#3f5f8f", faixa: OURO, pele: 3, cabelo: "#3a2413", barba: 1, coroa: 1 } }));
const anas3 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 8.2, cara: "serio", ...o, roupa: { tunica: "#ead9b6", manto: "#6a4460", faixa: OURO, calvo: 0, turbante: "#f7efdc", pele: 1, cabelo: "#f3f0e8", barba: 2 } });
const zum = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];

const coluna3 = (x, y, h, w, a = "#fbf3e2", b = "#e2d2b4") => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${a}"/><rect x="${x + w * 0.14}" y="${y - h}" width="${w * 0.36}" height="${h}" fill="#000" opacity=".07"/>${[-0.28, 0, 0.28].map((q) => `<path d="M${n1(x + w * q)} ${y - h + 70} V${y - 46}" stroke="${b}" stroke-width="5"/>`).join("")}<rect x="${n1(x - w * 0.72)}" y="${y - h - 6}" width="${n1(w * 1.44)}" height="42" rx="8" fill="${b}"/><rect x="${n1(x - w * 0.68)}" y="${y - 36}" width="${n1(w * 1.36)}" height="40" rx="6" fill="${b}"/>`;
const roma = (c, t) => cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(-80 + t * 12, 300, 1) + nuvem(780 + t * 8, 220, 0.8), 0.2) + cam(c, monte(950, 40, 1.2, "#c9b06a") + vezes(9, (i) => g(-520 + i * 260, 985, 0.9, `<rect x="-110" y="${-150 - (i % 3) * 50}" width="220" height="${160 + (i % 3) * 50}" fill="${["#f3dfb4", "#e8cd98", "#fbecc8"][i % 3]}"/><path d="M-128 ${-148 - (i % 3) * 50} L0 ${-215 - (i % 3) * 50} L128 ${-148 - (i % 3) * 50}Z" fill="#c9693f"/>${[-62, 0, 62].map((q) => `<path d="M${q - 20} 0 V-70 Q${q} -100 ${q + 20} -70 V0Z" fill="#b58a5a"/>`).join("")}`)).split("|").join(""), 0.45)
  + cam(c, [-420, -130, 1210, 1500].map((x) => coluna3(x, 1130, 1000, 130)).join("") + `<path d="M-1200 130 H2300 V-900 H-1200Z" fill="#e9d8b4"/><path d="M-1200 128 H2300 V172 H-1200Z" fill="${OURO}"/>`, 0.85) + cam(c, `<path d="M-1200 1118 H2300 V2400 H-1200Z" fill="#f0e2c4"/>${vezes(15, (i) => `<path d="M${540 + (i - 7) * 180} 1118 L${540 + (i - 7) * 420} 1900" stroke="#d2bd92" stroke-width="6"/>`)}<path d="M-1200 1180 H2300 M-1200 1290 H2300" stroke="#d2bd92" stroke-width="6"/>`);

// o mapa das terras: mar à esquerda, o Jordão no meio. acesa: nome da terra acesa; u: quanto acendeu
const TERRAS = {
  JUDEIA: ["M250 860 Q330 820 500 850 L545 900 L540 1090 Q420 1130 250 1120 Q170 1090 205 980Z", "#e8a85a", 372, 1010],
  GALILEIA: ["M330 520 Q430 480 520 530 L560 610 L548 740 Q430 770 300 730 Q280 620 330 520Z", "#8fc46a", 424, 640],
  "ITUREIA": ["M560 400 Q660 350 770 400 L760 520 Q650 560 575 520 Q540 460 560 400Z", "#7fb8c9", 660, 465],
  "TRACONÍTIDE": ["M680 560 Q800 530 960 590 L980 760 Q850 810 690 760 Q640 660 680 560Z", "#c99ac0", 826, 680],
  ABILENE: ["M600 240 Q720 190 880 240 L870 340 Q760 380 620 350 Q570 300 600 240Z", "#e59a7a", 740, 300],
};
const mapa3 = (c, t, acesas = {}) => ret("#6f4a30") + cam(c, `<path d="M-560 150 Q540 110 1640 150 Q1610 700 1640 1290 Q540 1330 -560 1290 Q-530 700 -560 150Z" fill="#f4e2b6"/><path d="M-560 150 Q-100 135 330 140 Q250 380 300 560 Q190 800 60 1310 Q-300 1310 -560 1290 Q-530 700 -560 150Z" fill="#8cc7dc"/>${vezes(12, (i) => `<path d="M${-430 + sem(i) * 520} ${230 + i * 84} q30 -14 60 0 t60 0" stroke="#fff" stroke-opacity=".7" stroke-width="6" fill="none" stroke-linecap="round"/>`)}`
  + Object.entries(TERRAS).map(([n, [p, cor]]) => { const u = acesas[n] ?? 0; return `<path d="${p}" fill="${cor}" opacity="${(0.35 + 0.65 * u).toFixed(2)}"/><path d="${p}" fill="none" stroke="#8a5a34" stroke-width="${n1(5 + 5 * u)}" stroke-dasharray="${u ? "" : "14 12"}" stroke-linejoin="round"/>`; }).join("")
  + `<path d="M592 545 Q640 580 632 650 Q610 700 580 680 Q552 610 592 545Z" fill="#5fb0d6"/><path d="M596 690 Q560 780 590 860 Q570 910 584 960" stroke="#5fb0d6" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M560 950 Q620 940 624 1040 Q622 1150 590 1170 Q556 1120 560 950Z" fill="#4f97c0"/>${[[1130, 420], [1210, 640], [1090, 880], [820, 930], [760, 1080], [1300, 1000], [980, 330], [1020, 440]].map(([x, y], i) => `<path d="M${x - 70} ${y + 40} L${x - 10} ${y - 50} L${x + 60} ${y + 40}Z" fill="#cfae74"/><path d="M${x - 10} ${y - 50} L${x + 60} ${y + 40} H${x + 6}Z" fill="#a98650" opacity=".6"/>`).join("")}`
  + Object.entries(TERRAS).map(([n, [, , x, y]]) => { const u = acesas[n] ?? 0; return u <= 0 ? "" : clarao(x, y, 260 * u, 0.55) + letreiro(n, x, y + (n === "JUDEIA" || n === "TRACONÍTIDE" ? 70 : 52), n === "TRACONÍTIDE" ? 44 : 50, t, 0, "#fff"); }).join(""));

const planos = [
  T3(1, 1, "No décimo quinto ano", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), q = (i) => pop(t, 0.1 + i * (d - 0.95) / 15, 0.3), a = t * 2.1;
    return ret("#d9c6a4") + cam(c, `<rect x="-1000" y="-500" width="3100" height="1700" fill="#efe1c6"/>${vezes(28, (i) => `<rect x="${-940 + (i % 7) * 420 + (Math.floor(i / 7) % 2) * 200}" y="${200 + Math.floor(i / 7) * 230}" width="400" height="210" rx="10" fill="#fff" opacity=".28"/>`)}${coluna3(-250, 1130, 1100, 130)}${coluna3(1330, 1130, 1100, 130)}<rect x="110" y="320" width="860" height="640" rx="26" fill="#d9c39a"/><rect x="138" y="348" width="804" height="584" rx="16" fill="#fbf4e4"/>`)
      + cam(c, vezes(15, (i) => { const x = 240 + (i % 5) * 152, y = 455 + Math.floor(i / 5) * 185; return (q(i) > 0.9 && i === 14 ? clarao(x, y, 200, 0.9) : "") + g(x, y, 0.95 * q(i), `<path d="M-14 56 Q-66 20 -44 -46 M14 56 Q66 20 44 -46" stroke="#6f9a3e" stroke-width="8" fill="none" stroke-linecap="round"/>${vezes(5, (j) => [-1, 1].map((l) => `<ellipse cx="${l * [26, 46, 55, 54, 44][j]}" cy="${[46, 26, 2, -22, -44][j]}" rx="17" ry="8" fill="${i === 14 ? OURO : j % 2 ? "#7fae4a" : "#97c45c"}" transform="rotate(${l * [-10, -46, -76, -96, -120][j]} ${l * [26, 46, 55, 54, 44][j]} ${[46, 26, 2, -22, -44][j]})"/>`).join("")).split("|").join("")}`); })
        + `<path d="M-1200 1120 H2300 V2400 H-1200Z" fill="#cdb488"/><path d="M-1200 1120 H2300 V1150 H-1200Z" fill="#b99c6a"/>`
        + P("soldado", 95, 1330, 1.7, t, { pose: "aponta", cara: "serio", olhar: 0.6, cima: 0.8 }) + P("menino", 900, 1280, 1.85, t, { dir: -1, pose: [[0, "maos"], [d * 0.7, "alegria"]], cara: "surpresa", olhar: 0.6, cima: 0.9 }));
  }, { tr: "luz", som: [[0.3, "batida"], [1, "batida"]] }),
  T3(1, 1, "do império de Tibério César,", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return roma(c, t) + cam(c, clarao(540, 700, 560, 0.5) + `<path d="M260 1200 L330 1080 H750 L820 1200Z" fill="#d9c39a"/><rect x="330" y="1064" width="420" height="30" rx="8" fill="#fbf4e4"/>` + tiberio(540, 1078, 2.35, t, { pose: [[0, "peito"], [0.9, "estende"]], olhar: [[0, 0], [0.8, 0.7]] }) + P("soldado", 130, 1220, 2, t, { cara: "serio", olhar: 0.5, k: 2 }) + P("soldado", 950, 1220, 2, t, { dir: -1, cara: "serio", olhar: 0.5, k: 5, roupa: { pele: 3 } })) + letreiro("TIBÉRIO", 540, 300, 130, t, 0.5, OURO);
  }, { tr: "desliza", som: [[0.3, "coro"]] }),
  T3(1, 1, "quando Pôncio Pilatos", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return sala(c, t, "dia") + cam(c, cadeira(760, 1200, 1.9) + pilatos(520, 1220, 2.5, t, { pose: [[0, "maos"], [0.7, "queixo"]], olhar: [[0, 0.6], [0.7, -0.6]], cima: 0.1 }) + sold(1, 980, 1210, 1.95, t, { dir: -1, olhar: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  T3(1, 1, "era governador da Judeia,", (t, d) => {
    const c = chaves(t, [[0, 460, 740, 1], [d, 420, 900, 1.3]]), u = ease((t - 0.2) / 0.5);
    return mapa3(c, t, { JUDEIA: u }) + cam(c, pilatos(372, 985, 0.98 * pop(t, 0.25, 0.4), t, { pose: "peito", olhar: 0.3 }));
  }, { tr: "sobe", som: [[0.3, "estouro"]] }),
  T3(1, 1, "Herodes era tetrarca da Galileia,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), x = lerp(330, 470, ease(t / 1.1));
    return mar(c, t, { barco: 0.62, x: 850 + t * 10 }) + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#b58ab0"/>${vezes(20, (i) => `<path d="M${-1040 + i * 170} 1130 V1010" stroke="#f0dcc0" stroke-width="34" stroke-linecap="round"/>`)}<rect x="-1200" y="976" width="3500" height="42" rx="12" fill="#fbeed6"/><rect x="-1200" y="1112" width="3500" height="40" rx="12" fill="#e2cba6"/>` + [-250, 1330].map((q) => coluna3(q, 1180, 1100, 120, "#e8cfe6", "#c9a0c4")).join("") + herodes3(x, 1240, 2.4, t, { anda: t < 1 ? "anda" : 0, pose: t < 1 ? undefined : [[0, "peito"], [1.2, "estende"]], olhar: 0.6 })) + letreiro("HERODES", 540, 300, 118, t, 0.4, OURO);
  }, { tr: "desliza", som: [[0.1, "agua"]] }),
  T3(1, 1, "seu irmão Filipe, tetrarca da Itureia", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770), h = 1.1;
    return cam(c, ceu("dia"), 0.08) + cam(c, `<path d="M-700 1040 L-80 640 L160 760 L560 330 L820 610 L980 520 L1700 1040Z" fill="#8fa8c4"/><path d="M560 330 L820 610 L700 580 L640 660 L560 560 L470 640 L420 482Z" fill="#fff"/>`, 0.35) + cam(c, nuvem(-180 + t * 14, 400, 1, 0.9) + nuvem(820 + t * 10, 330, 0.9, 0.9), 0.25) + cam(c, monte(1000, 50, 2, "#8fbf78") + g(110, 1000, 1, arvore(t, 1)) + g(990, 1000, 1.1, arvore(t, 3)) + g(-200, 1000, 1.2, arvore(t, 5)) + g(1290, 1010, 1.2, arvore(t, 6)), 0.7)
      + cam(c, `<path d="M-1200 1110 Q540 1060 2300 1110 V2400 H-1200Z" fill="#74b05c"/><path d="M700 1080 Q820 1130 760 1210 Q700 1300 860 1420 L1000 1420 Q880 1290 930 1210 Q960 1120 780 1078Z" fill="#6fc0e2"/>` + filipe3(400, 1220, 2.3, t, { pose: [[0, "peito"], [h, "estende"]], cara: "serio", olhar: [[0, 0.1], [h, 0.7]] }) + g(1010, 1240, 1.1, `<g transform="scale(-1 1)">${ovelha(t)}</g>`)) + letreiro("FILIPE", 540, 300, 118, t, 0.35, OURO);
  }, { tr: "desliza", som: [[0.4, "passaros"]] }),
  T3(1, 1, "e da província da Traconítide,", (t, d) => {
    const c = chaves(t, [[0, 660, 520, 1.35], [d * 0.75, 800, 700, 1.3], [d, 800, 700, 1.33]]);
    return mapa3(c, t, { ITUREIA: 1, "TRACONÍTIDE": ease((t - 0.55) / 0.4) }) + cam(c, filipe3(lerp(655, 826, ease((t - 0.3) / 0.6)), lerp(465, 665, ease((t - 0.3) / 0.6)) + salto(t, 0.3, 70, 0.6), 0.84, t, { pose: "peito", cara: "serio", olhar: 0.4 }));
  }, { tr: "sobe", som: [[0.8, "estouro"]] }),
  T3(1, 1, "e Lisânias, tetrarca de Abilene,", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, 780);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(860, 520, 620, 0.8), 0.15) + cam(c, `<path d="M-900 1060 L-420 560 L-150 720 L180 450 L470 700 L820 480 L1180 720 L1500 560 L2100 1060Z" fill="#a86a70"/>`, 0.35) + cam(c, monte(1010, 60, 0.6, "#8f6a4a") + vezes(7, (i) => g(-460 + i * 330 + (i % 2) * 40, 1030, 1.15 + sem(i) * 0.3, `<path d="M-14 10 V-300 H14 V10Z" fill="#6b4426"/>${vezes(5, (j) => `<path d="M${-150 + j * 26} ${-90 - j * 62} Q0 ${-140 - j * 62} ${150 - j * 26} ${-90 - j * 62} Q0 ${-60 - j * 62} ${-150 + j * 26} ${-90 - j * 62}Z" fill="${j % 2 ? "#3f7a52" : "#4f8f60"}"/>`)}`)), 0.7)
      + cam(c, `<path d="M-1200 1110 Q540 1070 2300 1120 V2400 H-1200Z" fill="#b98a58"/>` + lisanias3(620, 1220, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.9, "apontaAlto"]], cara: "serio", olhar: [[0, 0], [0.9, 0.5]] }) + g(230, 1250, 1.5, jumento(t))) + letreiro("LISÂNIAS", 540, 300, 112, t, 0.35, OURO);
  }, { tr: "desliza", som: [[0.3, "vento"]] }),
  T3(2, 2, "sendo sumos sacerdotes Anás e Caifás,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return patio(c, t, "ouro") + cam(c, clarao(540, 760, 520, 0.4) + chefe(1, 60, 1190, 1.75, t, { olhar: 0.4 }) + chefe(3, 1020, 1190, 1.75, t, { dir: -1, olhar: 0.4 }) + anas3(355, 1240, 2.35, t, { pose: [[0, "maos"], [1, "peito"]], olhar: [[0, 0.5], [1.4, 0]] }) + chefe(0, 725, 1240, 2.35, t, { dir: -1, pose: [[0, "peito"], [1.2, "maos"]], olhar: [[0, 0.5], [1.4, 0]] }) + letreiro("ANÁS", 330, 520, 92, t, 1, "#fff") + letreiro("CAIFÁS", 755, 520, 92, t, 1.5, "#fff"));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
];
