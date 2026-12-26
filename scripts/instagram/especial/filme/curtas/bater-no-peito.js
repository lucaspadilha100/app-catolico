// inclui: pecas-abril-2.js
const TITULO = "Bater no peito na Missa";
POSES.batePeito = (t) => { const u = Math.max(0, S(t * 5.2)); return { d: [10 + 30 * u, -122 - 14 * u], e: [-62, -76], frente: 1 }; };
const PUBLICANO = { tunica: "#c9a25a", manto: "#6f7f6a", faixa: "#5c4a2a", cabelo: "#2e1d10" };
const TEMPLO = (c, t) => ret("#cdb68c") + cam(c, `<rect x="-900" y="-500" width="2900" height="1640" fill="#e0cb9e"/>${vezes(7, (i) => `<rect x="${-420 + i * 300}" y="-200" width="92" height="1340" fill="#f0e2c0"/><rect x="${-420 + i * 300 + 60}" y="-200" width="32" height="1340" fill="#000" opacity=".07"/><rect x="${-436 + i * 300}" y="240" width="124" height="44" fill="#d9b25a"/>`)}`, 0.8) + cam(c, `<rect x="-900" y="1130" width="2900" height="1300" fill="#c9ac7a"/>`);
const francisco = (x, y, s, t, o = {}) => { const q = { k: 2, cara: "feliz", ...o, roupa: { tunica: "#fffdf8", manto: "#fffdf8", estola: "", faixa: "#e6dfcf", pele: 0, cabelo: "#f1eee6", calvo: 1 } }; return P("padre", x, y, s, t, q) + junto("padre", x, y, s, t, q, g(0, -218, 1, `<path d="M-40 -42 Q0 -78 40 -42 Q0 -56 -40 -42Z" fill="#fffdf8" stroke="#e2d9c4" stroke-width="4"/>`) + `<path d="M0 -160 V-108" stroke="#c9d2d8" stroke-width="4"/><path d="M0 -112 V-84 M-10 -102 H10" stroke="#aab6bd" stroke-width="7" stroke-linecap="round"/>`); };
const AGOSTINHO = (x, y, s, t, o = {}) => bispo(x, y, s, t, { cara: "feliz", ...o, roupa: { pele: 3, cabelo: "#4a3524", barba: 1, aureola: 1 } });
const planos = [
  { f: 0, t: "Por que batemos no peito na Missa?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Bater no peito", "na Missa", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, povo(t, [["mulher", 220, 2.2], ["menino", 540, 2.7], ["homem2", 860, 2.2]], () => ({ cara: "reza", dir: -1, pose: "batePeito" }), 1580));
  }, AB) },
  K(1, "É no começo, quando pedimos perdão.", nave(ALVO, { semAltar: 0 }), (t) => casula(ALVO, 310, 1260, 2.3, t, { cara: "reza", cima: -0.2, dir: -1, pose: "batePeito" }), { tr: "funde" }),
  K(1, "Nós dizemos: “por minha culpa.”", nave(ALVO), (t) => P("mulher2", 540, 1250, 2.8, t, { cara: "reza", fala: 1, dir: -1, pose: "batePeito" }), { tr: "desliza", som: [[0.4, "batida"]] }),
  K(2, "Repare bem: minha!", nave(ALVO), (t) => P("menino2", 540, 1300, 3.7, t, { cara: "surpresa", cima: 0.2, dir: -1, pose: "batePeito" }), { tr: "corte" }),
  K(2, "Não é do irmão, nem do vizinho.", praca("dia", 540, 1), (t) => P("menino", 380, 1290, 3, t, { cara: "surpresa", olhar: 0.5, pose: "aponta" }) + P("menina", 830, 1290, 2.6, t, { dir: -1, cara: "surpresa", olhar: 0.5, pose: "peito" }), { tr: "desliza" }),
  K(2, "O Papa Francisco dizia que custa admitir isso,", nave(ALVO), (t) => clarao(540, 740, 480, 0.8) + francisco(540, 1250, 2.7, t, { fala: 1, pose: "maos" }), { tr: "funde" }),
  K(2, "mas faz muito bem!", nave(ALVO), (t) => feixe(540, -100, 540, 1050, 80, 320, 0.6) + P("homem", 540, 1250, 2.8, t, { cara: "feliz", cima: 0.4, pose: "peito" }) + coracao(540, 940, 1.2, t), { tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "Jesus contou de um homem que rezava longe,", TEMPLO, (t) => P("homem", 780, 1250, 1.8, t, { cara: "triste", cima: -0.6, pose: "peito", roupa: PUBLICANO }), { tr: "funde" }),
  K(3, "sem levantar os olhos.", TEMPLO, (t) => P("homem", 540, 1255, 2.9, t, { cara: "triste", cima: -0.9, inclina: 6, pose: "maos", roupa: PUBLICANO }), { tr: "funde" }),
  K(3, "Ele “batia no peito” e pedia perdão.", TEMPLO, (t) => feixe(700, -100, 540, 1050, 80, 320, 0.5) + P("homem", 540, 1250, 2.7, t, { cara: "reza", cima: -0.4, dir: -1, pose: "batePeito", roupa: PUBLICANO }), { tr: "luz", som: [[0.3, "batida"]] }),
  K(3, "E voltou perdoado!", campo("ouro"), (t) => raios(860, 400, 800, t, 20, 0.35) + P("homem", 440 + t * 50, 1240, 2.6, t, { anda: "anda", cara: "riso", cima: 0.3, olhar: 0.4, pose: "abre", roupa: PUBLICANO }), { tr: "luz", som: [[0.1, "passaros"], [0.2, "passos"]] }),
  K(4, "Santo Agostinho já via esse gesto", (c, t) => cenaculo(c, t, {}), (t) => AGOSTINHO(270, 1240, 2, t, { olhar: 0.6, fala: 1, pose: "maos" }) + povo(t, [["mulher", 640, 1.85], ["homem2", 860, 1.85]], () => ({ cara: "reza", cima: 0.1, dir: -1, pose: "batePeito" })), { z: [1, 1.04, 540, 900], tr: "desliza" }),
  K(4, "há mais de mil e seiscentos anos.", (c, t) => cenaculo(c, t, { noite: 1 }), (t) => clarao(540, 760, 560, 0.8) + AGOSTINHO(540, 1240, 2.15, t, { cara: "feliz", dir: -1, pose: "batePeito" }) + g(900, 1150, 1.6, vela(t)), { tr: "funde", som: [[0.1, "coro"]] }),
  K(5, "Não precisa bater com força.", nave(ALVO), (t) => P("menina2", 540, 1300, 3.5, t, { cara: "feliz", cima: 0.2, dir: -1, pose: "batePeito" }), { tr: "sobe" }),
  K(5, "O que Deus quer é um coração arrependido.", ceuLuz("ouro", 700, 900), (t) => P("jesus", 700, 1245, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.5, pose: "estende" }) + P("homem2", 300, 1255, 2.3, t, { cara: "reza", cima: 0.2, pose: "peito" }) + coracao(310, 1000, 1, t), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "E o pecado grave, leve à Confissão.", nave(ROXO), (t) => clarao(540, 700, 480, 0.8) + alva(330, 1245, 2.3, t, { cara: "feliz", olhar: 0.6, pose: "estende" }) + P("mulher2", 780, 1255, 2.2, t, { dir: -1, cara: "reza", cima: -0.3, pose: "ora" }), { tr: "funde" }),
  K(7, "No domingo, bata no peito sem pressa.", nave(ALVO), (t) => povo(t, [["idoso", 300, 2.2], ["menina", 760, 2.8]], () => ({ cara: "reza", cima: 0.1, dir: -1, pose: "batePeito" })), { tr: "desliza", som: [[0.3, "batida"]] }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 420, 1000)([540, 820, 1.06], t) + povo(t, [["menino", 310, 3], ["mulher", 740, 2.5]], () => ({ cara: "reza", cima: 0.3, pose: "peito" }), 1430), "O Evangelho da Missa no app."), t: "Meu Deus, tende piedade de mim!" },
];
