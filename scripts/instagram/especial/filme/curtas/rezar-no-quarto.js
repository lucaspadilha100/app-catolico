// inclui: pecas-quaresma.js
const TITULO = "Rezar em segredo";
const TERESA = { tunica: "#6b4a32", manto: "#f4ecdc", veu: "#2f2620", faixa: "#4a3220", pele: 0, cabelo: "#f4ecdc", aureola: 1 };
const FALSO = { tunica: "#3f8f8a", manto: "#e0b04a", faixa: OURO, pele: 3, cabelo: "#3a2413", barba: 0 };
const quarto = (c, t, o = {}) => casaDentro(c, t, { noite: 1, ...o });
// porta de casa; u = 1 aberta, 0 fechada
const porta = (x, y, u, dentro = "#ffe2a0") => g(x, y, 1, `<path d="M-150 0 V-560 H150 V0Z" fill="${dentro}"/>` + (u > 0.05 ? clarao(0, -280, 360 * u, 0.8) : "") + `<g transform="translate(-150 0) scale(${(1 - 0.84 * u).toFixed(3)} 1)"><path d="M0 0 V-560 H300 V0Z" fill="#8a5a34"/><path d="M36 -310 V-520 H264 V-310Z M36 -40 V-270 H264 V-40Z" fill="none" stroke="#6b4426" stroke-width="12"/><circle cx="262" cy="-290" r="15" fill="${OURO}"/></g><path d="M-150 0 V-560 H150 V0" fill="none" stroke="#5c3b22" stroke-width="26"/>`);
const cantinho = (x, y, s, t) => g(x, y, s, mesa(230) + `<path d="M-190 -24 H190 V40 L150 20 L110 40 L70 20 L30 40 L-10 20 L-50 40 L-90 20 L-130 40 L-190 20Z" fill="#fffaf0"/>` + g(-150, -26, 0.9, vela(t)) + g(0, -30, 0.5, crucifixo(1, t, { placa: 1 })) + g(130, -58, 0.3, livro(1, 9, { cruz: 1 })));

