// inclui: 6-pecas.js
const venda6 = (x, y, s, cor = "#e9dfc8") => g(x, y, s, `<path d="M-62 -14 Q0 -30 62 -14 V14 Q0 -2 -62 14Z" fill="${cor}"/><path d="M-62 0 l-26 -14 l6 26Z M-60 8 l-22 20 l22 2Z" fill="${cor}"/><path d="M-50 -4 Q0 -18 50 -4" stroke="#c9b98f" stroke-width="4" fill="none"/>`);
const bengala6 = `<path d="M0 -40 L30 150" stroke="#8a5a34" stroke-width="12" stroke-linecap="round"/>`;
const oleiro6 = (t) => `<rect x="-26" y="0" width="52" height="120" fill="#8a5a34"/><ellipse cy="122" rx="120" ry="24" fill="#6b4426"/><ellipse rx="130" ry="26" fill="#a5703f"/><ellipse cy="-6" rx="112" ry="20" fill="#c08a52"/>`;
const barro6 = (t, u) => `<path d="M-58 -6 Q${n1(-90 - 6 * S(t * 7))} ${n1(-60 * u - 20)} -40 ${n1(-130 * u - 10)} H40 Q${n1(90 + 6 * S(t * 7))} ${n1(-60 * u - 20)} 58 -6Z" fill="#c9714a"/><ellipse cy="${n1(-130 * u - 10)}" rx="40" ry="10" fill="#8f4a30"/><path d="M-70 ${n1(-50 * u - 6)} Q0 ${n1(-36 * u)} 70 ${n1(-50 * u - 6)}" stroke="#e08a60" stroke-width="7" fill="none"/>`;
const oficina6 = (c, t, dentro) => salaZ(c, t, "dia") + cam(c, `<path d="M-380 640 H60 M1020 640 H1460" stroke="#8a5a34" stroke-width="26"/>${[[-300, "#c9714a"], [-170, "#58a39a"], [-50, "#d9a94a"], [1100, "#c9714a"], [1230, "#7f6bb0"], [1360, "#58a39a"]].map(([x, k]) => g(x, 626, 0.9, vaso(1, k))).join("")}` + dentro);
const olhoao6 = (x, y, s, t, o = {}) => g(x, y, s, `<path d="M-300 0 Q0 -250 300 0 Q0 220 -300 0Z" fill="#fff"/><circle cx="${n1(o.ox ?? 0)}" r="118" fill="${o.iris ?? "#7a4a2c"}"/><circle cx="${n1(o.ox ?? 0)}" r="62" fill="#241a14"/><circle cx="${n1((o.ox ?? 0) + 36)}" cy="-40" r="26" fill="#fff"/><path d="M-300 0 Q0 -250 300 0" stroke="#3a2417" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-300 0 Q0 220 300 0" stroke="#000" stroke-opacity=".18" stroke-width="10" fill="none"/>${vezes(7, (i) => { const u = (i + 1) / 8, x2 = -300 + 600 * u, y2 = -250 * 2 * u * (1 - u); return `<path d="M${n1(x2)} ${n1(y2)} l${n1((u - 0.5) * 60)} -46" stroke="#3a2417" stroke-width="13" stroke-linecap="round"/>`; })}<path d="M-280 -190 Q0 -330 280 -200" stroke="#3a2417" stroke-width="44" fill="none" stroke-linecap="round"/>`);
const ruim6 = (t, u = 1) => `<path d="M-26 0 Q-10 -90 -30 -170 L-90 -250 M-26 -120 L30 -230 M-28 -160 L-10 -290 M10 -200 L70 -250" stroke="#6b5a4a" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M-50 0 Q-10 -30 20 0Z" fill="#6b5a4a"/>${[[-96, -240], [-40, -200], [30, -220], [74, -238], [-8, -282]].map(([x, y], i) => `<path d="M${x} ${y} v14" stroke="#4a3a2c" stroke-width="5"/>` + g(x, y + 38 + S(t * 2 + i) * 3, 0.44, `<circle r="46" fill="#7a6a4a"/><circle cx="-14" cy="8" r="13" fill="#4a3f2c"/><circle cx="18" cy="-12" r="9" fill="#4a3f2c"/><path d="M0 -44 q6 -20 18 -22" stroke="#4a3a2c" stroke-width="8" fill="none"/>`)).join("")}${vezes(4, (i) => `<path d="M${-110 + i * 60} ${-262 + (i % 2) * 40} q14 -22 34 -8 q-14 18 -34 8Z" fill="#a58a4a"/>`)}`;
const parreira6 = (t) => `<path d="M0 0 V-230 M-150 -230 H150 M-150 0 V-230 M150 0 V-230" stroke="#8a5a34" stroke-width="18" stroke-linecap="round"/>${vezes(9, (i) => g(-150 + i * 38, -240 + (i % 2) * 14, 0.5, folhaUva(["#6fae5a", "#5a9a4a"][i % 2])))}${[-100, -20, 70].map((x, i) => g(x, -200, 0.72, uvas(1), S(t * 1.8 + i) * 4)).join("")}`;
const cofre6 = (t, bom, dentro) => { const id = `cf${bom ? 1 : 0}`; const p = "M0 250 Q-330 40 -300 -120 Q-270 -270 -120 -250 Q-30 -240 0 -150 Q30 -240 120 -250 Q270 -270 300 -120 Q330 40 0 250Z"; return `<clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="${bom ? "#8f3a44" : "#4a4458"}"/><g clip-path="url(#${id})"><ellipse cy="30" rx="330" ry="260" fill="${bom ? "#ffd98a" : "#2c2838"}" opacity=".9"/>${dentro}</g><path d="${p}" fill="none" stroke="${bom ? OURO : "#6f6a80"}" stroke-width="22"/>`; };
const cenaCasa6 = (c, n, t, chao, dentro) => cam(c, ceu(n), 0.08) + cam(c, `<path d="M-1200 1000 L-500 560 L-100 800 L260 520 L620 860 L1500 700 L2300 1000Z" fill="${n === "noite" ? "#2a3358" : "#9fbcae"}"/>`, 0.35) + cam(c, chao + dentro);
const TOLO6 = { tunica: "#d98a5a", manto: "#5f8a7a", faixa: "#8a4a2f", pele: 1, cabelo: "#5a3a1f", barba: 1 };
const fam6 = (t, cara = "riso") => `<svg x="10" y="-220" width="150" height="130" viewBox="0 0 150 130">${quem("rute", 44, 190, 0.62, t, { cara, olhar: 0.4 })}${quem("menino", 108, 178, 0.55, t, { cara, olhar: -0.4 })}</svg>`;

