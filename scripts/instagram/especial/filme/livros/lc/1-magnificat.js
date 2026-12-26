// inclui: 1-pecas.js
// o mar aberto: duas paredes de água e o caminho no meio
const marAberto = (c, t, u = 1) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 800), 0.12) + clarao(540, 620, 900 * u, 0.95) + raios(540, 600, 1000 * u, t, 26, 0.4) + cam(c, `<path d="M-1200 1010 H2300 V2400 H-1200Z" fill="#c9a266"/>${vezes(9, (i) => `<ellipse cx="${190 + i * 90}" cy="${1060 + ((i * 47) % 200)}" rx="${24 + (i % 3) * 10}" ry="8" fill="#a8824c"/>`)}` + [-1, 1].map((l) => { const x = (v) => n1(540 + l * v), b = lerp(40, 330, u); let p = `M${x(b)} 1010`; for (let i = 0; i <= 8; i++) p += ` L${x(b + 14 * S(t * 3 + i) + i * 9)} ${1010 - i * 62}`; p += ` Q${x(b + 200)} 420 ${x(1700)} 450 V1600 H${x(b + 170)}Z`; return `<path d="${p}" fill="#2f7fb8"/><path d="${p}" fill="none" stroke="#bfe9fb" stroke-width="16" stroke-linejoin="round"/>${vezes(4, (i) => `<path d="M${x(b + 130 + i * 120)} ${640 + i * 40} q${l * 60} -26 ${l * 120} 0 t${l * 120} 0" stroke="#7fc8ee" stroke-width="10" fill="none" stroke-linecap="round"/>`)}${g(540 + l * (b + 250 + S(t + l) * 30), 860 + S(t * 2) * 14, 0.9, peixe(t))}`; }).join(""));
const arcoIris = (x, y, r, u = 1) => vezes(6, (i) => `<path d="M${n1(x - r + i * 26)} ${y} A${n1(r - i * 26)} ${n1(r - i * 26)} 0 0 1 ${n1(x + r - i * 26)} ${y}" pathLength="100" stroke-dasharray="${n1(100 * u)} 200" stroke="${["#e8637a", "#f2a24a", "#f6d95c", "#78c06a", "#5fa8e0", "#8f7ad0"][i]}" stroke-width="27" fill="none" opacity=".72"/>`);
const trouxa1 = () => `<path d="M-60 20 Q-74 -46 0 -54 Q74 -46 60 20 Q0 44 -60 20Z" fill="#cfa16a"/><path d="M-22 -50 Q-34 -86 0 -66 Q34 -86 22 -50Z" fill="#cfa16a"/><path d="M-30 -46 Q0 -34 30 -46" stroke="#8a5a2e" stroke-width="7" fill="none"/>`;
const fila = (t, l, y, s, o) => l.map(([n, x, k], i) => quem(n.replace("P:", ""), x, y + (i % 2) * 16, s * (k ?? 1), t, { cara: "riso", k: i * 2.1, ...(typeof o === "function" ? o(i, x) : o) })).join("");