const planos = [
  { f: 0, t: "Qual é o melhor lugar da casa para rezar?", limpo: 1, som: [[0.3, "porta"]], d: abertura("Rezar", "em segredo", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960), u = ease((t - 0.6) / 0.8);
    return casaDentro(c, t) + cam(c, clarao(760, 1100, 460 * u, 0.8) + porta(760, 1330, 0.75 * u) + P("menina2", 260, 1580, 3, t, { cara: "surpresa", olhar: 0.6, cima: 0.2, pose: [[0, "maos"], [0.8, "aponta"]] }));
  }, "O Evangelho em desenho") },
  Q(1, "Jesus ensinou: “entra no teu quarto,", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return colinas(c, t, "dia") + cam(c, clarao(400, 760, 600, 0.85) + P("jesus", 330, 1235, 2.6, t, { fala: 1, cara: "feliz", olhar: 0.6, pose: [[0, "maos"], [0.5, "abre"], [1.6, "peito"]] }) + [["pedro", 720, 2.1], ["idosa", 930, 2]].map(([p, x, s], i) => P(p, x, 1240 + i * 16, s, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.2, pose: i ? "maos" : "peito", k: i * 3 + 1 })).join(""));
  }, { tr: "luz", som: [[0, "passaros"]] }),
  Q(1, "fecha a porta e ora a teu Pai em segredo”.", (t, d) => {
    const h = 1, v = ease((t - h) / 0.45), u = 1 - ease((t - 0.2) / 0.55), c = zu(t, d, 1, 1.12, 540, 820);
    return quarto(c, t) + op(1 - v, cam(c, porta(700, 1190, 0.8 * u) + P("homem2", 370, 1245, 2.5, t, { cara: "feliz", olhar: 0.6, pose: "estende" }))) + op(v, feixe(560, -300, 540, 1240, 60, 330, 0.8) + clarao(560, 260, 800, 0.95) + raios(560, 260, 1200, t, 24, 0.4) + cam(c, P("homem2", 540, 1250, 2.7, t, { ajoelha: 1, cara: "reza", pose: "ora", cima: 0.3 })));
  }, { tr: "desliza", som: [[0.65, "porta"], [1.2, "coro"]] }),
  Q(2, "Tinha gente que rezava só para aparecer.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return mercado(c, t) + cam(c, clarao(420, 760, 480, 0.6) + P("homem", 420, 1235, 2.6, t, { cara: "riso", fala: [[0, 1]], olhar: S(t * 4) * 0.8, cima: 0.1, pose: "abre", roupa: FALSO }) + P("mulher", 890, 1250, 2.2, t, { dir: -1, cara: "surpresa", olhar: 0.5, pose: "maos", k: 3 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  Q(3, "Jesus quer conversa de filho com o Pai.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t), 0.15) + clarao(540, 260, 900, 1) + raios(540, 260, 1300, t, 26, 0.45) + cam(c, monte(1150, 18, 2, "#3f3a68") + P("menino", 540, 1300, 3.2, t, { cara: "riso", fala: 1, cima: 0.7, pose: [[0, "maos"], [1, "peito"]] }));
  }, { tr: "funde", som: [[0, "coro"]] }),
  Q(4, "O Pai vê o coração que reza escondido.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return quarto(c, t) + feixe(540, -300, 540, 1240, 60, 360, 0.7) + clarao(540, 240, 800, 0.95) + cam(c, clarao(540, 1000, 420, 0.7) + P("idosa", 540, 1400, 3.2, t, { cara: "reza", pose: "peito" }) + coracao(540, 1090, lerp(0.8, 1.6, ease(t / d)), t));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q(5, "A missa continua sendo o nosso encontro,", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return capela(c, t) + cam(c, clarao(540, 720, 520, 0.7) + casula(ROXO, 540, 1080, 1.9, t, { cara: "feliz", pose: "abre" }) + [["homem2", 130, 1.9], ["mulher", 330, 1.9], ["menina", 540, 2], ["idoso", 750, 1.9], ["mulher2", 950, 1.9]].map(([p, x, s], i) => P(p, x, 1300, s, t, { olhar: (540 - x) / 900, cima: 0.4, cara: "feliz", pose: "ora", k: i * 2 })).join(""));
  }, { tr: "desliza", som: [[0.1, "coro"]] }),
  Q(5, "mas o coração precisa desse cantinho.", (t, d) => {
    const c = zu(t, d, 1.02, 1.16, 540, 820);
    return quarto(c, t) + cam(c, clarao(640, 900, 560, 0.9) + cantinho(660, 1120, 1.35, t) + P("mulher", 250, 1260, 2.3, t, { cara: "feliz", olhar: 0.6, pose: "ora" }));
  }, { tr: "funde" }),
  Q(6, "Uma Bíblia, uma cruz, uma imagem.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800), q = [0.05, d * 0.32, d * 0.62], v = (i) => pop(t, q[i], 0.45);
    return quarto(c, t) + cam(c, clarao(540, 800, 720, 0.9) + g(540, 1130, 1.3, mesa(400)) + g(270, 1010, 0.72 * v(0), livro(1, t, { cruz: 1 })) + g(540, 1096, 0.95 * v(1), crucifixo(1, t, {})) + g(850, 1096, v(2), `<rect x="-66" y="-26" width="132" height="28" rx="6" fill="#cfc3b6"/>` + P("maria", 0, -24, 1.35, 0, { pose: "ora", cara: "feliz" })));
  }, { som: [[0.1, "estouro"], [0.9, "estouro"], [1.7, "estouro"]] }),
  Q(7, "Nem precisa de palavra difícil.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return quarto(c, t) + cam(c, clarao(540, 780, 560, 0.8) + P("menino2", 540, 1300, 3.2, t, { cara: "riso", fala: [[0, 1], [1.4, 0]], cima: 0.3, olhar: S(t * 3) * 0.3, pose: "maos" }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  Q(7, "Santa Teresa dizia que rezar", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return ret("#8a7560") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#d9c7a8"/><path d="M660 860 V460 Q800 300 940 460 V860Z" fill="#a9def5"/><path d="M800 380 V860 M660 640 H940" stroke="#a8814c" stroke-width="13"/><path d="M660 860 V460 Q800 300 940 460 V860Z" fill="none" stroke="#a8814c" stroke-width="20"/><rect x="-900" y="1140" width="2900" height="1300" fill="#a5805a"/>` + feixe(800, 420, 420, 1240, 130, 330, 0.7) + clarao(430, 760, 560, 0.8) + P("mulher", 430, 1240, 2.7, t, { cara: "feliz", olhar: 0.4, cima: 0.4, pose: [[0, "ora"], [1.2, "peito"]], roupa: TERESA }) + coracao(800, 960 + S(t * 3) * 8, 1.1 * pop(t, 0.8, 0.45), t));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  Q(7, "é tratar de amizade com Deus.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return ret("#8a7560") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#cdb996"/><rect x="-900" y="1140" width="2900" height="1300" fill="#a5805a"/>` + clarao(730, 640, 620, 0.9) + raios(730, 640, 900, t, 24, 0.35) + g(730, 1150, 1.15, crucifixo(1, t, {})) + P("mulher", 330, 1250, 2.6, t, { cara: "feliz", olhar: 0.6, cima: 0.5, pose: "ora", roupa: TERESA }) + coracao(400, 440 + S(t * 3) * 8, 1.1 * pop(t, 0.3, 0.45), t));
  }, { som: [[0.2, "coro"]] }),
  Q(8, "Hoje, apague a tela, feche a porta", (t, d) => {
    const h = d * 0.42, u = 1 - ease((t - d * 0.6) / 0.6), c = zu(t, d, 1, 1.1, 540, 820);
    return quarto(c, t) + cam(c, porta(790, 1190, 0.8 * u) + clarao(360, 860, t < h ? 420 : 200, 0.7) + P("mulher2", 400, 1245, 2.5, t, { cara: "feliz", olhar: t < h ? 0.2 : 0.6, cima: t < h ? -0.6 : 0.1, pose: [[0, "lampada"], [d * 0.6, "estende"], [d * 0.9, "maos"]], mao: t < d * 0.58 ? g(0, -30, 0.5, t < h ? celular(1, `<path d="M-34 -60 H34 M-34 -30 H20 M-34 0 H34 M-34 30 H10" stroke="#5d86b5" stroke-width="12" stroke-linecap="round"/>`) : celular(1, `<rect x="-54" y="-98" width="108" height="190" rx="8" fill="#17131f"/>`)) : "" }));
  }, { tr: "desliza", som: [[0.9, "estouro"], [1.9, "porta"]] }),
  Q(8, "e fique cinco minutos com Deus.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return quarto(c, t) + clarao(540, 260, 760, 0.9) + raios(540, 260, 1200, t, 24, 0.35) + cam(c, naParede(250, 440, 0.95, t) + clarao(560, 900, 480, 0.7) + P("mulher2", 580, 1250, 2.8, t, { ajoelha: 1, cara: "reza", pose: "ora", cima: 0.2 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  { f: 9, ...fecho((t, d) => quarto([540, 820, 1.05], t) + clarao(540, 700, 800, 0.9) + P("idoso", 540, 1440, 3.3, t, { cara: "reza", pose: "ora" }), "Reze com o app, sem anúncio."), t: "Pai, aqui estou!" },
];
