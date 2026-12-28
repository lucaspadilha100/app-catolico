// inclui: ../../roteiros/mc-9-2-10.js
const Q = (f, v, t, d, o = {}) => ({ f, ref: `Mc 9,${v}`, t, d, ...o });
const DOZE = [["pedro", {}], ["andre", {}], ["tiago", {}], ["evangelista", JOVEM], ["homem2", { barba: 1 }], ["homem", { tunica: "#8a6fae", manto: "#d9a94a" }], ["homem", { pele: 3 }], ["andre", { tunica: "#d9a05a", manto: "#5a7a8f", longo: 0 }], ["tiago", { pele: 2, cabelo: "#1d120a", tunica: "#8f9f4a" }], ["evangelista", { aureola: 0, tunica: "#8f6fae", manto: "#e0b45a", cabelo: "#3a2413", pele: 1, longo: 0 }], ["homem", { pele: 0, tunica: "#d98a6a", manto: "#4f7f78", cabelo: "#a5652c" }], ["homem2", { pele: 1, tunica: "#c9b07a", manto: "#7a5a8a", barba: 1 }]];
const um = (i, x, y, s, t, o = {}) => P(DOZE[i][0], x, y, s, t, { k: i * 1.7 + 1, cara: "feliz", ...o, roupa: { ...DOZE[i][1], ...(o.roupa ?? {}) } });
const crianca = (x, y, s, t, o = {}) => P("menino2", x, y, s, t, { k: 4, ...o });
const chao = (cor = "#efd9a0") => `<path d="M-900 1130 Q200 1090 1000 1130 T2400 1110 V1262 Q1500 1240 700 1272 T-900 1280Z" fill="${cor}"/>`;
const pegadas = (x0, x1, y) => { let s = ""; for (let x = x0, i = 0; x < x1; x += 62, i++) s += `<ellipse cx="${n1(x)}" cy="${y + (i % 2) * 20}" rx="17" ry="8" fill="#b98f56" opacity=".5"/>`; return s; };
const banco = (x, y, l = 200) => `<path d="M${x - l + 26} ${y} V${y + 80} M${x + l - 26} ${y} V${y + 80}" stroke="#6b4426" stroke-width="24"/><rect x="${x - l}" y="${y - 22}" width="${2 * l}" height="34" rx="12" fill="#8a5a34"/>`;
// Jesus com a criança no colo: ela encosta a cabeça no rosto dele, e os braços passam por baixo e por trás dela
const abracado = (x, y, s, t, o = {}) => { const q = S(t * 1.5 + 1) * 1.1 + (o.tomba ?? 0); return P("jesus", x, y, s, t, { pose: "maos", cara: "riso", olhar: 0.5, cima: -0.3, ...(o.jesus ?? {}), tomba: o.tomba ?? 0 }) + g(x, y, s, `<g transform="rotate(${n1(q)})">${g(106, -20, 1.02, boneco({ tipo: "menino2", pose: "peito", cara: "riso", olhar: -0.3, cima: 0.3, k: 4, voa: 1, dir: 1, tomba: -10, ...(o.crianca ?? {}) }, t))}${braco(1, [116, -64], TIPOS.jesus.tunica, PELE[0])}${braco(-1, [58, -58], TIPOS.jesus.manto, PELE[0])}</g>`); };
const copo = `<path d="M-32 -66 H32 L22 4 H-22Z" fill="#d98a4a"/><path d="M8 -66 H32 L22 4 H4Z" fill="#000" opacity=".1"/><ellipse cy="-66" rx="32" ry="9" fill="#9fdcf7"/>`;
const porta = (x, y, w, h, u, c) => `<path d="M${x - w / 2} ${y} V${y - h * 0.72} Q${x} ${y - h * 1.28} ${x + w / 2} ${y - h * 0.72} V${y}Z" fill="${c}"/><g transform="translate(${x - w / 2} 0) scale(${(1 - 0.84 * u).toFixed(3)} 1)"><path d="M0 ${y} V${y - h * 0.72} Q${w / 2} ${y - h * 1.28} ${w} ${y - h * 0.72} V${y}Z" fill="#7d4f2a"/><path d="M${w * 0.25} ${y} V${y - h * 0.86} M${w * 0.5} ${y} V${y - h} M${w * 0.75} ${y} V${y - h * 0.86}" stroke="#5c3b22" stroke-width="8"/><circle cx="${w * 0.86}" cy="${y - h * 0.4}" r="13" fill="${OURO}"/></g><path d="M${x - w / 2} ${y} V${y - h * 0.72} Q${x} ${y - h * 1.28} ${x + w / 2} ${y - h * 0.72} V${y}" fill="none" stroke="#a9835a" stroke-width="28"/>`;
const sombra = (x, y, s, t, o = 1) => op(o, g(x, y, s, `<circle r="230" cy="-120" fill="url(#treva)" opacity=".8"/>` + vezes(16, (i) => { const u = (sem(i) + t * (0.25 + sem(i + 3) * 0.3)) % 1; return `<circle cx="${n1(S(u * 7 + i * 1.7) * (50 + 90 * u))}" cy="${n1(40 - u * 380)}" r="${n1((34 + sem(i + 6) * 46) * (1 - u * 0.55))}" fill="${i % 3 ? "#1b1836" : "#2c2850"}" opacity="${(0.75 * (1 - u)).toFixed(2)}"/>`; })));
const vila = (c, t, n = "dia") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(720 + t * 9, 210, 0.8), 0.2) + cam(c, monte(930, 46, 1, n === "dia" ? "#9fc79a" : "#c98f6a"), 0.35) + cam(c, `<path d="M-900 1070 H2100 V2400 H-900Z" fill="#e3c08a"/>` + vezes(6, (i) => g(-330 + i * 350, 1090, 1.2, casa(230, 260 + (i % 2) * 60, ["#e8cfa6", "#f1dcb8", "#dfc297", "#eed6ae"][i % 4]))));
const OUTRO = { tunica: "#c96f5a", manto: "#e8c46a", faixa: "#7a3a2c", pele: 3, turbante: "#f1e2c0" };
const outro = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 9, ...o, roupa: OUTRO });
POSES.varre = (t) => ({ d: [74 + S(t * 9) * 34, -112], e: [38 + S(t * 9) * 34, -138], frente: 1 });
POSES.psiu = (t) => ({ d: [16, -150 + S(t * 6) * 3], e: [-60, -82], frente: 1 });
POSES.bebe = (t) => ({ d: [42, -164 + S(t * 5) * 5], e: [-46, -110], frente: 1 });
POSES.cruza = () => ({ d: [-34, -120], e: [34, -108], frente: 1 });
POSES.empurra = (t) => ({ d: [116, -150 + S(t * 14) * 3], e: [92, -120 + S(t * 14) * 3], frente: 1 });