const planos = [
  L6("a", 39, "Disse-lhes também esta comparação:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return planicie6(c, t, "dia", g(540, 1190, 1.1, pedra(1.1)) + J(540, 1120, 2.15, t, { pose: "maos", fala: 1, cara: "riso", olhar: S(t * 2) * 0.7 }) + quem("menino", 225, 1262, 2.2, t, { ajoelha: 1, pose: "queixo", cara: "riso", olhar: 0.6, cima: 0.4 }) + quem("menina2", 855, 1262, 2.2, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.4 }) + ap("mateus", -120, 1245, 2.05, t, { ajoelha: 1, pose: "queixo", cara: "feliz", olhar: 0.7 }) + ap("menor", 1200, 1245, 2.05, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L6("a", 39, "“Pode um cego guiar outro cego?", (t, d) => {
    const u = 110 * t / d, c = [540, 780, 1.03], p = (k) => S(t * 5 + k) * 3;
    return relva(c, t, "dia") + cam(c, ["ze", "dan"].map((n, i) => { const x = (i ? 690 : 330) + u, y = 1245; return quem(n, x, y, 2.3, t, { anda: "anda", pose: "leva7", cara: "feliz", mao: i ? bengala6 : "" }) + venda6(x + 6, y - 224 * 2.3 + p(i), 2.3 * 0.72, i ? "#c9566a" : "#4f86ad"); }).join(""));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.7, "batida"], [1.2, "passos"]] }),
  L6("a", 39, "Não cairão os dois no barranco?", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), p = S(t * 5) * 4;
    return colinas(c, t, "ouro") + cam(c, `<path d="M-1200 1010 H640 Q690 1040 670 1130 L720 1300 L690 2700 H-1200Z" fill="#9a7450"/><path d="M-1200 1010 H640 Q672 1026 674 1062 H-1200Z" fill="#7aa552"/><path d="M700 1420 Q1200 1380 2300 1420 V2700 H700Z" fill="#7a5a3f"/>` + ["ze", "dan"].map((n, i) => { const x = i ? 520 : 240, y = 1015; return quem(n, x, y, 1.95, t, { pose: i ? "leva7" : "ombro5", cara: i ? "surpresa" : "feliz", tomba: i ? p : 0 }) + venda6(x + 6 + (i ? p * 3 : 0), y - 224 * 1.95, 1.95 * 0.72, i ? "#c9566a" : "#4f86ad"); }).join("") + g(760, 1120, 0.4, pedra(1), t * 120) + vezes(4, (i) => { const q = (t * 0.9 + i / 4) % 1; return g(700 + i * 26, 1050 + 330 * q * q, 0.26, pedra(1), t * 200); }) + g(960, 1395, 1.5, cabra(t)));
  }, { tr: "funde", som: [[0.4, "batida"], [0.9, "vento"]] }),
  L6("a", 40, "O discípulo não está acima do mestre,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return oficina6(c, t, quem("idoso", 300, 1240, 2.35, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + quem("rapaz", 830, 1255, 2.3, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.7, cima: -0.3 }) + g(540, 1130, 1.1, oleiro6(t) + barro6(t, 1)));
  }, { tr: "funde", som: [[0.4, "agua"]] }),
  L6("a", 40, "mas todo discípulo será perfeito", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease(t / d);
    return oficina6(c, t, quem("rapaz", 640, 1190, 2.5, t, { pose: "maos", cara: "riso", olhar: 0, cima: -0.6 }) + g(640, 1140, 1.15, oleiro6(t) + barro6(t, lerp(0.35, 0.95, u))) + quem("idoso", 240, 1240, 2.2, t, { pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  L6("a", 40, "se for como o seu mestre.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return planicie6(c, t, "ouro", clarao(400, 780, 560, 0.7) + J(330, 1250, 2.4, t, { pose: "bencao", cara: "riso", olhar: 0.6 }) + quem("rapaz", 760, 1262, 2.4, t, { pose: "bencao", cara: "riso", olhar: -0.6, cima: 0.3 }) + ap("joao", 1180, 1245, 2.15, t, { pose: "bencao", cara: "riso", olhar: -0.6 }) + ap("andre", -120, 1245, 2.15, t, { pose: "bencao", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  L6("b", 41, "Por que vês o cisco no olho do teu irmão", (t, d) => {
    const c = zum(t, d, 1, 1.14);
    return cam(c, `<rect x="-1300" y="-500" width="3800" height="3200" fill="${PELE[1]}"/><ellipse cx="540" cy="1260" rx="700" ry="210" fill="#e8737a" opacity=".22"/>` + olhoao6(540, 790, 1.35, t, { ox: S(t * 2) * 26 })) + cam(c, g(660, 880, 1, `<path d="M-20 -8 L20 6 M-6 12 L8 -16" stroke="#8a6a3a" stroke-width="9" stroke-linecap="round"/><circle r="50" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="20 14" transform="rotate(${n1(t * 50)})"/>`));
  }, { tr: "funde", som: [[0.5, "estouro"]] }),
  L6("b", 41, "e não reparas na trave que está no teu olho?", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), v = S(t * 2) * 3;
    return vila(c, t, "dia") + cam(c, quem("moco", 300, 1260, 2.7, t, { pose: "queixo", cara: "surpresa", olhar: 0.6, tomba: v * 0.4 }) + g(368, 668, 1, trave6(620), -3 + v) + quem("eli", 880, 1262, 1.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.3 }));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  L6("b", 42, "Ou como podes dizer ao teu irmão:", (t, d) => {
    const c = vai(t, d, 520, 560, 1.02), v = S(t * 3) * 4;
    return salaZ(c, t, "dia") + cam(c, quem("moco", 260, 1250, 2.35, t, { anda: "anda", pose: "leva7", fala: 1, cara: "riso", olhar: 0.6 }) + g(320, 735, 0.85, trave6(560), v) + quem("eli", 900, 1250, 2.05, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  L6("b", 42, "‘Irmão, deixa-me tirar o cisco do teu olho’,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), q = ease((t - 0.6) / 0.6), v = -10 * ease((t - 0.3) / 0.5);
    return salaZ(c, t, "dia") + cam(c, `<path d="M600 560 V-300 M1040 560 V-300" stroke="#d9b98a" stroke-width="9"/><path d="M560 560 H1080" stroke="#8a5a34" stroke-width="26" stroke-linecap="round"/>` + [640, 800, 960].map((x, i) => g(x + 60 * q * (i + 1) * 0.4, lerp(546, 1250, q > 0 ? cl(q * 1.4 - i * 0.2) ** 2 : 0), 1, vaso(1, ["#c9714a", "#58a39a", "#d9a94a"][i]), q * (50 + i * 40))).join("") + quem("moco", 260, 1250, 2.4, t, { pose: "oferece", fala: 1, cara: "riso", olhar: 0.6 }) + g(322, 722, 0.85, trave6(620), v) + quem("eli", 850, 1262, 1.95, t, { dir: -1, ajoelha: 0.5, pose: "ombrinhos", cara: "surpresa", olhar: 0.4, cima: 0.8 }));
  }, { tr: "funde", som: [[0.7, "batida"], [1, "estouro"]] }),
  L6("b", 42, "quando tu mesmo não vês a trave que está no teu?", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), v = S(t * 2.2) * 24;
    return vila(c, t, "dia") + cam(c, quem("eli", 330, 1250, 2.3, t, { pose: "maos", cara: "surpresa", olhar: 0.4 })) + `<g filter="none"><path d="M${620 + v} -300 H1900 V2400 H${700 + v}Z" fill="#a5703f"/><path d="M${620 + v} -300 h70 l80 2700 h-70Z" fill="#c08a52"/>${vezes(9, (i) => `<path d="M${800 + i * 110 + v} -300 Q${840 + i * 110 + v} 900 ${810 + i * 110 + v} 2400" stroke="#8a5a34" stroke-width="12" fill="none" opacity=".6"/>`)}<ellipse cx="${900 + v}" cy="820" rx="46" ry="80" fill="none" stroke="#7d5230" stroke-width="14"/><ellipse cx="${900 + v}" cy="820" rx="18" ry="40" fill="#7d5230"/></g>`;
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  L6("b", 42, "Hipócrita, tira primeiro a trave do teu olho,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.8) / 0.7);
    return colinas(c, t, "dia") + cam(c, quem("moco", 340, 1255, 2.55, t, { pose: [[0, "maos"], [0.4, "leva7"]], cara: [[0, "surpresa"], [1.4, "riso"]], olhar: 0.6 }) + (u >= 1 ? g(880, 1165, 0.6, poeirao(0, 0, t, 1.5)) : "") + g(lerp(400, 640, u), lerp(690, 1140, u * u), 0.95, trave6(520), lerp(-3 + S(t * 14) * 2, 0, u)));
  }, { tr: "luz", som: [[0.4, "vento"], [1.5, "batida"]] }),
  L6("b", 42, "e então verás bem", (t, d) => {
    const c = zum(t, d, 1.06, 1), u = 1 - ease(t / 0.9);
    return colinas(c, t, "ouro") + clarao(540, 640, 620, 0.8) + cam(c, quem("eli", 330, 1245, 2.3, t, { pose: "acena", cara: "riso", olhar: 0.4 }) + quem("menina", 740, 1255, 2.2, t, { pose: "maos", cara: "riso", olhar: -0.3 }) + g(1100, 1240, 1.2, ovelha(t)) + vezes(7, (i) => g(-350 + i * 270, 1290, 1.2, flor(t, i, ["#e8737a", "#fff", "#f6c95c"][i % 3])))) + op(u * 0.85, `<rect x="-1500" y="-500" width="4100" height="3200" fill="#cfd6dc"/>`);
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L6("b", 42, "para tirar o cisco do olho do teu irmão.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 1) / 0.6);
    return colinas(c, t, "ouro") + clarao(540, 800, 480, 0.6) + cam(c, quem("eli", 740, 1250, 2.35, t, { dir: -1, pose: "maos", cara: [[0, "reza"], [1.3, "riso"]], olhar: 0.6 }) + quem("moco", 340, 1250, 2.4, t, { pose: "toma", cara: "riso", olhar: 0.7, mao: g(8, -16, 0.4, `<path d="M-60 -20 Q0 -50 50 -10 L40 50 Q-10 30 -50 60Z" fill="#fff" stroke="#c9d6dc" stroke-width="7"/>`) }) + (u > 0 ? g(560 + 40 * u, 700 - 200 * u, 1, `<path d="M-12 -5 L12 4" stroke="#8a6a3a" stroke-width="8" stroke-linecap="round" transform="rotate(${n1(t * 200)})"/>`) : ""));
  }, { tr: "funde", som: [[1.2, "estouro"], [1.5, "risada"]] }),
  L6("a", 43, "Não é boa a árvore que dá frutos maus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return colinas(c, t, "dia") + multiplica("#b0a48a", 0.4) + cam(c, clarao(560, 850, 380, 0.4) + g(560, 1210, 2.35, ruim6(t)) + g(860, 1240, 0.75, `<circle r="46" fill="#7a6a4a"/><circle cx="-14" cy="8" r="13" fill="#4a3f2c"/>`) + quem("menino2", 200, 1262, 2, t, { pose: "queixo", cara: "triste", olhar: 0.6, cima: 0.6 }));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "vento"]] }),
  L6("a", 43, "nem é má a árvore que dá bons frutos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return colinas(c, t, "dia") + cam(c, clarao(560, 780, 480, 0.5) + g(560, 1210, 2.5, pomar6(t, 1, maca6)) + quem("menino2", 200, 1262, 2.05, t, { pose: "boca", cara: "riso", olhar: 0.6 }) + quem("rute", 900, 1255, 1.95, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6, cima: 0.5, mao: g(16, -14, 0.5, maca6) }) + g(-140, 1240, 1.3, cestao(0.8)));
  }, { tr: "luz", som: [[0.2, "passaros"], [0.8, "risada"]] }),
  L6("b", 44, "Pois cada árvore se conhece pelo seu fruto.", (t, d) => {
    const c = vai(t, d, 500, 580, 1);
    return relva(c, t, "dia") + cam(c, g(140, 1190, 1.55, pomar6(t, 1, maca6)) + g(540, 1190, 1.55, pomar6(t, 2, roma6, { cor: "#6f9a4a", cor2: "#5a8a3f" })) + g(940, 1190, 1.55, pomar6(t, 3, figo6, { cor: "#5a9a6a", cor2: "#468a58" })) + g(-260, 1190, 1.55, pomar6(t, 4, `<circle r="40" fill="#f2b23c"/>`)) + g(1340, 1190, 1.55, pomar6(t, 5, `<circle r="40" fill="#f2b23c"/>`)) + [[140, maca6], [540, roma6], [940, figo6]].map(([x, f], i) => g(x, 1240 - 26 * Math.abs(S(t * 3 + i)), pop(t, 0.3 + i * 0.35, 0.4) * 1.05, f)).join(""));
  }, { tr: "desliza", som: [[0.3, "estouro"], [0.7, "estouro"], [1.1, "estouro"]] }),
  L6("b", 44, "Não se colhem figos dos espinheiros,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return deserto(c, t, "dia") + cam(c, g(670, 1230, 1.75, espinheiro6(t)) + quem("moco", 250, 1250, 2.3, t, { pose: "nega", cara: "surpresa", olhar: 0.6 }) + g(430, 1262, 0.95, cesto(0)) + g(1240, 1230, 1.4, espinheiro6(t + 2)) + g(-170, 1220, 1.2, pedra(1)));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L6("b", 44, "nem se apanham uvas dos abrolhos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return relva(c, t, "dia") + cam(c, vezes(7, (i) => g(420 + i * 105, 1240 + (i % 2) * 16, 1.35 + (i % 3) * 0.14, cardo6(t, i))) + g(330, 1250, 2.1, jumento(t, 0)) + vezes(4, (i) => g(-420 + i * 110, 1245, 1.3, cardo6(t, i + 9))));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  L6("a", 45, "O homem bom tira o bem", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t % 1.8) / 1.2);
    return vila(c, t, "ouro") + clarao(540, 800, 620, 0.6) + cam(c, quem("noe", 330, 1255, 2.55, t, { pose: "oferece", cara: "riso", olhar: 0.6 }) + quem("idosa", 830, 1255, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + vezes(3, (i) => { const q = cl(u * 1.4 - i * 0.2); return q <= 0 || q >= 1 ? "" : g(lerp(380, 740, q), 940 - 130 * S(PI * q), 0.8, [flor(t, 1, "#e8737a", 1.4), pao6(0.7), coracao(0, 0, 0.8, t)][i]); }));
  }, { tr: "luz", som: [[0.4, "estouro"], [0.9, "risada"]] }),
  L6("a", 45, "do bom tesouro do seu coração,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return ret("#e9b06a") + clarao(540, 760, 900, 0.9) + raios(540, 760, 1200, t, 24, 0.3) + cam(c, g(540, 760, 1.35, cofre6(t, 1, vezes(9, (i) => g(-210 + (i % 5) * 105, 40 + Math.floor(i / 5) * 90 + S(t * 3 + i) * 8, 0.85, [flor(t, i, "#e8737a", 1.3), pao6(0.8), moeda11(0, 0, 0.8, t * 30), flor(t, i, "#fff", 1.3), maca6][i % 5])) + g(0, -20, 1.4, chama(t))))) + poeira(t, 20);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L6("a", 45, "e o homem mau tira o mal do seu mau tesouro.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return ret("#3a3550") + clarao(540, 760, 520, 0.15) + cam(c, g(540, 760, 1.35, cofre6(t, 0, vezes(8, (i) => g(-230 + i * 66, 190, 0.62, cardo6(t, i))) + g(0, -10, 0.55, pedra(1.4)))) + vezes(5, (i) => { const q = (t * 0.35 + i / 5) % 1; return `<circle cx="${n1(540 + S(t * 1.4 + i * 2) * 90 + (i - 2) * 60)}" cy="${n1(560 - 420 * q)}" r="${n1(30 + 60 * q)}" fill="#6f6a80" opacity="${(0.5 * (1 - q)).toFixed(2)}"/>`; }));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  L6("a", 45, "Porque a boca fala daquilo de que o coração está cheio.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), q = (i) => (t * 0.6 + i / 4) % 1;
    return colinas(c, t, "dia") + cam(c, quem("mulher2", 400, 1255, 2.6, t, { pose: "peito", fala: 1, cara: "riso", olhar: 0.6 }) + g(430, 1010, 0.95, clarao(0, 0, 130, 0.8) + coracao(0, 0, 0.9, t)) + vezes(4, (i) => op(1 - q(i) * 0.7, g(560 + 420 * q(i), 730 - 180 * S(PI * q(i) * 0.7) + (i % 2) * 60, 0.5 + 0.6 * q(i), [coracao(0, 0, 0.8, t), flor(t, i, "#fff", 1.4), coracao(0, 0, 0.7, t), flor(t, i, "#f6c95c", 1.4)][i]))) + quem("menina", 880, 1262, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "risada"]] }),
  L6("b", 46, "Por que me chamais ‘Senhor, Senhor’,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return planicie6(c, t, "ouro", clarao(540, 700, 420, 0.6) + J(540, 1180, 2.2, t, { pose: "maos", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }) + quem("moco", 215, 1258, 2.1, t, { pose: "ora", cara: "reza", olhar: 0.5 }) + quem("dan", 865, 1258, 2.1, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.5 }) + alas(t, ["eli", "mara", "rute", "noe"], 1245, 2, { pose: "ora", cara: "reza" }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L6("b", 46, "e não fazeis o que eu vos digo?", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = 120 * t / d;
    return vila(c, t, "dia") + cam(c, quem("moco", 760 + u, 1235, 2.2, t, { anda: "anda", pose: "ora", cara: "reza" }) + quem("idosa", 320, 1262, 2.15, t, { ajoelha: 1, pose: "oferece", cara: "triste", olhar: 0.7 }) + g(130, 1240, 1, cestao(0.5), -62) + vezes(5, (i) => g([60, 190, 470, 520, 590][i], 1262 + (i % 2) * 14, 0.42, maca6)));
  }, { tr: "desliza", som: [[0.3, "passos"], [0.9, "passos"]] }),
  L6("a", 47, "Todo aquele que vem a mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / (d * 0.8));
    return planicie6(c, t, "ouro", `<path d="M-1200 1300 Q200 1180 620 1210" stroke="#f0dfb4" stroke-width="90" fill="none" opacity=".6"/>` + clarao(740, 780, 480, 0.8) + J(760, 1240, 2.4, t, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.6 }) + quem("dan", lerp(40, 330, u), 1250, 2.2, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + quem("menina2", lerp(-190, 100, u), 1262, 2.1, t, { anda: "corre", cara: "riso", pose: "alegria" }) + quem("mara", lerp(-420, -140, u), 1245, 2.1, t, { anda: "anda", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.2, "passos"], [0.8, "risada"]] }),
  L6("a", 47, "ouve as minhas palavras", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), q = (i) => (t * 0.6 + i / 3) % 1;
    return salaZ(c, t, "dia") + clarao(300, 760, 420, 0.5) + cam(c, J(270, 1250, 2.45, t, { pose: "leva7", fala: 1, cara: "riso", olhar: 0.7 }) + quem("dan", 790, 1255, 2.4, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7 }) + vezes(3, (i) => `<path d="M${n1(410 + 200 * q(i))} ${n1(660 - 60 * q(i))} Q${n1(450 + 220 * q(i))} 730 ${n1(410 + 200 * q(i))} ${n1(800 + 60 * q(i))}" stroke="${OURO}" stroke-width="13" fill="none" stroke-linecap="round" opacity="${(1 - q(i)).toFixed(2)}"/>`));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L6("a", 47, "e as põe em prática,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return vila(c, t, "dia") + cam(c, quem("dan", 400, 1255, 2.4, t, { ajoelha: 0.6, pose: "ergue7", cara: "riso", olhar: 0.6 }) + quem("idosa", 730, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + g(140, 1255, 1, cestao(1)) + vezes(3, (i) => g(90 + i * 50, 1150, 0.4, maca6)) + quem("menina2", 1170, 1262, 2.1, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6, mao: g(8, -8, 0.4, maca6) }));
  }, { tr: "funde", som: [[0.3, "passos"], [0.9, "risada"]] }),
  L6("a", 47, "eu vos mostrarei a quem é semelhante.", (t, d) => {
    const c = zum(t, d, 1.03, 1.09), b = pop(t, 0.4, 0.5);
    return planicie6(c, t, "dia", J(330, 1260, 2.55, t, { pose: "mostra", fala: 1, cara: "riso", olhar: 0.7 }) + g(790, 610, b, `<rect x="-230" y="-230" width="460" height="460" rx="36" fill="#e8cfa0" stroke="#8a5a34" stroke-width="20"/><path d="M-130 130 V-30 H130 V130Z M-160 -30 L0 -130 L160 -30Z M-30 130 V50 H30 V130" fill="none" stroke="#7d5230" stroke-width="15" stroke-linejoin="round" stroke-dasharray="900" stroke-dashoffset="${n1(900 * (1 - cl((t - 0.7) / 1)))}"/><path d="M-170 136 H170" stroke="#7d5230" stroke-width="15"/>`));
  }, { tr: "funde", som: [[0.5, "papel"]] }),
  L6("b", 48, "É semelhante a um homem que, ao construir uma casa,", (t, d) => {
    const u = 100 * t / d, c = [540, 780, 1.02];
    return colinas(c, t, "dia") + cam(c, vezes(8, (i) => `<rect x="${1010 + (i % 3) * 92 - 40 * Math.floor(i / 6)}" y="${1190 - Math.floor(i / 3) * 56}" width="84" height="48" rx="8" fill="${i % 2 ? "#d9b98a" : "#c9a578"}"/>`) + g(660 + u, 1245, 1.75, burrico(t, { anda: 1 })) + g(620 + u, 1010, 1, vezes(5, (i) => `<rect x="${-90 + (i % 3) * 62}" y="${-44 * Math.floor(i / 3) - 6}" width="56" height="38" rx="6" fill="#c9a578"/>`)) + quem("ze", 250 + u, 1250, 2.35, t, { anda: "anda", pose: "carrega", cara: "riso", olhar: 0.6 }) + g(300 + u, 1010, 1, `<rect x="-70" y="-30" width="140" height="60" rx="8" fill="#d9b98a"/>`));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [0.8, "passos"]] }),
  L6("b", 48, "cavou fundo", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = ease(t / d), y = lerp(1000, 1150, u);
    return cenaCasa6(c, "dia", t, `<rect x="-1200" y="860" width="3500" height="1900" fill="#a5794a"/><rect x="-1200" y="860" width="3500" height="50" fill="#8cc063"/><path d="M-1200 1240 H2300 V2700 H-1200Z" fill="#8a8078"/><path d="M250 860 H830 V${n1(y)} H250Z" fill="#6b4a2c"/>${vezes(14, (i) => `<circle cx="${-300 + (i * 173) % 1700}" cy="${960 + (i * 67) % 230}" r="${10 + (i % 3) * 6}" fill="#8f6538"/>`)}`, quem("ze", 440, y, 1.95, t, { pose: "cava6", cara: "feliz", olhar: 0.6, mao: `<path d="M-60 -40 L50 40" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><path d="M20 60 Q66 60 74 10" stroke="#8a8f9c" stroke-width="16" fill="none" stroke-linecap="round"/>` }) + vezes(7, (i) => { const q = (t * 1.3 + i / 7) % 1; return `<circle cx="${n1(600 + 330 * q)}" cy="${n1(y - 60 - 420 * q * (1.4 - q))}" r="${10 + (i % 3) * 5}" fill="#8f6538"/>`; }) + `<path d="M860 860 Q1010 ${n1(860 - 150 * u)} 1160 860Z" fill="#a5794a"/>`);
  }, { tr: "funde", som: [[0.3, "batida"], [0.8, "batida"]] }),
  L6("b", 48, "e pôs o alicerce sobre a rocha.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.2) / 0.5);
    return cenaCasa6(c, "ouro", t, `<rect x="-1200" y="860" width="3500" height="1900" fill="#a5794a"/><rect x="-1200" y="860" width="3500" height="50" fill="#8cc063"/><path d="M250 860 H830 V1120 H250Z" fill="#6b4a2c"/>`, rocha6(540, 1130, 760) + vezes(8, (i) => { const q = pop(t, 0.15 + i * 0.12, 0.3); return q <= 0 ? "" : g(320 + (i % 4) * 146, 1080 - Math.floor(i / 4) * 80 - (1 - Math.min(1, q)) * 200, 1, `<rect x="-68" y="-34" width="136" height="70" rx="10" fill="${i % 2 ? "#c9b8a0" : "#b8a58c"}" stroke="#8a7a66" stroke-width="6"/>`); }) + clarao(540, 1100, 420, 0.4) + quem("ze", 925, 865, 1.6, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: -0.4 }) + quem("menino", 180, 865, 1.6, t, { pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.3, "batida"], [0.7, "batida"], [1.1, "batida"]] }),
  L6("b", 48, "Quando veio a enchente,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), h = lerp(1240, 1110, ease(t / d));
    return cenaCasa6(c, "noite", t, `<path d="M-1200 1010 H2300 V2700 H-1200Z" fill="#4a5a44"/>`, rocha6(540, 1050, 420, 700) + g(540, 1040, 1.35, casaL6(t, { luz: 1 })) + agua6(t, h, "#3f6a88") + agua6(t + 2, h + 70, "#34597a", 2)) + chuva(t, 110, 0.7) + `<rect x="-1500" y="-500" width="4100" height="3200" fill="#dfe8ff" opacity="${t % 1.6 < 0.09 ? 0.55 : 0}"/>`;
  }, { tr: "funde", som: [[0.1, "trovao"], [0.5, "agua"], [1, "vento"]] }),
  L6("b", 48, "a inundação se lançou com força contra aquela casa", (t, d) => {
    const c = zum(t, d, 1.05, 1.12), k = Math.abs(S(t * 3.2));
    return cenaCasa6(c, "noite", t, `<path d="M-1200 1010 H2300 V2700 H-1200Z" fill="#4a5a44"/>`, g(620, 1040, 1.4, casaL6(t, { luz: 1 })) + rocha6(620, 1050, 420, 700) + `<path d="M-1200 ${n1(840 + 40 * k)} Q${n1(-300 + 160 * k)} 560 ${n1(120 + 160 * k)} ${n1(720)} Q${n1(290 + 100 * k)} 800 ${n1(210 + 120 * k)} 900 Q${n1(120 + 120 * k)} 800 40 860 Q200 1000 420 1160 L400 1500 H-1200Z" fill="#4a7a96"/><path d="M-300 640 Q${n1(-20 + 160 * k)} 600 ${n1(120 + 160 * k)} 720 Q${n1(290 + 100 * k)} 800 ${n1(210 + 120 * k)} 900" stroke="#eaf6fb" stroke-width="26" fill="none" stroke-linecap="round"/>${vezes(12, (i) => `<circle cx="${n1(300 + S(i * 2) * 90 * k + i * 6)}" cy="${n1(760 - (i % 6) * 60 * k)}" r="${8 + (i % 3) * 7}" fill="#eaf6fb" opacity=".85"/>`)}` + agua6(t, 1130, "#3f6a88")) + chuva(t, 140, 0.8) + vento6(t);
  }, { som: [[0.2, "agua"], [0.6, "trovao"], [1.2, "agua"]] }),
  L6("b", 48, "e não conseguiu abalá-la,", (t, d) => {
    const c = zum(t, d, 1.08, 1.18);
    return salaZ(c, t, "noite") + cam(c, clarao(540, 960, 480, 0.9) + quem("ze", 320, 1240, 2.3, t, { pose: "abraco", cara: "riso", olhar: 0.6 }) + quem("rute", 740, 1240, 2.25, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6 }) + quem("menino", 530, 1262, 2.1, t, { pose: "peito", cara: "riso", olhar: 0 }) + g(930, 1235, 1.4, lamparina(t)) + g(110, 1240, 1.3, lamparina(t + 1)) + quem("eli", -130, 1240, 2.1, t, { pose: "ora", cara: "reza" }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L6("b", 48, "porque estava fundada sobre a rocha.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return cenaCasa6(c, "ouro", t, `<path d="M-1200 1010 H2300 V2700 H-1200Z" fill="#a5c472"/>`, clarao(540, 700, 760, 0.8) + raios(540, 700, 1100, t, 24, 0.25) + g(540, 1030, 1.5, casaL6(t, { luz: 1, dentro: fam6(t) })) + rocha6(540, 1040, 470, 700) + `<path d="M-1200 1230 Q-200 1200 60 1260 L-40 1700 H-1200Z M2300 1230 Q1300 1200 1020 1260 L1120 1700 H2300Z" fill="#7fc4d9"/>` + g(1140, 1130, 1.1, ovelha(t)) + vezes(6, (i) => g([-300, -100, 90, 1000, 1210, 1390][i], 1180, 1.2, flor(t, i, ["#e8737a", "#fff", "#f6c95c"][i % 3])))) + bando(200 + 260 * t / d, 380, t, 5, "#8a5a34");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"], [0.9, "passaros"]] }),
  L6("b", 49, "Mas quem ouve e não pratica", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = 80 * t / d;
    return planicie6(c, t, "dia", J(300, 1200, 1.9, t, { pose: "leva7", fala: 1, cara: "feliz", olhar: 0.7 }) + quem("rapaz", -150, 1245, 2, t, { pose: "ouvido", cara: "feliz", olhar: 0.6 }) + P("homem", 720 + u, 1250, 2.35, t, { k: 9, dir: 1, anda: "anda", pose: "ombrinhos", cara: "reza", roupa: TOLO6 }));
  }, { tr: "funde", som: [[0.4, "passos"], [0.9, "passos"]] }),
  L6("b", 49, "é semelhante a um homem que construiu a sua casa", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return areia5(c, t, "dia") + cam(c, g(670, 1190, 1.25, casaL6(t, { cor: "#f2c9a0" })) + P("homem", 260, 1250, 2.2, t, { k: 9, pose: "bate", cara: "riso", olhar: 0.6, roupa: TOLO6 }) + vezes(3, (i) => `<rect x="${-240 + i * 96}" y="1210" width="86" height="48" rx="8" fill="#d9b98a"/>`));
  }, { tr: "desliza", som: [[0.3, "batida"], [0.8, "batida"]] }),
  L6("b", 49, "sobre terra solta.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return cenaCasa6(c, "dia", t, `<rect x="-1200" y="900" width="3500" height="1900" fill="#e9cf94"/><path d="M-1200 900 H2300 V940 Q540 970 -1200 940Z" fill="#f4e0b0"/>${vezes(90, (i) => `<circle cx="${n1(-560 + sem(i) * 2200)}" cy="${n1(960 + sem(i + 40) * 420)}" r="${n1(5 + sem(i + 80) * 8)}" fill="${i % 2 ? "#cfae6a" : "#f8ecc8"}"/>`)}`, g(540, 905, 1.35, casaL6(t, { cor: "#f2c9a0" }), S(t * 2) * 0.8) + vezes(18, (i) => { const q = (t * 0.8 + i / 18) % 1; return `<circle cx="${n1(270 + (i % 9) * 68 + S(i) * 20)}" cy="${n1(910 + 330 * q)}" r="9" fill="#fff3cf" opacity="${(1 - q).toFixed(2)}"/>`; }) + g(1230, 900, 1.2, palmeira(t)));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  L6("b", 49, "A correnteza do rio bateu com violência contra ela,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), k = Math.abs(S(t * 3.4));
    return cenaCasa6(c, "noite", t, `<path d="M-1200 1030 H2300 V2700 H-1200Z" fill="#8a7a5a"/>`, g(620, 1050, 1.35, casaL6(t, { cor: "#f2c9a0" }), 3 * S(t * 16) * k) + `<path d="M-1200 ${n1(800 + 30 * k)} Q${n1(-200 + 190 * k)} 520 ${n1(170 + 170 * k)} 700 Q${n1(330 + 120 * k)} 790 ${n1(250 + 140 * k)} 900 Q${n1(160 + 120 * k)} 800 70 870 Q220 1000 440 1170 L420 1500 H-1200Z" fill="#4f7f8f"/><path d="M-260 610 Q${n1(20 + 170 * k)} 570 ${n1(170 + 170 * k)} 700 Q${n1(330 + 120 * k)} 790 ${n1(250 + 140 * k)} 900" stroke="#eaf6fb" stroke-width="26" fill="none" stroke-linecap="round"/>` + agua6(t, 1090, "#476f80") + agua6(t + 2, 1170, "#3a5f72", 2)) + chuva(t, 140, 0.8) + vento6(t);
  }, { tr: "funde", musica: "tenso", som: [[0.1, "trovao"], [0.4, "agua"], [1, "agua"]] }),
  L6("b", 49, "e logo a casa caiu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.2) / 0.9);
    return cenaCasa6(c, "noite", t, `<path d="M-1200 1030 H2300 V2700 H-1200Z" fill="#8a7a5a"/>`, op(1 - u * 0.15, g(540 + 90 * u, 1050 + 170 * u, 1.35, casaL6(t, { cor: "#f2c9a0" }), 24 * u)) + vezes(9, (i) => g(330 + i * 60 + (i - 4) * 60 * u, 760 - 240 * S(PI * Math.min(1, u * 0.8 + 0.1)) + 520 * u * u + (i % 3) * 40, u > 0 ? 1 : 0, i % 2 ? `<rect x="-60" y="-14" width="120" height="28" rx="6" fill="#a57b52"/>` : `<rect x="-34" y="-24" width="68" height="48" rx="8" fill="#f2c9a0"/>`, i * 50 + t * 160)) + agua6(t, 1070, "#476f80") + agua6(t + 2, 1160, "#3a5f72", 2) + vezes(12, (i) => `<circle cx="${220 + i * 60}" cy="${n1(1060 - 150 * S(PI * cl(u * 1.2 - (i % 4) * 0.1)))}" r="${10 + (i % 3) * 8}" fill="#eaf6fb" opacity=".8"/>`)) + chuva(t, 120, 0.7);
  }, { tr: "funde", som: [[0.3, "trovao"], [0.7, "agua"]] }),
  L6("b", 49, "e foi grande a ruína daquela casa.”", (t, d) => {
    const c = zum(t, d, 1.08, 1), b = S(t * 1.6);
    return cam(c, ceu("ouro"), 0.08) + cam(c, nuvemNegra6(240 - 60 * t, 420, 1.6, t, 0.5) + nuvemNegra6(980 + 60 * t, 360, 1.4, t, 0.5), 0.3) + cam(c, `<path d="M-1200 1000 L-500 700 L-100 880 L260 700 L620 900 L1500 780 L2300 1000Z" fill="#b99a8a"/>`, 0.35) + cam(c, agua6(t * 0.4, 980, "#7fa8b0", 0, 10) + g(180, 1080 + b * 8, 1.3, `<rect x="-150" y="-14" width="300" height="30" rx="8" fill="#a57b52"/>`, 8 + b * 3) + g(860, 1060 - b * 8, 1.2, `<rect x="-60" y="-110" width="120" height="180" rx="14" fill="#7a4a2c"/><circle cx="34" cy="-20" r="9" fill="#d9a94a"/>`, 74 + b * 3) + g(1240, 1130 + b * 8, 1.2, `<rect x="-130" y="-20" width="260" height="42" rx="8" fill="#f2c9a0"/>`, -10 + b * 3) + g(-230, 1110 - b * 8, 1.1, vaso(1, "#c9714a"), 60) + `<path d="M260 1230 Q540 1130 820 1230 L900 1500 H180Z" fill="#d9bb80"/>` + P("homem", 540, 1240, 2.1, t, { k: 9, ajoelha: 1, pose: "maos", cara: "triste", olhar: S(t) * 0.5, cima: -0.3, roupa: TOLO6 }) + g(740, 1225, 1.1, galinha(t, 1)));
  }, { tr: "funde", som: [[0.4, "vento"], [1, "agua"]] }),
];
