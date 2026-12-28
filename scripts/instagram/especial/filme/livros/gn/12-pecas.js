// inclui: elenco-abraao.js
// Gênesis 12: a vocação de Abrão, a promessa, o Egito
const V12 = planosG(12);
// a gente que vem depois dele: famílias de todos os povos
const POVOS12_G = [["homem", { tunica: "#5f9a6a", manto: "#3f7a50", pele: 4, cabelo: "#14100c", barba: 1 }], ["mulher", { tunica: "#e8c06a", manto: "#c98a3a", pele: 4, cabelo: "#14100c", veu: 0, longo: 1 }], ["homem", { tunica: "#c9874a", manto: "#8a5a3a", pele: 0, cabelo: "#8a5a2c", barba: 1 }], ["mulher", { tunica: "#7fb8a8", manto: "#e8d8b8", pele: 0, cabelo: "#b5793c", veu: 0, longo: 1 }], ["homem", { tunica: "#a86a8a", manto: "#6f4460", pele: 2, cabelo: "#17100a", barba: 0 }], ["mulher", { tunica: "#d9825a", manto: "#f0c070", pele: 2, cabelo: "#17100a", veu: "#f3e2b0" }], ["menino", { tunica: "#e5744f", manto: "#e5744f", pele: 1 }], ["menina", { tunica: "#9a84c8", manto: "#9a84c8", pele: 4, cabelo: "#17100a" }], ["idoso", { tunica: "#b5c08a", manto: "#7f8a5a", pele: 1 }], ["menina", { tunica: "#f0b04a", manto: "#f0b04a", pele: 0 }], ["idosa", { tunica: "#d8b0a0", manto: "#9a6f7a", pele: 3 }], ["menino2", { tunica: "#6fb0c0", manto: "#6fb0c0", pele: 2 }]];
const povoG = (t, i, x, y, s, o = {}) => { const [tp, roupa] = POVOS12_G[i % 12]; return P(tp, x, y, s, t, { k: i * 1.37 + 0.6, pose: ["alegria", "acena", "peito", "abre"][i % 4], cara: i % 3 ? "riso" : "feliz", dir: i % 2 ? -1 : 1, ...o, roupa }); };
// o caminho de luz que vai até o horizonte
const trilhaG = (t, u, y0 = 1300, y1 = 930, x1 = 640) => `<g style="mix-blend-mode:screen"><path d="M${n1(540 - 210)} ${y0} Q${n1(400)} ${n1(lerp(y0, y1, 0.55))} ${n1(x1 - 10)} ${n1(lerp(y0, y1, u))} L${n1(x1 + 10)} ${n1(lerp(y0, y1, u))} Q${n1(680)} ${n1(lerp(y0, y1, 0.55))} 750 ${y0}Z" fill="#ffe08a" opacity=".75"/></g>` + vezes(12, (i) => { const v = (t * 0.35 + i / 12) % 1; return v > u ? "" : clarao(lerp(540, x1, v) + S(i * 2.3) * 90 * (1 - v), lerp(y0, y1, v), 46 * (1 - 0.6 * v), 0.9 * S(PI * v)); });
const luzDeG = (t, x = 540, y = 330, r = 460, o = 0.9) => vozG(t, x, y, r, { o }) + feixe(x, y - 500, x, 1320, 60, 360, 0.26);
// pedras na mão e o altar que sobe pedra por pedra
const pedraMaoG = `<rect x="-52" y="-46" width="84" height="54" rx="22" fill="#b3a798"/><path d="M-34 -34 h36" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/>`;
const altarG12 = (t, x, y, s, u, fogo) => g(x, y, 1, altarG(t, s, { u, fogo }));
POSES.cruzados12G = (t) => ({ d: [-22, -112 + S(t * 2) * 2], e: [26, -104 + S(t * 2) * 2], frente: 1 });
// vulto: a figura vira sombra de uma cor só
const PAREDE_SOMBRA_G = "#2a1f3a";
const vultoG = (c, o = 0.55, cor = PAREDE_SOMBRA_G) => op(o, c.replace(/(fill|stroke)="(?!none|url)[^"]*"/g, `$1="${cor}"`));
const leitoG = (t, x, y, s, n, o = {}) => g(x, y, s, `<rect x="-190" y="-54" width="380" height="60" rx="14" fill="#c98f4a"/><rect x="-190" y="-74" width="380" height="34" rx="16" fill="#fdf6e6"/><path d="M-176 6 V30 M176 6 V30" stroke="#8a5a2a" stroke-width="22" stroke-linecap="round"/>`) + quemG(n, x, y - 30 * s, s * 0.98, t, { pose: "cobre", cara: "triste", ajoelha: 1, voa: 0, ...o });
// o deserto na saída do Egito, com o rio e as pirâmides para trás
const fronteira2G = (c, t, o = {}) => sulG(c, t, { ...o, fundo: `<path d="M-1500 1100 V1058 Q400 1036 2600 1058 V1100Z" fill="#8fbf6c"/>` + piramideG(-60, 1056, 130, 140, ["#efcf94", "#d5ac6e"]) + piramideG(170, 1056, 90, 96, ["#e8c589", "#cda264"]) + vezes(7, (i) => g(-260 + i * 110, 1062, 0.36, palmeira(t, i))) + (o.fundo ?? "") });
POSES.queixo12G = (t) => ({ d: [30, -166 + S(t * 2) * 2], e: [-30, -104], frente: 1 });
POSES.dedo12G = (t) => ({ d: [108, -196 + S(t * 5) * 8], e: [-58, -84] });
POSES.abanaG = (t) => ({ d: [96 + S(t * 3) * 12, -150], e: [60 + S(t * 3) * 12, -130], frente: 1 });
POSES.mostraFarG = (t) => ({ d: [40, -30 + S(t * 3) * 6], e: [-58, -84] });
