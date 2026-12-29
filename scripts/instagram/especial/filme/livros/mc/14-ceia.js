// inclui: 14-pecas.js
const ruaDoCantaro = (c, t, n = "dia") => rua(c, t, n);
const comCantaro = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { pose: "procura", cara: "feliz", ...o, roupa: { tunica: "#c98a5a", manto: "#4f7a8a", barba: 1, pele: 3, faixa: "#6b3a22" } }) + g(x + (o.dir === -1 ? -4 : 4) * s, y - 266 * s - (o.anda ? Math.abs(S(t * 8.5 + (o.k ?? 1))) * 9 * s : 0), 0.86 * s, `<g transform="translate(0 -30)">${cantaro()}</g>`, S(t * 4) * 2);
const dupla = (x, y, s, t, o = {}, v = 210) => ap("pedro", x, y, s, t, { cara: "feliz", olhar: 0.6, ...o }) + ap("joao", x + v, y + 10, s, t, { cara: "riso", olhar: 0.6, ...o });
const sobrado = (t, x, y, s, luz = 1, o = {}) => g(x, y, s, `<rect x="-250" y="-620" width="500" height="630" fill="#e8cfa6"/><rect x="120" y="-620" width="130" height="630" fill="#000" opacity=".07"/><rect x="-266" y="-640" width="532" height="32" rx="9" fill="#a57b52"/><rect x="-256" y="-316" width="512" height="18" fill="#c9a874"/>${[-150, 0, 150].map((q) => `<path d="M${q - 44} -390 V-500 Q${q} -556 ${q + 44} -500 V-390Z" fill="${luz > 0.4 ? "#ffd98a" : "#3a3f66"}"/><path d="M${q - 44} -390 V-500 Q${q} -556 ${q + 44} -500 V-390Z" fill="none" stroke="#8a5a34" stroke-width="12"/>`).join("")}<path d="M-190 6 V-150 Q-130 -220 -70 -150 V6Z" fill="${o.aberta ? "#ffe2a0" : "#7d4f2a"}"/><path d="M-190 6 V-150 Q-130 -220 -70 -150 V6" fill="none" stroke="#8a5a34" stroke-width="14"/>${vezes(7, (i) => `<rect x="${20 + i * 38}" y="${-44 - i * 42}" width="${270 - i * 38}" height="44" fill="${i % 2 ? "#cfae7a" : "#d9ba88"}"/>`)}`) + (luz > 0.4 ? clarao(x, y - 450 * s, 420 * s * luz, 0.8) : "");
const pontoLuz = (t, x, y, r = 520, o = 0.95) => clarao(x, y, r, o) + raios(x, y, r * 1.15, t, 26, 0.45);
// de perto: Jesus com o pão ou o cálice nas mãos, a sala some na luz
const perto = (t, o = {}) => cenaculo([540, 700, 1.35], t, { semLampada: 1, luz: 0.7 }) + multiplica("#7a5a5a", o.treva ?? 0.35);
const ceiaDeLado = (t, c, js, gente) => cenaculo(c, t) + cam(c, gente + js + toalha(1090, servida(t, 1090)));
const contempla = (n, i) => ({ cara: i % 3 ? "feliz" : "surpresa", pose: ["ora", "peito", "maos"][i % 3], olhar: 0.8, cima: 0.2 });
const tristes = (n, i) => ({ cara: "triste", pose: ["maos", "peito", "queixo"][i % 3], olhar: 0.6 });

const planos = [
  V(1, 12, "No primeiro dia dos pães sem fermento,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 560, 0.5) + g(980, 1160, 1.35, `<path d="M-150 0 V-150 Q-140 -300 0 -300 Q140 -300 150 -150 V0Z" fill="#b5764a"/><path d="M-80 0 V-90 Q0 -180 80 -90 V0Z" fill="#3a1f18"/>${g(0, 0, 0.9, chama(t))}${g(36, 0, 0.6, chama(t + 1))}`) + P("mulher2", 640, 1200, 2.1, t, { pose: "leva", cara: "riso", olhar: [[0, 0.7], [1, -0.5]], mao: g(10, -26, 0.62, azimo()) }) + P("menino", 130, 1210, 2.2, t, { pose: [[0, "maos"], [0.8, "alegria"]], cara: "riso", olhar: 0.7, cima: 0.3 }) + P("idoso", 350, 1200, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + g(330, 1210, 1, mesa(330, vezes(5, (i) => g(-230 + i * 115, -34, 1 * pop(t, 0.1 + i * 0.15, 0.35), chato())))));
  }, { tr: "luz", musica: "caminho", som: [[0.3, "passaros"]] }),
  V(1, 12, "quando se imolava o cordeiro pascal,", (t, d) => {
    const u = t / d, c = [540, lerp(790, 760, u), lerp(1.08, 1, u)];
    return templo(c, t) + clarao(540, 640, 800, 0.7) + cam(c, P("homem", lerp(180, 300, u), 1200, 1.9, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6, cima: 0.2 }) + g(lerp(180, 300, u) + 10, 1010, 0.85, ovelha(t * 0.4, 1)) + P("menino", lerp(400, 530, u), 1225, 1.9, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.6], [1, -0.7]] }) + P("idoso", lerp(800, 860, u), 1195, 1.8, t, { anda: "anda", pose: "ora", cara: "reza", k: 4 })) + feixe(540, -100, 540, 1100, 90, 300, 0.35);
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V(2, 12, "os discípulos lhe perguntaram:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return jerusalem(c, t, "dia") + cam(c, J(700, 1210, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + ap("tome", -70, 1190, 1.75, t, { pose: "maos", olhar: 0.7 }) + ap("andre", 110, 1200, 1.85, t, { anda: t < 0.7 ? "anda" : 0, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("joao", 400, 1225, 1.95, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.2 }) + ap("pedro", 255, 1235, 2, t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: 1, cara: "feliz", olhar: 0.7 }) + ap("tadeu", 1010, 1200, 1.8, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V(2, 12, "“Onde queres que vamos preparar", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jerusalem([540, 740, 1.2], t, "dia", { semArvore: 1 }) + cam(c, ap("pedro", 300, 1370, 2.7, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, 0.7], [0.9, -0.2], [1.4, 0.7]] }) + ap("joao", 800, 1370, 2.65, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: [[0, 0.5], [0.9, -0.4]], cima: 0.3 }));
  }),
  V(2, 12, "o que é preciso para comeres a ceia da Páscoa?”", (t, d) => {
    const n = pop(t, 0.1, 0.4), itens = [[-180, 60, () => chato(1.2)], [-50, 58, () => prato(0.9)], [80, 60, () => copo(1.3)], [190, 60, () => vela(t, 1, 1)]];
    return jerusalem([540, 740, 1.2], t, "dia", { semArvore: 1 }) + ap("joao", 540, 1490, 2.5, t, { pose: "maos", cara: "riso", olhar: [[0, -0.4], [1, 0.4]], cima: 0.9 }) + g(540, 520, 1.12 * n, `<circle cx="-120" cy="244" r="26" fill="#fff"/><circle cx="-82" cy="292" r="15" fill="#fff"/><rect x="-300" y="-200" width="600" height="400" rx="120" fill="#fff"/><rect x="-250" y="70" width="500" height="34" rx="12" fill="#a56d3f"/><path d="M-210 104 V168 M210 104 V168" stroke="#6b4426" stroke-width="20" stroke-linecap="round"/>${itens.map(([x, y, f], i) => g(x, y - 40 * (1 - pop(t, 0.5 + i * 0.28, 0.35)), pop(t, 0.5 + i * 0.28, 0.35), f())).join("")}`);
  }),
  V(3, 13, "Ele enviou dois dos seus discípulos e lhes disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return jerusalem(c, t, "dia") + cam(c, clarao(540, 860, 520, 0.6) + ap("pedro", 210, 1235, 2.15, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.1 }) + ap("joao", 870, 1235, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.1 }) + J(540, 1220, 2.3, t, { pose: [[0, "peito"], [0.7, "acolhe"]], fala: [[0, 0], [1, 1]], cara: "riso", olhar: [[0, -0.7], [1.2, 0.7]] }));
  }, { tr: "luz" }),
  V(4, 13, "“Ide à cidade.", (t, d) => {
    const c = chaves(t, [[0, 500, 800, 1.1], [d, 540, 720, 1.16]]);
    return jerusalem(c, t, "dia", { semArvore: 1 }) + cam(c, J(250, 1290, 2.4, t, { pose: [[0, "maos"], [0.2, "aponta"]], fala: 1, cara: "riso", olhar: 0.7, cima: 0.3 }) + dupla(700, 1290, 1.8, t, { cima: 0.4, pose: "parado" }, 240));
  }, { som: [[0.4, "passaros"]] }),
  V(5, 13, "Um homem levando um cântaro de água", (t, d) => {
    const x = lerp(860, 520, t / d), c = [540, 780, 1.04];
    return ruaDoCantaro(c, t) + cam(c, g(960, 1190, 1.1, `<ellipse rx="130" ry="34" fill="#8a7f78"/><path d="M-130 0 V-90 H130 V0Z" fill="#b5a89c"/><ellipse cy="-90" rx="130" ry="34" fill="#c9bdb0"/><ellipse cy="-88" rx="98" ry="22" fill="#3f8fc0"/>`) + comCantaro(x, 1225, 2, t, { dir: -1, anda: "anda", cara: "riso", olhar: 0.5 }) + P("menina", 210, 1240, 2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + g(60, 1240, 1.1, ovelha(t)) + (t > 0.6 ? vezes(4, (i) => { const u = (t * 1.1 + i / 4) % 1; return `<ellipse cx="${n1(x + 90 + i * 16)}" cy="${n1(650 + 420 * u * u)}" rx="6" ry="11" fill="#a9def5" opacity="${(1 - u).toFixed(2)}"/>`; }) : ""));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "agua"]] }),
  V(5, 13, "virá ao vosso encontro;", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.08);
    return ruaDoCantaro(c, t) + cam(c, dupla(lerp(-60, 110, u), 1220, 1.95, t, { anda: u < 0.95 ? "anda" : 0, cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.7, cima: 0.2 }, 260) + comCantaro(lerp(1200, 820, u), 1220, 1.95, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
  V(5, 13, "ide atrás dele.", (t, d) => {
    const x = 640 + t * 150, c = [540, 780, 1.05];
    return ruaDoCantaro([540 + t * 60, 780, 1.05], t) + cam(c, comCantaro(x + 200, 1215, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + ap("pedro", x - 150, 1225, 1.9, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.3 }) + ap("joao", x - 370, 1230, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.3 }) + P("menino", x - 560, 1255, 1.8, t, { anda: "anda", pose: "procura", cara: "riso", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"]] }),
  V(6, 14, "Onde ele entrar, dizei ao dono da casa:", (t, d) => {
    const c = zum(t, d, 1, 1.08, 560, 780), u = ease((t - 0.9) / 0.6);
    return ruaDoCantaro([540, 780, 1], t) + cam(c, sobrado(t, 640, 1130, 1.25, 0, { aberta: 1 }) + clarao(480, 990, 300 * u, 0.7) + (u > 0.05 ? dono(lerp(480, 590, u), 1215, 2, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "maos", cara: "riso", olhar: 0.7 }) : "") + comCantaro(lerp(820, 880, ease(t)), 1225, 1.85, t, { dir: -1, cara: "feliz", olhar: 0.6 }) + ap("joao", 60, 1240, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + ap("pedro", 255, 1250, 2.05, t, { pose: [[0, "maos"], [1, "peito"]], cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.6, "porta"]] }),
  V(6, 14, "‘O Mestre pergunta:", (t, d) => ruaDoCantaro([540, 740, 1.3], t) + ap("joao", 830, 1390, 2.6, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.2 }) + ap("pedro", 420, 1440, 3, t, { pose: [[0, "peito"], [0.6, "oferece"]], fala: 1, cara: "riso", olhar: 0.6 })),
  V(6, 14, "Onde é a sala em que poderei comer a ceia da Páscoa", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 1.15], [d, 560, 620, 1.3]]), u = cl((t - 0.6) / 0.8);
    return rua(c, t, "tarde", 0) + cam(c, sobrado(t, 560, 1130, 1.25, u) + dono(230, 1215, 1.7, t, { pose: [[0, "maos"], [0.8, "alto"]], cara: "riso", olhar: 0.7, cima: 0.8 }));
  }, { tr: "funde" }),
  V(6, 14, "com os meus discípulos?’", (t, d) => {
    const c = zum(t, d, 1.12, 1.02);
    return jerusalem([540, 740, 1.1], t, "ouro", { semArvore: 1 }) + cam(c, clarao(540, 820, 620, 0.8) + [["andre", 60, 1190], ["tome", 250, 1175], ["tiago", 820, 1175], ["mateus", 1010, 1190], ["filipe", -130, 1200], ["simao", 1210, 1200]].map(([n, x, y], i) => ap(n, x, y, 1.75, t, { dir: x < 540 ? 1 : -1, cara: i % 2 ? "riso" : "feliz", olhar: 0.7, pose: "maos" })).join("") + J(540, 1230, 2.4, t, { pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: S(t * 2.4) * 0.7 }));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  V(7, 15, "Ele vos mostrará uma sala grande no andar de cima,", (t, d) => {
    const u = cl(t / d), k = (q) => { const v = cl(u * 1.05 - q); return [lerp(330, 830, v), lerp(1190, 760, v)]; }, c = chaves(t, [[0, 480, 860, 1.1], [d, 640, 720, 1.14]]);
    return casaDentro([540, 740, 1.05], t) + cam(c, `<path d="M330 1230 L960 700 H2300 V2400 H330Z" fill="#c99a62"/>${vezes(11, (i) => `<rect x="${270 + i * 62}" y="${1200 - i * 49}" width="1900" height="50" fill="${i % 2 ? "#c08f58" : "#d4aa72"}"/>`)}` + clarao(980, 560, 620, 0.9) + [[0, (x, y) => dono(x, y, 1.75, t, { anda: "anda", pose: "lampada", cara: "riso", olhar: [[0, 0.5], [1.2, -0.7]], mao: g(0, -14, 0.8, lamparina(t)) })], [0.36, (x, y) => ap("pedro", x, y, 1.7, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.4 })], [0.68, (x, y) => ap("joao", x, y, 1.65, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.4 })]].reverse().map(([q, f]) => { const v = u * 0.42 + 0.5 - q * 0.75; return f(lerp(300, 1000, v), lerp(1205, 652, v)); }).join(""));
  }, { tr: "sobe", som: [[0.1, "passos"], [0.9, "passos"], [1.7, "passos"]] }),
  V(7, 15, "mobiliada e pronta.", (t, d) => {
    const c = chaves(t, [[0, 400, 760, 1.12], [d, 660, 760, 1.05]]);
    return cenaculo(c, t, { janela: "tarde", semLampada: 1 }) + cam(c, [[-60, 0], [240, 1], [840, 2], [1140, 3], [540, 4]].map(([x, i]) => g(x, 430, 0.8, pendente(t, i)) + clarao(x, 420, 240 * pop(t, 0.15 + i * 0.2, 0.4), 0.8)).join("") + toalha(1060, vezes(7, (i) => g(-180 + i * 240, 1056, 1, copo(0.9)))) + vezes(8, (i) => `<ellipse cx="${-240 + i * 220}" cy="1275" rx="92" ry="34" fill="${["#b5454a", "#3f7f8a", "#d9a94a"][i % 3]}"/><ellipse cx="${-240 + i * 220}" cy="1262" rx="80" ry="24" fill="#fff" opacity=".14"/>`));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V(7, 15, "Preparai ali o que é preciso para nós.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return jerusalem([540, 740, 1.15], t, "dia", { semArvore: 1 }) + cam(c, clarao(560, 820, 620, 0.7) + J(700, 1310, 2.55, t, { dir: -1, pose: [[0, "maos"], [0.4, "oferece"], [1.6, "peito"]], fala: 1, cara: "riso", olhar: 0.7 }) + ap("joao", 60, 1290, 2.2, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.2 }) + ap("pedro", 290, 1310, 2.35, t, { pose: "peito", cara: [[0, "feliz"], [1.2, "riso"]], olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  V(8, 16, "Os discípulos partiram,", (t, d) => {
    const x = 330 + t * 140, c = [540, 780, 1.02];
    return jerusalem([lerp(500, 580, t / d), 780, 1.02], t, "dia") + cam(c, dupla(x, 1225, 1.95, t, { anda: "anda" }, 230) + g(x + 480, 1240 - Math.abs(S(t * 7)) * 18, 0.9, ovelha(t * 2)) + J(-40, 1200, 1.9, t, { pose: "acena", cara: "riso", olhar: 0.7 })) + bando(200 + t * 160, 330, t, 5, "#fff");
  }, { som: [[0.1, "passos"], [0.7, "passos"], [0.9, "passaros"]] }),
  V(8, 16, "chegaram à cidade,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 860), y = lerp(1290, 1200, t / d);
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(760, 200, 0.8), 0.2) + cam(c, vezes(8, (i) => g(-420 + i * 280, 800, 0.9, casa(220, 280 + (i % 3) * 60, TONS.dia[i % 4]))) + g(540, 640, 1.3, temploLonge(1, 0)), 0.6) + cam(c, `<rect x="-900" y="680" width="2900" height="480" fill="#d9b98a"/>${vezes(24, (i) => `<rect x="${-880 + i * 122}" y="636" width="64" height="60" fill="#d9b98a"/>`)}${vezes(26, (i) => `<rect x="${-860 + (i % 13) * 230 + (i > 12 ? 110 : 0)}" y="${i > 12 ? 980 : 800}" width="120" height="50" rx="8" fill="#000" opacity=".05"/>`)}<path d="M330 1160 V860 Q540 660 750 860 V1160Z" fill="#fbe9bd"/><path d="M330 1160 V860 Q540 660 750 860 V1160" fill="none" stroke="#b08a58" stroke-width="28"/>${g(560, 1150, 0.62, casa(260, 300, "#e8cfa6"))}<path d="M-900 1150 H2100 V2400 H-900Z" fill="#e3c08a"/><path d="M380 1150 H700 L900 2300 H180Z" fill="#f0d9a4"/>` + ap("pedro", 430, y, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.3, cima: 0.6 }) + ap("joao", 650, y + 10, 1.8, t, { anda: "anda", cara: "riso", olhar: -0.3, cima: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  V(8, 16, "encontraram tudo como ele lhes tinha dito", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return ruaDoCantaro([540, 760, 1.15], t) + cam(c, comCantaro(870, 1245, 2, t, { dir: -1, anda: t < 1 ? "anda" : 0, cara: "riso", olhar: 0.6 }) + ap("pedro", 210, 1290, 2.35, t, { pose: [[0, "maos"], [0.5, "leva"]], cara: [[0, "surpresa"], [1.4, "riso"]], olhar: [[0, 0.8], [1.3, 0.2]], cima: 0.4 }) + ap("joao", 490, 1290, 2.25, t, { pose: [[0, "maos"], [0.8, "cobre"], [1.6, "peito"]], cara: [[0, "surpresa"], [1.5, "riso"]], olhar: [[0, 0.8], [1.4, -0.7]], cima: 0.4 }));
  }, { som: [[0.3, "passos"], [1.6, "risada"]] }),
  V(8, 16, "e prepararam a Páscoa.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return cenaculo(c, t, { janela: "tarde" }) + cam(c, ap("pedro", 270, 1190, 1.95, t, { pose: "oferece", cara: "riso", olhar: 0.5, cima: -0.3 }) + ap("joao", 830, 1190, 1.9, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.5, cima: -0.3 }) + toalha(1050, [[-120, () => chato()], [60, () => jarro("#5f9fb0", 0.9), -44], [220, () => copo()], [360, () => chato(1.1)], [540, () => prato(1, vezes(5, (i) => `<path d="M${-44 + i * 20} -4 q-8 -26 4 -40 q12 16 4 40Z" fill="${i % 2 ? "#5f9f4f" : "#7fb85f"}"/>`))], [720, () => chato(1.1)], [860, () => copo()], [1010, () => vela(t, 1, 1)], [1160, () => chato()]].map(([x, f, y], i) => g(x, 1046 + (y ?? 0) - 60 * (1 - pop(t, 0.1 + i * 0.15, 0.3)), pop(t, 0.1 + i * 0.15, 0.3), f())).join("")));
  }, { tr: "funde", som: [[0.4, "batida"], [1.2, "batida"]] }),
  V(9, 17, "Ao cair da tarde,", (t, d) => {
    const u = t / d, y = lerp(520, 800, u);
    const c = [540, 760, 1.04];
    return cam(c, ceu("tarde"), 0.08) + op(ease(u) * 0.8, cam(c, ceu("madrugada"), 0.08) + estrelas(t, 40, 600)) + clarao(300, y, 620, 0.95) + `<circle cx="300" cy="${n1(y)}" r="96" fill="#ffe9ae"/>` + jerusalemRecorte(c, t, u) + bando(300 + 260 * u, 400, t, 6, "#5a3b4a");
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(9, 17, "Jesus chegou com os doze.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = sai(t / 1.2), l = [["simao", 1180, 1130], ["menor", 1050, 1120], ["tadeu", 920, 1125], ["filipe", -100, 1130], ["bartolomeu", 30, 1120], ["tome", 160, 1125], ["judas", 1190, 1220], ["mateus", 1010, 1210], ["tiago", 850, 1215], ["andre", -90, 1220], ["pedro", 90, 1210], ["joao", 260, 1215]];
    return cenaculo(c, t, { alto: 330 }) + cam(c, clarao(540, 800, 620, 0.7) + l.map(([n, x, y], i) => ap(n, lerp(x + (x < 540 ? -180 : 180), x, u), y, y > 1160 ? 1.75 : 1.6, t, { dir: x < 540 ? 1 : -1, anda: u < 0.96 ? "anda" : 0, cara: n === "judas" ? "serio" : i % 2 ? "riso" : "feliz", olhar: n === "judas" ? -0.4 : 0.6, pose: u < 0.96 ? undefined : "maos" })).join("") + J(540, lerp(1160, 1225, u), lerp(2, 2.25, u), t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "acolhe", cara: "riso", olhar: 0 }));
  }, { tr: "luz", som: [[0.1, "passos"], [0.6, "passos"]] }),
  V(10, 18, "Enquanto estavam à mesa, comendo,", (t, d) => ceia(t, zum(t, d, 1, 1.16, 540, 830), { pose: [[0, "maos"], [1.8, "peito"]], cara: [[0, "feliz"], [1.7, "serio"]], fala: [[0, 0], [2.1, 1]] }, (n, i) => ({ pose: i % 3 === 0 ? "boca" : "maos", mao: i % 3 === 0 ? g(0, -4, 0.3, azimo()) : "", cara: n === "judas" ? "serio" : i % 2 ? "riso" : "feliz", olhar: n === "judas" ? -0.4 : 0.6 })), { tr: "funde" }),
  V(10, 18, "Jesus disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return ceiaDeLado(t, c, halo(420, 1220, 2.4, 0.7) + J(420, 1220, 2.4, t, { pose: [[0, "maos"], [0.3, "peito"]], fala: [[0, 0], [0.4, 1]], cara: "serio", olhar: 0.5 }), ap("tiago", 1060, 1190, 1.9, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("andre", 900, 1180, 1.85, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("pedro", 740, 1210, 2.05, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("mateus", 130, 1200, 1.95, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("tadeu", -70, 1190, 1.85, t, { pose: "maos", cara: "feliz", olhar: 0.7 }));
  }),
  V(11, 18, "“Em verdade vos digo: um de vós,", (t, d) => cenaculo([540, 720, 1.35], t) + clarao(540, 780, 820, 0.7) + J(540, 1480, lerp(3.3, 3.5, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.3, 0]], cara: "triste", olhar: [[0, 0], [0.9, -0.7], [1.6, 0.7]] }), { musica: "noite" }),
  V(11, 18, "que come comigo,", (t, d) => mesaDeCima(t, 0) + maozona(lerp(-40, 330, sai(t / 0.8)), 820, 24, 1.1, TM, PM) + maozona(lerp(1200, 800, sai((t - 0.4) / 0.8)), 940, 170, 1.1, "#6f6c56", PELE[1], { polegarBaixo: 1 }), { som: [[0.6, "sombra"]] }),
  V(11, 18, "vai me entregar.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 850);
    return ceia(t, c, { pose: "peito", cara: "triste", olhar: 0, cima: -0.4 }, (n, i) => ({ cara: n === "judas" ? "triste" : [[0, "feliz"], [0.15 + (i % 5) * 0.12, "surpresa"]], olhar: n === "judas" ? -0.6 : i % 2 ? 0.8 : -0.4, cima: n === "judas" ? -0.7 : 0, pose: ["cobre", "peito", "maos"][i % 3] === "cobre" ? "peito" : ["cobre", "peito", "maos"][i % 3] })) + multiplica("#5a4a78", 0.4 * ease((t - 0.2) / 0.8));
  }, { som: [[0.3, "sombra"], [0.7, "vento"]] }),
  V(12, 19, "Eles começaram a ficar tristes,", (t, d) => {
    const x = t / d, c = [lerp(420, 660, ease(x)), 790, 1.04], l = ["andre", "joao", "tiago", "mateus", "tome", "bartolomeu"];
    return cenaculo(c, t) + multiplica("#5a4a78", 0.3) + cam(c, l.map((n, i) => ap(n, -130 + i * 270, 1300 + (i % 2) * 30, 2.35, t, { cara: [[0, "surpresa"], [0.2 + i * 0.22, "triste"]], pose: ["queixo", "maos", "peito"][i % 3], olhar: [[0, 0.6], [0.6 + i * 0.2, i % 2 ? -0.5 : 0.5]], cima: [[0, 0], [0.6 + i * 0.2, -0.4]], inclina: 6 })).join(""));
  }),
  V(12, 19, "e cada um lhe perguntava:", (t, d) => {
    const c = zum(t, d, 1.08, 1.02);
    return cenaculo([540, 740, 1.2], t) + cam(c, clarao(540, 860, 520, 0.7) + [["menor", 1090, 1210], ["filipe", -30, 1210], ["tadeu", 900, 1230], ["simao", 170, 1230]].map(([n, x, y], i) => ap(n, x, y, 1.95, t, { dir: x < 540 ? 1 : -1, tomba: 7 * S(cl((t - i * 0.35) / 0.8) * PI), pose: [[0, "maos"], [i * 0.35 + 0.1, "peito"]], fala: [[0, 0], [i * 0.35 + 0.1, 1], [i * 0.35 + 0.9, 0]], cara: "triste", olhar: 0.7 })).join("") + J(540, 1240, 2.2, t, { pose: "maos", cara: "triste", olhar: [[0, -0.7], [0.6, 0.7], [1.2, -0.7]] }));
  }),
  V(12, 19, "“Por acaso sou eu?”", (t, d) => cenaculo([540, 720, 1.4], t) + multiplica("#5a4a78", 0.2) + clarao(400, 800, 700, 0.6) + ap("pedro", 540, 1480, 3.35, t, { pose: [[0, "maos"], [0.2, "peito"]], fala: 1, cara: "triste", olhar: -0.7, cima: 0.2 })),
  V(13, 20, "Jesus lhes respondeu: “É um dos doze,", (t, d) => ceia(t, zum(t, d, 1.16, 1.04, 540, 850), { pose: [[0, "maos"], [0.9, "acolhe"]], fala: [[0, 0], [1, 1]], cara: "triste", olhar: [[0, -0.6], [1.5, 0.6]] }, tristes), { tr: "funde" }),
  V(13, 20, "que põe comigo a mão no prato.", (t, d) => { const u = ease((t - 0.2) / 0.9); return mesaDeCima(t, 1) + maozona(lerp(120, 330, u), lerp(800, 850, u), 20, 1.1, TM, PM) + maozona(lerp(960, 760, ease((t - 0.7) / 0.9)), lerp(960, 900, ease((t - 0.7) / 0.9)), 172, 1.1, "#6f6c56", PELE[1], { polegarBaixo: 1 }); }, { som: [[1.2, "sombra"]] }),
  V(14, 21, "O Filho do Homem vai partir,", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.06, u)];
    return cam(c, ceu("madrugada"), 0.08) + clarao(620, 640, 760, 0.95) + cam(c, monte(1000, 40, 1, "#6a5a8a"), 0.35) + cam(c, `<path d="M-900 1080 Q300 1040 620 860 Q900 1040 2100 1080 V2400 H-900Z" fill="#5a4a72"/><path d="M604 868 Q700 960 520 1040 Q300 1130 420 1290 Q500 1500 440 2400 H1000 Q900 1500 700 1300 Q560 1140 680 1060 Q780 960 636 868Z" fill="#f0d59a" opacity=".85"/>` + g(620, 880, 0.8, cruz(1, "#4a3450", "#3a2842"))) + cam(c, clarao(390, 1040, 320, 0.8) + J(lerp(340, 420, u), lerp(1260, 1190, u), lerp(1.8, 1.5, u), t, { anda: "anda", cara: "serio", olhar: 0.3, cima: 0.3 }));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  V(14, 21, "conforme está escrito a seu respeito.", (t, d) => ret("#5a3b34") + clarao(540, 760, 1100, 1) + raios(540, 760, 1200, t, 26, 0.4) + g(540, 780, lerp(2, 2.15, t / d), rolo(t * 0.8, 1, lerp(0.25, 1, sai(t / 0.8)), 6)) + poeira(t, 26), { tr: "luz", som: [[0.3, "coro"]] }),
  V(15, 21, "Mas ai daquele por quem", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cenaculo(c, t, { semLampada: 1, luz: 0.2 }) + multiplica("#3a3560", 0.5) + cam(c, clarao(250, 880, 560, 0.85) + J(240, 1240, 2.35, t, { pose: [[0, "maos"], [0.6, "estende"]], fala: 1, cara: "triste", olhar: 0.7 }) + ap("judas", 860, 1240, 2.2, t, { dir: 1, pose: "abraca", cara: "triste", olhar: -0.5, cima: -0.7, inclina: 5 }));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V(15, 21, "o Filho do Homem será entregue!", (t, d) => cenaculo([700, 720, 1.4], t, { semLampada: 1, luz: 0.2 }) + multiplica("#3a3560", 0.55) + clarao(-60, 700, 640, 0.6) + ap("judas", 560, 1480, lerp(3.3, 3.5, ease(t / d)), t, { pose: "peito", cara: "triste", olhar: [[0, -0.8], [1, -0.8], [1.5, 0.3]], cima: [[0, 0.1], [1.4, -0.9]], inclina: 5 }) + vezes(1, () => ""), {}),
  V(16, 21, "Melhor seria para esse homem não ter nascido.”", (t, d) => cenaculo([540, 720, 1.45], t) + multiplica("#4a3a68", 0.3) + clarao(540, 760, 900, 0.75) + J(540, 1500, lerp(3.55, 3.75, ease(t / d)), t, { pose: "peito", cara: "triste", lagrima: 1, olhar: [[0, 0.5], [1.4, 0]], cima: [[0, 0], [1.6, -0.6]] }), { som: [[0.5, "vento"]] }),
  V(17, 22, "Enquanto comiam, Jesus tomou o pão,", (t, d) => ceia(t, zum(t, d, 1.02, 1.2, 540, 850), { pose: [[0, "maos"], [0.9, "mostra"]], cara: "feliz", cima: -0.3 }, (n, i) => ({ ...tristes(n, i), cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.8 }), { sobre: g(540, lerp(1020, 915, ease((t - 0.9) / 0.6)), 0.8, t < 0.7 ? chato(1.2) : azimo(1)) + clarao(540, 920, 200 * ease((t - 1) / 0.8), 0.7) }), { tr: "luz", musica: "gloria" }),
  V("17a", 22, "abençoou-o,", (t, d) => perto(t) + feixe(540, -200, 540, 1300, 120, 520, 0.7) + clarao(540, 600, 900, 0.7) + J(540, 1440, 3.1, t, { pose: "mostra", cara: "feliz", cima: 0.9 }) + pontoLuz(t, 540, 1050, 270, 0.7) + g(540, 1048, 1.45, azimo()), { tr: "luz", som: [[0.2, "coro"]] }),
  V("17b", 22, "partiu-o,", (t, d) => { const u = ease((t - 0.35) / 0.6); return perto(t) + clarao(540, 700, 900, 0.7) + J(540, 1440, 3.1, t, { pose: [[0, "parte0"], [0.35, "parte1"]], cara: "feliz", cima: -0.5 }) + pontoLuz(t, 540, 1060, 230 + 60 * u, 0.8) + g(540 - 14 - 190 * u, 1055, 1.4, meio(-1), -10 * u) + g(540 + 14 + 190 * u, 1055, 1.4, meio(1), 10 * u); }, { som: [[0.4, "coro"]] }),
  V("17c", 22, "deu-o a eles e disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), u = ease((t - 0.2) / 0.8);
    return ceiaDeLado(t, c, clarao(600, 960, 260, 0.6) + J(330, 1220, 2.35, t, { pose: [[0, "maos"], [0.2, "oferece"]], fala: [[0, 0], [1.1, 1]], cara: "feliz", olhar: 0.7 }) + g(lerp(580, 660, u), lerp(930, 940, u), 0.85, meio(1)), ap("andre", 1240, 1180, 1.8, t, { dir: -1, ...contempla("", 1) }) + ap("tiago", 1070, 1190, 1.85, t, { dir: -1, ...contempla("", 0) }) + ap("pedro", 770, 1210, 2.05, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.2 }) + ap("joao", 930, 1230, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("mateus", 90, 1190, 1.8, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("bartolomeu", -90, 1190, 1.8, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  V("17d", 22, "“Tomai, isto é o meu corpo.”", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.12, 540, 820);
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#3a2c4a", 0.5) + cam(c, clarao(540, 560, 1000 * (0.7 + 0.3 * u), 1) + raios(540, 560, 1400 * u, t, 34, 0.6) + doze(t, (n, i) => ({ cara: i % 4 === 1 ? "reza" : "feliz", pose: i % 2 ? "ora" : "peito", olhar: 0.8, cima: 0.6 })) + pontoLuz(t, 540, 470, 270, 1) + J(540, 1200, 2.15, t, { pose: "eleva", cara: "feliz", fala: [[0, 1], [d - 0.3, 0]], olhar: 0 }) + toalha(1050, servida(t, 1050)) + g(540, 478, 1.2, azimo()));
  }, { silencio: 1.1, tr: "luz", som: [[0, "coro"]] }),
  V(18, 23, "Depois tomou o cálice,", (t, d) => ceia(t, zum(t, d, 1.05, 1.2, 540, 850), { pose: [[0, "maos"], [0.5, "calice"]], cara: "feliz", cima: -0.3 }, contempla, { sobre: g(540, lerp(1016, 965, ease((t - 0.5) / 0.6)), 1.05, calice()) + clarao(540, 940, 240 * ease((t - 0.6) / 0.8), 0.5) }), { tr: "funde" }),
  V(18, 23, "deu graças", (t, d) => perto(t) + feixe(540, -200, 540, 1300, 120, 520, 0.75) + clarao(540, 600, 900, 0.7) + J(540, 1440, 3.1, t, { pose: "calice", cara: [[0, "feliz"], [0.6, "reza"]], cima: 0.9 }) + pontoLuz(t, 540, 1050, 230, 0.6) + g(540, 1110, 1.6, calice()), { tr: "luz", som: [[0.2, "coro"]] }),
  V("18b", 23, "e o deu a eles,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.2) / 0.8);
    return ceiaDeLado(t, c, clarao(600, 960, 260, 0.6) + J(330, 1220, 2.35, t, { pose: [[0, "maos"], [0.2, "oferece"]], cara: "feliz", olhar: 0.7 }) + g(lerp(570, 650, u), 960, 0.95, calice()), ap("filipe", 1240, 1180, 1.8, t, { dir: -1, ...contempla("", 1) }) + ap("andre", 1070, 1190, 1.85, t, { dir: -1, ...contempla("", 0) }) + ap("joao", 780, 1210, 2.05, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.2 }) + ap("tiago", 940, 1230, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("tome", 90, 1190, 1.8, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("menor", -90, 1190, 1.8, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  V("18b", 23, "e todos beberam dele.", (t, d) => {
    const l = ["andre", "tiago", "pedro", "joao", "mateus", "tome"], q = cl(t / d) * 3.2 - 0.1, c = [540, 790, 1.04], x = (i) => 100 + i * 220, k = Math.floor(q), v = ease((q - k - 0.55) / 0.45), px = lerp(x(k + 0.1), x(k + 1.1), v) + 60;
    return cenaculo(c, t) + cam(c, l.map((n, i) => ap(n, x(i) + 40, 1215 + (i % 2) * 16, 1.95, t, { cara: Math.abs(i - k) < 1 ? "reza" : "feliz", pose: Math.abs(i - k) < 1 ? "calice" : "ora", olhar: i < k ? 0.6 : -0.6 })).join("") + pontoLuz(t, px + 10, 930, 190, 0.8) + g(px, 962 - 40 * S(v * PI), 0.95, calice()) + toalha(1090, servida(t, 1090)));
  }, {}),
  V(19, 24, "E Jesus lhes disse:", (t, d) => ceia(t, zum(t, d, 1.08, 1.2, 540, 840), { pose: "calice", fala: [[0, 0], [0.4, 1]], cara: "feliz", olhar: [[0, -0.5], [0.8, 0.5]] }, contempla, { sobre: g(540, 965, 1.05, calice()) + clarao(540, 940, 230, 0.5) }), { tr: "funde" }),
  V("19b", 24, "“Este é o meu sangue da nova aliança,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.12, 540, 820);
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#3a2c4a", 0.5) + cam(c, clarao(540, 560, 1000 * (0.7 + 0.3 * u), 1) + raios(540, 560, 1400 * u, t, 34, 0.6) + doze(t, (n, i) => ({ cara: i % 4 === 2 ? "reza" : "feliz", pose: i % 2 ? "peito" : "ora", olhar: 0.8, cima: 0.6 })) + pontoLuz(t, 540, 440, 270, 1) + J(540, 1200, 2.15, t, { pose: "eleva", cara: "feliz", fala: 1, olhar: 0 }) + toalha(1050, servida(t, 1050)) + g(540, 520, 1.35, calice()));
  }, { silencio: 1.1, tr: "luz", som: [[0, "coro"]] }),
  V("19c", 24, "que será derramado por muitos.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.1, 1, 540, 800), xs = [-330, -180, -40, 90, 230, 850, 990, 1120, 1260, 1410];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 700, 1100, 1) + raios(540, 700, 1500 * u, t, 30, 0.5), 0.4) + cam(c, `<path d="M-900 1130 Q300 1100 540 930 Q780 1100 2100 1130 V2400 H-900Z" fill="#5a4a72"/>` + g(540, 960, 1.5, cruz(1, "#5a3b3a", "#4a2c30")) + clarao(540, 720, 420, 0.6) + multidao(t, xs, 1230, 1.6, ["mulher2", "homem", "menina2", "idoso", "menino", "menina", "homem2", "idosa", "menino2", "mulher"], (i) => ({ dir: xs[i] < 540 ? 1 : -1, ajoelha: i % 3 === 0 ? 1 : 0, pose: i % 2 ? "ora" : "peito", cara: i % 3 ? "feliz" : "reza", olhar: 0.6, cima: 0.7 })) + clarao(540, 1130, 300, 0.7) + g(540, 1240, 1.7, calice()));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V(20, 25, "Em verdade vos digo: não beberei mais", (t, d) => { const c = zum(t, d, 1.06, 1.14, 540, 830), u = ease((t - 1.1) / 0.7); return ceia(t, c, { pose: [[0, "calice"], [1.1, "maos"], [1.6, "peito"]], fala: 1, cara: "feliz", olhar: [[0, 0.5], [1.2, -0.5]] }, contempla, { sobre: g(lerp(540, 470, u), lerp(965, 1012, u), 1.05, calice()) }); }, { tr: "funde" }),
  V(20, 25, "do fruto da videira", (t, d) => {
    const c = [lerp(480, 600, t / d), 700, 1.05];
    return cam(c, ceu("ouro"), 0.08) + clarao(760, 380, 720, 0.9) + cam(c, monte(980, 50, 1, "#c9b06a"), 0.4) + cam(c, `<path d="M-900 1100 H2100 V2400 H-900Z" fill="#8fae5f"/><path d="M-500 1200 V300 M250 1200 V300 M1000 1200 V300 M1700 1200 V300" stroke="#8a5a34" stroke-width="28"/><path d="M-900 330 Q540 280 2000 330" stroke="#7d5230" stroke-width="26" fill="none"/>${vezes(26, (i) => g(-760 + i * 104, 330 + sem(i) * 50, 1.1 + sem(i + 3) * 0.4, `<path d="M0 0 Q-60 -30 -50 -80 Q-20 -70 0 -100 Q20 -70 50 -80 Q60 -30 0 0Z" fill="${i % 2 ? "#5f9f4f" : "#7fb85f"}"/>`, 150 + sem(i + 1) * 60 + S(t * 1.4 + i) * 5))}` + [[-330, 560, 1.5], [90, 600, 1.9], [420, 560, 1.5], [760, 610, 2.05], [1180, 560, 1.6], [1450, 600, 1.7]].map(([x, y, s], i) => g(x, y, s, uvas(t + i))).join(""));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  V(20, 25, "até aquele dia em que o beberei de novo", (t, d) => { const u = t / d, c = [540, lerp(820, 740, u), 1.03]; return cam(c, ceu("madrugada"), 0.08) + op(ease(u * 1.2), cam(c, ceu("ouro"), 0.08)) + clarao(540, lerp(980, 700, u), 1000, 1) + raios(540, lerp(980, 700, u), 1300, t, 28, 0.5 * u) + `<circle cx="540" cy="${n1(lerp(980, 700, u))}" r="120" fill="#fff3cf"/>` + cam(c, nuvens(t, 1000, 9, "#ffd9b0"), 0.7) + cam(c, J(540, 1200, 1.9, t, { anda: "anda", cara: "feliz", olhar: 0, cima: 0.4 }) + nuvens(t, 1210)); }, { tr: "luz", som: [[0.6, "coro"]] }),
  V(20, 25, "no Reino de Deus.”", (t, d) => {
    const c = zum(t, d, 1, 1.08), xs = [-300, -120, 60, 240, 840, 1020, 1200, 1380], l = ["idosa", "homem2", "mulher2", "pedro", "evangelista", "menina2", "idoso", "menino"];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 560, 1300, 1) + raios(540, 560, 1700, t, 34, 0.7), 0.4) + cam(c, nuvens(t, 980, 9, "#ffeab8"), 0.7) + cam(c, xs.map((x, i) => P(l[i], x, 1160, 1.75, t, { dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.7, pose: i % 2 ? "ora" : "maos", k: i * 1.7, roupa: { tunica: "#ffffff", manto: "#fff1c2", faixa: "#f0d58a", aureola: 0 } })).join("") + J(540, 1200, 2.3, t, { pose: "acolhe", cara: "riso", roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } }) + toalha(1080, vezes(9, (i) => g(-300 + i * 210, 1076, 1, i % 2 ? calice(0.75) : chato(1.1)))) + nuvens(t, 1300)) + faiscas(540, 640, t, 0.1, 30, 700);
  }, { tr: "luz", som: [[0, "coro"]] }),
  V(21, 26, "Depois de cantarem o hino,", (t, d) => ceia(t, zum(t, d, 1.08, 1, 540, 830), { pose: "maos", fala: 1, cara: "feliz", cima: 0.6 }, (n, i) => ({ fala: n === "judas" ? 0 : 1, cara: i % 3 ? "feliz" : "reza", pose: ["ora", "maos", "peito"][i % 3], cima: 0.6, olhar: 0.3 }), { sem: ["judas"], sobre: vezes(8, (i) => { const u = (t * 0.35 + i / 8) % 1; return nota(60 + sem(i) * 960 + S(t * 2 + i) * 30, 700 - 380 * u, 1.1, S(u * PI)); }) }), { tr: "funde", som: [[0.2, "coro"]] }),
  V(21, 26, "saíram para o monte das Oliveiras.", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 770, 1], x = lerp(560, 760, u);
    return getsemani(c, t, { semArvore: 1 }) + cam(c, clarao(x, 960, 420, 0.5) + ["menor", "tadeu", "simao", "filipe", "bartolomeu", "tome", "mateus", "andre", "tiago", "joao", "pedro"].map((n, i) => ap(n, x - 1010 + i * 88, 1175 + (i % 3) * 26, 1.25, t, { anda: "anda", cara: i % 4 ? "feliz" : "serio", olhar: 0.5, ...(i % 4 === 2 ? { pose: "lampada", mao: g(0, -12, 0.7, lamparina(t + i)) } : {}) })).join("") + J(x + 70, 1210, 1.6, t, { anda: "anda", cara: "serio", olhar: 0.5 }) + g(1190, 1160, 1.9, oliveira(t, 2, 1)));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [1, "passos"]] }),
];
const jerusalemRecorte = (c, t, u) => cam(c, `<path d="M-900 1000 Q100 850 540 842 Q1000 850 2000 1000 V2400 H-900Z" fill="#5a3f5a"/>` + vezes(9, (i) => { const x = 60 + i * 120, y = 902 - 60 * S(PI * (i / 8)); return g(x, y, 0.5, casa(170, 200 + (i % 3) * 60, "#6a4a62", { luz: (i % 2) * u })); }) + g(560, 842, 0.95, temploLonge(1, 1)), 0.6) + cam(c, `<path d="M-900 1090 Q300 1040 2000 1100 V2400 H-900Z" fill="#46324a"/>` + [-400, -80, 1140, 1480].map((x, i) => g(x, 1130, 1.6, oliveira(t, i, 1))).join(""));
const mesaDeCima = (t, meio2) => ret("#fff6e2") + vezes(9, (i) => `<path d="M${-700 + i * 300} -200 V2200" stroke="#ecdcb8" stroke-width="10"/>`) + `<path d="M-900 330 H2100" stroke="#b5454a" stroke-width="16"/><path d="M-900 1330 H2100" stroke="#b5454a" stroke-width="16"/>` + clarao(540, 860, 760, 0.55) + [[-260, 560], [1330, 560], [-190, 1120], [1290, 1130], [230, 520], [880, 520]].map(([x, y], i) => g(x, y, 1.5, i % 2 ? azimo() : `<circle r="60" fill="#b5703f"/><circle r="46" fill="#7a1a2c"/><path d="M-26 -20 q10 -14 26 -16" stroke="#fff" stroke-opacity=".4" stroke-width="7" fill="none" stroke-linecap="round"/>`)).join("") + `<ellipse cx="548" cy="920" rx="236" ry="222" fill="#000" opacity=".10"/><circle cx="540" cy="890" r="230" fill="#c98a55"/><circle cx="540" cy="890" r="194" fill="#a8643a"/><circle cx="540" cy="890" r="176" fill="${meio2 ? "#7a3f26" : "#8a4a2c"}"/>` + g(540, 830, 1, azimo(0.8)) + g(600, 960, 1, azimo(0.75));