const planos = [
  L1("a", 46, "Então Maria disse:", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return patio(c, t, "tarde", { aberta: 1 }) + clarao(540, 760, 620, 0.7) + cam(c, maria(500, 1250, 2.4, t, { pose: [[0, "maos"], [0.6, "peito"]], cara: "riso", cima: [[0, 0], [0.7, 0.6]] }) + quem("isa", 850, 1245, 2.15, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + quem("zac", 130, 1245, 2.15, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  L1("b", 46, "“A minha alma glorifica o Senhor,", (t, d) => {
    const c = [540, lerp(860, 740, ease(t / d)), 1.08];
    return ret("#e08a4a") + ceuDoPai(t, 1) + clarao(540, 760, 900, 0.8) + cam(c, vezes(8, (i) => nuvem(-520 + i * 300 + S(t * 0.5 + i) * 20, 1230 + (i % 2) * 40, 1.7, 1, i % 2 ? "#ffe0b0" : "#fff3da")) + maria(540, 1250, 2.7, t, { pose: [[0, "ora"], [0.6, "abre"]], cara: "riso", fala: 1, cima: 0.8 }));
  }, { musica: "gloria", tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 47, "e o meu espírito se alegrou sobremaneira", (t, d) => {
    const c = vai(t, d, 470, 610, 1.04), u = ease(t / d);
    return jardim7(c, t, 1) + cam(c, maria(lerp(440, 620, u), 1250, 2.4, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.4, cima: 0.4 }) + vezes(5, (i) => g([110, 250, 830, 950, 1130][i] + S(t * 2 + i) * 30, 620 + S(t * 3 + i * 2) * 90, 1, borboleta(t + i, ["#ff9ab5", "#8fd0ff", "#ffd36a"][i % 3]))) + g(120, 1245, 1.3, ovelha(t)) + g(990, 1245, 1.3, ovelha(t, 3))) + bando(120 + 500 * u, 360, t, 6, "#fff");
  }, { tr: "funde", som: [[0.2, "passaros"], [0.9, "risada"]] }),
  L1("a", 47, "em Deus, meu Salvador,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return ret("#5f7fc8") + ceuDoPai(t, 1) + cam(c, maria(540, 1480, 3.2, t, { pose: "ora", cara: [[0, "riso"], [0.9, "reza"]], cima: 0.7 })) + luzDoVerbo(t, 540, 1110, 0.7);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 48, "porque pôs os olhos na pequenez", (t, d) => {
    const c = [540, 780, lerp(1, 1.12, ease(t / d))];
    return nazare(c, t, "noite") + feixe(540, -200, 540, 1240, 60, 190, 0.9) + clarao(540, 1130, 300, 0.95) + cam(c, maria(540, 1240, 1.05, t, { pose: "ora", cara: "feliz", cima: 0.8 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 48, "da sua escrava.", (t, d) => {
    const c = vai(t, d, 500, 580, 1.06), u = t / d;
    return nazare(c, t, "ouro") + cam(c, maria(lerp(420, 560, u), 1250, 2.4, t, { anda: "anda", pose: "leva7", cara: "riso", olhar: 0.5, mao: g(-30, 60, 0.85, vaso(1, "#c2703f")) }) + P("idosa", 940, 1245, 2.1, t, { dir: -1, pose: "recebe", cara: "riso", olhar: 0.7 }) + P("menino2", 150, 1260, 2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),
  L1("b", 48, "Eis que, de hoje em diante,", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = ease(t / d), y = lerp(960, 620, u);
    return serra(c, t, "madrugada") + clarao(540, y, 800, 1) + raios(540, y, 900, t, 28, 0.45) + `<circle cx="540" cy="${n1(y)}" r="100" fill="#fff6d8"/>` + cam(c, `<path d="M-1200 1030 Q500 960 2300 1030 V2400 H-1200Z" fill="#a3967a"/>` + maria(540, 1240, 1.9, t, { pose: "abre", cara: "riso", cima: 0.6 }));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L1("b", 48, "todas as gerações me chamarão bem-aventurada,", (t, d) => {
    const c = vai(t, d, 380, 700, 1.02), fl = (i) => g(0, -30, 0.8, flor(t, i, ["#fff", "#f2a0b0", "#f6c95c"][i % 3]));
    return igreja(c, t) + cam(c, clarao(540, 620, 520, 1) + raios(540, 620, 560, t, 26, 0.4) + `<path d="M400 898 H680 V950 H400Z M370 950 H710 V1090 H370Z" fill="#c9a878"/>` + maria(540, 900, 1.7, t, { pose: "acolhe", cara: "feliz", cima: -0.4 }) + fila(t, [["P:menina", -60, 1.1], ["eli", 100], ["viz1", 270], ["P:menino2", 420, 1.1], ["P:mulher2", 690], ["P:idosa", 850], ["P:menino", 1000, 1.1], ["P:homem2", 1150], ["P:padre", -250], ["P:mulher", 1330]], 1262, 1.75, (i, x) => ({ dir: x < 540 ? 1 : -1, pose: i % 2 ? "ergue7" : "leva7", mao: fl(i), olhar: 0.6, cima: 0.7 })));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L1("a", 49, "porque o Poderoso fez por mim grandes coisas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return ret("#24357c") + estrelas(t, 100, 1600) + ceuDoPai(t, 0.9) + cam(c, vezes(12, (i) => { const a = -PI / 2 + (i - 5.5) * 0.33; return estrelinha(540 + C(a) * 330, 730 + S(a) * 330, 2 * pop(t, 0.1 + i * 0.08), t * 40 + i * 20); }) + clarao(540, 860, 520, 0.9) + maria(540, 1250, 2.4, t, { pose: "peito", cara: "riso", cima: 0.6 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 49, "e Santo é o seu nome.", (t, d) => {
    const c = [540, lerp(840, 760, ease(t / d)), 1.03];
    return ret("#7a8fd8") + clarao(540, 420, 1300, 1) + ceuDoPai(t, 1) + cam(c, nuvens6(t, 1200) + [[60, 1], [1020, -1], [-280, 1], [1360, -1]].map(([x, l], i) => gab(x, 1150 + (i > 1 ? 60 : 0), 2, t, { dir: l, pose: "ergue7", cara: "riso", cima: 0.9, k: i * 3 + 2 })).join("") + gab(540, 1240, 2, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.8 }) + nuvens6(t + 3, 1300, 9, "#fff"));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L1("a", 50, "A sua misericórdia se estende", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, ease(t / d))], u = sai(t / 1.4);
    return colinas(c, t, "ouro") + ceuDoPai(t, 0.9) + cam(c, vezes(7, (i) => `<path d="M540 -100 Q${540 + (i - 3) * 160} 500 ${540 + (i - 3) * 300} 1180" pathLength="100" stroke-dasharray="${n1(100 * u)} 200" stroke="#fff3c0" stroke-width="${20 + (i % 2) * 14}" opacity=".45" fill="none"/>`) + povo(t, 1190, 1280, 2, 1.45, 1.65, { de: () => -500, ate: 1580, cima: 0.9, cara: "riso" }));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  L1("a", 50, "de geração em geração", (t, d) => {
    const c = vai(t, d, 440, 640, 1.05), u = t / d;
    return vila(c, t, "ouro") + cam(c, fila(t, [["eli", 60 + 60 * u], ["P:idosa", 290 + 60 * u, 0.96], ["dan", 520 + 60 * u, 1.02], ["rute", 740 + 60 * u], ["P:menino2", 930 + 60 * u, 1.05], ["P:menina", 1080 + 60 * u, 1], ["noe", -170 + 60 * u]], 1245, 2.15, (i) => ({ anda: "anda", pose: "peito", olhar: 0.6 })));
  }, { som: [[0.1, "passos"], [1, "risada"]] }),
  L1("a", 50, "sobre os que o temem.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaZ(c, t, "noite") + clarao(540, 700, 700, 0.6) + cam(c, g(540, 700, 1.3, lanterna(t)) + fila(t, [["dan", 180], ["P:menino", 390, 1.05], ["P:menina", 680, 1.05], ["rute", 890], ["eli", -90], ["idosa", 1160]], 1250, 2.25, (i, x) => ({ dir: x < 540 ? 1 : -1, pose: "ora", cara: "reza", cima: 0.1 })));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 51, "Ele mostrou o poder do seu braço;", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / 1.2);
    return marAberto(c, t, u) + cam(c, moises(540, 1240, 2.2, t, { pose: "apontaAlto", mao: "", cara: "surpresa", cima: 0.7 }));
  }, { tr: "luz", som: [[0.1, "agua"], [0.6, "trovao"]] }),
  L1("a", 51, "dispersou os que no fundo do coração", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.7) / 1.1);
    return ermo(c, t, "tempestade") + cam(c, [["P:rei", 370, -1], ["P:homem2", 720, 1]].map(([n, x, l], i) => quem(n.replace("P:", ""), x + l * 170 * u, 1245, 2.3, t, { dir: i ? -1 : 1, pose: u > 0.05 ? "cobre" : "cruzados", anda: u > 0.05 && u < 0.97 ? "corre" : 0, cara: u > 0.05 ? "surpresa" : "serio", cima: u > 0.05 ? 0 : 0.6, balanca: u > 0 ? l : 0, roupa: { coroa: 0 } })).join("") + vezes(7, (i) => { const v = (t * 1.3 + i / 7) % 1; return `<path d="M${n1(-500 + v * 2100)} ${620 + i * 90} q90 -34 180 0 t180 0" stroke="#dfe6f2" stroke-width="10" stroke-linecap="round" fill="none" opacity="${(S(v * PI) * 0.7 * cl(t * 2)).toFixed(2)}"/>`; }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L1("a", 51, "alimentavam pensamentos altivos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), q = d * 0.66, u = ease((t - q) / 0.35), k = pop(t, 0.1, 0.5);
    return palacio(c, t) + cam(c, P("rei", 340, 1245, 2.4, t, { roupa: { coroa: 0 }, pose: [[0, "cruzados"], [1.4, "abre"]], cara: [[0, "serio"], [1.35, "surpresa"]], olhar: 0.6, cima: 0.7 })) + (u < 1 ? op(1 - u, g(770, 560, k * (1 - 0.35 * u), `<circle cx="-180" cy="230" r="28" fill="#fff"/><circle cx="-230" cy="290" r="16" fill="#fff"/><rect x="-230" y="-200" width="460" height="390" rx="130" fill="#fff"/><path d="M-130 90 L-150 -90 L-60 -10 L0 -130 L60 -10 L150 -90 L130 90Z" fill="${OURO}" stroke="#b5822a" stroke-width="10"/><rect x="-130" y="96" width="260" height="34" rx="10" fill="#d9a03a"/>`, u * 16)) : "") + vezes(10, (i) => { const v = cl((t - q - 0.1 - i * 0.02) / 0.7); return v > 0 && v < 1 ? `<circle cx="${n1(770 + C(i * 0.63) * 330 * v)}" cy="${n1(560 + S(i * 0.63) * 260 * v + 200 * v * v)}" r="${n1(20 * (1 - v))}" fill="#fff"/>` : ""; });
  }, { som: [[1, "estouro"]] }),
  L1("a", 52, "Derrubou do trono os poderosos", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = ease((t - 0.4) / 0.7), x = lerp(600, 250, u);
    return palacio(c, t) + cam(c, g(600, 1130, 1.8, trono, 30 * u) + P("rei", lerp(830, 880, u), 1245, 2.1, t, { dir: -1, roupa: { coroa: 0 }, pose: [[0, "peito"], [0.5, "abre"]], cara: "surpresa", olhar: 0.6 }) + g(x, lerp(620, 1200, u) - 190 * S(u * PI), 1.7, `<path d="M-46 24 L-50 -30 L-24 -4 L0 -38 L24 -4 L50 -30 L46 24Z" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`, -390 * u) + P("menino", 90, 1255, 2.1, t, { pose: [[0, "maos"], [1, "coca"]], cara: "surpresa", olhar: 0.6, cima: -0.3 }));
  }, { tr: "funde", som: [[0.4, "porta"], [1, "batida"]] }),
  L1("a", 52, "e elevou os humildes.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = ease((t - 0.2) / 1.2), y = lerp(1250, 1060, u);
    return colinas(c, t, "ouro") + ceuDoPai(t, 0.9) + cam(c, clarao(540, y - 200, 560, 1) + `<path d="M130 ${n1(y - 14)} H950 L890 1330 H190Z" fill="#fff3c8" opacity=".9"/><ellipse cx="540" cy="${n1(y - 8)}" rx="430" ry="40" fill="#fffdf0"/>` + P("mulher2", 330, y, 2, t, { pose: "peito", cara: [[0, "surpresa"], [0.7, "riso"]], cima: 0.6 }) + P("pastor", 760, y, 2, t, { dir: -1, pose: [[0, "maos"], [0.7, "alegria"]], cara: "riso", cima: 0.6 }) + P("menina2", 540, y + 16, 2, t, { pose: "alegria", cara: "riso", cima: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 53, "Encheu de bens os que tinham fome", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05);
    return patio(c, t, "dia") + cam(c, fila(t, [["dan", 120], ["P:menina", 350, 1.05], ["viz0", 560], ["P:menino2", 760, 1.05], ["eli", 970], ["P:mulher2", -130], ["noe", 1220]], 1160, 2, (i) => ({ pose: i % 2 ? "alegria" : "come", mao: i % 2 ? "" : g(0, -6, 0.5, pao()), olhar: S(t + i) * 0.5, cima: -0.2 })) + g(560, 1180, 1.7, mesa(440, vezes(6, (i) => g(-330 + i * 132, -30, 0.72, [cesto(pao()), pao(), cesto(uvas(1.3)), peixe(t), pao(), cesto(pao())][i])))));
  }, { som: [[0.3, "risada"]] }),
  L1("a", 53, "e despediu vazios os que eram ricos.", (t, d) => {
    const c = vai(t, d, 480, 600, 1.05), u = t / d;
    return serra(c, t, "tarde", { semVila: 1 }) + cam(c, P("homem", lerp(400, 620, u), 1245, 2.35, t, { roupa: { tunica: "#8a3f7a", manto: "#d9a94a", faixa: OURO, turbante: "#efe0ff", cabelo: "#3a2312" }, anda: "anda", pose: "leva7", cara: "triste", olhar: 0.3, cima: -0.6, mao: g(-20, 40, 0.8, `<path d="M-60 -30 H60 L52 40 H-52Z" fill="#8a5a34"/><path d="M-60 -30 H60" stroke="${OURO}" stroke-width="10"/><path d="M-48 -30 Q0 -16 48 -30 L44 -20 Q0 -4 -44 -20Z" fill="#3a2312"/><path d="M-62 -38 L-40 -104 H70 L60 -38Z" fill="#a87642"/>`) }) + g(1060, 1240, 1.2, cabra(t, 2)) + g(120, 1240, 1.1, galinha(t)));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  L1("a", 54, "Tomou sob a sua proteção Israel, seu servo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return acampamento(c, t, "noite") + feixe(540, -300, 540, 1100, 130, 190, 0.95) + clarao(540, 620, 760, 0.9) + cam(c, vezes(7, (i) => nuvem(470 + S(i * 2 + t * 0.7) * 50, 240 + i * 95, 1.05, 0.85, i % 2 ? "#fff0c8" : "#ffd98a")) + fila(t, [["mara", 150], ["P:menino", 330, 1.05], ["dan", 860], ["P:menina2", 700, 1.05], ["eli", -90], ["viz1", 1120]], 1250, 2.05, (i, x) => ({ dir: x < 540 ? 1 : -1, pose: "ora", cima: 0.7, olhar: 0.5 })));
  }, { musica: "sereno", tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 54, "lembrando-se da sua misericórdia,", (t, d) => {
    const c = zum(t, d, 1, 1.07), u = ease(t / 1.4);
    return serra(c, t, "dia") + cam(c, arcoIris(540, 960, 620, u), 0.4) + cam(c, familia(t, 540, 1245, 2.1) + g(60, 1240, 1.35, ovelha(t)) + g(1030, 1240, 1.35, ovelha(t, 2))) + bando(200 + 300 * t / d, 300, t, 5, "#fff");
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L1("a", 55, "conforme tinha prometido a nossos pais,", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05);
    return acampamento(c, t, "tarde") + cam(c, [["idoso", 160, { tunica: "#e8d2a4", manto: "#7a5aa0", faixa: "#4a3a70", calvo: 0, turbante: "#f3e6cc" }], ["idoso", 480, { tunica: "#f0dcb0", manto: "#b5623f", faixa: "#7a3a22", calvo: 0, longo: 1, pele: 1 }], ["homem", 800, { tunica: "#e3c88a", manto: "#4f7a5a", faixa: "#2f5238", cabelo: "#5a3a20", turbante: "#efe0bd" }]].map(([n, x, r], i) => P(n, x, 1245, 2.3, t, { roupa: r, pose: i === 1 ? "eleva7" : "ora", cara: [[0, "feliz"], [0.8 + i * 0.3, "riso"]], cima: 0.7, k: i * 3, dir: i === 2 ? -1 : 1 })).join("") + g(1080, 1240, 1.3, ovelha(t)) + g(-140, 1240, 1.3, ovelha(t, 4))) + clarao(540, 260, 700, 0.8);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 55, "a Abraão e à sua descendência", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 190, 1050) + estrelas(t, 90, 1050, 50) + cam(c, `<path d="M-1200 1070 Q500 1000 2300 1070 V2400 H-1200Z" fill="#5a4a6a"/>` + g(1180, 1090, 1.5, `<path d="M-150 0 L-20 -230 L150 0Z" fill="#8a6f8a"/><path d="M-20 -230 L-60 0 H40Z" fill="#ffd58a"/>`) + quem("abraao", 420, 1245, 2.2, t, { pose: "apontaAlto", cara: "surpresa", olhar: 0.5, cima: 0.9 }) + P("menino", 720, 1258, 2.1, t, { pose: "alegria", cara: "riso", cima: 0.9 }) + g(-200, 1240, 1.4, ovelha(t))) + vezes(7, (i) => estrelinha(760 + (i * 83) % 270, 300 + (i * 131) % 330, 1.7 * pop(t, 0.2 + i * 0.12), t * 50 + i * 20)) + nomeL("Abraão", 480, 370, 160, t, 0.4);
  }, { som: [[0.3, "coro"]] }),
  L1("a", 55, "para sempre.”", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return patio(c, t, "noite") + clarao(480, 820, 560, 0.8) + cam(c, maria(390, 1250, 2.4, t, { pose: [[0, "abre"], [1, "ora"]], cara: "riso", olhar: 0.2, cima: 0.7 }) + quem("isa", 740, 1250, 2.3, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.5, cima: 0.5 }) + quem("zac", 1010, 1250, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.5, cima: 0.5 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 56, "Maria ficou com Isabel cerca de três meses", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaZ(c, t, "ouro") + cam(c, maria(250, 1205, 2.2, t, { pose: "escreve", cara: "riso", olhar: 0.6, cima: -0.3 }) + quem("isa", 800, 1205, 2.2, t, { dir: -1, pose: "leva7", cara: "riso", olhar: 0.6, cima: -0.3, fala: fala2(t) }) + g(520, 1215, 1.5, mesa(300, `<ellipse cx="${n1(-120 + S(t * 6) * 8)}" cy="-46" rx="${n1(74 + S(t * 6) * 10)}" ry="26" fill="#f3dcae"/>` + g(60, -34, 0.7, pao()) + g(190, -34, 0.6, cesto(pao())))));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  L1("a", 56, "e depois voltou para sua casa.", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05), u = t / d;
    return serra(c, t, "ouro") + cam(c, clarao(lerp(520, 780, u), 960, 260, 0.6) + maria(lerp(520, 780, u), 1245, 2.2, t, { anda: "anda", pose: "leva7", cara: "riso", olhar: [[0, -0.6], [0.8, 0.5]], mao: g(-30, 30, 0.75, trouxa1()) }) + quem("isa", 210, 1240, 2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + quem("zac", 0, 1240, 2, t, { pose: "acena", cara: "riso", olhar: 0.7, k: 3 })) + bando(300 + 500 * u, 380, t, 5, "#fff");
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "passaros"]] }),
];
