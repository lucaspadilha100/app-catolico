// inclui: 6-pecas.js
const topo6 = (c, t, n, dentro) => serra(c, t, n) + cam(c, `<path d="M-1200 1600 L-100 1180 Q540 1050 1180 1180 L2300 1600 V2700 H-1200Z" fill="${n === "noite" ? "#26304f" : "#8a9a5a"}"/><path d="M80 1190 Q540 1080 1000 1190 Q540 1160 80 1190Z" fill="#fff" opacity=".12"/>` + dentro);
const chave6 = (s, cor = OURO) => g(0, 0, s, `<circle r="34" fill="none" stroke="${cor}" stroke-width="18"/><path d="M0 34 V170 M0 116 H46 M0 160 H46" stroke="${cor}" stroke-width="18" stroke-linecap="round" fill="none"/>`);
const concha6 = `<path d="M0 60 Q-90 20 -80 -50 Q-60 -96 0 -100 Q60 -96 80 -50 Q90 20 0 60Z" fill="#f6dfc0" stroke="#c98f63" stroke-width="7"/><path d="M0 54 V-92 M0 54 L-44 -82 M0 54 L44 -82 M0 54 L-72 -40 M0 54 L72 -40" stroke="#c98f63" stroke-width="7" fill="none"/><path d="M-26 56 h52 v18 h-52Z" fill="#c98f63"/>`;
const livro6 = (cor = "#a8453f") => `<path d="M0 -10 Q-60 -40 -120 -20 V70 Q-60 50 0 80 Q60 50 120 70 V-20 Q60 -40 0 -10Z" fill="#fff8e6" stroke="${cor}" stroke-width="14" stroke-linejoin="round"/><path d="M0 -8 V78 M-96 6 h66 M-96 30 h66 M30 6 h66 M30 30 h66" stroke="${cor}" stroke-width="6" stroke-linecap="round"/>`;
const barquinho6 = `<path d="M-90 20 H90 Q70 74 40 74 H-40 Q-70 74 -90 20Z" fill="#9a6538"/><path d="M0 16 V-96" stroke="#6b4426" stroke-width="10"/><path d="M8 -92 Q76 -40 8 2Z" fill="#fff8e6"/>`;
const esquadro6 = `<path d="M-60 -80 V70 H70" stroke="#d0a248" stroke-width="26" fill="none" stroke-linejoin="round"/><path d="M-60 -40 h14 M-60 0 h14 M-20 70 v-14 M20 70 v-14" stroke="#7d5230" stroke-width="6"/>`;
const simb6 = (t, x, y, s, c, ini = 0.35) => { const b = pop(t, ini, 0.45); return b <= 0 ? "" : clarao(x, y, 190 * s, 0.6) + g(x, y + S(t * 2) * 6, s * b, c); };
const aureola6 = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe7a8" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${OURO}" stroke-width="13"/>`;
// i: cor do vitral; [nome, x, y, símbolo] por figura
const santo6 = (i, nomes, simbolos, o = {}) => (t, d) => {
  const c = zum(t, d, 1, 1.07), um6 = nomes.length === 1;
  return nave6(c, t, vitral6(t, i, 540, nomes.map(([n, tx], k) => aureola6(um6 ? 540 : k ? 735 : 345, um6 ? 655 : 742, um6 ? 212 : 182) + ap(n, um6 ? 540 : k ? 735 : 345, 1300, um6 ? 2.6 : 2.25, t, { dir: k ? -1 : 1, pose: um6 ? "peito" : "maos", cara: "riso", olhar: um6 ? S(t * 1.8) * 0.4 : 0.5, ...(o.p ?? {}) })).join("") + simbolos(t), { larg: 460, luz: 0.7 }) + [-420, 1500].map((x, k) => vitral6(t, i + 2 + k, x, simb6(t, x, 800, 1.6, g(0, 0, 1, `<path d="M0 -90 V90 M-60 -30 H60" stroke="#fff4d0" stroke-width="26" stroke-linecap="round"/>`), 0), { larg: 230 })).join(""))
    + nomes.map(([n, tx, ini], k) => nomeL(tx, um6 ? 540 : k ? 735 : 345, o.ny ?? (um6 ? 392 : 470), o.tam ?? (um6 ? 124 : 82), t, ini ?? 0.12 + k * 0.4)).join("");
};

const planos = [
  L6("a", 12, "Naqueles dias, Jesus foi ao monte para orar", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.08, 1, u)];
    return serra(c, t, "ouro") + cam(c, `<path d="M-1200 1420 L200 1240 L620 1010 L980 760 L2300 300 V2700 H-1200Z" fill="#8a8f52"/><path d="M-200 1330 Q300 1230 560 1070 T1000 790 T1700 560" stroke="#e8d3a0" stroke-width="44" fill="none" stroke-linecap="round" opacity=".7"/>` + g(180, 1240, 1, arvore(t, 1)) + g(1120, 740, 0.9, cipreste(t, 2)) + J(lerp(420, 660, u), lerp(1165, 1020, u), 1.95, t, { anda: "anda", cara: "feliz", cima: 0.5, olhar: 0.5, pose: "lado6" }));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [0.7, "passos"], [1.1, "vento"]] }),
  L6("a", 12, "e passou a noite inteira", (t, d) => {
    const u = t / d, c = [540, 780, 1.02], a = PI * lerp(0.9, 0.12, u);
    return topo6(c, t, "noite", clarao(540 + C(a) * 560, 900 - S(a) * 560, 300, 0.5) + `<circle cx="${n1(540 + C(a) * 560)}" cy="${n1(900 - S(a) * 560)}" r="78" fill="#fdf3cf"/><circle cx="${n1(560 + C(a) * 560)}" cy="${n1(884 - S(a) * 560)}" r="16" fill="#e6d8a8"/>` + g(180, 1170, 1.1, oliveira(t, 1, ["#3a4a5a", "#46586a", "#52667a"])) + J(540, 1130, 1.9, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.6 }));
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  L6("a", 12, "em oração a Deus.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return topo6(c, t, "noite", feixe(540, -300, 540, 1300, 160, 620, 0.5) + clarao(540, 700, 560, 0.7)) + poeira(t, 22) + cam(c, J(540, 1330, 3, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 1 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L6("a", 13, "Quando amanheceu, chamou os seus discípulos", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.06, u)];
    return topo6(c, t, "ouro", "") + clarao(700, lerp(900, 640, ease(u)), 620, 0.9) + cam(c, J(330, 1200, 2.3, t, { pose: [[0, "maos"], [0.5, "acena"]], fala: 1, cara: "riso", olhar: 0.7 }) + ap("pedro", lerp(1040, 850, u), 1250, 2.05, t, { dir: -1, anda: "anda", cara: "riso", olhar: 0.6 }) + ap("filipe", lerp(1330, 1180, u), 1250, 2, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.6 }) + ap("tome", lerp(1590, 1430, u), 1250, 2, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.6 }) + g(-160, 1230, 1.4, galo(t, 1, 1)));
  }, { tr: "luz", som: [[0.3, "passaros"], [0.9, "passos"]] }),
  L6("a", 13, "e escolheu doze dentre eles,", (t, d) => {
    const c = zum(t, d, 1.05, 1), n = cl(t / (d * 0.8)) * 12;
    return topo6(c, t, "ouro", clarao(540, 820, 620, 0.6) + J(540, 970, 1.8, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }) + vezes(12, (i) => { const x = 60 + (i % 6) * 192 + (i > 5 ? 0 : 0), y = i < 6 ? 1030 : 1125, on = i < n; return g(x, y, 1.15, lamparina(t + i, on ? 1 : 0)) + (on ? clarao(x, y - 40, 110, 0.7) : ""); }));
  }, { tr: "funde", som: [[0.2, "coro"], [0.9, "estouro"]] }),
  L6("a", 13, "aos quais deu o nome de apóstolos:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return topo6(c, t, "ouro", clarao(540, 800, 760, 0.8) + raios(540, 800, 1100, t, 26, 0.3) + ap("andre", 225, 1250, 1.95, t, { pose: "peito", cara: "riso", olhar: 0.5 }) + ap("mateus", 855, 1250, 1.95, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.5 }) + J(540, 1230, 2.4, t, { pose: "acolhe", cara: "riso", fala: 1, olhar: S(t * 2) * 0.6 }) + ap("tiago", -60, 1240, 1.9, t, { pose: "ora", cara: "riso", olhar: 0.5 }) + ap("joao", -270, 1240, 1.9, t, { pose: "maos", cara: "riso", olhar: 0.5 }) + ap("bartolomeu", 1140, 1240, 1.9, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.5 }) + ap("simao", 1350, 1240, 1.9, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L6("b", 14, "Simão, a quem deu o sobrenome de Pedro,", santo6(0, [["pedro", "Pedro", 1]], (t) => simb6(t, 250, 960, 0.95, g(0, -40, 1, chave6(1), 24) + g(0, -40, 1, chave6(1, "#e8edf2"), -24), 1.1) + g(540, 1330, 1.8, pedra(1))), { tr: "luz", musica: "sereno", som: [[0.2, "coro"], [1.1, "estouro"]] }),
  L6("b", 14, "e André, seu irmão;", santo6(1, [["andre", "André"]], (t) => simb6(t, 830, 930, 0.8, `<path d="M-100 -130 L100 130 M100 -130 L-100 130" stroke="#8a5a34" stroke-width="34" stroke-linecap="round"/>`) + simb6(t, 235, 980, 1.5, peixe(1))), { tr: "desliza", som: [[0.3, "estouro"]] }),
  L6("b", 14, "Tiago e João;", santo6(2, [["tiago", "Tiago"], ["joao", "João"]], (t) => simb6(t, 200, 1080, 0.75, concha6) + simb6(t, 880, 1080, 1, calice(1), 0.55)), { tr: "desliza", som: [[0.3, "estouro"], [0.9, "estouro"]] }),
  L6("b", 14, "Filipe e Bartolomeu;", santo6(3, [["filipe", "Filipe"], ["bartolomeu", "Bartolomeu"]], (t) => simb6(t, 195, 1090, 0.9, pao6(1)) + simb6(t, 885, 1080, 1.1, folhaFigo("#8fd07a", 2.2), 0.55), { tam: 66 }), { tr: "desliza", som: [[0.3, "estouro"], [0.9, "estouro"]] }),
  L6("b", 15, "Mateus e Tomé;", santo6(4, [["mateus", "Mateus"], ["tome", "Tomé"]], (t) => simb6(t, 200, 1090, 0.75, livro6()) + simb6(t, 885, 1080, 0.8, esquadro6, 0.55)), { tr: "desliza", som: [[0.3, "estouro"], [0.9, "estouro"]] }),
  L6("b", 15, "Tiago, filho de Alfeu,", santo6(5, [["menor", "Tiago"]], (t) => simb6(t, 250, 960, 0.62, rolo(t + 3, 1, 0.8))), { tr: "desliza", som: [[0.3, "estouro"]] }),
  L6("b", 15, "e Simão, chamado o Zelote;", santo6(0, [["simao", "Simão"]], (t) => simb6(t, 245, 950, 1, coracao(0, 0, 1.3, t) + g(0, -36, 0.9, chama(t)))), { tr: "desliza", som: [[0.3, "estouro"]] }),
  L6("b", 16, "Judas, irmão de Tiago,", santo6(1, [["tadeu", "Judas"]], (t) => simb6(t, 245, 970, 1, barquinho6) + simb6(t, 835, 940, 1.3, chama(t), 0.6)), { tr: "desliza", som: [[0.3, "estouro"]] }),
  L6("c", 16, "e Judas Iscariotes,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return nave6(c, t, vitral6(t, 5, 540, ap("judas", 540, 1300, 2.5, t, { pose: "peito", cara: "feliz", olhar: [[0, 0.3], [1, -0.6]], cima: [[0, 0], [1, -0.4]] }) + g(330, 1190, 0.95, saco(1, "#7d6a4a"), S(t * 2) * 4), { larg: 460, luz: 0.35 }) + [-420, 1500].map((x, k) => vitral6(t, 4 + k, x, "", { larg: 230, luz: 0.2 })).join(""), 0) + multiplica("#8a86a0", 0.4) + nomeL("Judas Iscariotes", 540, 455, 88, t, 0.15);
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  L6("c", 16, "que se tornou o traidor.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.1, u)];
    return ret("#2c2540") + cam(c, `<rect x="-1200" y="1180" width="3500" height="1500" fill="#1f1a2f"/><path d="M640 200 Q900 120 1040 380 V1180 H640Z" fill="#ffdc96" opacity=".9"/><path d="M640 1180 H1040 L760 1700 H0Z" fill="#ffdc96" opacity=".22"/>` + g(840, 1160, 1, [["pedro", -110], ["joao", 110], ["jesus", 0]].map(([n, x]) => n === "jesus" ? J(x, 0, 1.45, t, { pose: "maos", cara: "triste", olhar: -0.7 }) : ap(n, x, -10, 1.2, t, { cara: "feliz", pose: "maos" })).join("")) + ap("judas", lerp(430, 260, u), 1255, 2.3, t, { dir: -1, anda: "anda", pose: "peito", cara: "triste", cima: -0.5 }) + vezes(4, (i) => { const q = cl((t - 0.5 - i * 0.25) / 0.5); return q <= 0 ? "" : moeda11(430 - i * 40, lerp(1080, 1262, q * q), 0.8, i * 60); })) + multiplica("#7a78a0", 0.3);
  }, { tr: "funde", som: [[0.4, "sombra"], [0.9, "passos"]] }),
  L6("a", 17, "Descendo com eles, parou num lugar plano,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 780, 1.02], q = u < 0.95 ? "anda" : 0, y = (x) => lerp(960, 1235, cl((x + 200) / 700));
    const xs = [["jesus", 760, 2.25], ["pedro", 400, 2.05], ["joao", -205, 2]].map(([n, x, s]) => [n, x - 260 * (1 - u), s]);
    return planicie6(c, t, "dia", `<path d="M-1200 400 L-300 860 Q200 1120 560 1190 L-1200 1400Z" fill="#7aa552"/><path d="M-700 760 Q0 960 420 1190" stroke="#e8d3a0" stroke-width="50" fill="none" opacity=".7" stroke-linecap="round"/>` + xs.reverse().map(([n, x, s]) => quem(n, x, y(x), s, t, { anda: q, cara: "riso", olhar: 0.5 })).join(""));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [0.7, "passos"]] }),
  L6("a", 17, "com um grupo numeroso de seus discípulos", (t, d) => {
    const c = vai(t, d, 520, 560, 1.02);
    return planicie6(c, t, "dia", [["dan", -330, 1140, 1.6], ["mara", -90, 1140, 1.6], ["moco", 1170, 1140, 1.6], ["idosa", 1400, 1140, 1.6]].map(([n, x, y, s], i) => quem(n, x, y, s, t, { cara: "riso", pose: ["maos", "peito"][i % 2], olhar: x < 540 ? 0.5 : -0.5 })).join("") + ap("mateus", 235, 1255, 2.1, t, { pose: "peito", cara: "riso", olhar: 0.6 }) + J(540, 1255, 2.3, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }) + ap("simao", 845, 1255, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.4, "risada"]] }),
  L6("a", 17, "e uma grande multidão de gente", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.25, 1, ease(u))];
    return planicie6(c, t, "dia", povo(t, 1000, 1290, 6, 0.75, 1.5, { ate: 1700, de: () => -640, bracos: 0 })) + bando(200 + 260 * u, 430, t, 5, "#fff");
  }, { tr: "funde", som: [[0.2, "risada"], [0.8, "passos"]] }),
  L6("a", 17, "de toda a Judeia, de Jerusalém", (t, d) => {
    const u = 150 * t / d, c = [540, 780, 1.03];
    return porta(c, t, "dia") + cam(c, quem("abraao", 780 - u, 1240, 2.05, t, { dir: -1, anda: "anda", pose: "bastaoL", mao: `<path d="M0 -60 V112" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "riso" }) + quem("rute", 480 - u, 1240, 2, t, { dir: -1, anda: "anda", cara: "riso", pose: "peito" }) + g(1180 - u, 1250, 1.5, vira(jumento(t, 1))) + quem("menino", 1000 - u, 1255, 2, t, { dir: -1, anda: "corre", cara: "riso" })) + nomeL("Judeia", 540, 340, 120, t, 0.15) + nomeL("Jerusalém", 540, 470, 120, t, 0.85);
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "estouro"]] }),
  L6("a", 17, "e do litoral de Tiro e de Sidônia,", (t, d) => {
    const u = 120 * t / d, c = [540, 780, 1.03];
    return areia5(c, t, "dia", [[250, 1.05, 1], [1380, 1, -1]]) + cam(c, quem("mulher2", 330 + u, 1240, 2.05, t, { anda: "anda", cara: "riso", pose: "peito" }) + quem("noe", 640 + u, 1240, 2.05, t, { anda: "anda", cara: "riso" }) + quem("rapaz", 70 + u, 1255, 2.05, t, { anda: "corre", cara: "riso", pose: "alegria" }) + quem("dan", -230 + u, 1240, 2, t, { anda: "anda", cara: "feliz" }) + g(930, 1130, 0.9, gaivota5(t))) + nomeL("Tiro", 540, 340, 120, t, 0.3) + nomeL("Sidônia", 540, 470, 120, t, 1);
  }, { tr: "desliza", som: [[0.1, "agua"], [0.6, "passos"], [1, "estouro"]] }),
  L6("a", 18, "que tinham vindo para ouvi-lo", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return planicie6(c, t, "dia", clarao(540, 760, 480, 0.5) + g(540, 1180, 1.1, pedra(1.1)) + J(540, 1110, 2.1, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 }) + quem("rute", 215, 1262, 2.05, t, { ajoelha: 1, pose: "peito", cara: "feliz", olhar: 0.6, cima: 0.4 }) + quem("idoso", 865, 1262, 2.05, t, { dir: -1, ajoelha: 1, pose: "ouvido", cara: "feliz", olhar: 0.6, cima: 0.4 }) + quem("noe", -130, 1250, 2, t, { ajoelha: 1, pose: "queixo", cara: "feliz", olhar: 0.7 }) + quem("mara", 1210, 1250, 2, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.7 }) + quem("menino", -340, 1255, 2, t, { ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L6("a", 18, "e para serem curados das suas doenças.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.6) / 0.7), mul = (x, y, r) => g(x, y, 1.1, `<path d="M0 0 V-230 M-34 -230 H34 M0 -150 H40" stroke="#8a5a34" stroke-width="18" stroke-linecap="round" fill="none"/>`, r);
    return planicie6(c, t, "ouro", clarao(540, 900, 620, 0.7) + mul(330, 1240, 62) + mul(250, 1250, -70) + mul(170, 1262, 80) + `<path d="M720 1256 q40 -26 80 0 t80 0 t80 -6" stroke="#fff8ec" stroke-width="20" fill="none" stroke-linecap="round"/>` + quem("moco", 560, 1235 - 70 * Math.abs(S(t * 4)) * u, 2.4, t, { pose: [[0, "maos"], [0.6, "alegria"]], cara: [[0, "surpresa"], [0.6, "riso"]], tomba: 10 * (1 - u) }) + g(lerp(700, 830, u), lerp(1200, 1236, u), 1.1, `<path d="M0 0 V-230 M-34 -230 H34 M0 -150 H40" stroke="#8a5a34" stroke-width="18" stroke-linecap="round" fill="none"/>`, lerp(8, 78, u)) + quem("idosa", 1160, 1240, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + quem("menina2", -130, 1255, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.6, "estouro"], [0.9, "risada"]] }),
  L6("b", 18, "E os que eram atormentados por espíritos impuros", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return planicie6(c, t, "dia") + multiplica("#6a6488", 0.6) + vento6(t) + cam(c, quem("dan", 540, 1260, 2.5, t, { ajoelha: 1, pose: "cabeca5", cara: "triste", cima: -0.5 }) + nuvemNegra6(540, 440, 2, t) + nuvemNegra6(200, 560, 1.1, t + 1, 0.7) + nuvemNegra6(890, 550, 1.1, t + 2, 0.7));
  }, { tr: "funde", som: [[0.2, "sombra"], [0.9, "vento"]] }),
  L6("b", 18, "ficavam curados.", (t, d) => {
    const c = zum(t, d, 1.1, 1.02), u = ease((t - 0.1) / 0.8);
    return planicie6(c, t, "dia") + multiplica("#6a6488", 0.6 * (1 - u)) + feixe(540, -300, 540, 1260, 120 + 200 * u, 420 + 300 * u, 0.5 * u) + cam(c, clarao(540, 820, 620 * u, 0.8) + nuvemNegra6(540 - 500 * u, 440 - 160 * u, 2, t, 1 - u) + nuvemNegra6(890 + 400 * u, 520 - 160 * u, 1.1, t + 2, 0.7 * (1 - u)) + J(200, 1250, 2.35, t, { pose: "leva7", cara: "riso", olhar: 0.7 }) + quem("dan", 640, 1250, 2.4, t, { dir: -1, ajoelha: [[0, 1], [0.5, 0]], pose: [[0, "cabeca5"], [0.5, "peito"]], cara: [[0, "surpresa"], [0.6, "riso"]], cima: 0.4, olhar: 0.4 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L6("a", 19, "Todo o povo procurava tocá-lo,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), m = [[-60, 960, -14, 2], [40, 1130, -26, 0], [-160, 800, -4, 3], [1140, 960, 194, 1], [1050, 1130, 206, 4], [1240, 800, 184, 0]];
    return planicie6(c, t, "ouro") + clarao(540, 780, 640, 0.8) + cam(c, J(540, 1290, 2.9, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }) + m.map(([x, y, r, p], i) => maozona(x + (i < 3 ? 1 : -1) * (150 + 26 * S(t * 3 + i)), y, r, 1, ["#c9863a", "#5a6f9a", "#7a4a3a", "#3f8a7a", "#8f6bb0", "#e2ae42"][i], PELE[p])).join(""));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  L6("a", 19, "porque saía dele uma força que curava a todos.", (t, d) => {
    const c = zum(t, d, 1.08, 1), v = (i) => (t * 0.42 + i / 5) % 1;
    return planicie6(c, t, "ouro", vezes(5, (i) => `<ellipse cx="540" cy="1150" rx="${n1(1100 * v(i))}" ry="${n1(300 * v(i))}" fill="none" stroke="#fff3c0" stroke-width="${n1(30 * (1 - v(i)))}" opacity="${(0.9 * (1 - v(i))).toFixed(2)}"/>`) + clarao(540, 820, 700, 0.9) + raios(540, 820, 1100, t, 26, 0.3) + J(540, 1225, 2.35, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.5 }) + quem("idosa", 215, 1255, 2, t, { pose: "ergue7", cara: "riso", olhar: 0.6 }) + quem("menino2", 860, 1262, 2.15, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + alas(t, ["eli", "mara", "noe", "rute"], 1245, 2, { pose: "ora", cara: "riso" }) + vezes(8, (i) => g(-380 + i * 260, 1300 + (i % 2) * 20, pop(t, 0.3 + i * 0.12, 0.4) * 1.2, flor(t, i, ["#e8737a", "#fff", "#f6c95c"][i % 3]))));
  }, { tr: "luz", som: [[0.2, "coro"], [0.9, "risada"]] }),
];
