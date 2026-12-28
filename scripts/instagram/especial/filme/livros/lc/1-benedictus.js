// inclui: 1-pecas.js
const zacBebe = (t, x, y, s, o = {}) => comBebe("zac", x, y, s, t, JOAOZINHO, o);
const joaoG = (x, y, s, t, o = {}) => P("joao", x, y, s, t, { cara: "riso", k: 4, ...o });
const arca = (t, s = 1) => g(0, 0, s, `<ellipse rx="240" ry="18" fill="#000" opacity=".2"/><path d="M-300 -70 H300" stroke="#c98f2e" stroke-width="18" stroke-linecap="round"/><rect x="-180" y="-170" width="360" height="170" rx="8" fill="#e5b54a"/><path d="M-160 -150 H160 V-20 H-160Z" fill="none" stroke="#b98028" stroke-width="9"/>${vezes(5, (i) => `<circle cx="${-120 + i * 60}" cy="-85" r="16" fill="${OURO}"/>`)}<rect x="-200" y="-200" width="400" height="36" rx="8" fill="${OURO}"/>${[-1, 1].map((l) => `<g transform="scale(${l} 1)"><path d="M150 -200 Q160 -290 120 -300 Q96 -290 104 -200Z" fill="${OURO}"/><circle cx="116" cy="-312" r="22" fill="${OURO}"/><path d="M140 -262 Q90 -370 6 -330 Q50 -290 118 -236Z" fill="#ffe08a" stroke="#c98f2e" stroke-width="5"/></g>`).join("")}`);
const corrente1 = (l) => vezes(l, (i) => `<ellipse cx="0" cy="${i * 40}" rx="${i % 2 ? 9 : 19}" ry="27" fill="none" stroke="#8d93a5" stroke-width="11"/>`);
const caminhoLuz = (c, y = 1000) => cam(c, `<path d="M480 ${y} H600 L960 1500 H120Z" fill="#fff0bd"/><path d="M500 ${y} H580 L820 1500 H260Z" fill="#fffbe6"/>`);
const grutaL = (c, t, u) => ret("#1b1830") + cam(c, clarao(540, 560, 900 * u, 0.95 * u), 0.8) + cam(c, raios(540, 560, 1100 * u, t, 24, 0.4 * u), 0.8) + cam(c, caverna) + cam(c, `<path d="M-1200 1120 H2300 V2400 H-1200Z" fill="#2c2438"/>`);
const gente1 = (t, l, y, s, o = {}) => l.map(([n, x, k], i) => quem(n.replace("P:", ""), x, y + (i % 2) * 14, s * (k ?? 1), t, { cara: "riso", k: i * 2.3 + 1, ...(typeof o === "function" ? o(i, x) : o) })).join("");

