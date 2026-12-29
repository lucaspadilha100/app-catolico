// inclui: 15-pecas.js
const TREVA = { treva: 1, luzTreva: [540, 520, 560, 0.75] };
const esponja = (y = 0, s = 1) => g(0, y, s, `<path d="M-56 0 Q-70 -46 -26 -52 Q0 -76 30 -52 Q72 -46 56 0 Q62 36 18 38 Q-20 52 -42 32 Q-66 26 -56 0Z" fill="#d9b160"/>${[[-28, -20, 8], [6, -34, 7], [30, -8, 9], [-8, 8, 8], [-34, 14, 6], [22, 22, 6]].map(([x, yy, r]) => `<circle cx="${x}" cy="${yy}" r="${r}" fill="#b98d40"/>`).join("")}`);
const vara = (h = 430) => `<path d="M0 60 Q8 ${-h / 2} 0 ${-h}" stroke="#b89a5a" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M3 ${-h * 0.35} h1 M4 ${-h * 0.68} h1" stroke="#7d6a3a" stroke-width="19" stroke-linecap="round"/>`;
const harpa = `<path d="M-90 0 Q-130 -190 -40 -260 Q30 -230 110 -270 Q120 -120 60 0Z" fill="none" stroke="#c9944a" stroke-width="24" stroke-linejoin="round"/>${vezes(6, (i) => `<path d="M${-68 + i * 26} -8 L${-44 + i * 24} ${-236 + i * 4}" stroke="#fff3cf" stroke-width="5"/>`)}`;
const daGalileia = (c, t) => praia(c, t);
const TRES = (y, s, t, o = {}) => [0, 1, 2].map((i) => dama(i, 540 + (i - 1) * 148 * s, y + (i === 1 ? -8 : 0) * s, s, t, { cara: "triste", olhar: 0.3, cima: 0.4, pose: ["noPeito", "ora", "maos"][i], ...o })).join("");
const espiral = (x, y, r, u) => vezes(3, (i) => { const q = cl(u * 1.6 - i * 0.3); return `<circle cx="${x}" cy="${y}" r="${n1(r * (0.3 + q))}" fill="none" stroke="#ffe9b0" stroke-width="7" opacity="${(0.55 * (1 - q)).toFixed(2)}"/>`; });

