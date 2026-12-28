// inclui: pecas-quaresma.js
const TITULO = "Esmola sem trombeta";
const VAIDOSO = { tunica: "#3f8f8a", manto: "#e0b04a", faixa: OURO, pele: 3, cabelo: "#3a2413", barba: 0 };
const POBRE = { tunica: "#a59a82", manto: "#8a8f9c", faixa: "#6b6255", pele: 0, cabelo: "#8a5527", barba: 1 };
const palmaAberta = (cor, dentro = "", r = 0, s = 1) => g(0, 0, s, `<rect x="-52" y="40" width="104" height="420" rx="40" fill="#c97a4a"/><path d="M50 22 L104 -36" stroke="${cor}" stroke-width="38" stroke-linecap="round"/>${[[-50, -96], [-17, -126], [17, -124], [50, -98]].map(([x, y]) => `<path d="M${x * 0.9} -20 L${x} ${y}" stroke="${cor}" stroke-width="32" stroke-linecap="round"/>`).join("")}<ellipse rx="68" ry="66" fill="${cor}"/>${dentro}`, r);
const olhinhos = (fecha) => fecha ? `<path d="M-34 -6 q14 12 28 0 M8 -6 q14 12 28 0" stroke="${TINTA}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-12 24 q12 10 24 0" stroke="${TINTA}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<circle cx="-20" cy="-4" r="9" fill="${TINTA}"/><circle cx="22" cy="-4" r="9" fill="${TINTA}"/><path d="M-14 22 q14 12 28 0" stroke="${TINTA}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const vilaNoite = (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 800), 0.12) + cam(c, vezes(6, (i) => g(-120 + i * 260, 1090, 1, casa(230, 300 + (i % 3) * 70, ["#8b7f9c", "#7c7192", "#93879f", "#82779a"][i % 4], { luz: 0.7 }))), 0.7) + cam(c, `<path d="M-900 1080 H2100 V2400 H-900Z" fill="#4f4a78"/><path d="M-900 1180 Q540 1140 2100 1180 V1330 Q540 1300 -900 1340Z" fill="#6a6494"/>`);

const planos = [
  { f: 0, t: "Você toca trombeta quando ajuda alguém?", limpo: 1, som: [[0.3, "estouro"], [0.9, "estouro"]], d: abertura("Esmola", "sem trombeta", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return mercado(c, t) + cam(c, clarao(540, 1050, 520, 0.7) + P("homem", 260, 1560, 2.6, t, { cara: "riso", olhar: 0.6, cima: 0.2, pose: "oferece", roupa: VAIDOSO }) + trombeta(400, 1130, 1.15, t, -10) + P("menina", 930, 1600, 2.3, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: 0.3, pose: "procura", k: 4 }));
  }, "O Evangelho em desenho") },
  Q(1, "Jesus falou disso no Sermão da Montanha:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return colinas(c, t, "dia") + cam(c, clarao(540, 720, 640, 0.85) + `<path d="M200 1200 Q540 1010 880 1200Z" fill="#7fb46a"/>` + P("jesus", 540, 1120, 2.4, t, { fala: 1, cara: "feliz", pose: "abre", olhar: S(t * 3) * 0.5 }) + [["pedro", 110, 1250, 2], ["mulher", 300, 1290, 1.9], ["andre", 800, 1290, 1.9], ["menino", 980, 1290, 2.3]].map(([p, x, y, s], i) => P(p, x, y, s, t, { dir: x < 540 ? 1 : -1, cara: "feliz", olhar: 0.6, cima: 0.5, pose: i % 2 ? "maos" : "peito", k: i * 2 + 1 })).join(""));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q(1, "“não mandes tocar a trombeta diante de ti”.", (t, d) => {
    const h = d * 0.55, u = ease((t - h) / 0.5), c = zu(t, d, 1, 1.12, 540, 820);
    return mercado(c, t) + cam(c, clarao(540, 800, 560, 0.6) + g(lerp(0, 160, u), lerp(0, 330, u), 1, trombeta(420, 740, 1.1, t, lerp(-10, 24, u), u < 0.1 ? 1 : 0)) + P("homem", 290, 1240, 2.5, t, { cara: [[0, "riso"], [h, "surpresa"], [h + 0.7, "feliz"]], olhar: 0.5, pose: [[0, "oferece"], [h, "peito"]], roupa: VAIDOSO }));
  }, { som: [[0, "estouro"], [1.7, "batida"]] }),
  Q(2, "Hoje, a trombeta pode ser uma foto", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), f = (t % 1.1) / 0.3;
    return colinas(c, t, "tarde") + cam(c, clarao(540, 800, 560, 0.7) + P("homem2", 350, 1240, 2.5, t, { cara: "riso", olhar: -0.3, cima: 0.4, pose: "apontaAlto", mao: celular(0.62, `<circle cy="-20" r="28" fill="#8b5a3c"/><path d="M-40 60 Q0 0 40 60Z" fill="#5d86b5"/>`, 10) }) + P("homem", 780, 1240, 2.2, t, { dir: -1, cara: [[0, "surpresa"], [1, "triste"]], olhar: 0.3, cima: -0.3, pose: "carrega", mao: g(-20, 0, 0.9, pao(1)), roupa: POBRE, k: 4 })) + (f < 1 ? ret("#fff", 0.55 * (1 - f)) : "");
  }, { tr: "desliza", som: [[0.1, "estouro"], [1.2, "estouro"]] }),
  Q(2, "ou aquela frase: “Fui eu que dei!”", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return casaDentro(c, t) + cam(c, clarao(540, 760, 560, 0.7) + P("mulher", 340, 1240, 2.5, t, { cara: "riso", fala: 1, olhar: 0.5, pose: "peito" }) + P("mulher2", 800, 1245, 2.3, t, { dir: -1, cara: [[0, "surpresa"], [1.4, "serio"]], olhar: 0.5, pose: "maos", k: 4 }) + g(590, 450, 0.92 * pop(t, 0.3, 0.45), `<path d="M-290 -90 Q-290 -140 -240 -140 H240 Q290 -140 290 -90 V30 Q290 80 240 80 H-120 L-190 160 L-190 80 H-240 Q-290 80 -290 30Z" fill="#fff"/>` + txt(0, -30, 92, "Fui eu!", RUBRO)));
  }, { som: [[0.4, "estouro"]] }),
  Q(3, "“Que a tua mão esquerda não saiba", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 760);
    return ret("#5a6a9a") + clarao(540, 720, 900, 0.8) + raios(540, 720, 1300, t, 26, 0.25) + cam(c, g(320, 900, 1.6 * pop(t, 0, 0.5), `<g transform="scale(-1 1)">${palmaAberta("#e3ad7d", "", S(t * 3) * 5)}</g>` + g(0, 0, 1, olhinhos(t > 0.7), -S(t * 3) * 5)) + g(780, 940, 1.35, palmaAberta("#e3ad7d", "", S(t * 2) * 3)));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  Q(3, "o que faz a tua mão direita.”", (t, d) => {
    const c = zu(t, d, 1, 1.14, 600, 760);
    return ret("#5a6a9a") + clarao(760, 720, 900, 0.9) + raios(760, 720, 1300, t, 26, 0.3) + cam(c, g(280, 940, 1.35, `<g transform="scale(-1 1)">${palmaAberta("#e3ad7d", "", S(t * 2) * 3)}</g>` + olhinhos(1)) + g(760, 880, 1.6, palmaAberta("#e3ad7d", moeda(-22, 8, 1.05) + moeda(22, 2, 1.05) + moeda(0, -26, 1.05), S(t * 3) * 5)) + faiscas(760, 860, t, 0.2, 16, 340));
  }, { som: [[0.2, "estouro"]] }),
  Q(4, "Ajude por amor, não por aplauso.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return vilaNoite(c, t) + cam(c, clarao(560, 860, 520, 0.8) + P("mulher2", 330, 1240, 2.4, t, { cara: "feliz", olhar: 0.6, pose: "oferece", mao: g(20, -4, 0.75, cesto(g(-36, -36, 1, pao(1)) + g(30, -40, 1, pao(1)))) }) + P("homem", 800, 1240, 2.2, t, { dir: -1, cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.6, pose: "maos", roupa: POBRE, k: 4 }) + coracao(560, 480 + S(t * 3) * 8, 1.1 * pop(t, 0.6, 0.45), t));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  Q(4, "É amor de irmão, e também é justiça.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.4) / 0.7);
    return casaDentro(c, t) + cam(c, clarao(540, 880, 640, 0.85) + P("idosa", 200, 1130, 2.2, t, { cara: "riso", olhar: 0.5, pose: "maos" }) + P("homem", 540, 1130, 2.4, t, { cara: "feliz", olhar: S(t * 2) * 0.5, pose: "maos", roupa: POBRE, k: 3 }) + P("mulher2", 880, 1130, 2.2, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "maos", k: 5 }) + g(540, 1130, 1.3, mesa(410)) + [0, 1, 2].map((i) => g(lerp(540, 220 + i * 320, u), 1068 - 60 * S(u * PI), 1.7, pao(1))).join(""));
  }, { tr: "luz", som: [[0.4, "estouro"]] }),
  Q(5, "O Pai do céu vê o que ninguém viu.", (t, d) => {
    const u = ease((t - 0.7) / 0.6), c = zu(t, d, 1.05, 1.12, 540, 820);
    return vilaNoite(c, t) + op(u, feixe(540, -300, 540, 1240, 60, 330, 0.8) + clarao(540, 240, 800, 1) + raios(540, 240, 1300, t, 26, 0.5)) + cam(c, P("mulher2", 540, 1240, 2.6, t, { cara: [[0, "feliz"], [0.9, "riso"]], cima: [[0, -0.2], [0.8, 0.7]], olhar: 0.1, pose: [[0, "maos"], [0.9, "peito"]] }));
  }, { som: [[0.7, "coro"]] }),
  Q(6, "E dá para repartir muita coisa:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 880, 640, 0.8) + g(540, 1150, 2, cesto([[-50, -40, () => pao(1.1)], [0, -56, () => `<circle r="26" fill="#e2583e"/>`], [46, -40, () => pao(1.1)], [-20, -80, () => `<path d="M-18 24 V-30 H18 V24Z" fill="#5fb4dc"/><rect x="-10" y="-42" width="20" height="14" fill="#3f7fb8"/>`], [24, -84, () => `<circle r="22" fill="#f0a93a"/>`]].map(([x, y, f], i) => g(x, y + salto(t, 0.1 + i * 0.16, 60, 0.5), pop(t, 0.1 + i * 0.16, 0.4), f())).join(""))) + P("menino", 180, 1300, 2.4, t, { cara: "riso", olhar: 0.6, pose: "alegria" }) + P("menina2", 900, 1300, 2.4, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos", k: 3 }));
  }, { tr: "luz", som: [[0.2, "estouro"], [0.6, "estouro"]] }),
  Q(6, "pão, roupa e até o nosso tempo.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 860, 620, 0.8) + g(740, 1190, 0.95, cama("")) + P("idoso", 850, 1140, 2, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "maos", k: 2 }) + g(740, 1190, 0.95, `<path d="M-320 -66 H320 V30 H-320Z" fill="#c98a5a"/><path d="M-320 -66 H320 V-40 H-320Z" fill="#fff"/>`) + P("homem2", 330, 1245, 2.4, t, { cara: "riso", fala: 1, olhar: 0.6, pose: "estende" }) + P("menina", 120, 1290, 2.2, t, { cara: "riso", olhar: 0.6, pose: "maos", k: 5 }));
  }, { som: [[0.1, "passos"]] }),
  Q(7, "Nesta semana, ajude alguém em segredo", (t, d) => {
    const x = lerp(200, 520, ease(t / (d * 0.7))), c = zu(t, d, 1, 1.1, 540, 820);
    return vilaNoite(c, t) + cam(c, g(860, 1180, 1.25, casa(300, 420, "#c9b08e", { luz: 1 })) + clarao(860, 1000, 380, 0.7) + (t > d * 0.62 ? g(700, 1240, 1, cesto(g(-36, -36, 1, pao(1)) + g(30, -40, 1, pao(1)))) : "") + P("homem2", t > d * 0.75 ? lerp(520, 420, ease((t - d * 0.75) / 0.6)) : x, 1240, 2.4, t, { anda: t < d * 0.6 ? "anda" : 0, cara: "feliz", olhar: 0.6, pose: t < d * 0.6 ? undefined : [[0, "estende"], [d * 0.75, "peito"]], mao: t < d * 0.62 ? g(20, 0, 0.8, cesto(g(-36, -36, 1, pao(1)) + g(30, -40, 1, pao(1)))) : "" }));
  }, { tr: "desliza", som: [[0, "passos"], [1.6, "batida"]] }),
  Q(7, "e não conte nem para o cachorro!", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 840);
    return casaDentro(c, t) + cam(c, clarao(540, 860, 560, 0.8) + P("homem2", 330, 1240, 2.6, t, { cara: "riso", olhar: 0.6, cima: -0.4, pose: "peito" }) + g(740, 1260, [-2.1, 2.1], cachorro(t)) + txt(770, 760 + S(t * 4) * 8, 150 * Math.max(0.01, pop(t, 0.4, 0.45)), "?", RUBRO));
  }, { som: [[0.5, "risada"]] }),
  { f: 8, ...fecho((t, d) => vilaNoite([540, 800, 1.05], t) + clarao(540, 300, 800, 1) + raios(540, 300, 1300, t, 26, 0.4) + P("mulher2", 540, 1300, 2.7, t, { cara: "reza", pose: "ora" }), "O Evangelho de cada dia no app."), t: "Pai, ensinai-nos a repartir!" },
];
