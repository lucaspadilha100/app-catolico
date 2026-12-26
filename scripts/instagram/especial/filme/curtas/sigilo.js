// inclui: pecas-confissao.js
const TITULO = "O padre pode contar?";
const cadeado = (x, y, s, u = 1) => g(x, y, s, clarao(0, 0, 190, 0.8) + `<path d="M-46 ${n1(-30 - 40 * (1 - u))} V-80 Q-46 -136 0 -136 Q46 -136 46 -80 V-30" stroke="#d9a03a" stroke-width="24" fill="none" stroke-linecap="round" ${u < 1 ? `transform="translate(0 ${n1(-34 * (1 - u))})"` : ""}/><rect x="-82" y="-44" width="164" height="136" rx="22" fill="${OURO}"/><path d="M40 -44 H60 Q82 -44 82 -22 V70 Q82 92 60 92 H40Z" fill="#000" opacity=".09"/><path d="M0 0 V46 M-19 20 H19" stroke="#8a5a1a" stroke-width="14" stroke-linecap="round"/>`);
const batina = (x, y, s, t, o = {}) => P("padre", x, y, s, t, { k: 3, ...o, roupa: { tunica: "#33323c", manto: "#33323c", faixa: "#4a4854", estola: undefined, pele: 0, cabelo: "#6b5a4a", ...(o.roupa ?? {}) } });
const gola = (x, y, s) => g(x, y, s, `<rect x="-15" y="-168" width="30" height="13" rx="4" fill="#fff"/>`);

const dedinho = (t) => t < 0.45 ? "" : junto("padre", 540, 1250, 3, t, { k: 3 }, `<path d="M${n1(104 + S(t * 9) * 20)} -214 l${n1(S(t * 9) * 6)} -36" stroke="${PELE[0]}" stroke-width="13" stroke-linecap="round"/>`);