const planos = [
  V15("33", "Quando chegou o meio-dia,", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.05, u)], v = ease(u);
    return cam(c, ceu("dia"), 0.08) + op(v * 0.85, cam(c, ceu("noite"), 0.08)) + cam(c, clarao(540, 480, 700, 1 - 0.7 * v) + `<circle cx="540" cy="480" r="110" fill="#fff3c8" opacity="${(1 - 0.75 * v).toFixed(2)}"/>`) + cam(c, vezes(5, (i) => nuvem(lerp(i < 3 ? -900 : 1900, 180 + i * 190, sai(u)), 430 + (i % 3) * 70, 2, 0.95, i % 2 ? "#3a4163" : "#2e3454"))) + cam(c, monte(1000, 50, 1.2, "#4f5a80") + g(540, 1090, 1.05, cidade15("#5c6488", "#4a5278", v)) + `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#333a5c"/>`, 0.7);
  }, { musica: "noite", tr: "funde", som: [[0.3, "vento"]] }),
  V15("33", "toda a terra ficou coberta de trevas", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.03];
    return viela(c, t, "noite") + multiplica("#4a4a80", 0.2 + 0.55 * u) + cam(c, [["homem", 130, 1.8, "surpresa"], ["mulher", 360, 1.85, "triste"], ["menino", 500, 1.8, "surpresa"], ["idoso", 760, 1.8, "triste"], ["mulher2", 980, 1.85, "surpresa"], ["pastor", -130, 1.8, "triste"], ["idosa", 1230, 1.8, "triste"]].map(([n, x, s, cara], i) => P(n, x, 1210 + (i % 2) * 20, s, t, { cara, k: i * 1.7, olhar: S(t + i) * 0.4, cima: 0.8, pose: i % 2 ? "noPeito" : "maos" })).join("")) + multiplica("#5a5a90", 0.75 * u) + cam(c, g(620, 1000, 1, `${clarao(0, -20, 330, 0.85 * u)}${lamparina(t, u)}`) );
  }, { tr: "funde", som: [[0.6, "sombra"]] }),
  V15("33", "até as três horas da tarde.", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "breu", { ...TREVA, treva: 0.6 }) + cam(c, tresCruzes(540, 1000, 0.95, t, { mad: "#1c1a33" }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V15("34a", "Às três horas da tarde,", (t, d) => {
    const c = [540, 760, lerp(1.05, 1.15, t / d)], a = lerp(PI * 0.3, PI * 0.22, t / d);
    return calvario([540, 900, 1.3], t, "breu", { semCidade: 1, treva: 0.5, luzTreva: [540, 700, 700, 0.6] }) + cam(c, g(480, 1150, 1.7, relogioDeSol(a))) + multiplica("#5a5a90", 0.5);
  }, { tr: "funde" }),
  V15("34a", "Jesus deu um grande grito:", (t, d) => {
    const c = chaves(t, [[0, 540, 740, 1], [d, 540, 640, 1.18]]);
    return calvario(c, t, "breu", TREVA) + cam(c, clarao(540, 520, 700 * ease(t / d), 0.6) + espiral(540, 520, 640, ((t * 0.7) % 1)) + crucificado(540, 1000, 1.15, t, { mad: "#1c1a33" }) + vulto(sold(0, 200, 1175, 0.95, t) + P("homem", 60, 1190, 0.95, t) + P("homem2", 880, 1185, 0.95, t, { dir: -1 }), "#0b0d20"));
  }, { som: [[0.2, "trovao"]] }),
  V15("34a", "“Eloí, Eloí, lamma sabacthani?”,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(620, 560, u), 1.75];
    return calvario(c, t, "breu", { ...TREVA, semCidade: 1 }) + cam(c, feixe(540, -120, 540, 1050, 60, 220, 0.25 + 0.35 * u) + crucificado(540, 1000, 1.05, t, { cabeca: lerp(9, -7, u), mad: "#1c1a33" }));
  }, { musica: "sereno", tr: "funde", som: [[0.4, "coro"]] }),
  V15("34b", "que quer dizer:", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)];
    return casaDentro(c, t, { noite: 1 }) + multiplica("#4a4080", 0.35) + cam(c, clarao(540, 820, 640, 0.8) + `<rect x="-900" y="1080" width="2900" height="70" rx="12" fill="#6b4426"/><rect x="-900" y="1148" width="2900" height="1200" fill="#4a2e1c"/>` + g(420, 1010, 1.15, rolo(t, 1, 1, 5)) + g(820, 1080, 1.35, harpa) + g(120, 1082, 1.5, vela15(t)));
  }, { tr: "funde" }),
  V15("34b", "“Meu Deus, meu Deus,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(720, 640, u), 1.12];
    return calvario(c, t, "breu", { ...TREVA, treva: 1 - 0.25 * u }) + cam(c, feixe(540, -200, 540, 1050, 60 + 60 * u, 200 + 160 * u, 0.3 + 0.3 * u) + clarao(540, 120, 620 * u, 0.9 * u) + crucificado(540, 1000, 1.1, t, { cabeca: -6, mad: "#1c1a33" }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V15("34b", "por que me abandonaste?”", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.12, 0.98, u)];
    return calvario(c, t, "breu", { ...TREVA, treva: 0.75, janelas: 0.5 }) + cam(c, clarao(540, 60, 900, 0.9) + feixe(540, -240, 540, 1080, 130, 420, 0.5 + S(t * 1.5) * 0.05) + crucificado(540, 1000, 1, t, { cabeca: -5, mad: "#1c1a33" })) + poeira(t, 26);
  }, { tr: "funde" }),
  V15("35", "Alguns dos que estavam ali, ouvindo isso, diziam:", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.09, t / d)];
    return calvario(c, t, "noite", { semCidade: 1, luz: [860, 520, 560] }) + cam(c, crucificado(860, 960, 0.75, t, {}) + clarao(300, 1000, 500, 0.4) + P("homem", 180, 1230, 2.2, t, { k: 2, cara: "surpresa", pose: [[0, "maos"], [0.8, "cochicha"]], fala: [[0, 0], [1, 1]], olhar: 0.8, cima: 0.3 }) + P("homem2", 510, 1230, 2.15, t, { dir: -1, k: 4, cara: "surpresa", pose: "queixo", olhar: [[0, -0.6], [1, 0.8]], cima: 0.3 }));
  }, { musica: "noite", tr: "funde" }),
  V15("35", "“Vede, ele está chamando Elias.”", (t, d) => {
    const u = t / d, c = [540, 780, 1.03], x = lerp(180, 700, ease(u)), y = lerp(800, 560, ease(u)), k = 3;
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 70, 1000), 0.12) + cam(c, clarao(x, y, 700, 0.95) + nuvem(x - 160, y + 100, 1.7, 0.9, "#8a86c0") + nuvem(x + 190, y + 120, 1.5, 0.9, "#8a86c0") + vezes(7, (i) => g(x - 250 - i * 34, y + 60 + i * 22 + S(t * 9 + i) * 8, 1.7 - i * 0.16, chama(t * 1.3 + i))) + P("idoso", x + 10, y + 70, 1.5, t, { cara: "sereno", pose: "abre", cima: 0.5, k: 6, roupa: { tunica: "#e8d8b4", manto: "#a5703c", faixa: "#6b4426", calvo: 0, longo: 1, cabelo: "#efeae0", pele: 1 } }) + g(x, y + 100, 1.35, `<path d="M-150 -70 Q-160 40 -70 50 H80 Q150 40 170 -100 Q110 -46 0 -46 Q-90 -46 -150 -70Z" fill="#e8a23c"/><path d="M-138 -44 Q0 -10 156 -70" stroke="#fff0b0" stroke-width="11" fill="none"/>${[-70, 80].map((q) => `<g transform="translate(${q} 56) rotate(${n1(t * 260)})"><circle r="46" fill="none" stroke="#b5622a" stroke-width="13"/><path d="M-46 0 H46 M0 -46 V46" stroke="#b5622a" stroke-width="8"/></g>`).join("")}`)) + cam(c, vulto(`<path d="M-1200 1150 Q540 1110 2300 1150 V2400 H-1200Z"/>` + P("homem", 240, 1240, 1.8, t, { pose: "apontaAlto", k: 2 }) + P("homem2", 800, 1240, 1.8, t, { dir: -1, pose: "maos", k: 4 }), "#141a38"));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  V15("36", "Um deles correu,", (t, d) => {
    const x = 180 + t * 420, c = [540 + t * 90, 790, 1.04];
    return calvario(c, t, "noite", { luz: [850, 480, 640] }) + cam(c, crucificado(850, 940, 0.66, t, {}) + P("homem", x, 1220, 2, t, { k: 2, anda: "corre", cara: "surpresa", olhar: 0.6 }) + P("homem2", -40, 1220, 1.9, t, { k: 4, cara: "surpresa", olhar: 0.8 }) + sold(3, 1330, 1220, 1.9, t, { dir: -1, olhar: 0.5 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "passos"]] }),
  V15("36", "ensopou uma esponja em vinagre,", (t, d) => {
    const c = [540, 780, lerp(1, 1.09, t / d)], b = 60 * S(t * 3.2);
    return calvario([540, 980, 1.7], t, "noite", { semCidade: 1 }) + cam(c, clarao(540, 860, 620, 0.6) + `<path d="M-900 1070 H2000 V2400 H-900Z" fill="#3f3a5a"/><path d="M-900 1070 H2000 V1098 H-900Z" fill="#5a5478"/>` + `<ellipse cx="540" cy="862" rx="230" ry="56" fill="#6b4a30"/><ellipse cx="540" cy="866" rx="200" ry="42" fill="#7a2f42"/>` + g(540, 838 + b * 0.5, 1.7, esponja()) + `<path d="M1700 420 Q1000 420 ${n1(640)} ${n1(745 + b * 0.5)}" stroke="#5f7088" stroke-width="150" stroke-linecap="round" fill="none"/><path d="M690 ${n1(735 + b * 0.5)} L586 ${n1(800 + b * 0.5)}" stroke="${PELE[1]}" stroke-width="92" stroke-linecap="round"/>` + `<path d="M310 866 Q330 1070 420 1082 H660 Q750 1070 770 866 Q730 922 540 922 Q350 922 310 866Z" fill="#a8693f"/><path d="M322 940 Q540 1000 758 940" stroke="#7d4a2a" stroke-width="13" fill="none"/>`);
  }, { som: [[0.3, "agua"]] }),
  V15("36", "prendeu-a num caniço", (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, lerp(1.02, 1.08, t / d)];
    return calvario(c, t, "noite", { semCidade: 1, luz: [260, 540, 560] }) + cam(c, crucificado(230, 950, 0.7, t, {}) + clarao(720, 860, 520, 0.5) + P("homem", 680, 1230, 2.4, t, { k: 2, pose: "leva", cara: "serio", olhar: 0.7, cima: 0.5, mao: g(0, 0, 0.55, vara(330) + op(u, esponja(-340 - 60 * (1 - u), 1))) }));
  }, { tr: "funde" }),
  V15("36", "e deu de beber a Jesus, dizendo:", (t, d) => {
    const u = ease(t / 1), c = [540, 760, lerp(1.02, 1.08, t / d)];
    return calvario(c, t, "noite", { luz: [540, 500, 760] }) + cam(c, crucificado(540, 1000, 1.1, t, { cabeca: 9 }) + vulto(P("homem", 830, 1150, 1.35, t, { dir: -1, k: 2, pose: "ergue", cima: 0.7 }), "#1b1d3c") + g(712, 830, 0.72, vara(430) + esponja(-440, 1), lerp(24, -8, u)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V15("36", "“Esperai, vejamos se Elias", (t, d) => calvario([600, 780, 1.35], t, "noite", { semCidade: 1, luz: [840, 440, 600] }) + crucificado(880, 960, 0.72, t, {}) + clarao(400, 900, 600, 0.4) + P("homem", 400, 1420, 2.9, t, { k: 2, pose: "pare", fala: 1, cara: "surpresa", olhar: [[0, -0.5], [1, 0.7]], cima: [[0, 0], [1, 0.7]] }), { tr: "funde" }),
  V15("36", "vem tirá-lo daí.”", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 540, 760, 1.05], [d, 540, 700, 1.05]]);
    return calvario(c, t, "breu", { treva: 0.6, luzTreva: [540, 480, 620, 0.8], nuvem: "#2f3868" }) + estrelas(t, 26, 700) + cam(c, crucificado(540, 1000, 1, t, { mad: "#1c1a33" }) + vulto([[90, "homem", 1], [270, "idoso", 1], [820, "homem2", -1], [1000, "mulher", -1]].map(([x, n, l], i) => P(n, x, 1240, 1.5, t, { dir: l, k: i * 2, cima: 0.9, pose: "maos" })).join(""), "#2a3060"));
  }, { tr: "funde" }),
  V15("37", "Então Jesus deu um grande grito", (t, d) => {
    const u = ease(t / d), c = [540, lerp(720, 660, u), lerp(1.05, 1.2, u)];
    return calvario(c, t, "breu", { treva: 1 - 0.3 * u, luzTreva: [540, 520, 700, 0.9] }) + cam(c, clarao(540, 520, 1000 * u, 0.8) + raios(540, 520, 1000 * u, t, 26, 0.4) + espiral(540, 520, 760, u) + crucificado(540, 1000, 1.15, t, { cabeca: -7, mad: "#1c1a33" }));
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  V15("37", "e expirou.", (t, d) => {
    const u = ease(t / (d * 0.75)), c = [540, 740, lerp(1.12, 1.06, t / d)];
    return calvario(c, t * 0.3, "breu", { treva: 0.7, luzTreva: [540, 520, 640, 0.85] }) + cam(c, clarao(540, 520, 620, 0.5) + crucificado(540, 1000, 1.1, 0, { quieto: 1, cabeca: lerp(-5, 17, u), mad: "#1c1a33" }));
  }, { tr: "funde",  }),
  V15("38", "O véu do templo", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return santuario(c, t, 0, { frente: g(20, 1190, 1.5, candelabro15(t)) + g(1060, 1190, 1.5, candelabro15(t + 2)) }) + cam(c, clarao(20, 860, 300, 0.5) + clarao(1060, 860, 300, 0.5));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V15("38", "se rasgou em duas partes,", (t, d) => {
    const u = 0.02 + 0.5 * ease(t / d), c = [540, lerp(560, 640, t / d), 1.3], [a, b] = treme(t, 4);
    return `<g transform="translate(${n1(a)} ${n1(b)})">` + santuario(c, t, u) + "</g>";
  }, { musica: "gloria", som: [[0.05, "trovao"]] }),
  V15("38", "de alto a baixo.", (t, d) => santuario(chaves(t, [[0, 540, 700, 1.15], [d, 540, 790, 0.98]]), t, lerp(0.5, 1, sai(t / (d * 0.75)))), { som: [[0.3, "coro"]] }),
  V15("39", "O centurião, que estava bem em frente dele,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "noite", { luz: [560, 500, 800] }) + cam(c, crucificado(640, 970, 0.95, t, { cabeca: 16 }) + clarao(230, 960, 480, 0.6) + centuriao(230, 1235, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  V15("39", "vendo que Jesus tinha expirado", (t, d) => {
    const u = ease((t - 0.5) / 0.9);
    return calvario([620, 740, 1.4], t, "noite", { semCidade: 1, luz: [900, 380, 760] }) + clarao(820, 420, 700, 0.7) + centuriao(500, 1470, 3, t, { semElmo: u > 0.02, pose: [[0, "maos"], [0.4, "noPeito"]], cara: "triste", olhar: 0.7, cima: 0.7 }) + (u > 0.02 ? g(lerp(500, 330, u), lerp(860, 1190, u), 2.1, elmo15(), -14 * u) : "");
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V15("39", "com aquele grito, disse:", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return calvario(c, t, "noite", { luz: [640, 480, 900], semCidade: 1 }) + cam(c, crucificado(740, 960, 0.9, t, { cabeca: 16 }) + g(120, 1245, 1.5, elmo15()) + clarao(330, 1010, 460, 0.7) + centuriao(330, 1235, 2.25, t, { semElmo: 1, ajoelha: [[0.2, 0], [1, 1]], pose: "noPeito", cara: "triste", olhar: 0.7, cima: 0.8 }));
  }, { tr: "funde", som: [[0.7, "batida"]] }),
  V15("39", "“Verdadeiramente este homem", (t, d) => calvario([600, 720, 1.4], t, "tarde", { semCidade: 1, luz: [860, 360, 900] }) + clarao(800, 420, 800, 0.8) + centuriao(540, 1520, lerp(3.3, 3.5, ease(t / d)), t, { semElmo: 1, pose: "noPeito", cara: "sereno", lagrima: 1, fala: 1, olhar: 0.6, cima: 0.8 }), { tr: "luz", som: [[0.2, "coro"]] }),
  V15("39", "era Filho de Deus.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(700, 760, u), lerp(1.12, 1, u)];
    return calvario(c, t, "ouro", { luz: [540, 520, 1200] }) + cam(c, clarao(540, 500, 900, 1) + raios(540, 500, 1200, t, 30, 0.25 + 0.3 * u) + crucificado(540, 1000, 1.1, t, { cabeca: 16 }) + vulto(centuriao(270, 1190, 1.15, t, { semElmo: 1, ajoelha: 1, pose: "noPeito", cima: 0.8 }), "#4f3038"));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V15("40", "Estavam ali também algumas mulheres,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 560, 760] }) + cam(c, clarao(540, 940, 560, 0.5) + TRES(1220, 1.95, t));
  }, { musica: "sereno", tr: "funde", som: [[0.3, "vento"]] }),
  V15("40", "olhando de longe.", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 640, 900] }) + cam(c, tresCruzes(540, 985, 0.62, t) + vulto([0, 1, 2].map((i) => dama(i, [190, 380, 860][i], 1300, 1.35, t, { pose: "noPeito" })).join("") + dama(0, -90, 1290, 1.3, t) + dama(1, 1190, 1290, 1.3, t), "#3a2438"));
  }, { tr: "funde" }),
  V15("40", "Entre elas estavam Maria Madalena;", (t, d) => calvario([420, 740, 1.4], t, "tarde", { semCidade: 1, luz: [820, 460, 700] }) + dama(0, 540, 1500, lerp(3.2, 3.35, t / d), t, { cara: "triste", lagrima: 1, pose: "noPeito", olhar: 0.6, cima: 0.6 }) + letras("Maria Madalena", 540, 420, 100, t, 0.35, "#fff0d0"), { tr: "funde" }),
  V15("40", "Maria, mãe de Tiago Menor e de José;", (t, d) => calvario([560, 740, 1.4], t, "tarde", { semCidade: 1, luz: [820, 460, 700] }) + dama(1, 540, 1500, lerp(3.2, 3.35, t / d), t, { cara: "triste", pose: "ora", olhar: 0.6, cima: 0.6 }) + letras("Maria, mãe de Tiago", 540, 420, 84, t, 0.2, "#fff0d0")),
  V15("40", "e Salomé.", (t, d) => calvario([700, 740, 1.4], t, "tarde", { semCidade: 1, luz: [820, 460, 700] }) + dama(2, 540, 1500, lerp(3.2, 3.35, t / d), t, { cara: "triste", pose: "noPeito", olhar: 0.6, cima: 0.6 }) + letras("Salomé", 540, 420, 120, t, 0.1, "#fff0d0")),
  V15("41", "Elas seguiam Jesus quando ele estava na Galileia", (t, d) => {
    const x = 760 + t * 60, c = [540 + t * 40, 790, 1.03];
    return memoria(daGalileia(c, t) + cam(c, clarao(x, 840, 480, 0.6) + J(x, 1200, 2.15, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.4], [1.2, -0.5]] }) + [0, 1, 2].map((i) => dama(i, x - 270 - i * 225, 1215 + (i % 2) * 14, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.2 })).join("")));
  }, { tr: "luz", som: [[0.2, "passos"], [1, "passaros"]] }),
  V15("41", "e o ajudavam com o que era preciso.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return memoria(casaDentro(c, t) + cam(c, clarao(560, 820, 560, 0.5) + J(860, 1200, 2.3, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7 }) + dama(0, 430, 1200, 2.1, t, { cara: "feliz", pose: "oferece", olhar: 0.7, mao: g(-8, -14, 0.8, paes(3)) }) + dama(2, 160, 1215, 2, t, { cara: "feliz", pose: "jarro", olhar: 0.7, mao: g(-40, 30, 0.8, jarro("#a8643a", 1)) }) + dama(1, -90, 1215, 2, t, { cara: "feliz", pose: "maos", olhar: 0.6 })));
  }, { tr: "funde" }),
  V15("41", "Estavam ali também muitas outras,", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, t / d)], f = ["mulher", "idosa", "mulher2", "menina2"];
    return calvario(c, t, "tarde", { luz: [540, 520, 800] }) + cam(c, vezes(7, (i) => P(f[i % 4], -150 + i * 230, 1130, 1.5, t, { k: i * 2.1, cara: "triste", pose: "noPeito", cima: 0.4 })) + TRES(1235, 1.75, t) + P("mulher2", 20, 1235, 1.75, t, { k: 11, cara: "triste", pose: "ora", cima: 0.4 }) + P("idosa", 1060, 1235, 1.75, t, { k: 13, cara: "triste", pose: "ora", cima: 0.4 }));
  }, { tr: "funde" }),
  V15("41", "que tinham subido com ele a Jerusalém.", (t, d) => {
    const u = t * 46, c = [540, 780, lerp(1, 1.05, t / d)], q = COLINA.ouro, l = (i, x) => [x + u, 1210 - (x + u) * 0.14];
    return memoria(cam(c, ceu("ouro"), 0.08) + cam(c, clarao(900, 640, 760, 1), 0.25) + cam(c, nuvens15(t, "#fff", 0.9), 0.2) + cam(c, monte(1010, 50, 1.2, q[0]) + g(960, 960, 0.85, cidade15("#f0d49a", "#d9b378")), 0.5) + cam(c, `<path d="M-1200 1330 L2300 840 V2400 H-1200Z" fill="#a9b56a"/><path d="M-1200 1400 L2300 910 V1010 L-1200 1510Z" fill="#efd9a0"/>` + [[600, "J"], [410, 0], [250, 1], [90, 2], [-70, "mulher2"], [-230, "idosa"], [-390, "mulher"]].map(([x, n], i) => { const [a, b] = l(i, x); return n === "J" ? J(a, b + 60, 1.6, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) : typeof n === "number" ? dama(n, a, b + 60, 1.45, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) : P(n, a, b + 60, 1.45, t, { anda: "anda", cara: "feliz", olhar: 0.5, k: i }); }).join("")));
  }, { tr: "luz", som: [[0.3, "passos"]] }),
];