const planos = [
  L1("a", 67, "Zacarias, seu pai, ficou cheio do Espírito Santo", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1.2);
    return salaZ(c, t, "ouro") + ceuDoPai(t, 0.8) + cam(c, zacBebe(t, 540, 1255, 2.25, { cara: [[0, "surpresa"], [1.1, "riso"]], cima: 0.8 })) + pomba7(t, lerp(880, 540, u), lerp(230, 370, u), 1.2);
  }, { tr: "luz", som: [[0.2, "vento"], [1, "coro"]] }),
  L1("a", 67, "e profetizou, dizendo:", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return salaZ(c, t, "ouro") + clarao(540, 760, 700, 0.8) + cam(c, quem("zac", 540, 1245, 2.45, t, { pose: [[0, "peito"], [0.5, "brado"]], cara: "riso", fala: 1, cima: 0.6, balanca: 0.8 }) + comBebe("isa", 230, 1245, 2.1, t) + gente1(t, [["eli", 860], ["viz1", 1100], ["viz2", -40], ["viz0", 1330], ["dan", -290]], 1240, 2.05, (i, x) => ({ dir: x > 540 ? -1 : 1, pose: "ora", cara: "surpresa", olhar: 0.7 })));
  }, { som: [[0.3, "vento"]] }),
  L1("a", 68, "“Bendito seja o Senhor, Deus de Israel,", (t, d) => {
    const c = [540, lerp(840, 760, ease(t / d)), 1.06];
    return ret("#d98a3f") + ceuDoPai(t, 1) + clarao(540, 760, 900, 0.7) + cam(c, vezes(8, (i) => nuvem(-520 + i * 300 + S(t * 0.5 + i) * 20, 1230 + (i % 2) * 40, 1.7, 1, i % 2 ? "#ffd9a0" : "#fff0d0")) + quem("zac", 540, 1250, 2.6, t, { pose: "abre", cara: "riso", fala: 1, cima: 0.8 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 68, "porque visitou o seu povo", (t, d) => {
    const c = zum(t, d, 1, 1.07), u = ease(t / 1.4);
    return vila(c, t, "madrugada", { luz: 0.6 * (1 - u) }) + clarao(540, lerp(300, 700, u), 900, 0.95) + raios(540, lerp(300, 700, u), 900, t, 26, 0.45) + cam(c, gente1(t, [["mara", 130], ["P:menino", 330, 1.05], ["eli", 950], ["P:menina2", 750, 1.05], ["dan", -120], ["rute", 1200]], 1250, 2.1, (i, x) => ({ dir: x < 540 ? 1 : -1, pose: [[0, "cobre"], [0.6 + i * 0.1, "alegria"]], cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7, cima: 0.4 })));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  L1("a", 68, "e realizou a sua redenção,", (t, d) => {
    const c = [540, lerp(820, 740, ease(t / d)), 1.03], u = ease(t / 1);
    return ret("#8a3f5e") + clarao(540, 560, 1200 * u, 1) + raios(540, 560, 1300, t, 34, 0.45) + cam(c, `<path d="M-1200 1130 Q540 860 2300 1130 V2400 H-1200Z" fill="#5a2f4a"/><path d="M516 1010 V330 H564 V1010Z" fill="#fff3c8"/><path d="M350 470 H730 V518 H350Z" fill="#fff3c8"/>` + gente1(t, [["mara", 170], ["P:menino", 340, 1.05], ["dan", 900], ["P:menina2", 740, 1.05], ["eli", -80], ["viz1", 1150]], 1262, 1.8, (i, x) => ({ dir: x < 540 ? 1 : -1, pose: "ora", cara: "feliz", cima: 0.8, olhar: 0.4 })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 69, "e nos suscitou um salvador poderoso", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.8);
    return serra(c, t, "ouro", { semVila: 1 }) + clarao(640, 760, 760, 0.95) + raios(640, 760, 900, t, 26, 0.35) + cam(c, J(660, 1245, 2.7, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6, cima: -0.2 }) + P("homem", 230, 1255, 2.2, t, { ajoelha: 1 - u, pose: "recebe", cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.7, cima: 0.6 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 69, "na casa de Davi, seu servo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return palacioDavi(c, t) + cam(c, clarao(540, 820, 520, 0.8) + quem("davi", 540, 1245, 2.25, t, { pose: "leva7", cara: "riso", cima: 0.6, mao: g(-30, 30, 0.85, harpa, S(t * 3) * 4) }) + quem("davizinho", 200, 1255, 2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + P("menina", 880, 1255, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 })) + estrelinha(540, 330, 3.4 + S(t * 4) * 0.4, t * 20);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L1("a", 70, "conforme tinha prometido pela boca", (t, d) => {
    const u = ease(t / 0.8);
    return ret("#3a2f6a") + estrelas(t, 90, 1900) + clarao(540, 700, 900, 0.85) + raios(540, 700, 900, t, 24, 0.3) + g(540, 720 + S(t * 2) * 8, 1.5, pergaminho(1, 0.15 + 0.85 * u));
  }, { musica: "sereno", tr: "luz", som: [[0.2, "vento"]] }),
  L1("a", 70, "dos seus santos profetas,", (t, d) => {
    const c = vai(t, d, 450, 630, 1.05);
    return ermo(c, t, "tarde") + clarao(540, 300, 800, 0.8) + cam(c, [[90, { tunica: "#e6d3b0", manto: "#4f6fa8", faixa: "#2f4a7a", calvo: 0, turbante: "#efe3c8" }, "prega"], [400, { tunica: "#cfbfa0", manto: "#7a4a3a", faixa: "#4a2a20", calvo: 0, longo: 1, cabelo: "#b9b0a0", pele: 1 }, "ergue7"], [710, { tunica: "#efe0c0", manto: "#5f7a4a", faixa: "#3a4f2e", calvo: 0, turbante: "#dfe8c8", cabelo: "#d8d0c0", pele: 3 }, "ora"], [1020, { tunica: "#e8d8c8", manto: "#8a4f86", faixa: "#5a2f5a", calvo: 1, pele: 0 }, "peito"], [-230, { tunica: "#dcc8a0", manto: "#a8703f", faixa: "#6b4426", calvo: 0, turbante: "#f3ead6", pele: 2 }, "ora"], [1330, { tunica: "#e6dcc8", manto: "#3f7480", faixa: "#2a4f5a", calvo: 0, longo: 1, pele: 1 }, "prega"]].map(([x, r, p], i) => P("idoso", x, 1245 + (i % 2) * 14, 2.25, t, { roupa: r, pose: p, cara: i % 2 ? "feliz" : "riso", fala: i % 2 ? 0 : fala2(t, i), cima: 0.4, k: i * 2.7, mao: p === "ergue7" ? g(0, -10, 0.9, rolinho(), 20) : "" })).join(""));
  }, { tr: "funde" }),
  L1("a", 70, "que viveram nos séculos passados:", (t, d) => {
    const c = vai(t, d, 640, 440, 1.03);
    return ermo(c, t, "ouro") + cam(c, `<path d="M-300 1090 L60 640 L420 1090Z" fill="#c99a5a"/><path d="M60 640 L420 1090 H200Z" fill="#a87a42"/>` + [640, 860, 1080].map((x, i) => colunaT(x, 1100, 330 - (i % 2) * 130, 0.9, "tarde")).join(""), 0.8) + cam(c, vezes(5, (i) => { const v = (t * 0.16 + i / 5) % 1; return P(["idoso", "pastor", "homem", "idosa", "mulher"][i], lerp(-500, 1500, v), 1245, 1.7, t, { anda: "anda", pose: "bastaoL", cara: "feliz", olhar: 0.5, k: i * 2 }); })) + vezes(16, (i) => { const v = (t * 0.3 + sem(i)) % 1; return `<circle cx="${n1(-450 + v * 2000)}" cy="${n1(700 + sem(i + 4) * 500)}" r="${n1(4 + sem(i + 8) * 6)}" fill="#fff0c8" opacity=".6"/>`; });
  }, { som: [[0.2, "vento"]] }),
  L1("a", 71, "que nos livraria dos nossos inimigos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.4) / 1);
    return serra(c, t, "noite", { semVila: 1 }) + clarao(430, 860, 640, 0.9) + cam(c, P("pastor", 520, 1245, 2.4, t, { pose: "cajado", mao: cajado, cara: "feliz", olhar: 0.7 }) + [[330, 0], [150, 2], [-40, 4], [-240, 6]].map(([x, k]) => g(x, 1245 + (k % 4) * 5, 1.35, ovelha(t, k))).join("") + op(1 - u * 0.9, vezes(3, (i) => { const x = 850 + i * 220 + u * 260; return `<g transform="translate(${n1(x)} ${1170 + i * 16})"><path d="M-90 40 Q-100 -40 -30 -50 L-10 -86 L10 -52 L34 -84 L44 -40 Q80 -20 90 40Z" fill="#141029"/><ellipse cx="-34" cy="-18" rx="9" ry="6" fill="#ffd36a"/><ellipse cx="4" cy="-18" rx="9" ry="6" fill="#ffd36a"/></g>`; })));
  }, { tr: "funde", som: [[0.3, "vento"], [0.7, "batida"]] }),
  L1("a", 71, "e das mãos de todos os que nos odiassem,", (t, d) => {
    const u = ease((t - 0.7) / 0.6), c = zum(t, d, 1.02, 1.07);
    return ret("#3a3556") + clarao(540, 640, 1000 * (0.3 + 0.7 * u), 0.9) + raios(540, 640, 1100 * u, t, 26, 0.4) + cam(c, [-1, 1].map((l) => `<g transform="translate(${540 + l * lerp(150, 300, u)} ${n1(lerp(800, 640, u))}) rotate(${n1(l * lerp(2, 13, u))})"><path d="M-70 1300 L-54 60 Q-54 -10 0 -10 Q54 -10 54 60 L70 1300Z" fill="${l < 0 ? "#7a9a6a" : "#b5653f"}"/><path d="M-46 30 V-40 Q-46 -110 0 -110 Q46 -110 46 -40 V30Z" fill="${PELE[l < 0 ? 1 : 3]}"/>${vezes(4, (i) => `<path d="M${-34 + i * 23} -90 V${-176 - (i % 3) * 14}" stroke="${PELE[l < 0 ? 1 : 3]}" stroke-width="23" stroke-linecap="round"/>`)}<path d="M${l * 44} -30 L${l * 92} -84" stroke="${PELE[l < 0 ? 1 : 3]}" stroke-width="26" stroke-linecap="round"/></g>`).join("") + [-1, 1].map((l) => g(540 + l * lerp(130, 330, u), lerp(860, 1500, u * u), 1, corrente1(7), l * lerp(8, 60, u))).join("")) + faiscas(540, 820, t, 0.75, 18, 420);
  }, { som: [[0.8, "porta"]] }),
  L1("a", 72, "para exercer a sua misericórdia", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.9);
    return serra(c, t, "ouro", { semVila: 1 }) + clarao(540, 820, 620, 0.8) + cam(c, quem("dan", 340, 1245, 2.35, t, { pose: "abracaL", cara: "riso", olhar: 0.7, cima: -0.3, tomba: 6 * (1 - u) }) + P("homem2", 680, 1250, 2.3, t, { dir: -1, ajoelha: 1 - u, pose: [[0, "maos"], [0.5, "abracaL"]], cara: [[0, "triste"], [1, "riso"]], olhar: 0.7, cima: 0.5 }) + g(1000, 1240, 1.3, burrico(t))) + g(515, 540, 1.6 * pop(t, 1), coracao(0, 0, 1, t));
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  L1("a", 72, "em favor dos nossos pais", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05);
    return acampamento(c, t, "ouro") + clarao(540, 300, 760, 0.9) + cam(c, quem("abraao", 250, 1245, 2.3, t, { pose: "peito", cara: "riso", cima: 0.5 }) + P("idosa", 510, 1245, 2.15, t, { roupa: { tunica: "#f3dcc0", manto: "#8a4f86", veu: "#e6c9e0" }, pose: "ora", cara: "riso", cima: 0.5 }) + P("homem", 790, 1245, 2.25, t, { dir: -1, roupa: { tunica: "#f0dcb0", manto: "#b5623f", turbante: "#efe0bd" }, pose: "peito", cara: "riso", cima: 0.5 }) + P("menino", 1000, 1255, 2.05, t, { dir: -1, pose: "alegria", cara: "riso", cima: 0.6 }) + g(20, 1245, 1.35, ovelha(t)));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  L1("a", 72, "e lembrar-se da sua santa aliança,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return ret("#5a2f4a") + cam(c, vezes(9, (i) => `<path d="M${-640 + i * 290} -300 H${-500 + i * 290} V1200 H${-640 + i * 290}Z" fill="#7a3f5e"/>`), 0.7) + clarao(540, 720, 900, 1) + raios(540, 720, 1000, t, 28, 0.45) + cam(c, `<path d="M-1200 1090 H2300 V2400 H-1200Z" fill="#3f2038"/><path d="M200 1090 H880 L930 1160 H150Z" fill="#e2c78f"/>` + g(540, 1096, 1.5, arca(t)) + nuvens6(t, 1230, 9, "#ffe9c4"));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 73, "segundo o juramento que fez a nosso pai Abraão,", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.04];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 180, 1050) + ceuDoPai(t, 0.55) + cam(c, `<path d="M-1200 1090 Q500 1010 2300 1090 V2400 H-1200Z" fill="#6a5a4a"/>` + g(980, 1110, 1.7, oliveira(t, 2, OLIVA.noite)) + quem("abraao", 430, 1250, 2.4, t, { ajoelha: 1, pose: "ora", cara: [[0, "surpresa"], [1, "riso"]], cima: 0.9 }) + g(-220, 1240, 1.35, ovelha(t))) + vezes(8, (i) => estrelinha(180 + (i * 227) % 780, 280 + (i * 137) % 260, 1.6 + sem(i), t * 40 + i * 30, 0.5 + 0.5 * S(t * 3 + i)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 73, "de que nos concederia esta graça:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return patio(c, t, "noite") + clarao(540, 860, 520, 0.8) + cam(c, zacBebe(t, 460, 1250, 2.5, { cara: "riso", cima: [[0, 0.7], [1.2, -0.4]] }) + quem("isa", 820, 1245, 2.2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde" }),
  L1("a", 74, "que, livres das mãos dos nossos inimigos,", (t, d) => {
    const c = vai(t, d, 440, 640, 1.04), u = t / d;
    return serra(c, t, "madrugada") + clarao(1100, 620, 900, 0.95) + raios(1100, 620, 900, t, 24, 0.4) + cam(c, gente1(t, [["dan", 330], ["P:menina", 560, 1.05], ["mara", 90], ["P:menino2", 720, 1.05], ["viz2", -170], ["eli", -400]], 1245, 2.15, (i) => ({ anda: "corre", pose: "alegria", cima: 0.3, olhar: 0.6 })).replace(/^/, `<g transform="translate(${n1(170 * u)} 0)">`) + "</g>");
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "risada"]] }),
  L1("a", 74, "o sirvamos sem temor,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return vila(c, t, "noite", { luz: 0.8 }) + cam(c, gente1(t, [["rute", 150], ["P:menino", 350, 1.05], ["dan", 560], ["P:menina2", 760, 1.05], ["eli", 960], ["viz0", -90], ["viz1", 1200], ["noe", -330]], 1250, 2.1, (i) => ({ pose: "leva7", mao: g(-20, 10, 0.95, lamparina(t + i)), olhar: S(t + i) * 0.4, cima: 0.3 })));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L1("a", 75, "em santidade e justiça diante dele,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.5) / 0.7);
    return igreja(c, t) + ceuDoPai(t, 0.5) + cam(c, quem("rute", 330, 1245, 2.3, t, { pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.3 }) + P("menino2", 700, 1255, 2.2, t, { dir: -1, pose: "recebe", cara: "riso", olhar: 0.7, cima: 0.4 }) + g(lerp(560, 610, u), 990 - 40 * S(u * PI), 1.1, pao()) + quem("eli", 930, 1245, 2.15, t, { dir: -1, pose: "ora", cara: "reza" }) + quem("viz0", 80, 1245, 2.1, t, { pose: "ora", cara: "reza" }) + quem("dan", -170, 1240, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.5 }) + quem("viz1", 1190, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "feliz" }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 75, "todos os dias da nossa vida.", (t, d) => {
    const u = t / d, c = [540, 780, 1.03], n = u < 0.36 ? "dia" : u < 0.7 ? "ouro" : "tarde", a = PI * (0.12 + 0.76 * u), x = lerp(260, 820, u), l = [["menino", 2.3], ["homem", 2.35], ["idoso", 2.35]][u < 0.36 ? 0 : u < 0.7 ? 1 : 2];
    return colinas(c, t, n) + clarao(540 - C(a) * 480, 900 - S(a) * 520, 320, 0.95) + `<circle cx="${n1(540 - C(a) * 480)}" cy="${n1(900 - S(a) * 520)}" r="78" fill="#ffe08a"/>` + cam(c, P(l[0], x, 1245, l[1], t, { roupa: { tunica: "#d9c3a0", manto: l[0] === "menino" ? "#d9c3a0" : "#5f8fb8", faixa: "#3f5f8a", pele: 0, cabelo: l[0] === "idoso" ? "#f3f0e8" : "#5a3a20" }, anda: "anda", pose: l[0] === "idoso" ? "bastaoL" : "ora", mao: l[0] === "idoso" ? `<path d="M0 -60 V200" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>` : "", cara: "riso", cima: 0.3 }) + g(x - 220, 1245, 1.2, ovelha(t)));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passaros"]] }),
  L1("a", 76, "E tu, ó menino,", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 540, 880);
    return salaZ(c, t, "ouro") + clarao(540, 960, 620, 0.9) + cam(c, zacBebe(t, 540, 1290, 2.9, { cara: "riso", fala: 1, cima: -0.7 }));
  }, { musica: "gloria", tr: "luz", som: [[0.3, "risada"]] }),
  L1("a", 76, "serás chamado profeta do Altíssimo,", (t, d) => {
    const c = [540, lerp(860, 750, ease(t / d)), 1.05];
    return ermo(c, t, "ouro") + ceuDoPai(t, 1) + cam(c, clarao(540, 820, 520, 0.8) + joaoG(540, 1245, 2.7, t, { pose: [[0, "peito"], [0.8, "brado"]], cima: 0.6, balanca: 0.6 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L1("a", 76, "porque irás adiante da face do Senhor", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05), u = t / d;
    return jordao(c, t, "dia") + cam(c, clarao(lerp(860, 800, u), 820, 460, 0.95) + J(lerp(880, 790, u), 1235, 2.2, t, { dir: -1, anda: "anda", pose: "peito", cara: "riso", olhar: 0.5 }) + joaoG(330, 1250, 2.4, t, { pose: [[0, "peito"], [0.5, "aponta7"]], fala: 1, olhar: 0.7 }) + gente1(t, [["mara", 60], ["P:menino", -120, 1.05], ["dan", -330]], 1245, 2.05, { pose: "ora", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.2, "agua"]] }),
  L1("a", 76, "para preparar os seus caminhos,", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / 1.6), y = lerp(1500, 1010, u);
    return ermo(c, t, "ouro") + clarao(540, 900, 620, 0.9) + cam(c, `<clipPath id="camL"><rect x="-600" y="${n1(y)}" width="2300" height="900"/></clipPath><g clip-path="url(#camL)"><path d="M500 1010 H580 Q640 1120 940 1500 H140 Q440 1120 500 1010Z" fill="#fff0c4"/></g>` + vezes(12, (i) => { const l = i % 2 ? 1 : -1, q = Math.floor(i / 2), yy = 1290 - q * 50; return yy > y ? g(540 + l * (330 - q * 46), yy, 0.95 - q * 0.09, flor(t, i, ["#fff", "#f2a0b0", "#f6c95c"][i % 3])) : ""; }) + joaoG(lerp(280, 330, u), 1245, 2.2, t, { pose: "saudaL", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.3, "vento"], [1, "passaros"]] }),
  L1("a", 77, "para dar ao seu povo o conhecimento da salvação,", (t, d) => {
    const c = vai(t, d, 600, 480, 1.04);
    return jordao(c, t, "ouro") + cam(c, joaoG(300, 1240, 2.35, t, { pose: "prega", fala: 1, olhar: 0.7 }) + gente1(t, [["eli", 640], ["P:menina", 820, 1.05], ["mara", 1000], ["noe", 1240], ["viz1", 1440]], 1250, 2.15, (i) => ({ dir: -1, pose: i % 2 ? "ouvido" : "peito", cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7 })) + quem("viz2", -30, 1240, 2.05, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + quem("dan", -280, 1240, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  L1("a", 77, "a fim de que ele receba o perdão dos seus pecados,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return jordao(c, t, "ouro") + ceuDoPai(t, 0.7) + cam(c, joaoG(300, 1240, 2.35, t, { pose: "despeja7", olhar: 0.7, cima: -0.1 }) + P("homem", 640, 1262, 2.3, t, { dir: -1, ajoelha: 1, pose: "ora", cara: [[0, "reza"], [1.4, "riso"]], cima: 0.3, roupa: { tunica: "#fffaf0", manto: "#f0e6d0", faixa: "#d9c9a0" } }) + gotas(600, 720, t, 16, 170) + rio7("M-1200 1290 Q540 1250 2300 1290", 80, t, 1) + quem("rute", 950, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + quem("mara", -100, 1240, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.2, "agua"], [1, "coro"]] }),
  L1("a", 78, "pelo coração cheio de misericórdia do nosso Deus,", (t, d) => {
    const s = 1 + 0.05 * S(t * 4), u = pop(t, 0.1, 0.7);
    return ret("#b5463a") + clarao(540, 680, 1200, 1) + raios(540, 680, 1300, t, 34, 0.45) + g(540, 640, 5.2 * s * u, coracao(0, 0, 1, 0)) + clarao(540, 660, 320, 0.7) + vezes(14, (i) => { const v = (t * 0.45 + i / 14) % 1, a = i * 2.4; return estrelinha(540 + C(a) * (260 + 420 * v), 660 + S(a) * (260 + 420 * v), 1.6, t * 60 + i * 30, S(v * PI)); });
  }, { tr: "luz", som: [[0.3, "batida"], [1, "batida"]] }),
  L1("a", 78, "com que este sol do Oriente nos visitou lá do alto,", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, ease(t / d))], y = lerp(980, 560, ease(t / d));
    return serra(c, t, "madrugada", { semVila: 1 }) + clarao(540, y, 1000, 1) + raios(540, y, 1300, t, 36, 0.5) + `<circle cx="540" cy="${n1(y)}" r="130" fill="#fff6d8"/>` + cam(c, `<path d="M-1200 1010 Q500 930 2300 1010 V2400 H-1200Z" fill="#a3967a"/>` + g(250, 1010, 0.9, cidadezinha(0, 0, 0.9, "madrugada", 0.3, 2)) + g(860, 1010, 0.9, cidadezinha(0, 0, 0.8, "madrugada", 0.3, 5)) + g(150, 1240, 1.3, galo(t, 0, t > 0.8 ? 1 : 0)) + g(900, 1245, 1.35, ovelha(t))) + bando(200 + 400 * t / d, 420, t, 6, "#fff");
  }, { tr: "luz", som: [[0.4, "coro"], [1, "passaros"]] }),
  L1("a", 79, "para iluminar os que vivem sentados nas trevas", (t, d) => {
    const c = zum(t, d, 1, 1.07), u = ease((t - 0.7) / 1.3);
    return grutaL(c, t, u) + cam(c, gente1(t, [["dan", 220], ["P:menino", 410, 1.05], ["mara", 840], ["eli", 640]], 1240, 2, (i, x) => ({ dir: x < 540 ? 1 : -1, ajoelha: 1, pose: u > 0.3 ? "maos" : "cobre", cara: [[0, "triste"], [1.2, "surpresa"]], cima: u > 0.3 ? 0.7 : -0.6 }))) + multiplica("#2a2450", 0.55 * (1 - u));
  }, { tr: "funde", som: [[0.7, "vento"]] }),
  L1("a", 79, "e na sombra da morte,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760), u = ease((t - 0.3) / 1);
    return ret("#1b1830") + feixe(860, -200, 480, 1300, 90 * u, 420 * u, 0.7 * u) + clarao(700, 420, 700 * u, 0.9) + cam(c, quem("mara", 340, 1480, 3, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: [[0, "triste"], [1, "riso"]], olhar: 0.6, cima: [[0, -0.5], [1, 0.7]] }) + P("menino", 780, 1500, 3.2, t, { pose: [[0, "maos"], [0.7, "alegria"]], cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.3, cima: [[0, -0.5], [0.9, 0.8]] })) + multiplica("#2a2450", 0.45 * (1 - u));
  }, { som: [[0.3, "coro"]] }),
  L1("a", 79, "para dirigir os nossos pés", (t, d) => {
    const f = t * 5, pes = (x, cor, pl, k) => [0, 1].map((j) => { const q = f + k + j * PI; return `<g transform="translate(${n1(x + (j ? 70 : -70) + S(q) * 60)} ${n1(1010 - Math.max(0, C(q)) * 60)})"><path d="M-38 -420 H38 V-60 H-38Z" fill="${pl}"/><path d="M-44 -64 H40 Q120 -44 126 0 H-48Z" fill="${pl}"/><path d="M-54 0 H134 V22 H-54Z" fill="#7a4a2c"/><path d="M10 -62 L50 4 M60 -48 L20 4 M-44 -70 H42" stroke="#7a4a2c" stroke-width="12" fill="none"/></g>`; }).join("") + `<path d="M${x - 190} -200 H${x + 190} L${n1(x + 170 + S(f + k) * 20)} 700 Q${x} 740 ${n1(x - 170 + S(f + k) * 20)} 700Z" fill="${cor}"/>`;
    return ret("#e9c98a") + clarao(1000, 500, 900, 1) + `<rect x="-600" y="900" width="2300" height="1200" fill="#f3deae"/>${vezes(12, (i) => `<ellipse cx="${n1(1700 - ((t * 420 + i * 200) % 2400))}" cy="${1060 + (i % 4) * 70}" rx="46" ry="13" fill="#cfa96a" opacity=".6"/>`)}` + (VISTA[0] ? pes(-190, "#7a9a6a", PELE[2], 2) + pes(1290, "#c46a4f", PELE[0], 4) : "") + pes(290, "#5d86b5", PELE[1], 0) + pes(800, "#e0b25a", PELE[3], 1.4);
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L1("a", 79, "no caminho da paz.”", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return jardim7(c, t, 1) + clarao(540, 620, 800, 1) + caminhoLuz(c, 1040) + cam(c, g(100, 1090, 1.2, oliveira(t, 1)) + g(1010, 1090, 1.2, oliveira(t, 2)) + gente1(t, [["mara", 210], ["P:menino2", 400, 1.05], ["dan", 580], ["P:menina", 760, 1.05], ["eli", 930], ["rute", -40], ["viz2", 1180], ["viz1", -290]], 1250, 2.05, (i, x) => ({ anda: "anda", pose: i % 2 ? "alegria" : "peito", olhar: (540 - x) / 900 }))) + vezes(3, (i) => g(260 + i * 260 + S(t + i) * 40, 420 + S(t * 2 + i * 2) * 40, 0.75, ave(t + i, "#fffdf5")));
  }, { tr: "luz", som: [[0.2, "passaros"], [0.8, "coro"]] }),
  L1("a", 80, "O menino crescia", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), a = pop(t, 0.05), b = pop(t, 0.25), e = pop(t, 0.55);
    return serra(c, t, "dia") + cam(c, op(1, g(200, 1240, 1.05 * a, berco(t))) + (b > 0 ? quem("joaoM", 460, 1250, 2 * b, t, { pose: "alegria", cara: "riso", olhar: 0.3 }) : "") + (e > 0 ? quem("joaoM", 760, 1250, 2.75 * e, t, { pose: [[0, "peito"], [1.2, "acena"]], cara: "riso", olhar: 0 }) : "") + g(1010, 1245, 1.3, cabra(t, 1)));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  L1("a", 80, "e se fortalecia no espírito,", (t, d) => {
    const c = [540, lerp(860, 770, ease(t / d)), 1.06];
    return ermo(c, t, "madrugada") + ceuDoPai(t, 0.8) + cam(c, `<path d="M280 1150 Q300 1020 540 1010 Q800 1020 820 1150Z" fill="#a8806a"/><path d="M540 1010 Q800 1020 820 1150 H640Z" fill="#000" opacity=".1"/>` + quem("joaoM", 540, 1040, 2.7, t, { ajoelha: 0, pose: "ora", cara: [[0, "feliz"], [0.8, "reza"]], cima: 0.7 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L1("a", 80, "e vivia nos desertos", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05), u = t / d;
    return deserto(c, t, "ouro") + cam(c, P("joao", lerp(430, 610, u), 1245, 2.3, t, { roupa: { barba: 0, longo: 0 }, anda: "anda", pose: "bastaoL", mao: `<path d="M0 -190 V200" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "riso", olhar: 0.5 }) + g(lerp(130, 300, u), 1245, 1.35, cabra(t, 1, { anda: 1 })) + vezes(3, (i) => { const p = (t * 1.4 + i * 0.33) % 1; return `<g transform="translate(${n1(800 + i * 90 + p * 60)} ${n1(1235 - S(p * PI) * 90)})"><ellipse rx="26" ry="9" fill="#8fae4a"/><circle cx="24" cy="-4" r="9" fill="#7a9a3a"/><path d="M-10 -4 L-26 -26 L-34 6" stroke="#6b8a30" stroke-width="5" fill="none"/></g>`; }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "vento"]] }),
  L1("a", 80, "até o dia em que se manifestou a Israel.", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))];
    return jordao(c, t, "ouro") + ceuDoPai(t, 0.8) + cam(c, clarao(540, 800, 560, 0.8) + g(540, 1130, 1, `<path d="M-220 30 Q-200 -90 0 -100 Q210 -90 230 30Z" fill="#b08a66"/>`) + joaoG(540, 1050, 2.15, t, { pose: [[0, "peito"], [0.7, "brado"]], fala: 1, cima: 0.2 }) + povo(t, 1230, 1300, 2, 1.45, 1.65, { de: () => -500, ate: 1580, cima: 0.8, cara: "feliz" }));
  }, { tr: "luz", som: [[0.3, "coro"], [0.7, "agua"]] }),
];