const planos = [
  { f: 0, t: "O padre pode contar o que ouviu na confissão?", limpo: 1, som: [[0.4, "sombra"]], d: abertura("O padre pode", "contar?", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 1050);
    return nave([c[0], c[1] - 180, c[2]], t) + cam(c, clarao(540, 1080, 620, 0.7) + aoPadre("mulher", 540, 1610, 1.02, t, { olhar: [[0, 0.7], [1.2, 0]], cara: "feliz", cima: 0 }, { cara: [[0, "feliz"], [1.1, "surpresa"]], olhar: 0.6, k: 5 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Não. Nunca.", (t, d) => {
    const c = zoom(t, d, 1, 1.16, 540, 800);
    return nave(c, t, 0.45) + cam(c, clarao(540, 760, 700, 0.8) + confessor(540, 1250, 3, t, { cara: "feliz", olhar: 0, pose: [[0, "maos"], [0.25, "dedo"]] }) + dedinho(t));
  }, { tr: "luz", som: [[0.1, "batida"]] }),
  Q(2, "O que você diz na confissão fica guardado", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 760);
    return nave(c, t) + cam(c, aoPadre("mulher", 560, 1240, 0.98, t, { cara: "feliz", cima: 0 }, { fala: 1, cara: "feliz", pose: "maos", k: 5 }) + cadeado(565, 520, 1.15 * pop(t, 0.9, 0.5)));
  }, { tr: "funde", som: [[1, "estouro"]] }),
  Q(2, "para sempre.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 720);
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t), 0.15) + cam(c, raios(540, 700, 900, t, 24, 0.4) + coracao(540, 700, 4.4, t) + cadeado(540, 740, 1.5 * lerp(1.3, 1, pop(t, 0, 0.4)), pop(t, 0.2, 0.3)));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  Q(3, "A Igreja chama isso de sigilo sacramental.", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 780);
    return nave(c, t) + cam(c, clarao(540, 700, 640, 0.8) + P("mulher", 210, 1250, 2.1, t, { olhar: 0.6, cima: 0.4, cara: "feliz", pose: "peito", k: 5 }) + confessor(870, 1250, 2.2, t, { dir: -1, fala: 1, olhar: 0.5, cima: 0.2, cara: "feliz", pose: "peito" }) + letreiro("sigilo", 540, 380, 150, t, 0.4, "#fff") + letreiro("sacramental", 540, 520, 116, t, 0.9, OURO));
  }, { tr: "desliza", som: [[0.4, "estouro"]] }),
  Q(4, "Ele não conta à família, nem aos amigos,", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, batina(330, 1240, 2.6, t, { olhar: 0.6, cara: "feliz", pose: [[0, "parado"], [0.6, "silencio"], [2.1, "peito"]] }) + gola(330, 1240, 2.6) + P("homem", 740, 1230, 2.15, t, { dir: -1, fala: [[0, 1], [0.9, 0]], olhar: 0.7, cara: "surpresa", pose: "maos", k: 5 }) + P("menina", 960, 1270, 2.2, t, { dir: -1, olhar: 0.7, cima: 0.4, cara: "surpresa", pose: "maos", k: 7 }));
  }, { tr: "desliza", som: [[0, "porta"]] }),
  Q(4, "nem a outro padre, nem ao bispo.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 560, 820);
    return nave(c, t, 0.2) + cam(c, batina(270, 1240, 2.5, t, { olhar: 0.6, cara: "feliz", pose: [[0, "peito"], [0.4, "silencio"], [2, "peito"]] }) + gola(270, 1240, 2.5) + batina(610, 1230, 2.1, t, { dir: -1, olhar: 0.6, cara: "surpresa", pose: "maos", k: 6, roupa: { pele: 2, cabelo: "#1d120a" } }) + gola(610, 1230, 2.1) + batina(890, 1230, 2.2, t, { dir: -1, olhar: 0.6, cara: "feliz", pose: "peito", k: 8, roupa: { pele: 3, cabelo: "#e9e4da", faixa: "#b03a7a" } }) + gola(890, 1230, 2.2) + junto("padre", 890, 1230, 2.2, t, { k: 8, dir: -1 }, `<path d="M-46 -266 Q-34 -312 0 -314 Q34 -312 46 -266 Q0 -286 -46 -266Z" fill="#b03a7a"/><path d="M-24 -158 Q0 -104 24 -158 M0 -128 V-88 M-13 -114 H13" stroke="${OURO}" stroke-width="7" fill="none" stroke-linecap="round"/>`));
  }, { som: [[0, "passos"]] }),
  Q(5, "Não pode dizer por palavras, nem por gestos,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 800);
    return nave(c, t) + cam(c, clarao(540, 780, 620, 0.7) + confessor(540, 1250, 3, t, { cara: [[0, "feliz"], [1.6, "reza"]], pose: "peito", olhar: 0 }) + cadeado(870, 640, 1.2 * pop(t, 0.5, 0.5), pop(t, 1, 0.3)));
  }, { tr: "funde" }),
  Q(5, "nem usar o que ficou sabendo.", (t, d) => {
    const c = [lerp(480, 600, t / d), 820, 1.04], x = lerp(200, 430, t / d);
    return adro(c, t, "dia", 880, 0.85) + cam(c, batina(x, 1240, 2.4, t, { anda: "anda", olhar: 0.5, cara: "feliz" }) + gola(x, 1240, 2.4) + P("mulher", lerp(1020, 840, t / d), 1240, 2.1, t, { dir: -1, anda: "anda", pose: "acena", olhar: 0.6, cara: "riso", k: 5 }));
  }, { tr: "desliza", som: [[0, "passos"], [0.4, "passaros"]] }),
  Q(6, "São Mateus Correa, padre no México,", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return cam(c, ceu("ouro"), 0.08) + cam(c, raios(540, 740, 1100, t, 26, 0.35) + monte(1100, 40, 1, "#c98f5a") + g(880, 1120, 0.62, igrejinha(t, 1)) + batina(540, 1250, 2.9, t, { cara: "feliz", olhar: 0, pose: "peito", roupa: { aureola: 1, estola: ROXO, pele: 3, cabelo: "#3a3030" } }) + gola(540, 1250, 2.9));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(6, "preferiu morrer a contar o que ouviu.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 800);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 50, 700), 0.12) + cam(c, feixe(540, -200, 540, 1250, 80, 400, 0.7) + monte(1110, 34, 1, "#6a4a5a") + clarao(540, 800, 600, 0.8) + batina(540, 1250, 2.7, t, { cara: [[0, "feliz"], [1.2, "reza"]], cima: 0.4, pose: "peito", mao: "", roupa: { aureola: 1, estola: ROXO, pele: 3, cabelo: "#3a3030" } }) + gola(540, 1250, 2.7) + g(760, 1190, 1, palma(1.9, 6 + S(t * 2) * 3)));
  }, { tr: "funde", som: [[0, "vento"], [0.8, "coro"]] }),
  Q(7, "Por que tanto cuidado?", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return nave(c, t) + cam(c, clarao(540, 760, 520, 0.7) + P("mulher", 540, 1250, 2.8, t, { olhar: [[0, -0.4], [d, 0.5]], cima: 0.4, cara: "surpresa", pose: "procura", k: 5 }) + letreiro("?", 850, 560, 260, t, 0.2, OURO));
  }, { tr: "desliza", som: [[0.2, "estouro"]] }),
  Q(7, "Por respeito a você e ao sacramento,", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 820);
    return nave(c, t) + cam(c, cruzNoMeio(t) + clarao(540, 780, 600, 0.6) + conversa("mulher", t, { cara: "feliz", pose: "peito" }, { cara: "feliz", pose: "colo", fala: [[0, 1], [1.4, 0]] }));
  }, { tr: "funde" }),
  Q(7, "onde quem perdoa é Deus.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1100, t, 26, 0.45) + P("jesus", 370, 1240, 2.6, t, { olhar: 0.6, cima: -0.1, cara: "feliz", pose: "estende" }) + P("mulher", 790, 1240, 2.3, t, { dir: -1, olhar: 0.6, cima: 0.3, cara: "riso", pose: "peito", k: 5 }) + faiscas(590, 560, t, 0.2, 18, 300));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(8, "Pode se confessar com confiança.", (t, d) => {
    const x = lerp(180, 420, t / d), c = [lerp(480, 580, t / d), 820, 1.04];
    return adro(c, t, "ouro", 860, 1) + cam(c, clarao(860, 1040, 420, 0.9) + P("mulher", x, 1240, 2.4, t, { anda: "anda", olhar: 0.6, cara: "riso", k: 5 }));
  }, { tr: "funde", som: [[0, "passos"], [0.6, "passaros"]] }),
  { f: 9, ...fecho((t, d) => nave([540, 820, 1.06], t) + clarao(540, 800, 700, 0.8) + confessor(540, 1450, 3.2, t, { cara: "feliz", pose: "abre" }), "Prepare a sua confissão no app."), t: "Não tenha medo: volte para Deus!" },
];
