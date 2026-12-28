// inclui: ../mc/11-ramos.js
// Mateus 21 e João 12, no templo: as curas, as crianças, os gentios e o grão de trigo
const cena = (ref, f, t, d, o = {}) => ({ f, ref, t, d, ...o });
const zum = (t, d, a, b, x = 540, y = 790) => [x, y, lerp(a, b, ease(t / d))];
const chefeC = (i, x, y, s, t, o = {}) => chefe(i, x, y, s, t, { cara: "serio", ...o, roupa: { pele: i % 2 ? 3 : 0 } });
const CEGO = { tunica: "#a9bfae", manto: "#b5793f", pele: 1, cabelo: "#4a2e1a", barba: 1, faixa: "#5c4a35" };
const COXO = { tunica: "#c9a27a", manto: "#6f8f9a", pele: 0, cabelo: "#7a4a26", faixa: "#4a5f6a" };
const cego = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 2.2, ...o, roupa: CEGO });
const coxo = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 5.4, ...o, roupa: COXO });
const cajado = `<path d="M0 -150 L3 74" stroke="#7d5230" stroke-width="14" stroke-linecap="round"/>`;
const muleta = `<path d="M-34 -110 H34 M0 -110 V130" stroke="#8a5a34" stroke-width="15" stroke-linecap="round"/><path d="M-24 -30 H24" stroke="#8a5a34" stroke-width="11" stroke-linecap="round"/>`;
// gregos que vieram à festa
const GREGOS = [["homem2", { tunica: "#f4f0e4", manto: "#4f7fb5", faixa: "#2f5a8a", pele: 0, cabelo: "#c98f4a" }], ["mulher", { tunica: "#f4e8dc", manto: "#d9825a", veu: 0, coque: 1, faixa: "#b5553a", pele: 3, cabelo: "#6b3f22" }], ["homem", { tunica: "#f4f0e4", manto: "#6a9a7a", faixa: "#3f6a4f", pele: 4, cabelo: "#17100a" }]];
const grego = (i, x, y, s, t, o = {}) => P(GREGOS[i][0], x, y, s, t, { k: i * 2.1 + 2, ...o, roupa: { ...GREGOS[i][1], barba: i === 2 ? 1 : 0 } });
const LAGO = (t) => `<rect x="-220" y="-160" width="440" height="320" fill="#a4dcf5"/><path d="M-220 -10 Q-60 -70 220 -14 V160 H-220Z" fill="#93bf97"/><rect x="-220" y="10" width="440" height="160" fill="#3f9fd0"/>${vezes(6, (i) => `<path d="M${-190 + ((i * 74 + t * 20) % 400)} ${34 + (i % 3) * 30} q16 -6 32 0" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none"/>`)}${vezes(4, (i) => g(60 + i * 40, 10 - (i % 2) * 8, 0.24, casa(170, 200, "#fbeecb")))}${g(-80, 60, 0.42, barco(t), S(t * 2) * 3)}`;
const grao = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 -40 Q26 -16 18 20 Q10 42 0 42 Q-10 42 -18 20 Q-26 -16 0 -40Z" fill="#e8b04a"/><path d="M0 -36 V34" stroke="#a8702a" stroke-width="5" stroke-linecap="round"/><path d="M-10 -14 q-6 18 0 32" stroke="#fff3cf" stroke-width="5" fill="none" stroke-linecap="round"/>`, r);
const espiga = (t, k = 0, s = 1) => g(0, 0, s, `<path d="M0 0 Q${n1(S(t * 1.6 + k) * 8)} -110 ${n1(S(t * 1.6 + k) * 22)} -230" stroke="#c9963a" stroke-width="8" fill="none"/><path d="M0 -60 q40 -40 66 -14" stroke="#b5a04a" stroke-width="8" fill="none" stroke-linecap="round"/>${g(S(t * 1.6 + k) * 22, -230, 1, vezes(9, (i) => `<ellipse cx="${i % 2 ? 11 : -11}" cy="${-i * 14}" rx="10" ry="16" fill="${i % 3 ? "#f0bd52" : "#ffd97a"}" transform="rotate(${i % 2 ? 26 : -26} ${i % 2 ? 11 : -11} ${-i * 14})"/>`) + `<path d="M0 -124 V-172 M-8 -116 L-20 -160 M8 -116 L20 -160" stroke="#e8b04a" stroke-width="4" stroke-linecap="round"/>`, S(t * 1.6 + k) * 7)}`);
// a terra cortada: em cima o céu, embaixo o chão por dentro
const corte = (c, n, y = 860) => cam(c, ceu(n), 0.08) + cam(c, monte(y - 60, 40, 1.4, n === "noite" ? "#26335f" : "#d9b06a"), 0.4) + cam(c, `<path d="M-1200 ${y} Q540 ${y - 26} 2300 ${y} V2600 H-1200Z" fill="#7a5236"/><path d="M-1200 ${y} Q540 ${y - 26} 2300 ${y} V${y + 40} Q540 ${y + 16} -1200 ${y + 44}Z" fill="#a8753f"/>${vezes(34, (i) => `<ellipse cx="${n1(-900 + sem(i) * 2900)}" cy="${n1(y + 90 + sem(i + 9) * 560)}" rx="${n1(12 + sem(i + 3) * 26)}" ry="${n1(8 + sem(i + 5) * 14)}" fill="${i % 3 ? "#65422a" : "#94683f"}"/>`)}`);
const maoAberta = (x, y, s, c = "") => g(x, y, s, `<path d="M-90 40 L-560 430" stroke="#f7f1e6" stroke-width="170" stroke-linecap="round"/><path d="M-60 20 L-170 110" stroke="${PELE[0]}" stroke-width="88" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="120" ry="66" fill="${PELE[0]}" transform="rotate(-8)"/>${[[96, -44, -26], [128, -18, -14], [132, 14, -2], [112, 44, 12]].map(([a, b, r]) => `<rect x="${a - 40}" y="${b - 18}" width="122" height="36" rx="18" fill="${PELE[0]}" transform="rotate(${r} ${a - 40} ${b})"/>`).join("")}<path d="M-30 -50 Q-10 -110 34 -118" stroke="${PELE[0]}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="M-70 14 Q0 48 84 20" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/>${c}`);

const planos = [
  cena("Mt 21,14", "mt14", "Cegos e mancos aproximaram-se dele no templo,", (t, d) => {
    const u = sai(t / (d * 0.75)), c = chaves(t, [[0, 380, 800, 1.1], [d, 600, 790, 1.02]]);
    return atrio(c, t, "ouro") + cam(c, clarao(860, 860, 560, 0.7) + P("jesus", 880, 1215, 2.3, t, { dir: -1, pose: [[0, "maos"], [1, "abre"]], cara: "riso", olhar: 0.7 }) + P("idosa", lerp(-420, -190, u), 1210, 1.9, t, { anda: u < 0.96 ? "anda" : 0, cara: "feliz", olhar: 0.6, pose: "maos" }) + coxo(lerp(-160, 180, u), 1230, 2.05, t, { tomba: 6 + S(t * 6) * 3, pose: "leva", cara: "feliz", olhar: 0.7, mao: g(0, 40, 1, muleta) }) + cego(lerp(190, 545, u), 1240, 2.1, t, { anda: u < 0.96 ? "anda" : 0, pose: "maos", cara: "dorme", olhar: 0.5, cima: 0.3, mao: g(0, 20, 1, cajado) }) + P("menina", lerp(40, 390, u), 1275, 1.75, t, { anda: u < 0.96 ? "anda" : 0, pose: "leva", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.2, "passos"], [1.1, "batida"]] }),
  cena("Mt 21,14", "mt14", "e ele os curou.", (t, d) => {
    const h = 0.55, c = zum(t, d, 1.04, 1.12);
    return atrio(c, t, "ouro") + cam(c, clarao(540, 820, 900 * ease((t - 0.2) / 0.5), 1) + raios(540, 800, 1100, t, 28, 0.45) + cego(190, 1250, 2.3, t, { pose: [[0, "maos"], [h + 0.3, "cobre11"]], cara: [[0, "dorme"], [h, "surpresa"], [h + 0.6, "riso"]], olhar: 0.7, cima: 0.3 }) + coxo(890, 1250 + salto(t, h + 0.1, 130, 0.5) + salto(t, h + 0.7, 90, 0.5), 2.2, t, { dir: -1, pose: [[0, "maos"], [h, "alegria"]], cara: [[0, "surpresa"], [h, "riso"]], olhar: 0.5 }) + g(1090, 1240, 1.3, muleta, 82) + P("jesus", 540, 1230, 2.45, t, { pose: "acolhe11", cara: "riso", olhar: [[0, -0.6], [0.9, 0.6]] })) + faiscas(540, 800, t, h - 0.1, 22, 480);
  }, { tr: "luz", som: [[0.3, "coro"], [1, "risada"]] }),
  cena("Mt 21,15", "mt15a", "Quando os chefes dos sacerdotes e os escribas", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), l = [[0, 200, 0], [3, 480, 0.25], [2, 760, 0.5]];
    return galeria(c, t, "ouro") + cam(c, colunaT(1040, 1240, 1080, 1.35, "ouro") + l.map(([i, x, q]) => { const u = sai((t - q) / 0.9); return chefeC(i, lerp(x - 620, x, u), 1240, 2.15, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : ["maos", "cruzados", "queixo"][i % 3], olhar: 0.7 }); }).join(""));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  cena("Mt 21,15", "mt15a", "viram as maravilhas que ele tinha feito,", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return atrio(c, t, "ouro") + cam(c, clarao(560, 860, 640, 0.8) + P("jesus", 560, 1180, 1.95, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.6 }) + cego(290, 1205 + salto(t % 0.7, 0, 50, 0.7), 1.85, t, { pose: "alegria", cara: "riso", olhar: S(t * 4), cima: 0.6 }) + coxo(830, 1205 + salto((t + 0.3) % 0.6, 0, 110, 0.6), 1.85, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.4 }) + P("idosa", 40, 1215, 1.7, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + P("menina", 1040, 1235, 1.75, t, { dir: -1, pose: "alegria", cara: "riso" })) + chefeC(0, -30, 1560, 3, t, { pose: "queixo", olhar: 0.8, cara: "surpresa" }) + chefeC(2, 1130, 1580, 3, t, { dir: -1, pose: "queixo", olhar: 0.8 });
  }, { som: [[0.3, "risada"], [1.2, "passaros"]] }),
  cena("Mt 21,15", "mt15b", "e as crianças que gritavam no templo:", (t, d) => {
    const u = t / d, c = [540, 800, 1.03];
    return atrio(c, t, "ouro") + cam(c, plateia(t, 1080, 1095, 1, 0.85, 0.85, { bracos: 0 }) + [["menino", 0], ["menina2", 1], ["menino2", 2], ["menina", 3], ["menino", 4]].map(([n, i]) => comRamo(n, lerp(-520, 1000, ease(u * 0.75 + 0.12)) - i * 215 + 130, 1240 + (i % 2) * 34 + salto((t + i * 0.13) % 0.5, 0, 50, 0.5), 2.2, t, { anda: "corre", fala: 2, k: i * 1.9 + 1, olhar: 0.4 })).join("") + vezes(5, (i) => { const v = Math.max(0, t - 0.4 - i * 0.12); return g(300 + i * 130 + v * 160, 1130 - v * 420, 0.9, v > 0 ? ave(t, "#fff", i) : ""); }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.3, "risada"]] }),
  cena("Mt 21,15", "mt15b", "“Hosana ao filho de Davi!”,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return atrio([540, 790, 1.15], t, "ouro") + clarao(540, 620, 900, 0.8) + raios(540, 640, 1300, t, 28, 0.4) + cam(c, [["menina", 150, 1], ["menino2", 420, 1], ["menina2", 680, -1], ["menino", 940, -1]].map(([n, x, e], i) => comRamo(n, x, 1290 + salto((t + i * 0.14) % 0.5, 0, 90, 0.5), 2.4, t, { dir: e, fala: 2, k: i * 2 })).join("")) + letreiro("Hosana!", 540, 420, 190, t, 0.05, OURO, 0.045);
  }, { tr: "luz", som: [[0, "coro"], [0.4, "risada"]] }),
  cena("Mt 21,15", "mt15b", "ficaram indignados.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 800);
    return galeria([540, 770, 1.2], t, "tarde", { semLuz: 1 }) + cam(c, chefeC(3, 230, 1330, 2.5, t, { pose: [[0, "maos"], [0.3, "cruzados"]], cara: [[0, "surpresa"], [0.35, "bravo"]], olhar: 0.7 }) + chefeC(2, 870, 1330, 2.5, t, { dir: -1, pose: [[0, "maos"], [0.7, "ombros"]], cara: [[0, "surpresa"], [0.6, "bravo"]], fala: [[0, 0], [0.8, 1]], olhar: 0.7 }) + chefeC(0, 550, 1360, 2.75, t, { pose: [[0, "maos"], [0.5, "cruzados"]], cara: [[0, "surpresa"], [0.5, "bravo"]], olhar: [[0, 0.7], [0.9, -0.5]] }));
  }, { som: [[0.3, "batida"]] }),
  cena("Mt 21,16", "mt16a", "E lhe disseram: “Ouves o que estes estão dizendo?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return atrio(c, t, "ouro") + cam(c, clarao(850, 860, 520, 0.7) + chefeC(2, -40, 1215, 2, t, { pose: "cruzados", olhar: 0.7 }) + chefeC(0, 230, 1240, 2.3, t, { pose: [[0, "maos"], [0.7, "aponta"]], fala: [[0, 0], [0.6, 1]], cara: "bravo", olhar: 0.7 }) + P("jesus", 850, 1230, 2.4, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + P("menina", 560, 1290 + salto(t % 0.6, 0, 40, 0.6), 1.95, t, { pose: "alegria", fala: 1, cara: "riso", olhar: 0.6, cima: 0.5 }) + P("menino2", 1130, 1290 + salto((t + 0.3) % 0.6, 0, 40, 0.6), 1.95, t, { dir: -1, pose: "alegria", fala: 1, cara: "riso", olhar: 0.6, cima: 0.5, k: 4 }));
  }, { tr: "funde", som: [[0.6, "batida"]] }),
  cena("Mt 21,16", "mt16b", "Jesus lhes respondeu: “Sim.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return atrio([540, 780, 1.2], t, "ouro") + clarao(540, 780, 900, 0.85) + raios(540, 760, 1000, t, 24, 0.25) + cam(c, P("jesus", 540, 1390, 2.95, t, { pose: [[0, "maos"], [0.7, "abre"]], fala: [[0, 0], [0.9, 1]], cara: "riso", olhar: [[0, -0.7], [1.6, 0.4]] }) + P("menina2", 210, 1390, 2.2, t, { pose: "abraco", cara: "riso", olhar: 0.7, cima: 0.7 }) + P("menino", 880, 1390, 2.2, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.7, cima: 0.7, k: 3 }));
  }, { tr: "luz", som: [[0.6, "risada"]] }),

  cena("Mt 21,16", "mt16b", "Nunca lestes:", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 860), u = sai(t / 0.6);
    return galeria([540, 780, 1.1], t, "ouro") + cam(c, clarao(540, 960, 620, 0.9) + chefeC(3, 210, 1240, 2.25, t, { pose: "queixo", olhar: 0.7, cima: -0.4 }) + chefeC(2, 870, 1240, 2.25, t, { dir: -1, pose: "peito", olhar: 0.7, cima: -0.4 }) + chefeC(0, 540, 1250, 2.55, t, { pose: "abraco", cara: [[0, "serio"], [0.7, "surpresa"]], olhar: S(t * 3) * 0.5, cima: -0.7 }) + clarao(540, 1010, 330 * u, 0.9) + g(540, 1040, 1, rolo(t, 0.86, lerp(0.15, 1, u), 5)));
  }, { som: [[0.1, "vento"]] }),

  // João 12: os gentios
  cena("Jo 12,20", "jo20", "Havia alguns gentios", (t, d) => {
    const u = sai(t / (d * 0.85)), c = zum(t, d, 1.02, 1.1);
    return porta(c, t, "dia", { luzPorta: 0.6 }) + cam(c, plateia(t, 1040, 1075, 2, 0.75, 0.9, { bracos: 0 }) + [1, 0, 2].map((i) => grego(i, lerp(-420, 0, u) + [540, 250, 830][i], 1235 + i * 8, 2.25, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : ["maos", "peito", "queixo"][i], cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: [[0, 0.6], [0.9, i ? -0.5 : 0.5]], cima: 0.5 })).join("") + g(lerp(-420, 0, u) + 1050, 1250, 1.2, cabra(t, 0, { anda: u < 0.96 })));
  }, { tr: "luz", musica: "sereno", som: [[0.1, "passos"], [0.7, "passaros"]] }),
  cena("Jo 12,20", "jo20", "entre os que tinham vindo adorar a Deus", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return atrio(c, t, "dia") + feixe(540, -100, 540, 1200, 120, 460, 0.4) + cam(c, plateia(t, 1085, 1105, 1, 0.8, 0.8, { olhar: 0, bracos: 0 }) + P("idoso", 60, 1205, 1.8, t, { pose: "ergue", cara: "reza", cima: 0.5 }) + P("mulher", 1020, 1205, 1.8, t, { dir: -1, pose: "ora", cara: "reza" }) + P("idosa", -190, 1205, 1.8, t, { pose: "ora", cara: "reza", k: 6 }) + P("homem", 1270, 1205, 1.8, t, { dir: -1, pose: "ergue", cara: "reza", k: 8 }) + [0, 1, 2].map((i) => grego(i, [300, 545, 790][i], 1250, 2, t, { ajoelha: [[0.3 + i * 0.25, 0], [0.8 + i * 0.25, 1]], pose: [[0, "maos"], [0.4 + i * 0.25, "ora"]], cara: [[0, "feliz"], [0.9 + i * 0.25, "reza"]], cima: 0.4 })).join(""));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  cena("Jo 12,20", "jo20", "no dia da festa.", (t, d) => {
    const c = [540, lerp(860, 740, ease(t / d)), 1];
    return atrio(c, t, "ouro") + cam(c, [-1, 1].map((l) => vezes(9, (i) => { const x = 540 + l * (90 + i * 118), y = 560 + 56 * S(PI * (i % 3) / 3 + 0.4) + S(t * 3 + i) * 5; return `<path d="M${x} ${n1(y)} h44 l-22 58Z" fill="${CAPAS[(i + (l > 0 ? 3 : 0)) % 7]}"/>`; })).join("") + plateia(t, 1040, 1150, 4, 0.85, 1.25, { pula: 16 }) + [["menina", 200], ["menino2", 480], ["menina2", 760], ["menino", 1010], ["menina", -160], ["menino2", 1300]].map(([n, x], i) => P(n, x, 1285 + salto((t + i * 0.12) % 0.55, 0, 60, 0.55), 1.95, t, { pose: "alegria", cara: "riso", olhar: S(t * 3 + i) * 0.5, k: i * 2 })).join("")) + bando(300 + t * 150, 330, t, 6, "#fff");
  }, { som: [[0.1, "risada"], [0.5, "passaros"]] }),
  cena("Jo 12,21", "jo21a", "Eles se aproximaram de Filipe,", (t, d) => {
    const u = sai(t / 1.1), c = zum(t, d, 1.02, 1.1);
    return atrio(c, t, "dia") + cam(c, [2, 1, 0].map((i) => grego(i, lerp(-330, 0, u) + [470, 250, 30][i === 0 ? 0 : i === 1 ? 1 : 2], 1225 + (i === 0 ? 20 : 0), i === 0 ? 2.15 : 2, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : i ? "maos" : "peito", cara: "feliz", olhar: 0.7 })).join("") + ap("filipe", 850, 1235, 2.3, t, { dir: t < 0.7 ? 1 : -1, pose: [[0, "cruzados"], [0.75, "peito"]], cara: [[0, "feliz"], [0.75, "surpresa"], [1.3, "riso"]], olhar: 0.6 }) + g(1080, 1260, 1.3, pomba(t)));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "passos"]] }),
  cena("Jo 12,21", "jo21a", "que era de Betsaida da Galileia,", (t, d) => atrio([540, 780, 1.25], t, "dia") + ap("filipe", 640, 1470, 2.9, t, { pose: "peito", cara: "riso", olhar: [[0, 0], [0.8, -0.6]], cima: 0.4 }) + bolha(330, 480, 1.15 * pop(t, 0.2, 0.45), `<clipPath id="bt"><rect x="-206" y="-146" width="412" height="282" rx="108"/></clipPath><g clip-path="url(#bt)">${LAGO(t)}</g><text y="120" text-anchor="middle" font-family="Literata" font-weight="700" font-size="62" fill="#fff" stroke="#2a1608" stroke-width="12" paint-order="stroke">Betsaida</text>`, 1), { som: [[0.3, "agua"]] }),
  cena("Jo 12,21", "jo21b", "e lhe fizeram este pedido:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return atrio(c, t, "dia") + cam(c, ap("filipe", 870, 1250, 2.4, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7 }) + grego(1, 60, 1225, 2.05, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + grego(2, 290, 1235, 2.15, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + grego(0, 545, 1255, 2.3, t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: [[0, 0], [0.7, 1]], cara: "feliz", olhar: 0.7 }));
  }),
  cena("Jo 12,21", "jo21b", "“Senhor, queríamos ver Jesus.”", (t, d) => atrio([540, 760, 1.35], t, "ouro") + clarao(540, 780, 900, 0.75) + grego(0, 540, 1480, lerp(3.1, 3.35, ease(t / d)), t, { pose: [[0, "oferece"], [1, "peito"]], fala: 1, cara: [[0, "feliz"], [1.4, "riso"]], olhar: [[0, 0.5], [1, 0.2]], cima: [[0, 0], [1, 0.4]] }), { tr: "luz", som: [[0.4, "coro"]] }),
  cena("Jo 12,22", "jo22", "Filipe foi dizê-lo a André,", (t, d) => {
    const u = sai(t / (d * 0.5)), h = d * 0.5, c = [540, 790, 1.04];
    return atrio(c, t, "ouro") + cam(c, g(170 + t * 20, 1270, 1.2, pomba(t, 2)) + ap("filipe", lerp(-280, 400, u), 1230, 2.3, t, { anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "cochicha", fala: [[0, 0], [h, 1]], cara: "riso", olhar: 0.8 }) + ap("andre", 760, 1235, 2.3, t, { dir: -1, pose: [[0, "maos"], [h, "ouvido"]], cara: [[0, "feliz"], [h + 0.3, "surpresa"], [h + 0.8, "riso"]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "passos"]] }),
  cena("Jo 12,22", "jo22", "e então André e Filipe o disseram a Jesus.", (t, d) => {
    const u = sai(t / 1.1), c = zum(t, d, 1.02, 1.1);
    return atrio(c, t, "ouro") + cam(c, clarao(820, 860, 560, 0.75) + [1, 2].map((i) => grego(i, -330 + i * 170, 1190, 1.7, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.3 })).join("") + ap("filipe", lerp(-160, 190, u), 1225, 2.15, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "leva", fala: [[0, 0], [1.4, 1]], cara: "riso", olhar: 0.7 }) + ap("andre", lerp(120, 470, u), 1240, 2.2, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "oferece", fala: [[0, 0], [1.1, 1]], cara: "riso", olhar: 0.7 }) + P("jesus", 840, 1235, 2.45, t, { dir: -1, pose: [[0, "maos"], [1.2, "peito"]], cara: "feliz", olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),
  cena("Jo 12,23", "jo23", "Jesus lhes respondeu: “Chegou a hora", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return atrio([540, 780, 1.15], t, "tarde") + multiplica("#d9a0a0", 0.2) + cam(c, clarao(560, 820, 720, 0.85) + grego(0, 60, 1260, 2.1, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + ap("andre", 270, 1290, 2.15, t, { pose: "maos", cara: [[0, "feliz"], [1.6, "serio"]], olhar: 0.7 }) + ap("filipe", 930, 1290, 2.15, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [1.8, "serio"]], olhar: 0.7 }) + P("jesus", 590, 1300, 2.65, t, { pose: [[0, "maos"], [0.9, "peito"]], fala: [[0, 0], [1.1, 1]], cara: [[0, "feliz"], [1.1, "serio"]], olhar: [[0, -0.6], [1.4, 0]], cima: [[0, 0], [1.6, 0.4]] }));
  }, { tr: "funde", musica: "tenso", som: [[1, "vento"]] }),
  cena("Jo 12,23", "jo23", "em que o Filho do Homem será glorificado.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.08, u)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(690, 620, 900 * u + 200, 1) + raios(690, 600, 1200 * u + 100, t, 30, 0.55), 0.4) + cam(c, monte(1000, 40, 1, "#a8644a"), 0.35) + cam(c, `<path d="M-1200 1120 Q300 1080 690 850 Q1040 1080 2300 1120 V2400 H-1200Z" fill="#8a5440"/>` + op(ease((t - 0.4) / 1), g(690, 866, 0.95, `<rect x="-15" y="-300" width="30" height="306" rx="6" fill="#fff3cf"/><rect x="-92" y="-238" width="184" height="30" rx="6" fill="#fff3cf"/>`) + clarao(690, 640, 330, 0.9))) + cam(c, clarao(280, 900, 420, 0.7) + P("jesus", 280, 1260, 2.35, t, { pose: [[0, "maos"], [0.8, "acolhe11"]], fala: [[0, 1], [d - 0.4, 0]], cara: "serio", olhar: 0.6, cima: 0.4 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  cena("Jo 12,24", "jo24a", "Em verdade, em verdade vos digo:", (t, d) => {
    const u = ease((t - 0.5) / 0.6);
    return campo([540, 760, 1.3], t, "ouro") + clarao(540, 780, 860, 0.75) + clarao(860, 900, 230 * u, 1) + P("jesus", 540, 1460, 3, t, { pose: [[0, "maos"], [0.4, "mostraGrao"]], fala: 1, cara: "feliz", olhar: [[0, 0], [0.8, 0.4]], cima: [[0, 0], [0.8, -0.4]] }) + g(866, 880, 1.15 * u, grao(1, 20));
  }, { tr: "luz" }),
  cena("Jo 12,24", "jo24b", "se o grão de trigo que cai na terra não morrer,", (t, d) => {
    const h = 0.75, v = Math.max(0, t - h), y = Math.min(1015, 640 + 900 * v * v), c = chaves(t, [[0, 540, 700, 1.1], [d, 540, 820, 1.14]]), no = y >= 1015;
    return corte(c, "ouro") + cam(c, clarao(560, y, 200, 0.9) + maoAberta(lerp(330, 270, ease((t - 1.4) / 0.6)), lerp(560, 520, ease((t - 1.4) / 0.6)), 1.15, "") + (t < h ? g(372, 540, 1.4, grao(1, 70)) : g(lerp(372, 560, cl(v / 0.4)), t < h + 0.4 ? lerp(540, 640, v / 0.4) : Math.min(1015, 640 + 900 * (v - 0.4) * (v - 0.4)), 1.4, grao(1, lerp(70, 20, cl(v))))) + (no ? po11(560, 850, t, h + 1.05, 7, 0.8, "#d9b07a") : ""));
  }, { som: [[1.6, "batida"]] }),
  cena("Jo 12,24", "jo24b", "fica sozinho;", (t, d) => {
    const c = zum(t, d, 1.04, 1.2, 540, 940);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, monte(950, 40, 1.4, "#8f7f9f"), 0.35) + cam(c, `<path d="M-1200 1010 H2300 V2400 H-1200Z" fill="#b59a92"/>${vezes(9, (i) => `<path d="M${-520 + i * 260} 1010 l40 70 l-30 60 l50 90 M${-480 + i * 260} 1080 l90 30" stroke="#94776f" stroke-width="7" fill="none"/>`)}<ellipse cx="552" cy="1090" rx="86" ry="16" fill="#000" opacity=".18"/>` + g(540, 1055, 1.7, grao(1, 58 + S(t * 2) * 4))) + rajada(t, 7) + poeira(t, 16, "#e9d3c4");
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  cena("Jo 12,24", "jo24c", "mas, se morrer,", (t, d) => {
    const u = ease((t - 0.35) / (d - 0.4)), c = zum(t, d, 1.24, 1.1, 540, 900);
    return corte(c, "madrugada") + cam(c, clarao(540, 1030, 300 + 200 * u, 1) + `<path d="M540 1000 Q520 930 ${n1(540 + S(t * 3) * 4)} ${n1(1000 - 230 * u)}" stroke="#a9d06a" stroke-width="17" fill="none" stroke-linecap="round"/>${u > 0.6 ? g(540, 1000 - 230 * u + 6, pop(t, d * 0.65, 0.35), `<path d="M0 0 Q-60 -50 -92 -16 Q-60 26 0 0Z M0 0 Q60 -60 96 -30 Q64 18 0 0Z" fill="#8fc45a"/>`) : ""}<path d="M540 1050 q-16 ${n1(60 * u)} -60 ${n1(110 * u)} M540 1050 q4 ${n1(80 * u)} 2 ${n1(150 * u)} M540 1050 q20 ${n1(50 * u)} 66 ${n1(96 * u)}" stroke="#f1deb8" stroke-width="9" fill="none" stroke-linecap="round"/>` + g(540, 1030, 1.5 * (1 - 0.35 * u), grao(1, 10)));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  cena("Jo 12,24", "jo24c", "produz muito fruto.”", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.16], [d, 540, 770, 1]]), n = 15;
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 560, 1000, 1) + raios(540, 560, 1300, t, 28, 0.5), 0.3) + cam(c, monte(980, 40, 1.4, "#d9a54a"), 0.4) + cam(c, `<path d="M-1200 1040 H2300 V2400 H-1200Z" fill="#d99f3a"/>` + vezes(3, (r) => vezes(26, (i) => g(-560 + i * 88 + (r % 2) * 44, [1100, 1205, 1255][r], [1.15, 0.52, 0.6][r] * pop(t, 0.02 * i + r * 0.1, 0.4), espiga(t, i + r * 3))) + (r === 0 ? clarao(540, 860, 480, 0.9) + P("jesus", 540, 1200, 2.3, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.5 }) + P("menina", 230, 1190, 2, t, { pose: "alegria", cara: "riso", olhar: 0.6 }) + P("menino2", 850, 1190, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, k: 4 }) + grego(1, -80, 1185, 1.8, t, { pose: "peito", cara: "riso", olhar: 0.6 }) + ap("filipe", 1150, 1185, 1.85, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }) : "")));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
];
POSES.cobre11 = () => ({ d: [58, -262], e: [-58, -262], frente: 1 });
POSES.acolhe11 = (t) => ({ d: [116, -112 + S(t * 2) * 4], e: [-116, -112 + S(t * 2) * 4] });
POSES.mostraGrao = (t) => ({ d: [106, -176 + S(t * 2) * 2], e: [30, -112], frente: 1 });
