// inclui: mc-9-2-10.js
const TITULO = "O maior é quem serve";
const vaidoso = (x, y, s, t, o = {}) => P("fariseu", x, y, s, t, { cara: "serio", ...o });
const ESCRIBA = { turbante: "#efe3c8", tunica: "#cdb6d6", manto: "#6d4a7f", faixa: "#4a3058", barba: 1 };
const escriba = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { cara: "serio", k: 7, ...o, roupa: { ...ESCRIBA, ...(o.roupa ?? {}) } });
const cadeira = (s = 1) => g(0, 0, s, `<path d="M-170 10 V-470 Q0 -580 170 -470 V10Z" fill="#cbbda4"/><path d="M-120 -170 V-440 Q0 -520 120 -440 V-170Z" fill="#b7a78c"/><path d="M-26 -440 h52 M-60 -400 h120" stroke="#a2927a" stroke-width="12" stroke-linecap="round"/><rect x="-210" y="-190" width="420" height="200" rx="16" fill="#d9ccb4"/><rect x="-210" y="-190" width="420" height="40" rx="16" fill="#e8ddc8"/>`);
const frenteCadeira = (s = 1) => g(0, 0, s, `<rect x="-228" y="-290" width="56" height="300" rx="20" fill="#d9ccb4"/><rect x="172" y="-290" width="56" height="300" rx="20" fill="#cbbda4"/>`);
const fardo = (s = 1, cor = "#a87f4a") => g(0, 0, s, `<path d="M-150 0 Q-176 -110 -120 -190 Q0 -236 120 -190 Q176 -110 150 0 Q0 26 -150 0Z" fill="${cor}"/><path d="M60 -206 Q176 -150 150 0 Q90 14 40 14 Q110 -90 60 -206Z" fill="#000" opacity=".1"/><path d="M-160 -96 Q0 -66 160 -96 M-10 -216 Q14 -90 -6 14" stroke="#5e3f22" stroke-width="15" fill="none"/><path d="M-10 -84 q-46 -44 -10 -52 q20 10 10 52 q46 -44 10 -52" stroke="#5e3f22" stroke-width="12" fill="none"/>`);
const almofada = (i) => `<rect x="-150" y="-62" width="300" height="66" rx="33" fill="${["#c9405a", "#3f7fb0", "#e0a63a", "#7a5aa0", "#4f9a6a"][i % 5]}"/><path d="M-120 -44 Q0 -58 120 -44" stroke="#fff" stroke-opacity=".4" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-150" cy="-29" r="14" fill="${OURO}"/><circle cx="150" cy="-29" r="14" fill="${OURO}"/>`;
const pilha = (t, n, bal) => vezes(n, (i) => g(S(t * 3 + i * 0.4) * bal * i * i * 0.5, -i * 60, 1, almofada(i), S(t * 3 + i * 0.4) * bal * i * 0.4));
const noTopo = (t, n, bal) => [S(t * 3 + n * 0.4) * bal * n * n * 0.5, -n * 60];
const penas = (t, ini, n = 20) => vezes(n, (i) => { const u = t - ini; return u <= 0 ? "" : `<path transform="translate(${n1(540 + (sem(i) - 0.5) * 1100 * sai(u * 1.4))} ${n1(1000 - 620 * sai(u * 1.6) * sem(i + 3) + 150 * u * u + S(u * 4 + i) * 16)}) rotate(${n1(S(u * 3 + i) * 60)})" d="M-26 0 Q0 -18 28 0 Q0 14 -26 0Z" fill="#fff"/>`; });
const banquete = (l, c = "") => `<rect x="${-l}" y="-20" width="${l * 2}" height="190" fill="#fbf3df"/>${vezes(9, (i) => `<path d="M${-l + (i * 2 * l) / 9} 170 q${l / 9} 34 ${(2 * l) / 9} 0" fill="#fbf3df"/>`)}<rect x="${-l}" y="-24" width="${l * 2}" height="34" rx="12" fill="#e2b45a"/>${c}`;
const comida = `${g(-330, -50, 1.3, pao())}${g(-150, -40, 1.2, peixe(1, "#e59a5a"))}${g(60, -50, 1.2, pao())}${[210, 246, 228].map((x, i) => `<circle cx="${x}" cy="${-42 - (i === 2 ? 28 : 0)}" r="21" fill="#7a3f8a"/>`).join("")}${g(380, -50, 1.3, pao())}`;
const franjas = (t, x, y, s, n = 16, l = 150) => g(x, y, s, vezes(n, (i) => `<path d="M${n1(-70 + i * (140 / (n - 1)))} -14 q${n1(-16 + S(t * 5 + i) * 6)} 20 ${n1(-50 - l * 0.4 + S(t * 4 + i) * 10)} ${n1(26 + (i % 3) * 8)}" stroke="${i % 4 ? "#fff6e0" : "#3f6fd0"}" stroke-width="7" fill="none" stroke-linecap="round"/>`));
const tira = (x, y, l, larg, t, k = 0) => l < 6 ? "" : `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(S(t * 3 + k) * 3)})"><path d="M${-larg / 2} 0 H${larg / 2} V${n1(l)} q${-larg / 4} 26 ${-larg / 2} 0 t${-larg / 2} 0Z" fill="#f8ecc9" stroke="#c9a062" stroke-width="6"/>${vezes(Math.floor(l / 46), (i) => `<path d="M${-larg / 2 + 18} ${34 + i * 46} H${larg / 2 - 18 - (i % 3) * 14}" stroke="#7d5a38" stroke-width="8" stroke-linecap="round"/>`)}</g>`;

