// inclui: ../../roteiros/lc-5-12-16.js
// a cena: fundo, câmera de a para b e o que vai dentro; [parte, frase] reaproveita uma cena já desenhada
const M8 = (v, t, d, o = {}) => (Array.isArray(d) ? { f: v, ref: `Mt 8,${v}`, t, usa: d, ...o } : { f: v, ref: `Mt 8,${v}`, t, d, ...o });
const C8 = (v, txt, fundo, a, b, dentro, o = {}, sobre) => M8(v, txt, (t, d) => { const u = ease(t / d), c = [0, 1, 2].map((i) => lerp(a[i], b[i], u)); return fundo(c, t, d) + cam(c, dentro(t, d)) + (sobre ? sobre(t, d) : ""); }, o);
// [quem, x, y, escala, pose, cara, mais]: cada um olha para o meio da cena
const gente8m = (t, ...l) => l.map((q, i) => { const [n, x, y, s, pose = "parado", cara = "feliz", o = {}] = q, p = { dir: x > 540 ? -1 : 1, olhar: 0.6, k: i * 1.9 + 1, pose, cara, ...o }; return typeof n === "function" ? n(x, y, s, t, p) : P(n, x, y, s, t, p); }).join("");
POSES.abraca8m = (t) => ({ d: [78, -128 + S(t * 2) * 3], e: [-46, -100], frente: 1 });
POSES.junto8m = (t) => ({ d: [14, -130 + S(t * 2) * 2], e: [-14, -118 + S(t * 2) * 2], frente: 1 });
POSES.baixa8m = (t) => ({ d: [96, -112 + S(t * 2) * 3], e: [-54, -84] });
POSES.mostra8m = (t) => ({ d: [108, -138 + S(t * 3) * 4], e: [-56, -82] });
// a descida do monte: a encosta vem da esquerda, com a cidade e o lago lá embaixo
const encosta = (x) => 1010 + x * 0.2;
const descida = (c, t, n = "dia") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-160 + t * 14, 330, 1) + nuvem(780 + t * 9, 250, 0.8), 0.2) + cam(c, monte(900, 50, 1, "#a9c4c0"), 0.3) + cam(c, `<rect x="-1300" y="900" width="3900" height="330" fill="#5fb0d6"/>${vezes(12, (i) => `<path d="M${n1(-700 + i * 200 + S(t * 1.5 + i) * 16)} ${930 + (i % 3) * 34} q26 -8 52 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`)}` + vezes(6, (i) => g(620 + i * 170, 1090, 0.5, casa(200, 230 + (i % 3) * 40, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))), 0.6) + cam(c, `<path d="M-1300 ${encosta(-1300)} L1900 ${encosta(1900)} V2600 H-1300Z" fill="#7fbb66"/><path d="M-1300 ${encosta(-1300) + 60} L1900 ${encosta(1900) + 60} V${encosta(1900) + 190} L-1300 ${encosta(-1300) + 190}Z" fill="#efd9a0"/>` + g(-330, encosta(-330) + 10, 1.3, arvore(t, 1)) + g(1330, encosta(1330) + 10, 1.1, arvore(t, 3)) + vezes(11, (i) => g(-460 + i * 190, encosta(-460 + i * 190) + 250, 0.85, flor(t, i, ["#ffd166", "#ff8fa6", "#fff"][i % 3]))));
const desce = (t, q, x, s, o = {}) => (typeof q === "function" ? q : (a, b, c, d, e) => P(q, a, b, c, d, e))(x, encosta(x) + 130 + (o.dy ?? 0), s, t, { dir: 1, anda: "anda", olhar: 0.5, ...o });
const planos = [
  C8(1, "Quando Jesus desceu do monte,", (c, t) => descida(c, t), [470, 800, 1.02], [610, 810, 1.05], (t) => { const x = 330 + t * 115; return clarao(x, 850, 460, 0.7) + desce(t, "pedro", x - 330, 1.95, { cara: "riso", k: 3 }) + desce(t, "jesus", x, 2.25, { cara: "feliz" }) + desce(t, "menina", x + 290, 1.95, { cara: "riso", anda: "corre", k: 5 }) + desce(t, "andre", x - 580, 1.9, { cara: "feliz", k: 6 }); }, { tr: "luz", som: [[0, "passos"], [0.4, "passaros"], [0.8, "passos"]] }),
  C8(1, "uma grande multidão o seguiu.", (c, t) => descida(c, t, "ouro"), [430, 790, 1.02], [540, 800, 0.98], (t) => { const x = t * 70; return [["idosa", -390], ["homem2", -170], ["mulher", 90], ["idoso", 330], ["menino", 520], ["mulher2", 720], ["homem", 950], ["pastor", 1190]].map(([q, dx], i) => desce(t, q, dx + x, q === "menino" ? 1.75 : 1.8, { cara: i % 2 ? "riso" : "feliz", dy: (i % 2) * 34 - 20, k: i * 1.7 })).join("") + g(200 + x, encosta(200 + x) + 210, 1, ovelha(t * 2)); }, { tr: "desliza", som: [[0, "passos"], [0.3, "passos"], [0.6, "passos"], [0.9, "risada"]] }),
  M8(2, "Um leproso veio até ele", ["lc-5-12-16", "quando apareceu um homem coberto de lepra."], { musica: "sereno", tr: "funde", som: [[0.2, "sombra"], [0.8, "passos"]] }),
  C8(2, "e o adorou, dizendo:", rua, [540, 830, 1.04], [540, 850, 1.16], (t) => clarao(760, 840, 640, 0.95) + raios(760, 800, 820, t, 20, 0.25) + P("jesus", 770, 1205, 2.3, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7, cima: -0.5 }) + P("leproso", 330, 1240, 2.15, t, { ajoelha: 1, pose: "junto8m", cara: "reza", tomba: lerp(0, 12, ease((t - 0.2) / 0.7)), olhar: 0.6, cima: -0.5 }), { som: [[0.3, "coro"]] }),
  M8(2, "“Senhor, se quiseres,", ["lc-5-12-16", "“Senhor, se quiseres,"], {}),
  M8(2, "podes me deixar limpo.”", ["lc-5-12-16", "podes me deixar limpo.”"], { som: [[0.15, "agua"], [0.7, "coro"]] }),
  M8(3, "Jesus estendeu a mão,", ["lc-5-12-16", "Jesus estendeu a mão,"], { tr: "desliza", som: [[0.3, "sombra"]] }),
  M8(3, "tocou nele e disse:", ["lc-5-12-16", "tocou nele e disse:"], { som: [[0.4, "explosao"]] }),
  M8(3, "“Eu quero: fica limpo.”", ["lc-5-12-16", "“Eu quero: fica limpo.”"], { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  M8(3, "E logo a lepra desapareceu,", ["lc-5-12-16", "No mesmo instante"], { tr: "luz", som: [[0.15, "vento"], [0.6, "explosao"]] }),
  M8(3, "e o homem ficou limpo.", ["lc-5-12-16", "a lepra desapareceu."], { som: [[0.3, "risada"], [0.9, "passaros"]] }),
  C8(4, "Então Jesus lhe disse:", rua, [540, 820, 1.04], [540, 820, 1.14], (t) => clarao(420, 860, 560, 0.8) + limpo(780, 1230, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("jesus", 330, 1225, 2.4, t, { pose: "mostra8m", fala: 1, cara: "feliz", olhar: 0.7 }), { tr: "funde", som: [[0.2, "passaros"]] }),
  M8(4, "“Cuidado, não digas isso a ninguém.", ["lc-5-12-16", "que não contasse isso a ninguém e disse:"], { som: [[0.6, "sombra"], [0.9, "risada"]] }),
  M8(4, "Mas vai, mostra-te ao sacerdote", ["lc-5-12-16", "“Vai, apresenta-te ao sacerdote"], { tr: "desliza", som: [[0, "passos"], [0.8, "passos"]] }),
  M8(4, "e apresenta a oferta", ["lc-5-12-16", "e oferece pela tua purificação"], { som: [[0.3, "passaros"]] }),
  M8(4, "que Moisés ordenou,", ["lc-5-12-16", "o que Moisés mandou,", "#c9563f", "#8a6a45"], { tr: "funde", som: [[0.15, "vento"]] }),
  M8(4, "para que sirva de testemunho para eles.”", ["lc-5-12-16", "para que sirva de testemunho para eles.”"], { som: [[0.3, "coro"]] }),
];