const planos = [
  Q(1, 30, "Partindo dali, caminharam mais adiante", (t, d) => {
    const x = 330 + 150 * t, c = [x + 150, 790, 1];
    return colinas(c, t) + cam(c, chao() + pegadas(x - 900, x - 60, 1215) + [[4, -640, 1180], [3, -500, 1225], [6, -370, 1180], [2, -240, 1230], [1, -110, 1185], [0, 30, 1230]].map(([i, dx, y]) => um(i, x + dx, y, 1.75, t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: 0.7 })).join("") + P("jesus", x + 230, 1210, 2.15, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(x + 470 - 20 * t, 1230 - Math.abs(S(t * 8)) * 26, 1.1, ovelha(t * 3)));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"], [1.1, "passos"]] }),
  Q(1, 30, "pela Galileia.", (t, d) => {
    const c = [540, lerp(700, 760, t / d), lerp(1.12, 1, t / d)];
    return mar(c, t, { barco: 0.55, x: 760, ceu: "dia" }) + cam(c, `<path d="M-900 1300 L-900 980 Q-200 940 200 1040 T1100 1100 Q1500 1140 2100 1090 V2400 H-900Z" fill="#84c072"/><path d="M-900 1010 Q-200 990 180 1080 T1100 1150 T2100 1130" stroke="#f1d9a2" stroke-width="46" fill="none" stroke-linecap="round"/>` + [0, 1, 2, 3, 4, 5].map((i) => { const x = 60 + i * 78 + t * 70; return (i === 5 ? P("jesus", x + 20, 1040 + (x - 60) * 0.125, 0.9, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) : um(i, x, 1040 + (x - 60) * 0.125, 0.76, t, { anda: "anda", olhar: 0.6 })); }).join("") + g(-260, 1000, 1.1, arvore(t, 1)) + g(960, 1180, 1.3, palmeira(t)) + vezes(9, (i) => g(-380 + i * 220, 1290, 1.1, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))) + bando(900 - t * 110, 420, t, 5, "#fff");
  }, { tr: "sobe", som: [[0.1, "agua"]] }),
  Q(1, 30, "Jesus não queria que ninguém soubesse disso.", (t, d) => {
    const x = lerp(260, 520, t / d), c = [540, 790, 1.04], pe = -Math.abs(S(t * 5)) * 14;
    return vila(c, t, "tarde") + multiplica("#7a6a9a", 0.35) + cam(c, P("jesus", x + 330, 1195, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + um(2, x - 170, 1190 + pe, 1.9, t, { pose: "psiu", cara: "serio", olhar: S(t * 4) * 0.8, tomba: 8 }) + um(3, x - 330, 1215 - pe * 0.5, 1.85, t, { pose: "psiu", cara: "surpresa", olhar: S(t * 4 + 2) * 0.8, tomba: 8 }) + um(0, x + 60, 1235 + pe, 2.05, t, { dir: t > d * 0.35 ? -1 : 1, pose: "psiu", cara: t > d * 0.35 ? "surpresa" : "feliz", olhar: 0.6, cima: -0.6 }) + g(x - 100, 1290, 1.35, ovelha(t * 2)) + (t > d * 0.3 ? g(x + 40, 1150, 0.8 * pop(t, d * 0.3, 0.3), `<path d="M0 -60 L16 -110 M40 -44 L82 -78 M52 -4 L104 -10" stroke="#fff3c0" stroke-width="11" stroke-linecap="round"/>`) : ""));
  }, { tr: "desliza", som: [[0.9, "risada"]] }),

  Q(2, 31, "Enquanto isso, ensinava os seus discípulos", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 0.98], [d, 540, 770, 1.12]]);
    return colinas(c, t, "noite") + estrelas(t, 70, 900) + multiplica("#5a5a9a", 0.4) + cam(c, clarao(540, 1080, 700, 0.95) + P("jesus", 540, 1120, 2.1, t, { pose: [[0, "maos"], [1.2, "prega"]], fala: 1, cara: "feliz", olhar: [[0, -0.7], [d * 0.6, 0.7]] }) + [[3, -160, 1160, 1], [0, 60, 1190, 1], [2, 250, 1230, 1], [1, 830, 1230, -1], [4, 1020, 1190, -1], [5, 1240, 1160, -1]].map(([i, x, y, l]) => um(i, x, y, 1.7, t, { dir: l, ajoelha: 1, pose: i % 2 ? "maos" : "peito", cara: i % 2 ? "feliz" : "surpresa", olhar: 0.7, cima: 0.3 })).join("") + `<path d="M480 1250 L600 1215 M480 1215 L600 1250" stroke="#6b4426" stroke-width="24" stroke-linecap="round"/>` + g(510, 1218, 0.9, chama(t)) + g(545, 1218, 1.25, chama(t + 1)) + g(580, 1218, 0.9, chama(t + 2)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(2, 31, "e lhes dizia:", (t, d) => colinas([540, 740, 1.4], t, "noite") + estrelas(t, 60, 800) + multiplica("#5a5a9a", 0.35) + clarao(540, 1180, 900, 0.95) + um(3, 70, 1400, 2.5, t, { ajoelha: 1, pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.4 }) + um(0, 1010, 1400, 2.5, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "surpresa", olhar: 0.8, cima: 0.4 }) + P("jesus", 540, 1470, lerp(3.2, 3.5, ease(t / d)), t, { pose: "peito", fala: 1, cara: "serio", olhar: [[0, -0.5], [d * 0.5, 0.5]], cima: -0.1 })),
  Q(3, 31, "“O Filho do Homem será entregue", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.02, 1.12, u)];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 60, 900) + cam(c, monte(980, 60, 1, "#1d2c55"), 0.4) + cam(c, `<path d="M-900 1130 Q200 1090 1000 1130 T2400 1110 V2400 H-900Z" fill="#2c3d4a"/>` + g(110, 1140, 1.7, arvore(t, 1, "#4a6a5a", "#3a5648")) + g(1010, 1150, 1.9, arvore(t, 3, "#4a6a5a", "#3a5648")) + vezes(8, (i) => { const x = lerp(1500 + i * 130, 760 + i * 110, u), y = 1080 - (i % 2) * 40; return `<path d="M${n1(x)} ${y} V${y - 120}" stroke="#3a2a22" stroke-width="12"/>` + g(x, y - 122, 1, chama(t + i)); }) + clarao(430, 860, 620, 0.9) + P("jesus", 430, 1215, 2.55, t, { pose: [[0, "ora"], [d * 0.45, "abre"]], cara: [[0, "reza"], [d * 0.4, "serio"]], olhar: [[0, 0], [d * 0.6, 0.7]], cima: [[0, 0.5], [d * 0.6, 0]] }));
  }, { tr: "funde", som: [[0.3, "passos"], [1.2, "passos"]] }),
  Q(3, 31, "nas mãos dos homens,", (t, d) => {
    const x = lerp(470, 620, t / d), c = [x, 780, 1.12], lanca = `<path d="M0 150 V-190" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><path d="M0 -240 L22 -188 H-22Z" fill="#d5d0c8"/>`;
    return colinas(c, t, "noite") + estrelas(t, 50, 800) + multiplica("#4a4a8a", 0.5) + cam(c, clarao(x, 860, 640, 0.9) + P("soldado", x - 290, 1190, 2.05, t, { anda: "anda", pose: "maos", cara: "serio", olhar: 0.5 }) + P("soldado", x + 290, 1190, 2.05, t, { anda: "anda", pose: "lampada", mao: lanca, cara: "serio", olhar: 0.5, k: 4 }) + P("jesus", x, 1215, 2.45, t, { anda: "anda", pose: "cruza", cara: "serio", olhar: 0.2, cima: [[0, -0.4], [d, 0.3]] }));
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  Q(3, 31, "que lhe tirarão a vida;", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 540, 800, 1.18], [d, 540, 730, 1]]);
    return cam(c, ceu("tarde"), 0.08) + op(u, cam(c, ceu("tempestade"), 0.08)) + clarao(540, 700, 800 * (1 - 0.4 * u), 0.8) + cam(c, monte(1010, 40, 1, "#5a4a6a"), 0.4) + cam(c, `<path d="M-300 1200 Q260 800 540 790 Q820 800 1400 1200 V2400 H-300Z" fill="#3b3050"/>` + cruzes(290, 880, 0.75, "#1f1a30") + cruzes(790, 880, 0.75, "#1f1a30") + cruzes(540, 800, 1.2, "#1f1a30") + `<path d="M-900 1180 Q540 1130 2000 1180 V2400 H-900Z" fill="#2a2440"/>`) + rajada(t, 6);
  }, { tr: "funde", som: [[0, "vento"], [0.5, "trovao"]] }),
  Q(4, 31, "e, depois de morto,", (t, d) => {
    const u = 1 - ease(t / (d * 0.75)), c = [540, 790, lerp(1.05, 1.14, t / d)];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 70, 900) + cam(c, monte(1000, 50, 1, "#26345f"), 0.4) + cam(c, `<path d="M-900 1150 Q540 1110 2000 1150 V2400 H-900Z" fill="#33405e"/>` + g(540, 1140, 1.35, `<path d="M-420 20 Q-400 -330 -120 -400 Q160 -440 330 -260 Q440 -120 430 20Z" fill="#5f5a80"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10Z" fill="#141228"/>`) + g(513 + 460 * u, 930, 1.35, `<circle r="184" fill="#8580a0"/><circle r="184" fill="none" stroke="#6a6588" stroke-width="12"/><circle cx="-60" cy="-40" r="22" fill="#767094"/><circle cx="50" cy="60" r="30" fill="#767094"/>`, 170 * u) + g(130, 1210, 1.3, lamparina(t)));
  }, { tr: "funde", som: [[0.2, "porta"]] }),
  Q(4, 31, "ressuscitará ao terceiro dia.”", (t, d) => {
    const u = ease((t - d * 0.3) / 0.6), v = ease((t - d * 0.42) / 0.5), c = chaves(t, [[0, 540, 820, 1.1], [d, 540, 790, 1]]), dia = Math.min(2, Math.floor(t / (d * 0.2)));
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + [0, 1, 2].map((i) => { const s = pop(t, i * d * 0.17, 0.35); return s > 0 ? clarao(270 + i * 270, 380 - (i === 1 ? 50 : 0), 230 * s, 0.9) + `<circle cx="${270 + i * 270}" cy="${380 - (i === 1 ? 50 : 0)}" r="${n1((i === 2 ? 66 : 44) * Math.min(1.1, s))}" fill="${i === dia ? "#fff6d0" : "#ffdf9a"}"/>` : ""; }).join("") + cam(c, monte(1000, 50, 1, "#8a7a9a"), 0.4) + cam(c, monte(1130, 16, 2, "#8a9a62") + sepulcro(540, 1140, 1.3, u, t) + op(v, P("jesus", 470, lerp(1150, 1215, v), 2.3, t, { roupa: GLORIA, pose: "abre", cara: "riso" })) + vezes(8, (i) => g(-60 + i * 170, 1290 + (i % 2) * 30, 1.2 * pop(t, d * 0.55 + i * 0.05), flor(t, i, ["#ff8fa6", "#fff1a0", "#fff"][i % 3])))) + faiscas(540, 850, t, d * 0.5, 28, 620);
  }, { tr: "luz", som: [[0.9, "porta"], [1.2, "coro"]] }),

  Q(5, 32, "Mas eles não entendiam o que ele dizia", (t, d) => {
    const c = [540, 780, 1.1], no = (x, y, k) => g(x, y, 0.95 * pop(t, 0.2 + k * 0.25, 0.45), `<path d="M-150 -90 Q-150 -170 -60 -170 H70 Q160 -170 160 -90 V10 Q160 90 70 90 H-60 Q-150 90 -150 10Z" fill="#fff"/><path d="${Array.from({ length: 40 }, (_, i) => `${i ? "L" : "M"}${n1(S(i * 1.9 + t * 1.5 + k) * 95)} ${n1(-40 + C(i * 2.7 + t + k) * 78)}`).join(" ")}" stroke="#8a6a9a" stroke-width="7" fill="none" stroke-linejoin="round" opacity=".75"/>`);
    return colinas(c, t, "madrugada") + cam(c, um(2, 190, 1230, 2.3, t, { pose: "procura", cara: "surpresa", olhar: 0.6, cima: 0.7 }) + um(0, 540, 1245, 2.4, t, { pose: [[0, "maos"], [1, "procura"]], cara: "surpresa", olhar: S(t * 4) * 0.7, cima: 0.7 }) + um(3, 890, 1230, 2.3, t, { dir: -1, pose: [[0, "peito"], [0.8, "maos"]], cara: "triste", olhar: 0.6, cima: 0.7 }) + no(190, 440, 0) + no(540, 432, 1) + no(890, 440, 2));
  }, { tr: "funde" }),
  Q(5, 32, "e tinham medo de lhe perguntar.", (t, d) => {
    const h = d * 0.55, x = t < h ? lerp(640, 500, sai(t / (h * 0.7))) : lerp(500, 740, ease((t - h) / 0.5)), c = [540, 790, 1.04];
    return colinas(c, t, "madrugada") + cam(c, chao("#d9b0a0") + clarao(180, 860, 520, 0.8) + P("jesus", 170, 1200, 2.4, t, { pose: "maos", cara: "feliz", olhar: [[0, 0], [0.7, 0.7]] }) + um(2, 900, 1195, 2, t, { dir: -1, pose: t < h * 0.7 ? "empurra" : "maos", cara: "surpresa", olhar: 0.7 }) + um(3, 1080, 1220, 1.95, t, { dir: -1, pose: "psiu", cara: "surpresa", olhar: 0.7 }) + um(0, x, 1235, 2.15, t, { dir: t < h ? -1 : 1, anda: t > h && t < h + 0.5 ? "corre" : 0, pose: t < h * 0.6 ? "peito" : t < h ? "acena" : t < h + 0.5 ? undefined : "cobre", cara: t < h ? "surpresa" : "triste", olhar: 0.7, cima: 0.2 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [1.2, "risada"]] }),

  Q(6, 33, "Depois chegaram a Cafarnaum.", (t, d) => {
    const x = lerp(240, 480, t / d), c = [540, 780, 1.02];
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(740 + t * 9, 210, 0.8), 0.2) + cam(c, monte(940, 40, 1, "#93bf97"), 0.4) + cam(c, `<rect x="-900" y="930" width="1500" height="200" fill="#3f9fd0"/>${vezes(10, (i) => `<path d="M${n1(((sem(i) * 1500 + t * 50) % 1300) - 800)} ${n1(955 + sem(i + 8) * 110)} q34 -9 68 0" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>`)}` + g(-180, 1050 + S(t * 2) * 6, 0.62, barco(t), S(t * 1.6) * 2) + `<path d="M-900 1110 Q300 1070 800 1090 H2400 V2400 H-900Z" fill="#e8cb95"/>` + [[830, 1110, 1.35, 300], [1130, 1100, 1.2, 260], [1410, 1110, 1.3, 330], [620, 1090, 0.95, 230]].map(([a, b, s, h], i) => g(a, b, s, casa(220, h, ["#f1dcb8", "#e8cfa6", "#dfc297", "#eed6ae"][i]))).join("") + um(1, x - 390, 1190, 1.8, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + um(2, x - 250, 1225, 1.8, t, { anda: "anda", cara: "serio", olhar: 0.7 }) + um(0, x - 110, 1200, 1.85, t, { anda: "anda", cara: "serio", olhar: 0.7 }) + P("jesus", x + 60, 1225, 2.15, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + P("menina", lerp(980, 740, sai(t / 0.9)), 1240, 1.95, t, { dir: -1, anda: t < 0.85 ? "corre" : 0, pose: t < 0.85 ? undefined : "alegria", cara: "riso", olhar: 0.7, cima: 0.3 })) + letreiro("Cafarnaum", 540, 420, 128, t, 0.3, OURO, 0.045);
  }, { tr: "funde", som: [[0, "passos"], [0.8, "risada"]] }),
  Q(6, 33, "Quando já estavam em casa, Jesus lhes perguntou:", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)], h = d * 0.45;
    return casaDentro(c, t) + cam(c, clarao(200, 860, 560, 0.5) + um(0, 640, 1200, 2.05, t, { dir: -1, pose: [[0, "varre"], [h + 0.3, "maos"]], cara: [[0, "feliz"], [h + 0.3, "surpresa"]], olhar: [[0, 0.2], [h + 0.4, 0.7]], cima: [[0, -0.8], [h + 0.3, 0.1]], tomba: t < h + 0.3 ? 8 : 0 }) + um(2, 840, 1225, 2.05, t, { dir: -1, pose: [[0, "peito"], [h + 0.4, "cobre"]], cara: [[0, "feliz"], [h + 0.4, "surpresa"]], olhar: 0.7 }) + um(3, 1030, 1195, 2, t, { dir: -1, pose: "maos", cara: [[0, "riso"], [h + 0.5, "surpresa"]], olhar: 0.7 }) + P("jesus", 270, 1215, 2.45, t, { dir: t < h * 0.6 ? -1 : 1, pose: [[0, "parado"], [h, "estende"]], fala: t > h ? 1 : 0, cara: "feliz", olhar: 0.7 }) + vezes(5, (i) => { const u = (t * 1.2 + i / 5) % 1; return t < h + 0.3 ? `<circle cx="${n1(540 - u * 80 + i * 10)}" cy="${n1(1230 - u * 60)}" r="${n1(10 + 22 * u)}" fill="#e8d2a6" opacity="${(0.7 * (1 - u)).toFixed(2)}"/>` : ""; }));
  }, { tr: "desliza", som: [[0.1, "porta"], [0.6, "batida"]] }),
  Q(6, 33, "“Qual era a vossa discussão pelo caminho?”", (t, d) => casaDentro([540, 740, 1.35], t) + clarao(480, 760, 900, 0.6) + um(2, 1010, 1400, 2.4, t, { dir: -1, pose: "psiu", cara: "surpresa", olhar: S(t * 5) * 0.8 }) + um(1, 60, 1400, 2.4, t, { pose: "coca", cara: "surpresa", olhar: S(t * 5 + 2) * 0.8 }) + P("jesus", 540, 1480, lerp(3.3, 3.6, ease(t / d)), t, { pose: [[0, "maos"], [0.5, "estende"], [d * 0.7, "peito"]], fala: t < d * 0.92 ? 1 : 0, cara: "feliz", olhar: [[0, 0.6], [d * 0.5, -0.6], [d, 0.1]] })),
  Q(7, 34, "Mas eles ficaram calados,", (t, d) => {
    const c = [lerp(330, 750, ease(t / d)), 780, 1.1];
    return casaDentro(c, t) + cam(c, [[4, -40], [1, 160], [0, 360], [2, 560], [3, 760], [6, 960], [5, 1150]].map(([i, x], j) => um(i, x, 1215 + (j % 2) * 26, 2.05, t, { dir: j % 2 ? -1 : 1, pose: ["parado", "coca", "cruza", "psiu", "maos", "peito", "parado"][j], cara: j % 3 ? "serio" : "triste", olhar: [0.9, -0.9, S(t * 3) * 0.9, 0.8, -0.8, 0.9, -0.6][j], cima: j % 2 ? 0.9 : -0.8 })).join("") + g(lerp(300, 640, t / d), 1318, 1, `<path d="M-44 -6 Q-90 ${n1(-10 + S(t * 14) * 8)} -118 -30" stroke="#8a7f8a" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cy="-20" rx="46" ry="26" fill="#a89aa6"/><circle cx="36" cy="-32" r="20" fill="#a89aa6"/><circle cx="28" cy="-52" r="12" fill="#c9b8c4"/><circle cx="44" cy="-34" r="4" fill="${TINTA}"/><circle cx="56" cy="-28" r="4" fill="#d98a9a"/>`));
  }, { som: [[0.7, "risada"]] }),
  Q(7, 34, "porque pelo caminho tinham discutido entre si", (t, d) => {
    const x = 420 + 120 * t, c = [x + 60, 790, 1.04], w = (k) => S(t * 4 + k) * 34;
    return colinas(c, t) + cam(c, chao() + um(4, x - 420, 1180, 1.8, t, { anda: "anda", pose: "prega", fala: 1, cara: "serio", olhar: 0.7 }) + um(2, x - 170 + w(0), 1190, 2, t, { anda: "corre", pose: "aponta", fala: 1, cara: "bravo", olhar: 0.7 }) + um(0, x + 90 - w(0), 1230, 2.1, t, { anda: "corre", pose: "apontaAlto", fala: 1, cara: "serio", olhar: 0.7 }) + um(3, x + 340 + w(1.5), 1190, 2, t, { anda: "corre", pose: "nega", fala: 1, cara: "bravo", olhar: -0.5 }) + vezes(8, (i) => `<circle cx="${n1(x - 330 + i * 80)}" cy="${1245 + (i % 2) * 18}" r="${n1(18 + 14 * Math.abs(S(t * 8 + i)))}" fill="#e8cfa0" opacity=".65"/>`));
  }, { tr: "luz", som: [[0, "passos"], [0.6, "batida"], [1.2, "passos"]] }),
  Q(7, 34, "qual deles era o maior.", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, t / d)], s = (i) => pop(t, 0.1 + i * 0.28, 0.35), al = [70, 150, 235, 320], lx = [150, 390, 640, 880];
    return colinas(c, t) + cam(c, [2, 3, 1, 0].map((q, i) => { const h = al[i] * s(i); return `<rect x="${lx[i] - 105}" y="${n1(1230 - h)}" width="210" height="${n1(h + 40)}" rx="28" fill="${["#b8ab9c", "#a89d92", "#b3a698", "#9f9488"][i]}"/><rect x="${lx[i] - 105}" y="${n1(1230 - h)}" width="210" height="26" rx="13" fill="#fff" opacity=".2"/>` + um(q, lx[i], 1236 - h, 1.75, t, { pose: [[0, "maos"], [0.4 + i * 0.28, i % 2 ? "ergue" : "apontaAlto"]], cara: i === 3 ? "riso" : "serio", olhar: i === 3 ? -0.5 : 0.8, cima: i === 3 ? -0.3 : 0.6 }); }).join("") + g(1080, 1262, 1.2, `<g transform="scale(-1 1)">${ovelha(t * 2)}</g>`) + crianca(1270, 1240, 1.9, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.8 }));
  }, { som: [[0.1, "batida"], [0.4, "batida"], [0.7, "batida"], [1.1, "risada"]] }),

  Q(8, 35, "Jesus se sentou,", (t, d) => {
    const u = ease((t - 0.35) / 0.5), c = [540, 790, lerp(1.04, 1.16, t / d)];
    return casaDentro(c, t) + cam(c, clarao(540, 880, 640, 0.6) + banco(540, 1150, 230) + P("jesus", lerp(430, 540, sai(t / 0.5)), lerp(1215, 1165, u), 2.5, t, { anda: t < 0.4 ? "anda" : 0, ajoelha: u, pose: t < 0.4 ? undefined : "maos", cara: "feliz", olhar: [[0, 0.5], [0.8, -0.4]] }) + um(1, 60, 1230, 2, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + um(5, 1020, 1230, 2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q(8, 35, "chamou os doze e lhes disse:", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.12], [d, 540, 780, 0.98]]), xs = [90, 250, 400, 680, 830, 990];
    return casaDentro(c, t) + cam(c, clarao(540, 860, 760, 0.6) + vezes(6, (i) => { const u = sai((t - i * 0.06) / 0.8), l = i < 3 ? -1 : 1; return um(i + 6, xs[i] + l * 520 * (1 - u), 1040, 1.5, t, { dir: -l, anda: u < 0.97 ? "anda" : 0, cara: "feliz", olhar: 0.6 }); }) + vezes(6, (i) => { const u = sai((t - 0.15 - i * 0.06) / 0.8), l = i < 3 ? -1 : 1; return um(i, [60, 200, 345, 735, 880, 1020][i] + l * (560 * (1 - u) + 14), 1230, 1.65, t, { dir: -l, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : i % 2 ? "maos" : "peito", cara: i % 2 ? "feliz" : "surpresa", olhar: 0.7 }); }) + banco(540, 1165, 130) + P("jesus", 540, 1165, 1.95, t, { ajoelha: 1, pose: [[0, "acena"], [d * 0.6, "abre"]], fala: 1, cara: "riso", olhar: [[0, -0.6], [d * 0.6, 0.6]] }));
  }, { som: [[0, "passos"], [0.5, "passos"]] }),
  Q(9, 35, "“Se alguém quer ser o primeiro,", (t, d) => {
    const u = ease(t / (d * 0.75)), c = [540, 790, 1.02], fila = [["idosa", 560], ["menina2", 395], ["mulher2", 235], ["idoso", 70], ["menino", -80]];
    return vila(c, t) + cam(c, porta(900, 1132, 330, 640, 1, "#ffe9ae") + clarao(900, 900, 420, 0.8) + fila.map(([p, x], i) => P(p, x, 1190, 1.75, t, { cara: u > 0.5 ? "surpresa" : "feliz", pose: i % 2 ? "maos" : "peito", olhar: 0.7, k: i * 2 })).join("") + P("homem", lerp(-360, 760, u), 1250, 2.1, t, { anda: u < 0.98 ? "corre" : 0, pose: u < 0.98 ? "empurra" : "abre", cara: u < 0.9 ? "serio" : "riso", olhar: 0.8, k: 3, roupa: { tunica: "#7a5a9a", manto: "#e0b04a" } }) + vezes(5, (i) => `<circle cx="${n1(lerp(-460, 640, u) - i * 60)}" cy="${1262 - (i % 2) * 14}" r="${26 - i * 3}" fill="#e8cfa0" opacity=".6"/>`));
  }, { tr: "luz", som: [[0, "passos"], [0.7, "passos"]] }),
  Q(9, 35, "será o último de todos", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.8)), c = [540, 790, 1.02], fila = [["idosa", 560], ["menina2", 395], ["mulher2", 235], ["idoso", 70], ["menino", -80]], x = lerp(760, 60, u);
    return vila(c, t) + cam(c, porta(900, 1132, 330, 640, 1, "#ffe9ae") + clarao(900, 900, 480, 0.9) + fila.map(([p, x0], i) => { const q = x0 + 330 * u; return P(p, q, 1180, 1.75, t, { anda: "anda", cara: "riso", olhar: 0.7, k: i * 2 }); }).join("") + P("homem", x, 1250, 2.1, t, { dir: -1, anda: "anda", pose: "estende", cara: [[0, "surpresa"], [0.5, "feliz"]], olhar: [[0, 0.7], [0.8, 0]], k: 3, roupa: { tunica: "#7a5a9a", manto: "#e0b04a" } }));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q(9, 35, "e o servo de todos.”", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)], x = lerp(430, 540, sai(t / d));
    return casaDentro(c, t) + cam(c, clarao(540, 880, 700, 0.7) + [[0, 130, 1], [2, 330, 1], [3, 780, -1], [1, 970, -1]].map(([i, q, l]) => um(i, q, 1120, 1.8, t, { dir: l, pose: i % 2 ? "maos" : "cobre", cara: "surpresa", olhar: 0.7 })).join("") + P("jesus", x, 1140, 2.3, t, { pose: "oferece", cara: "riso", olhar: S(t * 2.4) * 0.5, cima: -0.2, mao: `<g transform="translate(-22 0)">${cesto(vezes(5, (i) => g(-54 + i * 27, -44 - (i % 2) * 12, 0.75, pao(1))), 0.62)}</g>` }) + g(540, 1170, 1, mesa(560, [-440, -250, 250, 440].map((q, i) => g(q, -42, pop(t, 0.2 + i * 0.22, 0.4) * 1.1, pao(1))).join("") + g(-60, -48, 1, copo))));
  }, { tr: "funde", som: [[0.4, "batida"]], pausa: 0.8 }),

  Q(10, 36, "Depois tomou uma criança", (t, d) => {
    const c = chaves(t, [[0, 600, 800, 1.1], [d, 540, 790, 1.2]]), v = t > d * 0.45, x = lerp(860, 690, ease((t - d * 0.5) / 0.6));
    return casaDentro(c, t) + cam(c, clarao(480, 880, 700, 0.8) + g(960, 1240, 1.5, `<path d="M-60 -170 Q-120 -60 -56 0 H56 Q120 -60 60 -170Z" fill="#c9663f"/><ellipse cy="-170" rx="62" ry="16" fill="#8a3f26"/><path d="M-92 -90 Q0 -66 92 -90" stroke="#f3e2b4" stroke-width="10" fill="none"/>`) + crianca(x, 1225, 2.15, t, { dir: -1, anda: v && t < d * 0.5 + 0.6 ? "anda" : 0, pose: v ? "estende" : "maos", cara: v ? "riso" : "surpresa", olhar: 0.7, cima: 0.4 }) + P("jesus", 330, 1205, 2.5, t, { ajoelha: 0.7, pose: [[0, "maos"], [0.3, "estende"]], cara: "riso", olhar: 0.7, cima: -0.4, tomba: 4 }));
  }, { tr: "funde", musica: "sereno", som: [[0.7, "passos"]] }),
  Q(10, 36, "e a colocou no meio deles.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 850, 1.22]]);
    return casaDentro(c, t) + cam(c, clarao(540, 1050, 640, 0.95) + raios(540, 1080, 700, t, 20, 0.35) + [[4, 60], [1, 220], [6, 860], [5, 1020], [7, -120], [8, 1200]].map(([i, x]) => um(i, x, 1080, 1.6, t, { dir: x < 540 ? 1 : -1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: -0.4 })).join("") + P("jesus", 540, 1110, 2, t, { pose: "abre", cara: "riso", cima: -0.5 }) + [[0, 130], [2, 310], [3, 780], [9, 960]].map(([i, x]) => um(i, x, 1225, 1.75, t, { dir: x < 540 ? 1 : -1, ajoelha: [[0.2, 0], [0.8, 1]], pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.2 })).join("") + crianca(540, 1235, 2.1, t, { pose: [[0, "peito"], [d * 0.6, "acena"]], cara: [[0, "surpresa"], [d * 0.55, "riso"]], olhar: [[0, -0.7], [d * 0.45, 0.7], [d * 0.7, 0]], cima: 0.4 }));
  }, { som: [[0.3, "coro"]] }),
  Q(11, 36, "Abraçou-a e lhes disse:", (t, d) => {
    const s = lerp(3.1, 3.5, ease(t / d));
    return casaDentro([540, 740, 1.4], t) + clarao(540, 820, 1000, 1) + raios(540, 820, 1100, t, 26, 0.4) + abracado(400, 1440 + (s - 3.1) * 170, s, t, { tomba: 2 + S(t * 1.8) * 1.6, jesus: { cara: [[0, "feliz"], [0.6, "riso"]] }, crianca: { cara: [[0, "surpresa"], [0.35, "riso"], [d * 0.7, "reza"]] } });
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.9 }),
  Q(12, 37, "“Quem recebe uma destas crianças em meu nome", (t, d) => {
    const u = ease((t - 0.45) / 0.5), c = [540, 790, lerp(1.02, 1.12, t / d)];
    return vila(c, t, "noite") + estrelas(t, 40, 700) + multiplica("#4a4a8a", 0.5) + cam(c, `<rect x="560" y="420" width="700" height="730" rx="14" fill="#c9ab84"/><rect x="530" y="400" width="760" height="40" rx="14" fill="#8a6440"/>` + porta(850, 1150, 390, 660, u, "#ffe2a0") + clarao(850, 880, 700 * u, 0.9) + feixe(850, 1000, 420, 1400, 120, 300, 0.4 * u) + (u > 0.3 ? P("mulher", 870, 1160, 1.95, t, { dir: -1, pose: [[0, "peito"], [1.2, "abre"]], cara: [[0, "surpresa"], [1.1, "riso"]], olhar: 0.7, cima: -0.4 }) : "") + crianca(lerp(240, 400, sai(t / 0.5)), 1235, 2.2, t, { anda: t < 0.4 ? "anda" : 0, pose: t < 0.4 ? undefined : "maos", cara: [[0, "triste"], [0.8, "surpresa"], [1.2, "riso"]], olhar: 0.7, cima: 0.4 }));
  }, { tr: "funde", som: [[0.1, "batida"], [0.5, "porta"]] }),
  Q(12, 37, "recebe a mim.", (t, d) => {
    const u = ease((t - d * 0.4) / 0.7), c = [540, 790, 1.06];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(330, 860, 320 + 620 * u, 0.95) + raios(330, 800, 1000 * u, t, 24, 0.55 * u) + op(u, P("jesus", 250, 1200, 2.45, t, { pose: "maos", cara: "riso", olhar: 0.6, cima: -0.1 })) + crianca(480, 1240, 2.1, t, { pose: [[0, "peito"], [0.6, "alegria"]], cara: "riso", olhar: 0.6, cima: 0.3 }) + P("mulher", 800, 1215, 2.3, t, { dir: -1, ajoelha: [[0, 0], [0.5, 1]], pose: [[0, "maos"], [d * 0.5, "peito"]], cara: [[0, "riso"], [d * 0.5, "surpresa"]], olhar: 0.7, cima: [[0, 0], [d * 0.55, 0.5]] }) + P("menina", 1010, 1230, 1.9, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.8, "coro"]] }),
  Q(13, 37, "E quem me recebe não recebe a mim,", (t, d) => {
    const c = [540, 780, lerp(1.06, 1.16, t / d)];
    return casaDentro(c, t) + cam(c, clarao(420, 840, 720, 0.8) + P("jesus", 400, 1215, 2.6, t, { pose: [[0, "peito"], [d * 0.6, "apontaAlto"]], fala: 1, cara: "feliz", olhar: [[0, 0.7], [d * 0.6, 0.3]], cima: [[0, 0], [d * 0.6, 0.7]] }) + crianca(640, 1240, 2, t, { pose: "peito", cara: "riso", olhar: -0.4, cima: 0.7 }) + um(0, 870, 1225, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [d * 0.6, "surpresa"]], olhar: 0.7, cima: [[0, 0], [d * 0.7, 0.6]] }));
  }, { tr: "desliza" }),
  Q(13, 37, "mas aquele que me enviou.”", (t, d) => {
    const u = ease(t / (d * 0.7)), c = [540, 790, lerp(1.1, 1, t / d)];
    return colinas(c, t, "ouro") + clarao(540, 240, 700 + 600 * u, 1) + feixe(540, -300, 540, 1300, 120, 130 + 420 * u, 0.9) + raios(540, 220, 1500 * u, t, 32, 0.7) + cam(c, P("jesus", 460, 1210, 2.45, t, { pose: [[0, "parado"], [0.4, "ergue"]], cara: "riso", cima: 0.9 }) + crianca(720, 1235, 2.1, t, { pose: [[0, "peito"], [0.7, "alegria"]], cara: [[0, "surpresa"], [0.6, "riso"]], cima: 0.9 }) + vezes(9, (i) => g(-300 + i * 210, 1300 + (i % 2) * 20, 1.2, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.7 }),

  Q(14, 38, "João lhe disse: “Mestre, vimos um homem", (t, d) => {
    const c = [540, 790, 1.06], q = pop(t, d * 0.5, 0.5);
    return casaDentro(c, t) + cam(c, P("jesus", 210, 1205, 2.3, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + um(3, 610, lerp(1290, 1220, sai(t / 0.4)), 2.35, t, { dir: -1, pose: [[0, "acena"], [d * 0.4, "peito"]], fala: 1, cara: "serio", olhar: 0.7 }) + um(2, 1010, 1240, 1.95, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7 })) + balao(880, 390, 1 * q, `<clipPath id="visto"><path d="M-150 -90 Q-150 -170 -60 -170 H70 Q160 -170 160 -90 V10 Q160 90 70 90 H-60 Q-150 90 -150 10Z"/></clipPath><g clip-path="url(#visto)"><rect x="-160" y="-180" width="330" height="280" fill="#a4dcf5"/><path d="M-160 60 H170 V100 H-160Z" fill="#84c072"/>${outro(0, 84, 0.82, t, { pose: "abre", cara: "riso" })}</g>`);
  }, { tr: "funde" }),
  Q(14, 38, "que expulsava demônios em teu nome,", (t, d) => {
    const u = ease((t - 0.5) / 0.9), c = [540, 790, 1.04];
    return vila(c, t) + multiplica("#5a5484", 0.4 * (1 - u)) + cam(c, clarao(700, 900, 700 * u, 0.9) + sombra(lerp(720, 1250, u), lerp(1090, 640, u), 1.3 * (1 - 0.5 * u), t * 1.5, 1 - u) + P("mulher2", 720, 1225, 2.25, t, { dir: -1, pose: [[0, "cobre"], [1, "alegria"]], cara: [[0, "triste"], [0.9, "surpresa"], [1.2, "riso"]], olhar: 0.5, cima: [[0, -0.6], [1, 0.4]] }) + outro(290, 1215, 2.3, t, { pose: [[0, "ora"], [0.4, "estende"]], fala: t < 1.2 ? 1 : 0, cara: [[0, "reza"], [0.35, "serio"], [1.2, "riso"]], olhar: 0.7 }));
  }, { tr: "luz", som: [[0.4, "vento"], [1, "coro"]] }),
  Q(14, 38, "mas ele não nos segue,", (t, d) => {
    const c = [540, 790, 1.02], x = 130 * t;
    return colinas(c, t) + cam(c, `<path d="M400 1500 Q500 1200 -700 1080 L-700 1140 Q240 1260 160 1500Z M560 1500 Q620 1200 1800 1080 L1800 1140 Q860 1260 840 1500Z" fill="#efd9a0"/>` + [1, 2, 0].map((i, j) => um(i, 330 - j * 170 - x, 1180 + j * 10, 1.85, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.7 })).join("") + um(3, 440 - x * 0.4, 1225, 2, t, { pose: [[0, "procura"], [d * 0.5, "aponta"]], cara: "serio", olhar: 0.8 }) + outro(790 + x, 1195, 2, t, { anda: "anda", pose: "acena", cara: "riso", olhar: 0.4 }));
  }, { tr: "desliza", som: [[0.1, "passos"]] }),
  Q(14, 38, "e nós o proibimos.”", (t, d) => {
    const c = [540, 780, lerp(1.06, 1.16, t / d)];
    return vila(c, t) + cam(c, um(2, -10, 1195, 2, t, { pose: "cruza", cara: "serio", olhar: 0.7 }) + um(3, 330, 1225, 2.4, t, { pose: [[0, "peito"], [0.2, "nega"]], fala: 1, cara: "bravo", olhar: 0.7, tomba: 5 }) + outro(lerp(760, 830, ease((t - 0.4) / 0.6)), 1220, 2.3, t, { dir: -1, pose: [[0, "estende"], [0.5, "peito"]], cara: [[0, "surpresa"], [0.7, "triste"]], olhar: 0.6, cima: [[0, 0.2], [0.9, -0.6]] }));
  }, { som: [[0.2, "batida"]] }),
  Q(15, 39, "Jesus disse: “Não o proibais,", (t, d) => {
    const u = ease((t - 0.5) / 0.6), c = [540, 780, 1.12];
    return casaDentro(c, t) + cam(c, clarao(360, 840, 640, 0.7) + um(3, 760, 1220, 2.4, t, { dir: -1, pose: [[0, "cruza"], [0.9, "maos"]], cara: [[0, "serio"], [0.9, "surpresa"]], olhar: 0.7, cima: 0.2 }) + P("jesus", lerp(260, 340, u), 1215, 2.55, t, { pose: [[0, "maos"], [0.4, "estende"]], fala: 1, cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q(15, 39, "pois ninguém que faz um milagre em meu nome", (t, d) => {
    const h = d * 0.45, u = ease((t - h) / 0.5), c = [540, 790, 1.04];
    return vila(c, t, "ouro") + cam(c, clarao(560, 860, 400 + 500 * u, 0.9) + raios(600, 800, 1000 * u, t, 24, 0.5) + outro(300, 1210, 2.3, t, { pose: [[0, "ora"], [h * 0.7, "estende"]], cara: [[0, "reza"], [h, "riso"]], olhar: 0.7, cima: [[0, 0.5], [h * 0.7, 0]] }) + P("idoso", 720, 1225 + (t > h + 0.4 ? salto((t - h - 0.4) % 0.6, 0, 60, 0.5) : 0), 2.2, t, { dir: -1, ajoelha: 1 - u, pose: [[0, "maos"], [h, "alegria"]], cara: [[0, "triste"], [h, "surpresa"], [h + 0.4, "riso"]], olhar: 0.6, cima: 0.3 }) + g(lerp(930, 990, u), lerp(1080, 1236, u), 1, `<path d="M0 130 V-150 Q0 -200 42 -190" stroke="#7d5230" stroke-width="17" fill="none" stroke-linecap="round"/>`, 84 * u));
  }, { tr: "luz", som: [[1, "coro"]] }),
  Q(15, 39, "poderá logo depois falar mal de mim.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return vila(c, t, "ouro") + cam(c, clarao(540, 820, 640, 0.6) + outro(540, 1170, 2.4, t, { pose: [[0, "peito"], [d * 0.5, "apontaAlto"]], fala: 1, cara: "riso", olhar: [[0, -0.6], [d * 0.6, 0.5]], cima: [[0, 0], [d * 0.6, 0.6]] }) + [["menina", 130, 1], ["menino", 290, 1], ["idoso", 800, -1], ["mulher2", 1000, -1]].map(([p, x, l], i) => P(p, x, 1235 + (i % 2) * 14, 1.9, t, { dir: l, pose: i % 2 ? "maos" : "peito", cara: i % 2 ? "riso" : "feliz", olhar: 0.7, cima: 0.5, k: i * 2 })).join(""));
  }, { tr: "desliza" }),
  Q(16, 40, "Quem não é contra vós", (t, d) => {
    const e = S(t * 9) * 5, c = [540, 790, 1.04];
    return colinas(c, t) + cam(c, chao() + g(690 + e, 1210, 1.9, rocha(0, 0, 1.15, "#a89d92")) + um(3, 370 + e, 1215, 2.2, t, { pose: "empurra", cara: "serio", olhar: 0.7, tomba: 14 }) + um(2, 180 + e, 1235, 2.1, t, { pose: "empurra", cara: "bravo", olhar: 0.7, tomba: 14 }) + outro(lerp(-420, -40, sai(t / d)), 1200, 2.1, t, { anda: "corre", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "batida"], [0.9, "passos"]] }),
  Q(16, 40, "está do vosso lado.", (t, d) => {
    const u = ease((t - 0.15) / 0.9), v = t > 1, x = 260 * u, c = [540 + x * 0.5, 790, 1.04];
    return colinas(c, t, "ouro") + cam(c, chao() + g(760 + x * 1.7, 1190, 1.9, `<g transform="translate(0 -60) rotate(${n1(200 * u)}) translate(0 60)">${rocha(0, 0, 1.15, "#a89d92")}</g>`) + [[2, 90], [9, 280], [3, 470]].map(([i, q], j) => (i === 9 ? outro : (...a) => um(i, ...a))(q + x, 1220 + (j % 2) * 16 + (v ? salto((t + j * 0.15) % 0.6, 0, 44, 0.5) : 0), 2.15, t, { pose: v ? "alegria" : "empurra", cara: v ? "riso" : "serio", olhar: v ? 0 : 0.7, tomba: v ? 0 : 14 })).join(""));
  }, { som: [[0.4, "batida"], [1, "risada"]] }),
  Q(17, 41, "Quem vos der de beber um copo de água", (t, d) => {
    const u = sai(t / (d * 0.5)), c = [540, 790, lerp(1.02, 1.12, t / d)];
    return deserto(c, t, "tarde") + clarao(760, 480, 620, 0.8) + cam(c, chao("#e8bf86") + g(-60, 1140, 1.3, palmeira(t)) + um(1, 1040, 1195, 1.95, t, { dir: -1, pose: "procura", cara: "triste", olhar: 0.5, tomba: 6 }) + um(0, 760, 1220, 2.25, t, { dir: -1, pose: [[0, "procura"], [d * 0.55, "estende"]], cara: [[0, "triste"], [d * 0.45, "surpresa"], [d * 0.7, "riso"]], olhar: 0.7, cima: [[0, 0.2], [d * 0.5, -0.4]] }) + P("menina", lerp(-120, 370, u), 1235, 2.2, t, { anda: u < 0.97 ? "anda" : 0, pose: "lampada", mao: g(8, 14, 0.95, copo), cara: "riso", olhar: 0.7, cima: 0.4 }));
  }, { tr: "luz", som: [[0.1, "passos"], [1.2, "agua"]] }),
  Q(17, 41, "em meu nome, porque sois de Cristo,", (t, d) => {
    const h = d * 0.68;
    return deserto([540, 740, 1.4], t, "tarde") + clarao(700, 560, 900, 0.8) + P("menina", 160, 1450, 3.1, t, { pose: [[0, "maos"], [h, "alegria"]], cara: "riso", olhar: 0.8, cima: 0.6 }) + um(0, 650, 1480, 3.4, t, { dir: -1, pose: "bebe", mao: t < h ? g(-10, 0, 0.95, copo, -18) : "", cara: [[0, "reza"], [h, "riso"]], olhar: [[0, 0.2], [h, 0.7]], cima: [[0, 0.4], [h, -0.2]] }) + [0, 1, 2, 3].map((i) => { const u = (t * 1.5 + i / 4) % 1; return t < h ? `<path d="M${n1(560 + S(i * 3) * 40)} ${n1(960 + u * 210)} q12 21 0 31 q-15 -10 0 -31Z" fill="#9fdcf7" opacity="${(1 - u).toFixed(2)}"/>` : ""; }).join("");
  }, { som: [[0.3, "agua"], [1.4, "risada"]] }),
  Q(17, 41, "em verdade vos digo:", (t, d) => {
    const s = lerp(3.3, 3.6, ease(t / d));
    return casaDentro([540, 730, 1.4], t) + clarao(540, 780, 1000, 0.9) + P("jesus", 540, 1470 + (s - 3.3) * 170, s, t, { pose: [[0, "peito"], [0.4, "estende"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [d, 0.3]] }) + g(900, 620 + S(t * 6) * 36, 1.2, borboleta(t));
  }, { tr: "funde" }),
  Q(17, 41, "não perderá a sua recompensa.", (t, d) => {
    const u = ease((t - 0.25) / 1), c = [540, 800, lerp(1.12, 1, t / d)];
    return deserto(c, t, "tarde") + op(u, colinas(c, t, "ouro")) + clarao(540, 500, 900 * u, 1) + raios(540, 480, 1300 * u, t, 28, 0.6) + cam(c, `<path d="M${n1(540 - 700 * u)} 1262 Q540 ${n1(1262 - 70 * u)} ${n1(540 + 700 * u)} 1262 Q540 ${n1(1262 + 70 * u)} ${n1(540 - 700 * u)} 1262Z" fill="#5fb8e0"/><path d="M${n1(540 - 400 * u)} 1258 q60 -14 120 0 M${n1(540 + 200 * u)} 1266 q60 -14 120 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="${(0.7 * u).toFixed(2)}"/>` + P("menina", 540, 1215, 2.5, t, { pose: [[0, "maos"], [0.5, "ergue"]], cara: [[0, "surpresa"], [0.6, "riso"]], cima: 0.7 }) + g(150, 1180, 1.5 * pop(t, 0.5, 0.5), arvore(t, 1)) + g(930, 1180, 1.5 * pop(t, 0.65, 0.5), arvore(t, 4)) + vezes(8, (i) => g(-260 + i * 230 - (i > 3 ? 0 : 20), 1225 - (i % 2) * 20, 1.3 * pop(t, 0.6 + i * 0.07, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))) + g(lerp(300, 760, t / d), 520 + S(t * 6) * 50, 1.2, borboleta(t, "#ff7f9a"));
  }, { tr: "luz", som: [[0.3, "agua"], [0.6, "coro"]], pausa: 0.7 }),
];
POSES.coca = (t) => ({ d: [44 + S(t * 13) * 10, -272], e: [-60, -84], frente: 1 });