const petalas = (t, n = 22) => vezes(n, (i) => { const x = sem(i + 8) * 1080 + S(t * 2 + i) * 44, y = (sem(i) * 1500 + t * (150 + sem(i + 4) * 160)) % 1400 - 60; return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="15" ry="9" fill="${["#ff9fb4", "#fff3da", "#ffd25c"][i % 3]}" transform="rotate(${n1(t * 90 + i * 40)} ${n1(x)} ${n1(y)})"/>`; });

const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus.", limpo: 1, som: [[0.6, "sombra"], [2.2, "risada"]], d: abertura("O maior é", "quem serve", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 780, 1]]), n = Math.min(4, 1 + Math.floor(t / 0.45)), [bx, by] = noTopo(t, n, 1.4);
    return mercado(c, t) + cam(c, g(760, 1250, 1, pilha(t, n, 1.4)) + vaidoso(760 + bx, 1252 + by, 1.25, t, { dir: -1, pose: n < 4 ? "abre" : "nega", cara: n < 4 ? "serio" : "surpresa", cima: n < 4 ? 0.7 : 0, tomba: S(t * 3) * 6 }) + P("jesus", 220, 1210, 1.95, t, { ajoelha: 1, pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.2, mao: g(-20, -8, 1.1, `<path d="M-40 -10 Q0 40 40 -10Z" fill="#c9663f"/><ellipse cy="-10" rx="40" ry="9" fill="#9fdcf5"/>`) }) + P("menina2", 470, 1235, 1.95, t, { dir: -1, pose: [[0, "maos"], [1.4, "alegria"]], cara: "riso", olhar: 0.6, cima: 0.3, k: 3 }));
  }) },
  V(1, "Mt 23,1", "Então Jesus falou às multidões", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.2], [d, 540, 790, 0.98]]), u = sai(t / 1);
    return templo(c, t) + cam(c, P("jesus", 540, 1130, 2.1, t, { pose: [[0, "maos"], [0.4, "prega"]], fala: 1, cara: "riso", olhar: S(t * 3) * 0.6 })) + [["mulher", 90, 1360, 1], ["homem2", 300, 1420, 1], ["idosa", 790, 1420, -1], ["homem", 1000, 1360, -1]].map(([n, x, y, e], i) => P(n, x - e * 260 * (1 - u), y, 2.15, t, { dir: e, anda: u < 0.96 ? "anda" : 0, cara: "surpresa", olhar: 0.7, cima: 0.5, k: i * 2 })).join("") + P("menino", lerp(1200, 560, sai((t - 0.3) / 0.8)), 1440, 2, t, { dir: -1, anda: t < 1.05 ? "corre" : 0, pose: t < 1.05 ? undefined : "alegria", cara: "riso", cima: 0.6 });
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  V(1, "Mt 23,1", "e aos seus discípulos,", (t, d) => {
    const c = chaves(t, [[0, 400, 780, 1.3], [d, 620, 780, 1.3]]), u = sai((t - 0.3) / 0.4);
    return templo(c, t) + cam(c, P("jesus", 270, 1180, 2.2, t, { dir: 1, pose: "maos", fala: 1, cara: "riso", olhar: [[0, -0.5], [0.4, 0.8]] }) + P("andre", 940, 1180, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + joao(760, 1200, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("pedro", lerp(1040, 560, u), 1235, 2.1, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "grita", cara: "riso", olhar: 0.8 }));
  }),
  V(2, "Mt 23,2", "dizendo: “Os escribas e os fariseus", (t, d) => {
    const x = 330 + t * 120, c = [x + 160, 790, 1.08];
    return sinagoga(c, t) + cam(c, vaidoso(x + 310, 1200, 2.15, t, { anda: "anda", pose: "peito", cima: 0.7, olhar: 0.3 }) + escriba(x + 40, 1210, 2.1, t, { anda: "anda", pose: "carrega", cima: 0.7, olhar: 0.3, mao: g(30, 10, 0.42, rolo(t, 1, 0.3), 90) }) + P("menino2", x - 230, 1225, 2.1, t, { anda: "anda", pose: "peito", cara: "serio", cima: 0.8, olhar: 0.3 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [1.2, "passos"]] }),
  V(2, "Mt 23,2", "se sentaram na cadeira de Moisés.", (t, d) => {
    const h = 0.6, y = t < h ? lerp(1230, 960, sai(t / h)) + salto(t, 0.1, 90, 0.5) : 960 + salto(t, h, 26, 0.3), c = chaves(t, [[0, 540, 780, 1.05], [d, 540, 760, 1.2]]), v = ease((t - 0.8) / 0.5);
    return sinagoga(c, t) + op(0.85 * v, clarao(850, 480, 460, 0.8) + moises(850, 640, 1.2, t, { pose: "ergue", cara: "serio", mao: g(-62, 0, 1, tabuas(0.8)) })) + cam(c, g(540, 1190, 1.35, cadeira()) + vaidoso(540, y, 1.65, t, { pose: [[0, "abre"], [h, "peito"]], cara: [[0, "surpresa"], [h + 0.2, "serio"]], cima: [[0, 0], [h, 0], [1.1, 0.6]], tomba: t < h ? -8 : 0 }) + g(540, 1190, 1.35, frenteCadeira()) + escriba(150, 1230, 2, t, { pose: "abre", olhar: 0.7, cara: "surpresa" }));
  }, { som: [[0.6, "batida"]] }),
  V(3, "Mt 23,3", "Observai, pois, e fazei tudo", (t, d) => templo([540, 760, 1.4], t) + clarao(540, 900, 700, 0.5) + P("jesus", 360, 1460, 3.1, t, { pose: [[0, "oferece"], [0.7, "apontaAlto"]], fala: 1, cara: "feliz", olhar: [[0, 0.6], [0.8, 0]] }) + g(780, 900 - 20 * S(t * 2), 1.15, tabuas(2 * pop(t, 0.1))) + g(780, 900, 1, clarao(0, 0, 300, 0.5)), { tr: "funde" }),
  V(3, "Mt 23,3", "o que eles vos disserem,", (t, d) => {
    const u = ease((t - 0.45) / 0.4), c = [540, 780, 1.12];
    return sinagoga(c, t) + cam(c, vaidoso(250, 1190, 2.3, t, { pose: "oferece", fala: 1, cara: "feliz", olhar: 0.7 }) + g(330, 1050, 0.62, rolo(t + 1, 1, 0.9, 5)) + P("mulher", 640, 1210, 2.1, t, { pose: [[0, "maos"], [0.4, "estende"]], cara: "riso", olhar: 0.7, mao: t > 0.35 && t < 0.95 ? g(10, -10, 1, pao()) : "" }) + P("menino", 900, 1230, 2.2, t, { dir: -1, pose: [[0, "peito"], [0.8, "oferece"], [1.1, "alegria"]], cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.7, cima: 0.4, mao: t > 0.95 ? g(10, -14, 1, pao()) : "", roupa: { tunica: "#a59a82", manto: "#a59a82", faixa: "#6b5f49" } }) + (u > 0 ? g(640, 700 - 60 * u, 0.7 * pop(t, 0.9), coracao(0, 0, 1, t)) : ""));
  }),
  V(3, "Mt 23,3", "mas não imiteis as suas ações,", (t, d) => {
    const h = d * 0.5, x = lerp(200, 480, sai(t / h));
    return mercado([540, 780, 1.15], t) + vaidoso(860 + t * 60, 1200, 2.2, t, { anda: "anda", pose: "peito", cima: 0.9, olhar: 0.4 }) + P("menino", x, 1330, 3, t, { anda: t < h ? "anda" : 0, pose: t < h ? "peito" : "cobre", cara: [[0, "serio"], [h, "surpresa"], [h + 0.4, "riso"]], cima: t < h ? 0.9 : 0.2, olhar: [[0, 0.3], [h, 0.3], [h + 0.3, -0.7]], roupa: { turbante: "#f1e8d2" } }) + P("jesus", lerp(-200, 170, sai((t - h + 0.3) / 0.4)), 1330, 2.6, t, { pose: "nega", cara: "riso", olhar: 0.8 });
  }, { tr: "desliza" }),
  V(3, "Mt 23,3", "porque dizem e não fazem.", (t, d) => {
    const h = d * 0.48, v = ease((t - h) / 0.35);
    return mercado([400, 770, 1.35], t) + vaidoso(620, 1430, 3, t, { dir: t < h ? -1 : 1, pose: [[0, "prega"], [h, "carrega"]], fala: t < h ? 1 : 0, cara: [[0, "feliz"], [h, "serio"]], olhar: [[0, 0.7], [h, 0.3]], cima: [[0, 0], [h + 0.3, 0.7]], mao: t > h ? g(40, 0, 1.1, pao()) : "" }) + (t < h ? balao(330, 420, 1.05 * pop(t, 0.08) * (1 - v), g(0, -30, 2, pao()), 0) : "") + P("leproso", 180, 1450, 2.5, t, { pose: [[0, "oferece"], [h + 0.3, "maos"]], cara: [[0, "feliz"], [h + 0.2, "triste"]], olhar: 0.8, cima: 0.3, roupa: { faixas: 0 } });
  }, { som: [[0.75, "sombra"]] }),
  V(4, "Mt 23,4", "Amarram fardos pesados e insuportáveis", (t, d) => {
    const p = S(t * 8), c = chaves(t, [[0, 540, 820, 1.2], [d, 540, 790, 1.04]]), q = 0.95 + 0.4 * ease(t / d);
    return mercado(c, t) + cam(c, g(540, 1200, [1.25 * q - p * 0.04, 1.3 * q + p * 0.04], fardo()) + `<path d="M${n1(540 - 200 * q)} ${n1(1200 - 120 * q)} Q240 ${n1(990 + p * 10)} 205 1000 M${n1(540 + 200 * q)} ${n1(1200 - 120 * q)} Q840 ${n1(990 + p * 10)} 880 1000" stroke="#5e3f22" stroke-width="16" fill="none" stroke-linecap="round"/>` + vaidoso(160 - p * 14, 1215, 2, t, { pose: "oferece", cara: "bravo", olhar: 0.7, tomba: -14 - p * 5 }) + escriba(920 + p * 14, 1215, 2, t, { dir: -1, pose: "oferece", cara: "bravo", olhar: 0.7, tomba: -14 - p * 5 }));
  }, { tr: "desliza", som: [[0.3, "batida"], [1.2, "batida"]] }),
  V(4, "Mt 23,4", "e os põem nos ombros dos outros,", (t, d) => {
    const c = [540, 780, 1.04], cai = (i) => cl((t - 0.2 - i * 0.6) / 0.25), n = [0, 1, 2].filter((i) => cai(i) >= 1).length, y = 1215 + salto(t, 0.45, -16, 0.2), alt = y - 218 * 2 + n * 26 - 110;
    return mercado(c, t) + cam(c, vaidoso(150, 1210, 2.05, t, { pose: "ergue", cara: "serio", olhar: 0.6, cima: 0.6 }) + escriba(930, 1210, 2.05, t, { dir: -1, pose: "ergue", cara: "serio", olhar: 0.6, cima: 0.6 }) + P("homem2", 540, y + n * 26, 2, t, { pose: "ergue", cara: [[0, "surpresa"], [0.5, "triste"]], ajoelha: Math.min(1, n * 0.4), tomba: S(t * 13) * n * 1.6, olhar: S(t * 3) * 0.5 }) + [0, 1, 2].map((i) => cai(i) > 0 ? g(540 + S(t * 6 + i) * n * 4, lerp(-200, alt - i * 185, cai(i) ** 2), [1.05 - i * 0.12, 0.95 - i * 0.06], fardo(1, ["#a87f4a", "#8f6f5a", "#b58a5f"][i]), S(t * 5 + i) * n * 1.5) : "").join(""));
  }, { som: [[0.4, "batida"], [1, "batida"], [1.6, "batida"]] }),
  V(4, "Mt 23,4", "mas eles mesmos não querem movê-los nem com um dedo.", (t, d) => {
    const h = d * 0.5, p = S(t * 10);
    return mercado([540, 780, 1.25], t) + vaidoso(230, 1390, 2.8, t, { pose: [[0, "peito"], [0.35, "estende"], [h, "carrega"]], cara: "serio", olhar: [[0, 0.8], [h, 0.8], [h + 0.3, -0.5]], cima: [[0, 0], [h, 0], [h + 0.4, 0.8]] }) + P("homem2", 710, 1330, 2.3, t, { dir: -1, ajoelha: 1, pose: "ergue", cara: "triste", olhar: 0.7, tomba: S(t * 9) * 3 }) + g(710, 850 + p * 5, 1.4, fardo(), p * 1.5) + P("menina", 950, 1380, 2, t, { dir: -1, pose: "ergue", cara: "bravo", olhar: 0.6, cima: 0.8, tomba: 8 + p * 5 });
  }),
  V(5, "Mt 23,5", "Tudo o que fazem é", (t, d) => {
    const h = d * 0.55, u = sai((t - h + 0.2) / 0.4);
    return templo([540, 770, 1.3], t) + vaidoso(440, 1400, 2.9, t, { pose: [[0, "parado"], [h, "ergue"]], cara: [[0, "dorme"], [0.35, "serio"], [h + 0.2, "reza"]], olhar: [[0, 0], [0.35, 0], [0.6, 0.9]], cima: [[0, -0.3], [h, 0.8]] }) + P("mulher", lerp(1300, 900, u), 1350, 2.3, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, cara: "surpresa", olhar: 0.7 }) + (t < h ? `<g opacity="${cl(1.2 - t * 1.2).toFixed(2)}">${letreiro("z z z", 700, 560, 110, t, 0, "#fff", 0.08)}</g>` : "");
  }, { tr: "funde" }),
  V(5, "Mt 23,5", "para serem vistos pelos homens.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.18], [d, 540, 790, 1.02]]);
    return templo(c, t) + multiplica("#5a5a90", 0.45) + feixe(540, -200, 540, 1240, 80, 300, 0.9) + clarao(540, 760, 520, 0.6) + cam(c, vaidoso(540, 1170, 2.3, t, { pose: [[0, "ergue"], [0.7, "abre"], [1.4, "ergue"]], cara: "feliz", cima: 0.5, olhar: [[0, -0.7], [0.7, 0.7], [1.5, 0]] })) + [["idoso", 90, 1420, 1], ["mulher2", 330, 1500, 1], ["homem", 760, 1500, -1], ["idosa", 1000, 1420, -1]].map(([n, x, y, e], i) => P(n, x, y + salto(t % 0.8, i * 0.12, 26, 0.4), 2.2, t, { dir: e, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.7, k: i * 2 })).join("");
  }),
  V(6, "Mt 23,5", "Por isso usam largas tiras de pergaminho", (t, d) => {
    const u = ease((t - 0.3) / 1.2), c = [540, 780, lerp(1.2, 1.05, t / d)];
    return casaDentro(c, t) + cam(c, vaidoso(540, 1210, 2.5, t, { pose: "abre", cara: [[0, "feliz"], [1.4, "serio"]], olhar: [[0, 0.7], [0.8, -0.7], [1.6, 0]], cima: [[0, 0], [1.4, 0.7]] }) + tira(178, 790, 400 * u, lerp(40, 150, u), t) + tira(902, 790, 400 * u, lerp(40, 150, u), t, 2) + P("menino", 780, 1250, 1.7, t, { dir: -1, pose: "procura", cara: "surpresa", olhar: 0.8, cima: 0.7 }));
  }, { tr: "desliza" }),
  V(6, "Mt 23,5", "e longas franjas na roupa.", (t, d) => {
    const h = d * 0.5, x = t < h ? lerp(300, 640, t / h) : 640 - 30 * S(cl((t - h) * 5) * PI);
    return mercado([540, 780, 1.12], t) + `<path d="M${n1(x - 60)} 1060 Q${n1(x - 200)} 1140 ${n1(t < h ? x - 420 : 250)} 1225 L${n1(t < h ? x - 400 : 270)} 1262 Q${n1(x - 100)} 1230 ${n1(x + 30)} 1190Z" fill="#46588a"/>` + franjas(t, t < h ? x - 380 : 290, 1245, 1.15, 14) + vaidoso(x, 1220, 2.5, t, { anda: t < h ? "anda" : 0, pose: t < h ? "peito" : "abre", cara: t < h ? "serio" : "surpresa", cima: t < h ? 0.8 : 0.2, tomba: t < h ? 0 : -16, olhar: [[0, 0.4], [h, 0.4], [h + 0.25, -0.8]] }) + g(t < h ? 190 - 50 + t * 20 : 250, 1262, 2, ovelha(t));
  }, { som: [[0.7, "estouro"]] }),
  V(7, "Mt 23,6", "Gostam dos primeiros lugares nos banquetes", (t, d) => {
    const u = sai((t - 0.15) / 0.75), c = chaves(t, [[0, 540, 780, 1], [d, 540, 780, 1.12]]);
    return palacio(c, t) + cam(c, g(540, 1130, 1.1, trono) + P("idoso", lerp(420, 200, u), 1170, 2, t, { pose: [[0, "peito"], [0.6, "abre"]], cara: [[0, "feliz"], [0.6, "surpresa"]], olhar: 0.7, tomba: -14 * S(cl((t - 0.4) * 2) * PI) }) + vaidoso(lerp(-200, 540, u), 1110, 2.05, t, { anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : "maos", cara: "feliz", olhar: 0.3, cima: t > 1.2 ? 0.6 : 0 }) + P("mulher2", 890, 1170, 2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }) + g(540, 1130, 1, banquete(700, comida)));
  }, { tr: "sobe", som: [[0.2, "passos"], [0.9, "batida"]] }),
  V(7, "Mt 23,6", "e das primeiras cadeiras nas sinagogas,", (t, d) => {
    const u = sai(t / 0.6), e = S(t * 11) * 16 * cl((t - 0.6) * 4) * cl((d - 0.7 - t) * 2), c = [540, 780, 1.1];
    return sinagoga(c, t) + cam(c, g(540, 1190, 1.35, cadeira()) + vaidoso(lerp(-100, 405, u) + e, 985, 1.6, t, { anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : "peito", cara: [[0, "surpresa"], [0.6, "bravo"], [d - 0.7, "serio"]], olhar: [[0, 0.6], [0.7, 0.9], [d - 0.6, 0]], tomba: 6 }) + escriba(lerp(1180, 675, u) + e, 985, 1.6, t, { dir: -1, anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : "peito", cara: [[0, "surpresa"], [0.6, "bravo"], [d - 0.7, "serio"]], olhar: [[0, 0.6], [0.7, 0.9], [d - 0.6, 0]], tomba: 6 }) + g(540, 1190, 1.35, frenteCadeira())) + P("menina2", 150, 1370, 2.4, t, { pose: "cobre", cara: "riso", olhar: 0.7, cima: 0.4, k: 4 });
  }, { som: [[0.6, "batida"]] }),
  V(8, "Mt 23,7", "de ser cumprimentados nas praças", (t, d) => {
    const x = lerp(280, 700, t / d), c = [540, 790, 1.1];
    return mercado(c, t) + cam(c, P("homem", 160, 1215, 2, t, { pose: "peito", cara: "serio", olhar: 0.7, tomba: 24 * S(cl(t * 1.3) * PI) }) + P("mulher", 940, 1215, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, tomba: 24 * S(cl((t - 0.7) * 1.3) * PI) }) + vaidoso(x, 1235, 2.3, t, { anda: "anda", pose: "acena", cara: "feliz", cima: 0.7, olhar: S(t * 4) * 0.7 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  V(8, "Mt 23,7", "e de ser chamados de ‘rabi’ pelos homens.", (t, d) => mercado([540, 740, 1.5], t) + P("homem", 120, 1470, 2.5, t, { pose: "grita", fala: 1, cara: "riso", olhar: 0.8, cima: 0.3 }) + P("idosa", 980, 1470, 2.5, t, { dir: -1, pose: "grita", fala: 1, cara: "riso", olhar: 0.8, cima: 0.3 }) + vaidoso(540, 1500 - 30 * sai(t / 1.2), 3.5, t, { pose: "peito", cara: [[0, "surpresa"], [0.6, "reza"]], cima: 0.5, tomba: S(t * 4) * 7 }) + [[260, 420, 0.5], [800, 360, 0.95], [420, 280, 1.4]].map(([x, y, q], i) => letreiro("mestre", x, y + S(t * 4 + i) * 12, [96, 116, 84][i], t, q, i === 1 ? OURO : "#fff", 0.03)).join("")),
  V(9, "Mt 23,8", "Mas vós não aceiteis que vos chamem de ‘rabi’,", (t, d) => {
    const h = d * 0.55, v = ease((t - h) / 0.35);
    return colinas([540, 780, 1.12], t) + g(730, 1215, 1, pedra(1.05)) + P("tiago", 980, 1240, 2, t, { dir: -1, pose: [[0, "abre"], [h, "cobre"]], cara: "riso", olhar: 0.7, cima: 0.5 }) + P("pedro", lerp(730, 690, v), lerp(1100, 1250, v), 2.05, t, { dir: -1, pose: [[0, "abre"], [h, "cobre"]], cara: [[0, "serio"], [h, "surpresa"], [h + 0.4, "riso"]], cima: [[0, 0.9], [h, 0.9], [h + 0.3, -0.3]], olhar: [[0, 0], [h, 0.6]] }) + P("jesus", 270, 1240, 2.4, t, { pose: [[0, "maos"], [0.5, "nega"], [h + 0.6, "estende"]], fala: 1, cara: "riso", olhar: 0.8, cima: 0.2 });
  }, { tr: "luz" }),
  V(9, "Mt 23,8", "porque um só é o vosso Mestre,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.35], [d, 540, 800, 1.1]]), ch = (de, x, y, n, q, e) => { const u = sai((t - q) / 0.5); return P(n, lerp(de, x, u), y, 1.9, t, { dir: e, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "maos", cara: "riso", olhar: 0.6, cima: 0.5, k: x }); };
    return colinas(c, t, "ouro") + cam(c, clarao(540, 880, 700, 0.8) + raios(540, 860, 820, t, 22, 0.35) + g(540, 1200, 1.1, pedra(1)) + P("jesus", 540, 1150, 2.25, t, { ajoelha: 0.4, pose: [[0, "maos"], [0.7, "abre"]], fala: 1, cara: "riso", olhar: S(t * 2.4) * 0.6, cima: -0.2 }) + ch(-200, 190, 1240, "menina", 0, 1) + ch(1300, 900, 1240, "menino2", 0.15, -1) + ch(-300, 340, 1290, "menino", 0.35, 1) + ch(1400, 750, 1290, "menina2", 0.45, -1));
  }, { som: [[0.2, "risada"]] }),
  V(9, "Mt 23,8", "e todos vós sois irmãos.", (t, d) => {
    const ps = ["homem", "menina2", "mulher2", "fariseu", "menino", "idosa", "homem2", "mulher"].map((q, i) => { const a = t * 0.9 + (i / 8) * 2 * PI; return [S(a), q, 540 + C(a) * 400, 1130 + S(a) * 110, i]; }).sort((a, b) => a[0] - b[0]);
    return colinas([540, 800, 1], t) + clarao(540, 900, 600, 0.5) + ps.map(([z, q, x, y, i]) => P(q, x, y - Math.abs(S(t * 7 + i)) * 24, (1.55 + z * 0.3) * (TIPOS[q].crianca ? 1.15 : 1), t, { pose: "abre", cara: "riso", olhar: C(t + i) * 0.4, k: i * 2 })).join("") + petalas(t);
  }, { som: [[0.1, "risada"]] }),
  V(10, "Mt 23,9", "E, na terra, não chameis a ninguém de vosso pai,", (t, d) => {
    const c = [540, 780, 1.06];
    return palacio(c, t) + cam(c, g(700, 1140, 1.25, trono) + P("homem", 700, 1080, 1.85, t, { dir: -1, pose: [[0, "peito"], [0.6, "aponta"]], cara: "serio", olhar: 0.3, cima: 0.6, roupa: { tunica: "#a83a4a", manto: "#e0b04a", pele: 0, cabelo: "#3b2412" } }) + P("menino2", 170, 1230, 2, t, { pose: [[0, "peito"], [0.9, "abre"]], cara: [[0, "surpresa"], [0.9, "serio"]], olhar: [[0, 0.7], [0.9, 0.7], [1.3, 0]], tomba: t < 0.9 ? 14 : 0 }) + P("menina", 390, 1250, 2, t, { pose: [[0, "maos"], [1.1, "abre"]], cara: "surpresa", olhar: [[0, 0.7], [1, 0.7], [1.4, -0.8]], cima: 0.4 }));
  }, { tr: "desliza" }),
  V(10, "Mt 23,9", "porque um só é o vosso Pai,", (t, d) => {
    const u = ease((t - 0.2) / 0.5);
    return colinas([540, 770, 1.2], t, "ouro") + clarao(760, 200, 1000, 0.8) + raios(760, 180, 1200, t, 24, 0.5) + P("homem2", 440, 1400, 2.8, t, { pose: [[0, "oferece"], [0.3, "ergue"]], cara: "riso", cima: 0.8, olhar: 0.3, roupa: { barba: 1 } }) + P("menino2", 440 + 10 * S(t * 3), lerp(1330, 690, u) - 10 * S(t * 5), 1.9, t, { voa: 1, pose: "alegria", cara: "riso", cima: 0.9 });
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  V(10, "Mt 23,9", "aquele que está nos céus.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 420, u), 1.05];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 40, 1400, 1) + raios(540, 40, 1600, t, 32, 0.8), 0.7) + cam(c, nuvem(-160, 330, 2.1, 0.95, "#fff4d8") + nuvem(740, 300, 2.1, 0.95, "#fff4d8") + nuvem(60, 560, 1.3, 0.85) + nuvem(720, 590, 1.3, 0.85), 0.9) + bando(300 + t * 240, 640, t, 5, "#fff") + cam(c, monte(1150, 20, 1, "#a9b862") + P("homem2", 440, 1190, 1.7, t, { pose: "apontaAlto", cara: "riso", cima: 0.9, roupa: { barba: 1 } }) + P("menino2", 640, 1200, 1.8, t, { pose: "alegria", cara: "riso", cima: 0.9 }));
  }, { som: [[0.1, "coro"]] }),
  V(11, "Mt 23,10", "Nem vos façais chamar mestres,", (t, d) => {
    const h = d * 0.6, q = cl((t - h) / 0.3), e = S(t * 9) * 10 * (1 - q);
    return mercado([540, 780, 1.15], t) + g(540, 1240, 0.9, pedra(0.9)) + joao(lerp(470, 260, q) + e, lerp(1140, 1260, q * q), 2.2, t, { pose: [[0, "apontaAlto"], [h, "abre"]], cara: [[0, "bravo"], [h, "surpresa"], [h + 0.35, "riso"]], olhar: [[0, 0.8], [h + 0.3, 0.8]], tomba: -20 * S(q * PI) }) + P("tiago", lerp(610, 830, q) + e, lerp(1140, 1260, q * q), 2.2, t, { dir: -1, pose: [[0, "peito"], [h, "abre"]], cara: [[0, "bravo"], [h, "surpresa"], [h + 0.35, "riso"]], olhar: 0.8, tomba: -20 * S(q * PI) });
  }, { tr: "desliza", som: [[1, "batida"]] }),
  V(11, "Mt 23,10", "porque um só é o vosso Mestre, o Cristo.", (t, d) => {
    const u = ease(t / d);
    return cam([540, 740, 1.2], ceu("ouro"), 0.1) + clarao(540, 640, 1200, 1) + raios(540, 640, 1300, t, 30, 0.7) + P("jesus", 540, lerp(1330, 1530, u), lerp(2.8, 3.8, u), t, { pose: [[0, "oferece"], [1, "abre"]], cara: "riso", fala: [[0, 1], [d * 0.8, 0]], olhar: [[0, -0.6], [d * 0.6, 0.4], [d, 0]] }) + bando(120 + t * 300, 320, t, 4, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(12, "Mt 23,11", "O maior dentre vós", (t, d) => {
    const v = pop(t, 0.35, 0.5);
    return colinas([540, 780, 1.1], t) + P("menina", 130, 1240, 2, t, { pose: "ergue", cara: "surpresa", olhar: 0.8, cima: 0.9 }) + P("idosa", 320, 1235, 1.8, t, { pose: "procura", cara: "surpresa", olhar: 0.7, cima: 0.9 }) + P("tiago", 950, 1240, 1.9, t, { dir: -1, pose: "ergue", cara: "surpresa", olhar: 0.7, cima: 0.8 }) + P("homem2", 640, 1250, lerp(1.9, 3.6, v), t, { pose: [[0, "parado"], [0.5, "acena"]], cara: "riso", olhar: -0.4, cima: -0.4, roupa: { barba: 1 } });
  }, { tr: "desliza", som: [[0.4, "estouro"]] }),
  V(12, "Mt 23,11", "será o vosso servo.", (t, d) => colinas([540, 790, 1.2], t, "ouro") + clarao(560, 960, 620, 0.6) + P("homem2", 340, 1360, 3, t, { ajoelha: [[0, 0], [0.4, 1]], pose: [[0, "maos"], [0.4, "despeja"]], cara: "riso", olhar: 0.7, cima: -0.3, roupa: { barba: 1 }, mao: g(-10, -6, 0.85, `<path d="M-46 -34 Q-70 30 -20 56 H36 Q70 20 34 -34Z" fill="#c9663f"/>`, t > 0.55 ? 104 : 20) }) + (t > 0.65 ? vezes(7, (i) => { const u = (t * 2.2 + i / 7) % 1; return `<circle cx="${n1(745 + S(i * 3) * 8)}" cy="${n1(905 + 215 * u)}" r="11" fill="#8fd4f5"/>`; }) : "") + P("menina", 860, 1330, 2.5, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, cima: 0.4 }) + g(745, 1180, 1.3, `<path d="M-60 -10 Q0 50 60 -10Z" fill="#a8643a"/><ellipse cy="-10" rx="60" ry="13" fill="#9fdcf5"/>`), { som: [[0.6, "agua"]] }),
  V(13, "Mt 23,12", "Pois quem se exaltar", (t, d) => {
    const n = Math.min(9, 2 + Math.floor((t / d) * 9)), [bx, by] = noTopo(t, n, 0.45), topo = 1200 + by, c = [540, lerp(820, 640, ease(t / d)), 1.02];
    return mercado(c, t) + cam(c, g(540, 1200, 1, pilha(t, n, 0.45)) + vaidoso(540 + bx, topo + 2, 1.6, t, { pose: "abre", cara: "feliz", cima: 0.9, olhar: S(t * 5) * 0.4, tomba: S(t * 6) * 5 }) + P("menina2", 160, 1230, 2, t, { pose: "apontaAlto", cara: "surpresa", olhar: 0.6, cima: 0.9 }) + P("idoso", 930, 1220, 1.9, t, { dir: -1, pose: "grita", cara: "surpresa", olhar: 0.6, cima: 0.9 }));
  }, { tr: "desliza", som: [[0.2, "estouro"], [0.6, "estouro"]] }),
  V(13, "Mt 23,12", "será humilhado,", (t, d) => {
    const q = cl(t / 0.45), a = q * q, caiu = t > 0.42;
    return sacode(t, caiu ? 14 * Math.exp(-(t - 0.42) * 6) : 0, mercado([540, 790, 1.08], t) + vezes(8, (i) => g(540 + (i - 3.5) * 118 * a + (i % 2) * 20, lerp(1180 - i * 60, 1200 - (i % 3) * 52, a), 1.05, almofada(i), (i % 2 ? 1 : -1) * 28 * a)) + vaidoso(lerp(620, 540, a), lerp(660, 1130, a), 2.1, t, { pose: [[0, "abre"], [0.7, "cobre"]], cara: [[0, "surpresa"], [0.9, "triste"]], ajoelha: a, tomba: 40 * S(q * PI) + 4, cima: -0.2 }) + (caiu ? g(560, 1236, 1.15, almofada(2), 6) : "") + penas(t, 0.4));
  }, { som: [[0.4, "batida"]] }),
  V(13, "Mt 23,12", "e quem se humilhar", (t, d) => {
    const p = S(t * 9);
    return mercado([540, 780, 1.2], t, "") + multiplica("#8a86b8", 0.2) + P("idoso", 760, 1330, 2.5, t, { dir: -1, pose: "peito", cara: [[0, "surpresa"], [0.6, "riso"]], olhar: 0.6, cima: -0.8 }) + P("mulher2", 400, 1330, 2.4, t, { ajoelha: [[0, 0], [0.45, 1]], pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.7, tomba: 16 + p * 2 }) + g(690, 1330, 1.2, `<path d="M-60 0 H70" stroke="#7d4f2a" stroke-width="20" stroke-linecap="round"/><path d="M-20 -4 Q${n1(-60 - p * 20)} -60 ${n1(-110 - p * 14)} -70 M20 -4 Q${n1(-10 - p * 16)} -70 ${n1(-80 - p * 14)} -100" stroke="#a5682f" stroke-width="9" fill="none" stroke-linecap="round"/>`);
  }, { tr: "funde" }),
  V(13, "Mt 23,12", "será exaltado.”", (t, d) => {
    const u = ease(t / (d * 0.75)), y = lerp(1220, 1110, u);
    return cam([540, 740, 1.1], ceu("ouro"), 0.1) + clarao(540, 520, 1200, 1) + raios(540, 520, 1300, t, 30, 0.75) + nuvem(-120, 1010, 1.9, 0.95, "#fff4d8") + nuvem(760, 1030, 1.9, 0.95, "#fff4d8") + `<path d="M-60 1330 Q540 ${n1(lerp(1290, 960, u))} 1140 1330 V2000 H-60Z" fill="#a9b862"/>` + P("mulher2", 400, y + 40, 2.3, t, { pose: [[0, "maos"], [0.5, "peito"]], cara: [[0, "surpresa"], [0.5, "riso"]], olhar: 0.6, cima: 0.4 }) + P("jesus", 720, y + 40, 2.5, t, { dir: -1, pose: [[0, "oferece"], [0.4, "estende"]], cara: "riso", olhar: 0.7 }) + faiscas(400, 640, t, 0.4, 24, 420);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 14, ...fecho((t, d) => { const x = t * 70, c = [540 + x, 790, 1.05]; return colinas(c, t, "ouro") + cam(c, clarao(540 + x, 800, 600, 0.6) + P("jesus", 540 + x, 1200, 2.2, t, { anda: "anda", pose: "ergue", cara: "riso", olhar: 0.3 }) + P("homem2", 230 + x, 1220, 2.05, t, { anda: "anda", pose: "ergue", cara: "riso", olhar: 0.5 }) + vaidoso(850 + x, 1220, 2.05, t, { anda: "anda", pose: "ergue", cara: "riso", olhar: -0.4 }) + g(540 + x, 590 + S(t * 12) * 5, [2.3, 0.95], fardo())); }) },
];
