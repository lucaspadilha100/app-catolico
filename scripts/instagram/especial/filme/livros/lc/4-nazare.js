// inclui: ../../roteiros/lc-4-14-22.js
const N4 = (f, v, t, d, o = {}) => ({ f, ref: `Lc 4,${v}`, t, d, ...o });
const JA = (f, v, t, usa, o = {}) => ({ f, ref: `Lc 4,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const vem = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
POSES.noPeito = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
POSES.bracos = () => ({ d: [-34, -112], e: [34, -104], frente: 1 });
POSES.mexe = (t) => ({ d: [40 + S(t * 7) * 16, -112 + C(t * 7) * 6], e: [-34, -100], frente: 1 });
POSES.cajado4 = (t) => ({ d: [84, -150 + S(t * 2) * 2], e: [-62, -76] });
const ELIAS = { roupa: { cabelo: "#6b5d50", tunica: "#c79a62", manto: "#8f6a96", bagunca: 0 } };
const elias = (x, y, s, t, o = {}) => P("joao", x, y, s, t, { cara: "feliz", k: 8, ...o, ...ELIAS });
// Eliseu, calvo (2Rs 2,23) e com o manto que recebeu de Elias (2Rs 2,13)
const eliseu = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { cara: "feliz", k: 6, ...o, roupa: { tunica: "#e2c48a", manto: "#8f6a96", faixa: "#5f4666", cabelo: "#a89a8c", calvo: 1, pele: 2 } });
const NAAMAN = { tunica: "#2f8a86", manto: "#c8583c", faixa: "#e8b84a", turbante: "#f4e6c4", cabelo: "#2a1c14", barba: 1, pele: 2 };
const VIUVA = { tunica: "#7d7488", manto: "#5a5168", veu: "#6a6078", faixa: "#463f54" };
const viuva = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { cara: "triste", ...o, roupa: { ...VIUVA, pele: o.pele ?? 2 } });
const cajado = (x, y, s) => g(x, y, s, `<path d="M0 60 V-250 Q0 -310 40 -310 Q78 -306 70 -262" stroke="#7d5331" stroke-width="17" fill="none" stroke-linecap="round"/>`);
const seca = (c, t, n = "tarde", quem = "") => cam(c, ceu(n), 0.08) + cam(c, monte(950, 60, 2, "#b8815a"), 0.35) + cam(c, `<path d="M-1200 1070 Q540 1030 2400 1070 V2400 H-1200Z" fill="#d2a26a"/>${vezes(30, (i) => { const x = -900 + (i % 10) * 270 + (Math.floor(i / 10) % 2) * 130, y = 1130 + Math.floor(i / 10) * 76; return `<path d="M${x} ${y} l70 26 l60 -30 m-60 30 l14 44 m-84 -70 l-54 34" stroke="#9a6c42" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; })}` + quem);
const galho = (s = 1) => g(0, 0, s, `<path d="M0 6 Q-14 -130 6 -230 M2 -120 Q-60 -150 -84 -220 M4 -160 Q60 -190 92 -260 M6 -230 Q-20 -270 -34 -320 M6 -230 Q30 -270 40 -330 M-60 -180 L-104 -176 M66 -206 L112 -200" stroke="#7a5638" stroke-width="20" fill="none" stroke-linecap="round"/>`);
const solDuro = (x, y, r, t) => clarao(x, y, r * 3.6, 0.9) + `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(t * 14)})">${vezes(12, (i) => `<path d="M0 ${n1(-r * 1.22)} V${n1(-r * 1.55)}" stroke="#ffe08a" stroke-width="${n1(r * 0.16)}" stroke-linecap="round" transform="rotate(${i * 30})"/>`)}</g><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="#fff2b8"/>`;
const talha = (cor = "#b5653f", s = 1) => g(0, 0, s, `<path d="M-52 0 Q-104 -90 -50 -156 H50 Q104 -90 52 0Z" fill="${cor}"/><rect x="-60" y="-174" width="120" height="24" rx="10" fill="#8f4d2e"/><path d="M-70 -84 Q0 -66 70 -84" stroke="#f0c890" stroke-width="9" fill="none"/>`);
const zangado = (t, lista) => lista.map(([n, x, y, s, o = {}], i) => P(n, x, y, s, t, { cara: "bravo", olhar: x < 540 ? 0.7 : 0.7, dir: x < 540 ? 1 : -1, k: i * 2 + 1, ...o })).join("");
const bolha = (x, y, s, c) => g(x, y, s, `<circle r="172" fill="#fff"/><clipPath id="bb${Math.round(x)}"><circle r="156"/></clipPath><g clip-path="url(#bb${Math.round(x)})">${c}</g>`);
const lago = (c, t, n = "dia", quem = "") => cam(c, ceu(n), 0.08) + cam(c, nuvem(100 + t * 14, 330, 1) + nuvem(860 + t * 9, 250, 0.8), 0.2) + cam(c, monte(900, 60, 1, "#9fc79a"), 0.35) + cam(c, `<rect x="-1200" y="960" width="3700" height="260" fill="#4aa9d8"/>${vezes(12, (i) => `<path d="M${n1(-800 + i * 240 + S(t * 2 + i) * 18)} ${1000 + (i % 3) * 46} q28 -14 56 0 t56 0" stroke="#dff3fd" stroke-width="7" fill="none" stroke-linecap="round"/>`)}` + g(660 + t * 14, 990, 0.42, barco(t)), 0.6) + cam(c, `<path d="M-1200 1150 Q540 1110 2400 1150 V2400 H-1200Z" fill="#e8cf98"/>` + [[-330, 1.1], [-90, 1], [900, 1], [1140, 1.1], [1360, 1]].map(([x, s], i) => g(x, 1160, s, casa(210, 240 + (i % 3) * 50, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))).join("") + quem);
// o alto do monte: a borda fica à direita, longe de Jesus
const beira = (c, t, n = "tarde", quem = "", b = 860) => cam(c, ceu(n), 0.08) + cam(c, nuvem(300 + t * 10, 420, 0.9) + nuvem(1000 - t * 10, 540, 0.8), 0.2) + cam(c, monte(1040, 50, 1, "#a79a6a"), 0.35) + cam(c, vezes(9, (i) => g(b - 80 + i * 150, 1440 + (i % 2) * 40, 0.4, arvore(t, i))), 0.7) + cam(c, `<path d="M-1400 1190 Q-200 1150 ${b - 60} 1180 Q${b + 30} 1190 ${b} 1270 L${b - 50} 1480 L${b + 10} 1700 L${b - 30} 2500 H-1400Z" fill="#a88a62"/><path d="M-1400 1190 Q-200 1150 ${b - 60} 1180 Q${b + 30} 1190 ${b} 1250 Q${b - 200} 1230 -1400 1260Z" fill="#8db866"/><path d="M${b - 60} 1330 l-120 40 M${b - 80} 1520 l-180 50 M${b - 20} 1700 l-140 30" stroke="#8a6e4a" stroke-width="14" stroke-linecap="round"/>` + quem);

const planos = [
  N4(1, 23, "Jesus lhes disse:", (t, d) => {
    const c = vem(t, d, 1, 1.12);
    return sinagoga(c, t) + cam(c, clarao(540, 800, 620, 0.7) + P("jesus", 540, 1150, 2.3, t, { pose: [[0, "maos"], [0.5, "peito"]], fala: 1, cara: "sereno", olhar: [[0, -0.5], [0.7, 0.5]] }) + plateia(t, (i) => ({ pose: i % 2 ? "peito" : "bracos", cara: i % 2 ? "serio" : "surpresa" })));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  N4(1, 23, "“Sem dúvida me aplicareis este provérbio:", (t, d) => {
    const c = [540 + S(t * 1.4) * 30, 760, 1.12];
    return sinagoga(c, t) + cam(c, P("jesus", 540, 1210, 2.6, t, { pose: "maos", fala: 1, cara: "sereno", olhar: S(t * 2) * 0.7 }) + P("homem2", 130, 1330, 2.4, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7, fala: 1, k: 1 }) + P("idoso", -150, 1310, 2.3, t, { pose: "bracos", cara: "serio", olhar: 0.7, k: 5 }) + P("homem", 980, 1330, 2.4, t, { dir: -1, pose: "bracos", cara: "serio", olhar: 0.7, k: 3 }));
  }, { som: [[0.3, "sombra"]] }),
  N4(1, 23, "‘Médico, cura-te a ti mesmo.", (t, d) => {
    const c = vem(t, d, 1.08, 1.2, 540, 820), e = t > d * 0.55 ? 1 : 0, y = e ? -Math.abs(S((t - d * 0.55) * 12)) * 26 * Math.exp(-(t - d * 0.55) * 3) : 0;
    return casaDentro(c, t) + cam(c, clarao(540, 820, 520, 0.6) + g(540, 1190 + y, 1, P("homem", 0, 0, 2.4, t, { pose: "mexe", cara: [[0, "triste"], [d * 0.55, "surpresa"]], olhar: [[0, 0.2], [d * 0.55, 0.7]], cima: -0.3, roupa: { tunica: "#e8efe6", manto: "#5f9a7a", faixa: "#3f6a54", turbante: "#f4ead0", barba: 1, cabelo: "#5a4636", pele: 1 } }) + `<path d="M-128 -640 Q0 -690 128 -632 L122 -588 Q0 -640 -126 -598Z" fill="#fff"/><rect x="42" y="-650" width="46" height="46" rx="8" fill="#fff" stroke="#e3d8c4" stroke-width="5"/>`) + P("menina", 850, 1250, 2, t, { dir: -1, pose: "oferece", mao: g(10, -4, 0.55, talha("#5f9ab8")), cara: "riso", olhar: 0.7, cima: 0.5, k: 4 }) + g(270, 1235, 0.9, `<rect x="-150" y="-60" width="300" height="90" rx="10" fill="#8a5a34"/>`) + g(200, 1175, 0.6, talha("#7aa85a")) + g(290, 1175, 0.75, talha()) + g(370, 1175, 0.5, talha("#e0a040")));
  }, { tr: "desliza", som: [[0.3, "batida"], [1.3, "risada"]] }),
  N4(1, 23, "Todas aquelas grandes coisas", (t, d) => {
    const c = vem(t, d, 1.02, 1.1), e = (i) => pop(t, 0.15 + i * 0.3, 0.5);
    return nazare(c, t) + cam(c, [["mulher", 160, 1230], ["homem", 420, 1210], ["idosa", 680, 1210], ["homem2", 930, 1230]].map(([p, x, y], i) => P(p, x, y, 2.05, t, { dir: x < 540 ? 1 : -1, fala: Math.floor(t / 0.4 + i) % 2, cara: i % 2 ? "surpresa" : "riso", pose: i % 2 ? "maos" : "noPeito", olhar: 0.6, k: i * 2 })).join(""))
      + bolha(270, 440, 0.95 * e(0), `<rect x="-200" y="-200" width="400" height="400" fill="#c9b3d8"/>${P("menino", 0, 190, 1.35, t, { pose: "parado", cara: "triste", tomba: 8 })}<path d="M-200 70 Q0 30 200 70 V200 H-200Z" fill="#d98a6a"/><path d="M-200 74 Q0 34 200 74" stroke="#fff3e0" stroke-width="20" fill="none"/>${vezes(3, (i) => `<circle cx="${70 + i * 22}" cy="${n1(-60 - ((t * 60 + i * 24) % 70))}" r="${9 + i * 3}" fill="#fff" opacity=".6"/>`)}`)
      + bolha(790, 440, 0.95 * e(1), `<rect x="-200" y="-200" width="400" height="400" fill="#bfe4f2"/>${P("menino", 0, 150, 1.15, t, { pose: "alegria", cara: "riso", cima: 0.4 })}`);
  }, { tr: "funde", som: [[0.15, "estouro"], [0.45, "estouro"]] }),
  N4(1, 23, "que ouvimos dizer que fizeste em Cafarnaum,", (t, d) => {
    const c = vem(t, d, 1, 1.1);
    return lago(c, t, "dia", clarao(540, 860, 520, 0.6) + P("jesus", 420, 1215, 2.2, t, { pose: "estende", cara: "sereno", olhar: 0.6 }) + P("menino", 700, 1235, 2.1, t, { dir: -1, pose: [[0, "peito"], [0.9, "alegria"]], cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.6, cima: 0.4, k: 3 }) + P("mulher", 170, 1225, 1.9, t, { pose: "ora", cara: "riso", olhar: 0.6, k: 5 })) + letreiro("Cafarnaum", 540, 310, 112, t, 0.3, OURO);
  }, { tr: "desliza", som: [[0.3, "agua"], [0.9, "coro"]] }),
  N4(1, 23, "faze-as também aqui na tua pátria.’”", (t, d) => {
    const c = vem(t, d, 1, 1.12);
    return nazare(c, t) + cam(c, P("jesus", 540, 1170, 2.2, t, { pose: "noPeito", cara: "sereno", olhar: S(t * 2) * 0.6 }) + P("homem", 150, 1240, 2, t, { pose: "maos", cara: "serio", fala: 1, olhar: 0.7, tomba: 5, k: 1 }) + P("mulher2", 930, 1240, 2, t, { dir: -1, pose: "maos", cara: "serio", fala: 1, olhar: 0.7, tomba: 5, k: 3 }) + P("homem2", -160, 1225, 2, t, { pose: "bracos", cara: "serio", olhar: 0.7, k: 5 }) + P("idosa", 1240, 1225, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, k: 7 })) + letreiro("Nazaré", 540, 310, 118, t, 0.3, OURO);
  }, { tr: "desliza", som: [[0.3, "batida"], [0.9, "batida"]] }),
  N4(2, 24, "E continuou: “Em verdade vos digo", (t, d) => {
    const c = vem(t, d, 1.12, 1.3, 540, 740);
    return sinagoga(c, t) + cam(c, clarao(540, 800, 700, 0.8) + P("jesus", 540, 1290, 3, t, { pose: "maos", fala: 1, cara: "sereno", olhar: [[0, -0.6], [d * 0.5, 0.5]] }));
  }, { som: [[0.3, "coro"]] }),
  N4(2, 24, "que nenhum profeta é bem recebido", (t, d) => {
    const x = 180 + Math.min(t, 1.2) * 150, u = ease((t - 0.9) / 0.35), c = vem(t, d, 1, 1.1);
    return nazare(c, t, "tarde") + cam(c, porta(t, 790, 1180, 1.35, 1 - u) + (u < 0.9 ? op(1 - u, P("homem2", 790, 1165, 1.6, t, { dir: -1, pose: "nega", cara: "bravo", olhar: 0.6 })) : "") + P("idoso", x, 1225, 2.2, t, { anda: t < 1.2 ? "anda" : 0, pose: t < 1.2 ? undefined : "cajado4", cara: [[0, "feliz"], [1, "surpresa"]], olhar: 0.7, roupa: { tunica: "#c9a06a", manto: "#8a6a48", faixa: "#5a4028", calvo: 0, longo: 1, cabelo: "#f1ece0", pele: 1 } }) + (t >= 1.2 ? cajado(x + 180, 1160, 1.25) : cajado(x + 130, 1160, 1.25)));
  }, { tr: "funde", som: [[0, "passos"], [0.9, "porta"]] }),
  JA(2, 24, "na sua pátria.", ["mc-6-1-6", "menos na sua terra,"], { som: [[0.2, "batida"], [0.5, "batida"]] }),
  N4(3, 25, "Em verdade vos digo que havia", (t, d) => {
    const c = vem(t, d, 1.1, 1);
    return sinagoga(c, t) + cam(c, clarao(540, 780, 620, 0.7) + P("jesus", 540, 1170, 2.4, t, { pose: [[0, "maos"], [0.4, "apontaAlto"]], fala: 1, cara: "sereno", olhar: S(t * 2) * 0.5 }) + P("menino", 230, 1290, 2, t, { ajoelha: 1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.7 }) + P("menina2", 850, 1290, 2, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.7, k: 3 }) + P("fariseu", -40, 1210, 2, t, { pose: "bracos", cara: "serio", olhar: 0.7, k: 4 }) + P("homem", 1120, 1210, 2, t, { dir: -1, pose: "bracos", cara: "serio", olhar: 0.7, k: 6 }));
  }, { tr: "desliza", som: [[0.3, "sombra"]], musica: "sereno" }),
  N4(3, 25, "muitas viúvas em Israel", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 780, 1.02];
    return nazare(c, t, "tarde") + multiplica("#8a86b8", 0.25) + cam(c, [[-260, 1190, 3], [30, 1220, 1], [330, 1190, 0], [640, 1220, 3], [930, 1190, 2], [1220, 1220, 1]].map(([x, y, pele], i) => viuva(x, y, 2 + (i % 2) * 0.1, t, { pele, pose: ["ora", "noPeito", "maos"][i % 3], olhar: 0.4, cima: i % 2 ? 0.3 : -0.2, k: i * 2 })).join("") + P("menina", 490, 1270, 1.7, t, { pose: "noPeito", cara: "triste", olhar: 0.5, cima: 0.6 }) + P("menino2", 1080, 1270, 1.7, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.5, cima: 0.6, k: 3 }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  N4(3, 25, "nos dias de Elias,", (t, d) => {
    const c = vem(t, d, 1, 1.12);
    return seca(c, t, "tarde", clarao(540, 800, 560, 0.6) + g(930, 1110, 1.1, galho()) + g(130, 1100, 0.9, galho()) + elias(540, 1210, 2.5, t, { pose: "cajado4", cara: "sereno", olhar: 0.3, cima: 0.5 }) + cajado(752, 1150, 1.45)) + letreiro("Elias", 540, 315, 124, t, 0.25, OURO);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  N4(3, 25, "quando o céu ficou fechado", (t, d) => {
    const c = vem(t, d, 1, 1.06), u = ease((t - 0.2) / 0.8), f = ease((t - 1.1) / 0.5);
    return seca(c, t, "dia", P("homem", 330, 1220, 2, t, { pose: "procura", cara: "surpresa", olhar: 0.4, cima: 0.9 }) + P("menino", 640, 1240, 2, t, { pose: "maos", cara: [[0, "feliz"], [1, "triste"]], olhar: 0.2, cima: 0.9, k: 3 })) + `<rect x="${n1(-700 + 0)}" y="-200" width="${n1(1240 * u)}" height="690" fill="#c98a3a"/><rect x="${n1(1780 - 1240 * u)}" y="-200" width="${n1(1240 * u)}" height="690" fill="#d99a48"/>${u > 0.98 ? `<path d="M540 -200 V490" stroke="#8a5a24" stroke-width="12"/><path d="M-700 484 H1780" stroke="#8a5a24" stroke-width="16"/>` : ""}${vezes(9, (i) => { const x = i < 5 ? -700 + 1240 * u - 90 - i * 220 : 1780 - 1240 * u + 90 + (i - 5) * 220; return `<circle cx="${n1(x)}" cy="320" r="16" fill="#8a5a24"/><circle cx="${n1(x)}" cy="430" r="16" fill="#8a5a24"/>`; })}` + (f > 0 ? g(540, 380, f, `<rect x="-120" y="-30" width="240" height="60" rx="16" fill="#6b4426"/><circle r="22" fill="#f0c050"/>`) : "") + op(1 - u, nuvem(540, 560, 1.1 * (1 - u * 0.7)));
  }, { som: [[0.2, "vento"], [1, "porta"]] }),
  N4(3, 25, "por três anos e seis meses", (t, d) => {
    const c = vem(t, d, 1.04, 1), sol = [150, 410, 670, 930], e = (i) => pop(t, 0.1 + i * 0.32, 0.45);
    return seca(c, t, "tarde", vezes(4, (i) => op(cl((t - 0.1 - i * 0.32) * 4), g(sol[i], 1120, i < 3 ? 1.25 : 0.75, i === 0 ? op(1 - ease((t - 0.7) / 0.6), arvore(t, 1)) + op(ease((t - 0.7) / 0.6), galho()) : galho())))) + sol.map((x, i) => i < 3 ? g(0, 0, 1, solDuro(x, 520, 74 * e(i), t)) : `<clipPath id="meio4"><rect x="${x - 200}" y="200" width="200" height="640"/></clipPath><g clip-path="url(#meio4)">${solDuro(x, 520, 74 * e(i), t)}</g><path d="M${x} ${520 - 74 * e(i)} V${520 + 74 * e(i)}" stroke="#d99a2a" stroke-width="6"/>`).join("");
  }, { som: [[0.1, "estouro"], [0.42, "estouro"], [0.74, "estouro"], [1.06, "estouro"]] }),
  N4(3, 25, "e houve uma grande fome", (t, d) => {
    const c = vem(t, d, 1.05, 1.18, 540, 840);
    return casaDentro(c, t) + multiplica("#8a7ab0", 0.4) + cam(c, clarao(540, 900, 420, 0.4) + P("homem", 260, 1190, 2.1, t, { pose: "noPeito", cara: "triste", olhar: 0.5, cima: -0.5 }) + viuva(810, 1190, 2.1, t, { dir: -1, pose: "ora", olhar: 0.5, cima: -0.4, pele: 1, k: 3 }) + P("menino", 540, 1200, 1.9, t, { pose: "peito", cara: "triste", olhar: S(t * 2) * 0.5, cima: -0.6, k: 5 }) + g(540, 1130, 1, mesa(400, g(0, -22, 1, `<path d="M-90 -34 Q-80 26 0 28 Q80 26 90 -34Z" fill="#b5653f"/><ellipse cy="-34" rx="90" ry="20" fill="#7a3f26"/>`) + g(-210, -14, 0.7, cesto("")))));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  N4(3, 25, "em toda a terra.", (t, d) => {
    const c = [lerp(380, 700, ease(t / d)), 780, 1];
    return seca(c, t, "tarde", [-380, -60, 300, 620, 960, 1300, 1560].map((x, i) => g(x, 1110 + (i % 2) * 20, 0.8 + (i % 3) * 0.25, galho())).join("") + g(470, 1250, 1.2, `<path d="M-170 0 Q-120 -34 0 -30 Q120 -34 170 0 Q60 26 -170 0Z" fill="#a8744a"/><path d="M-110 -6 q50 -16 110 -8 M10 6 q60 4 110 -8" stroke="#8a5a36" stroke-width="8" fill="none"/>`) + g(860, 1250, 1.1, ovelha(t * 0.4))) + solDuro(540, 470, 92, t) + rajada(t, 4);
  }, { som: [[0, "vento"]] }),
  N4(4, 26, "E a nenhuma delas foi enviado Elias,", (t, d) => {
    const x = 200 + t * 150, c = [x + 200, 790, 1.02];
    return seca(c, t, "tarde", [-150, 230, 610, 990].map((q, i) => g(q, 1130, 1.15, casa(230, 300, ["#dcc096", "#e6cfa4"][i % 2]))).join("") + viuva(260, 1150, 1.45, t, { pose: "ora", olhar: 0.5 }) + viuva(640, 1150, 1.45, t, { pose: "noPeito", olhar: -0.5, pele: 3, k: 3 }) + viuva(1020, 1150, 1.45, t, { pose: "ora", olhar: -0.5, pele: 1, k: 5 }) + elias(x, 1245, 2.2, t, { anda: "anda", cara: "sereno", olhar: 0.7 }) + cajado(x + 130, 1180, 1.25));
  }, { tr: "desliza", som: [[0, "passos"], [0.7, "passos"]] }),
  N4(4, 26, "senão a uma viúva de Sarepta,", (t, d) => {
    const c = vem(t, d, 1, 1.12), u = sai(t / 0.9);
    return seca(c, t, "ouro", g(930, 1090, 1.6, `<rect x="-160" y="-330" width="320" height="340" fill="#dcc096"/><path d="M-80 10 V-190 Q0 -290 80 -190 V10Z" fill="#8a6a44"/><rect x="-180" y="-350" width="360" height="34" fill="#a57b52"/>`) + clarao(560, 900, 520, 0.7) + g(860, 1250, 1.05, vezes(6, (i) => `<path d="M${-90 + i * 8} ${-i * 9} L${90 - i * 6} ${-14 - i * 5}" stroke="${i % 2 ? "#8a5a34" : "#6b4426"}" stroke-width="15" stroke-linecap="round"/>`)) + viuva(700, 1215, 2.2, t, { dir: -1, pose: "maos", cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: 0.7, pele: 1 }) + elias(lerp(60, 300, u), 1215, 2.35, t, { anda: t < 0.9 ? "anda" : 0, pose: t < 0.9 ? undefined : "maos", fala: t > 0.9 ? 1 : 0, cara: "feliz", olhar: 0.7 })) + letreiro("Sarepta", 540, 315, 118, t, 0.35, OURO);
  }, { tr: "luz", som: [[0, "passos"], [0.8, "coro"]] }),
  N4(4, 26, "na Sidônia.", (t, d) => {
    const c = vem(t, d, 1.14, 1.02);
    return lago(c, t, "ouro", clarao(540, 900, 620, 0.9) + g(540, 1130, 1, mesa(310, g(-215, -14, 0.95, talha("#d8b888")) + g(-215, -152, 0.9, `<ellipse rx="52" ry="22" fill="#fff8e6"/><path d="M-50 -2 Q0 -60 50 -2Z" fill="#fff8e6"/>`) + g(215, -14, 0.8, talha("#c9a03a")) + g(0, -30, 1.5, pao()) + g(-95, -26, 1.3, pao()) + g(95, -26, 1.3, pao()))) + elias(120, 1220, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + viuva(960, 1220, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, pele: 1, k: 3 }) + P("menino", 540, 1100, 1.75, t, { pose: "alegria", cara: "riso", cima: 0.3, k: 5 }));
  }, { tr: "funde", som: [[0.2, "agua"], [0.6, "risada"]] }),
  N4(5, 27, "Havia também muitos leprosos em Israel", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 780, 1.02];
    return colinas(c, t, "tarde") + cam(c, `<path d="M-1200 1140 Q540 1100 2400 1140 V2400 H-1200Z" fill="#c9b07a"/>` + g(990, 1130, 1.5, pedra()) + [[-180, 1.95, 1], [110, 2, 3], [400, 2.05, 0], [690, 2, 2], [980, 1.95, 1]].map(([x, s, pele], i) => P("leproso", x, 1200 + (i % 2) * 34, s, t, { pose: ["noPeito", "ora", "maos"][i % 3], cara: "triste", olhar: i % 2 ? 0.5 : -0.3, cima: 0.3, k: i * 2, ...(i % 2 ? { roupa: { tunica: "#a9a398", manto: "#8d8679", faixa: "#6b6459", faixas: 1, barba: i === 3 ? 1 : 0, cabelo: "#4a3a2c", pele } } : {}) })).join(""));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  N4(5, 27, "no tempo do profeta Eliseu,", (t, d) => {
    const c = vem(t, d, 1, 1.12);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 800, 560, 0.8) + g(900, 1120, 1.5, arvore(t, 2)) + eliseu(540, 1210, 2.5, t, { pose: "cajado4", cara: "feliz", olhar: 0.3, cima: 0.2 }) + cajado(752, 1150, 1.45)) + letreiro("Eliseu", 540, 315, 124, t, 0.25, OURO);
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  N4(5, 27, "mas nenhum deles foi purificado,", (t, d) => {
    const c = vem(t, d, 1.12, 1);
    return colinas(c, t, "tarde") + cam(c, `<path d="M-1200 1140 Q540 1100 2400 1140 V2400 H-1200Z" fill="#c9b07a"/>` + clarao(540, 900, 420, 0.4) + P("leproso", 300, 1230, 2.3, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.4, cima: 0.7 }) + P("leproso", 760, 1230, 2.3, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", cima: 0.7, k: 3, roupa: { tunica: "#b3a894", manto: "#857a70", faixa: "#5f564c", faixas: 1, cabelo: "#8a7a68", barba: 1, pele: 3 } }));
  }, { som: [[0.3, "vento"]] }),
  N4(5, 27, "senão Naaman,", (t, d) => {
    const c = vem(t, d, 1, 1.1), u = sai(t / 1);
    return jordao(c, t, "dia") + cam(c, clarao(540, 820, 480, 0.6) + g(lerp(1500, 900, u), 1190, [-1.35, 1.35], jumento(t, u < 0.98)) + P("homem2", lerp(-300, 170, u), 1200, 1.85, t, { anda: u < 0.98 ? "anda" : 0, pose: u < 0.98 ? undefined : "parado", cara: "serio", olhar: 0.7, k: 4, roupa: { tunica: "#4a7a8a", manto: "#8a4a3a", faixa: "#e8b84a", pele: 2 } }) + P("homem", 540, 1220, 2.4, t, { pose: "noPeito", cara: "serio", olhar: 0.3, roupa: { ...NAAMAN, faixas: 1 } })) + letreiro("Naaman", 540, 305, 118, t, 0.25, OURO);
  }, { tr: "desliza", som: [[0, "passos"], [0.4, "agua"]] }),
  N4(5, 27, "o sírio.”", (t, d) => {
    const u = sai((t - 0.1) / 0.6), c = vem(t, d, 1.05, 1.2);
    return jordao(c, t, "ouro") + clarao(540, 760, 820 * u, 0.95) + raios(540, 740, 1000 * u, t, 24, 0.45) + cam(c, `<clipPath id="agua4"><rect x="-600" y="-200" width="2300" height="1340"/></clipPath><g clip-path="url(#agua4)">${P("homem", 540, lerp(1700, 1290, u), 2.7, t, { pose: "alegria", cara: "riso", cima: 0.5, molhado: 1, roupa: { ...NAAMAN, turbante: "", tunica: "#e8efe6" } })}</g>${vezes(3, (i) => `<ellipse cx="540" cy="1140" rx="${n1(190 + ((t * 120 + i * 90) % 270))}" ry="${n1(22 + ((t * 14 + i * 10) % 30))}" fill="none" stroke="#fff" stroke-width="7" opacity="${(0.7 - ((t * 120 + i * 90) % 270) / 400).toFixed(2)}"/>`)}`) + faiscas(540, 800, t, 0.2, 20, 420);
  }, { tr: "luz", som: [[0.1, "agua"], [0.4, "coro"]] }),
  N4(6, 28, "Ao ouvirem isso,", (t, d) => {
    const c = vem(t, d, 1.1, 1.25, 540, 760);
    return sinagoga(c, t) + multiplica("#b06a5a", 0.25 * ease(t / d)) + cam(c, zangado(t, [["homem", 190, 1310, 2.6, { pose: "bracos", cara: [[0, "surpresa"], [0.6, "bravo"]] }], ["fariseu", 540, 1330, 2.7, { pose: "maos", cara: [[0, "surpresa"], [0.75, "bravo"]] }], ["idoso", 890, 1310, 2.6, { pose: "bracos", cara: [[0, "surpresa"], [0.9, "bravo"]] }]]));
  }, { tr: "desliza", som: [[0.6, "sombra"]], musica: "tenso" }),
  N4(6, 28, "todos os que estavam na sinagoga", (t, d) => {
    const c = [lerp(380, 700, ease(t / d)), 780, 1.04];
    return sinagoga(c, t) + multiplica("#b06a5a", 0.3) + cam(c, zangado(t, [["mulher", -150, 1180, 1.9, { pose: "bracos" }], ["homem2", 90, 1190, 1.95, { pose: "maos", fala: 1 }], ["idosa", 330, 1180, 1.9, { pose: "bracos" }], ["fariseu", 580, 1190, 2, { pose: "maos", fala: 1 }], ["homem", 830, 1180, 1.95, { pose: "bracos" }], ["idoso", 1070, 1190, 1.95, { pose: "maos", fala: 1 }], ["mulher2", 1300, 1180, 1.9, { pose: "bracos" }]]));
  }, { som: [[0.2, "sombra"], [0.8, "batida"]] }),
  N4(6, 28, "se encheram de ira.", (t, d) => {
    const u = ease(t / (d * 0.8)), k = S(t * 30) * 5 * u, c = [540 + k, 780, lerp(1.05, 1.2, u)];
    return sinagoga(c, t) + multiplica("#c0402a", 0.5 * u) + cam(c, zangado(t, [["homem2", 200, 1300, 2.5, { pose: "grita", fala: 2 }], ["homem", 870, 1300, 2.5, { pose: "grita", fala: 2 }], ["fariseu", 540, 1370, 2.8, { pose: "maos", fala: 2, tomba: S(t * 16) * 3 }]]));
  }, { som: [[0.1, "trovao"]] }),
  N4(7, 29, "Levantaram-se,", (t, d) => {
    const u = pop(t, 0.1, 0.5), c = vem(t, d, 1, 1.06);
    return sinagoga(c, t) + multiplica("#b06a5a", 0.3) + cam(c, P("jesus", 540, 1130, 2.1, t, { pose: "noPeito", cara: "sereno", olhar: 0 }) + zangado(t, [["idoso", 50, 1330 - 110 * u, 1.95, { pose: "maos", fala: 1 }], ["homem", 270, 1360 - 110 * u, 2, { pose: "bracos" }], ["homem2", 820, 1360 - 110 * u, 2, { pose: "bracos" }], ["mulher2", 1040, 1330 - 110 * u, 1.95, { pose: "maos", fala: 1 }]]) + banco(150, 1290, 420) + banco(930, 1290, 420));
  }, { tr: "desliza", som: [[0.15, "batida"], [0.3, "batida"]] }),
  N4(7, 29, "expulsaram-no da cidade", (t, d) => {
    const x = 560 + t * 110, c = [x - 60, 790, 1.02];
    return nazare(c, t, "tarde") + cam(c, `<path d="M-900 1160 Q540 1110 2400 1160 V1330 Q540 1280 -900 1330Z" fill="#efd9a0"/>` + zangado(t, [["mulher2", x - 830, 1190, 1.85, { dir: 1, pose: "aponta", fala: 1 }], ["fariseu", x - 640, 1220, 1.9, { dir: 1, anda: "anda", fala: 1 }], ["homem", x - 430, 1200, 1.9, { dir: 1, pose: "apontaAlto", anda: "anda", fala: 1 }]]) + P("jesus", x + 60, 1215, 2.25, t, { anda: "anda", cara: "sereno", olhar: 0.6 }));
  }, { tr: "funde", som: [[0, "passos"], [0.5, "passos"]] }),
  N4(7, 29, "e o levaram até o alto do monte", (t, d) => {
    const x = 470 + t * 110, h = (q) => 1240 - (q - 200) * 0.22, c = [x + 20, h(x) - 440, 1];
    return cam(c, ceu("tarde"), 0.08) + cam(c, nuvem(200 + t * 10, 400, 1) + nuvem(950, 300, 0.8), 0.2) + cam(c, monte(1000, 60, 1, "#a79a6a"), 0.35) + cam(c, `<path d="M-1400 ${n1(h(-1400))} L2600 ${n1(h(2600))} V2900 H-1400Z" fill="#a88a62"/><path d="M-1400 ${n1(h(-1400) - 6)} L2600 ${n1(h(2600) - 6)} V${n1(h(2600) + 70)} L-1400 ${n1(h(-1400) + 70)}Z" fill="#8db866"/>` + [80, 520, 980, 1420].map((q, i) => g(q, h(q) + 150, 0.55 + (i % 2) * 0.2, pedra())).join("") + zangado(t, [["homem2", x - 700, h(x - 700) + 14, 1.75, { dir: 1, anda: "anda" }], ["fariseu", x - 520, h(x - 520) + 14, 1.8, { dir: 1, anda: "anda", fala: 1 }], ["homem", x - 340, h(x - 340) + 14, 1.8, { dir: 1, pose: "apontaAlto", anda: "anda", fala: 1 }]]) + P("jesus", x + 130, h(x + 130) + 14, 2.1, t, { anda: "anda", cara: "sereno", olhar: 0.6, tomba: 2 }));
  }, { som: [[0, "passos"], [0.6, "passos"], [1.1, "vento"]] }),
  N4(7, 29, "sobre o qual a sua cidade estava construída,", (t, d) => {
    const c = vem(t, d, 1.14, 1, 540, 760);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 600, 800, 0.6), 0.2) + cam(c, monte(1100, 50, 1, "#a79a6a"), 0.35) + cam(c, `<path d="M-900 2400 Q-300 1500 100 1080 Q330 850 640 860 Q760 866 780 960 L800 1200 L770 1400 L820 1700 L800 2400Z" fill="#b3966a"/><path d="M-900 2400 Q-300 1500 100 1080 Q330 850 640 860 Q700 862 740 890 Q420 900 200 1120 Q-100 1500 -560 2400Z" fill="#8db866"/>` + [[150, 1080, 0.55], [270, 990, 0.6], [400, 920, 0.62], [250, 1120, 0.6], [390, 1030, 0.66], [530, 900, 0.62], [510, 1010, 0.68], [350, 1170, 0.66], [630, 960, 0.6]].map(([x, y, s], i) => g(x, y, s, casa(200, 230 + (i % 3) * 40, ["#f1dcb8", "#e8cfa6", "#f7e8c6"][i % 3], { luz: i % 2 }))).join("") + g(120, 1190, 0.6, arvore(t, 1)) + g(620, 1080, 0.5, arvore(t, 3))) + bando(820 - t * 60, 620, t, 5, "#6a3f3a") + letreiro("Nazaré", 540, 390, 118, t, 0.4, OURO);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  N4(7, 29, "para atirá-lo dali abaixo.", (t, d) => {
    const c = vem(t, d, 1, 1.08, 560, 970), p = cl((t - 0.5) / 1.2);
    return beira(c, t, "tarde", zangado(t, [["homem2", -260, 1200, 1.85, { dir: 1, pose: "aponta", fala: 1 }], ["fariseu", -60, 1225, 1.95, { dir: 1, pose: "aponta", fala: 1 }], ["homem", 160, 1215, 1.95, { dir: 1, pose: "bracos" }]]) + P("jesus", 560, 1215, 2.25, t, { dir: -1, pose: "noPeito", cara: "sereno", olhar: 0.5 }) + (p > 0 && p < 1 ? g(900 + 60 * p, 1230 + 520 * p * p, 0.3, pedra(), t * 220) : ""), 880) + rajada(t, 7);
  }, { som: [[0, "vento"], [0.6, "batida"]] }),
  N4(8, 30, "Mas ele, passando pelo meio deles,", (t, d) => {
    const u = ease(t / (d * 0.95)), s = lerp(1.9, 2.75, u), y = lerp(1150, 1240, u), c = [540, 780, 1], q = lerp(0, 90, ease(t / (d * 0.5)));
    return beira(c, t, "ouro", "", 2600) + clarao(540, 820, 620 + 200 * u, 1) + raios(540, 780, 900, t, 24, 0.35) + cam(c, [["homem2", 240, 1170, 1.8, 1], ["mulher2", 60, 1210, 1.9, 1], ["idoso", 840, 1170, 1.8, -1], ["homem", 1020, 1210, 1.9, -1], ["fariseu", -190, 1190, 1.85, 1], ["idosa", 1270, 1190, 1.85, -1]].map(([n, x, yy, ss, e], i) => P(n, x - e * q, yy, ss, t, { dir: e, pose: i % 2 ? "bracos" : "noPeito", cara: "surpresa", olhar: 0.7, tomba: -5, k: i * 2 })).join("") + P("jesus", 540, y, s, t, { anda: "anda", cara: "sereno", olhar: 0, cima: 0.15 }));
  }, { tr: "luz", som: [[0, "coro"], [0.3, "passos"], [1, "passos"]], musica: "sereno" }),
  N4(8, 30, "retirou-se.", (t, d) => {
    const u = t / d, c = vem(t, d, 1.04, 1, 540, 760), x = lerp(560, 660, u), y = lerp(1190, 1110, u), s = lerp(1.7, 1.2, u);
    return colinas(c, t, "ouro") + cam(c, `<path d="M250 1620 Q440 1260 590 1165 T1000 1030 L1040 1044 Q790 1110 710 1180 Q570 1320 560 1620Z" fill="#efd9a0"/>` + clarao(x, y - 200, 420, 0.9) + P("jesus", x, y, s, t, { anda: "anda", cara: "sereno", olhar: 0.6 }) + P("menino2", 210, 1290, 2, t, { pose: "acena", cara: "feliz", olhar: 0.6, cima: 0.2 })) + bando(300 + t * 160, 420, t, 5, "#fff");
  }, { tr: "funde", som: [[0, "passos"], [0.4, "passaros"]] }),
];
