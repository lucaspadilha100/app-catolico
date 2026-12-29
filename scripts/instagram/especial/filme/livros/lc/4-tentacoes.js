// inclui: ../../roteiros/mc-1-12-15.js
const T4 = (f, v, t, d, o = {}) => ({ f, ref: `Lc 4,${v}`, t, d, ...o });
const JA = (f, v, t, usa, o = {}) => ({ f, ref: `Lc 4,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const vem = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
POSES.barriga = (t) => ({ d: [16, -78 + S(t * 2) * 2], e: [-14, -74 + S(t * 2) * 2], frente: 1 });
POSES.noPeito = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
POSES.segura4 = (t) => ({ d: [64, -122 + S(t * 2) * 2], e: [-64, -122 - S(t * 2) * 2], frente: 1 });
const AREIA_ESCURA = ["#5c4a66", "#6d5872", "#7f6880"];
const calor = (t) => vezes(5, (i) => `<path d="M${-200 + i * 380} ${n1(1010 - ((t * 60 + i * 90) % 260))} q30 -26 60 0 t60 0 t60 0" stroke="#fff3d0" stroke-width="8" fill="none" opacity=".45" stroke-linecap="round"/>`);
// a pedra do deserto tem o tamanho e o jeito de um pão
const pedraPao = (s = 1) => g(0, 0, s, `<path d="M-92 26 Q-108 -28 -56 -50 Q0 -72 58 -48 Q106 -26 90 26 Q0 44 -92 26Z" fill="#a79a8c"/><path d="M-56 -50 Q0 -72 58 -48 Q82 -38 90 -14 Q10 -34 -84 -14 Q-80 -40 -56 -50Z" fill="#fff" opacity=".22"/><path d="M-40 -34 l16 24 M-2 -42 l14 26 M36 -36 l14 22" stroke="#857868" stroke-width="7" stroke-linecap="round"/>`);
const paoGrande = (s = 1) => g(0, 0, s, `<path d="M-92 26 Q-108 -28 -56 -50 Q0 -72 58 -48 Q106 -26 90 26 Q0 44 -92 26Z" fill="#d99a4e"/><path d="M-56 -50 Q0 -72 58 -48 Q82 -38 90 -14 Q10 -34 -84 -14 Q-80 -40 -56 -50Z" fill="#f0c078"/><path d="M-40 -34 l16 24 M-2 -42 l14 26 M36 -36 l14 22" stroke="#a8642e" stroke-width="9" stroke-linecap="round"/>`);
const vapor4 = (x, y, t) => vezes(3, (i) => `<path d="M${x - 50 + i * 50} ${n1(y - ((t * 50 + i * 20) % 60))} q16 -24 0 -48 t0 -48" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".55"/>`);
// os reinos: Egito, Babilônia, Roma e um porto
const piramides = `<path d="M-190 0 L-40 -230 L110 0Z" fill="#e8bd6a"/><path d="M-40 -230 L110 0 H10Z" fill="#c9954a"/><path d="M40 0 L130 -140 L220 0Z" fill="#f0cc80"/><path d="M130 -140 L220 0 H160Z" fill="#d0a055"/>`;
const zigurate = vezes(4, (i) => `<rect x="${-150 + i * 34}" y="${-66 - i * 62}" width="${300 - i * 68}" height="66" fill="${i % 2 ? "#c98a55" : "#d99a62"}"/>`) + `<path d="M-26 0 L-14 -250 H14 L26 0Z" fill="#f0c890"/><rect x="-24" y="-300" width="48" height="50" fill="#3f8fa8"/>`;
const romano = `<rect x="-190" y="-26" width="380" height="26" fill="#e9dfcc"/>${vezes(6, (i) => `<rect x="${-172 + i * 62}" y="-196" width="34" height="172" fill="#fffaf0"/><rect x="${-152 + i * 62}" y="-196" width="14" height="172" fill="#d9ccb4"/>`)}<path d="M-206 -196 H206 L0 -300Z" fill="#f4ead6"/><path d="M-206 -196 H206 V-214 H-206Z" fill="${OURO}"/>`;
const palacio4 = `<rect x="-170" y="-170" width="340" height="170" fill="#d98a7a"/>${[-170, 90].map((x) => `<rect x="${x}" y="-270" width="80" height="270" fill="#e6a08c"/><path d="M${x - 12} -270 L${x + 40} -350 L${x + 92} -270Z" fill="#7a5a9c"/><path d="M${x + 40} -350 V-392 l36 14 l-36 14" fill="#e0524a" stroke="#6b4426" stroke-width="6"/>`).join("")}<path d="M-46 0 V-80 Q0 -140 46 -80 V0Z" fill="#6b3a34"/>`;
const reinos = (t, u = () => 1) => [[-300, 960, 1.05, piramides], [60, 985, 0.95, zigurate], [470, 950, 1.05, romano], [880, 985, 0.95, palacio4], [1290, 960, 1.05, piramides], [1640, 960, 1, romano]].map(([x, y, s, q], i) => g(x, y, s * u(i), q)).join("");
// do alto: a planície dos reinos lá embaixo, nuvens e o cume de pedra
const cume = (c, t, n = "ouro", { u, chao = "#c9b36a", quem = "", topo = 1190, larg = 1 } = {}) => cam(c, ceu(n), 0.08) + cam(c, monte(860, 70, 1, chao === "#c9b36a" ? "#b58fa8" : "#4a4478"), 0.35) + cam(c, `<path d="M-1200 900 Q540 850 2400 900 V2400 H-1200Z" fill="${chao}"/>` + (u ? reinos(t, u) : ""), 0.6) + cam(c, vezes(8, (i) => nuvem(-520 + i * 290 + S(t * 0.5 + i) * 26, 1090 + (i % 3) * 34, 1.25)), 0.75)
  + cam(c, `<path d="M${540 - 430 * larg} ${topo} Q${540 - 200 * larg} ${topo - 34} 540 ${topo - 12} T${540 + 430 * larg} ${topo} L${540 + 620 * larg} 1500 L${540 + 900 * larg} 2500 H${540 - 900 * larg} L${540 - 600 * larg} 1500Z" fill="#8a7488"/><path d="M${540 - 430 * larg} ${topo} Q${540 - 200 * larg} ${topo - 34} 540 ${topo - 12} T${540 + 430 * larg} ${topo} L${540 + 460 * larg} ${topo + 60} Q540 ${topo + 40} ${540 - 460 * larg} ${topo + 60}Z" fill="#a890a0"/><path d="M${540 - 150 * larg} ${topo + 70} L${540 - 230 * larg} 2000 M${540 + 200 * larg} ${topo + 80} L${540 + 270 * larg} 2000" stroke="#6d5a6e" stroke-width="16"/>` + quem);
const coroa4 = (s = 1) => g(0, 0, s, `<path d="M-90 40 L-104 -60 L-50 -10 L0 -84 L50 -10 L104 -60 L90 40Z" fill="${OURO}"/><rect x="-92" y="28" width="184" height="30" rx="8" fill="#d99a2a"/>${[-50, 0, 50].map((x) => `<circle cx="${x}" cy="43" r="9" fill="#d8483e"/>`).join("")}`);
const moeda4 = `<circle r="26" fill="${OURO}"/><circle r="17" fill="none" stroke="#c98a2a" stroke-width="5"/>`;
// Jerusalém e o canto mais alto do Templo
const temploAlto = (s = 1) => g(0, 0, s, `<rect x="-420" y="-150" width="840" height="150" fill="#e2c793"/>${vezes(15, (i) => `<rect x="${-420 + i * 58}" y="-172" width="34" height="24" fill="#e2c793"/>`)}<rect x="-170" y="-440" width="340" height="440" fill="#fbf1d8"/><rect x="-190" y="-462" width="380" height="36" fill="${OURO}"/>${[-130, -84, 84, 130].map((q) => `<rect x="${q - 14}" y="-420" width="28" height="420" fill="#e9d9b2"/>`).join("")}<path d="M-54 0 V-210 Q0 -270 54 -210 V0Z" fill="#8a5a2e"/><path d="M0 -240 V0" stroke="#6b4426" stroke-width="6"/>`);
const jeru = (c, t, n = "dia", quem = "") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 14, 330, 1.1) + nuvem(800 + t * 9, 250, 0.9), 0.2) + cam(c, monte(980, 60, 1, "#b9b07a"), 0.4) + cam(c, vezes(14, (i) => g(-700 + i * 190, 1080 + (i % 2) * 40, 0.75, casa(190, 200 + (i % 3) * 60, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))) + `<path d="M-1200 1130 H2400 V2400 H-1200Z" fill="#d9b57a"/>` + quem);
const muroAlto = (x, y, w, h = 1700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ead3a0"/>${vezes(48, (i) => { const col = i % 6, lin = Math.floor(i / 6); return `<rect x="${n1(x + 12 + col * (w / 6))}" y="${y + 40 + lin * 96}" width="${n1(w / 6 - 14)}" height="80" rx="8" fill="${(col + lin) % 3 ? "#dfc48c" : "#f2dfb4"}"/>`; })}<rect x="${x - 26}" y="${y - 6}" width="${w + 52}" height="40" fill="${OURO}"/>`;
const casinhas = (t, y = 0) => vezes(26, (i) => g(-1000 + (i % 13) * 260 + (i > 12 ? 120 : 0), 1210 + y + Math.floor(i / 13) * 110, 0.42 + (i > 12 ? 0.12 : 0), casa(190, 190 + (i % 3) * 50, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3])));
const pinaculo = (c, t, n = "ouro", quem = "", x = 200, y = 1190) => cam(c, ceu(n), 0.08) + cam(c, nuvem(120 + t * 12, 560, 1) + nuvem(980 - t * 12, 420, 0.9) + nuvem(-300 + t * 10, 700, 1), 0.25) + cam(c, monte(1090, 50, 1, "#a7b07a"), 0.35) + cam(c, casinhas(t), 0.55) + cam(c, muroAlto(-1400, y, x + 1400 + 420) + quem);

const planos = [
  T4(1, 1, "Jesus voltou do Jordão", (t, d) => {
    const u = sai(t / 0.9), c = vem(t, d, 1, 1.14);
    return jordao(c, t, "ouro") + clarao(540, 560, 800, 0.9) + raios(540, 480, 1100 * u, t, 26, 0.45) + cam(c, P("jesus", 540, 1210, 2.5, t, { pose: [[0, "ora"], [0.8, "abre"]], cara: [[0, "reza"], [0.9, "feliz"]], cima: [[0.8, 0.5]] })) + pomba(540, lerp(150, 305, u) + S(t * 3) * 10, 0.95, t) + soprar(560, 900, t, 5);
  }, { tr: "luz", som: [[0, "vento"], [0.3, "coro"]] }),
  T4(1, 1, "cheio do Espírito Santo", (t, d) => {
    const x = 330 + t * 150, c = [x + 170, 790, 1.04];
    return jordao(c, t, "dia") + cam(c, passadas(x, 1220, 8) + P("jesus", x, 1210, 2.35, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(x + 420, 1240, 1.1, `<g transform="scale(-1 1)">${ovelha(t)}</g>`));
  }, { tr: "desliza", som: [[0, "passos"], [0.3, "agua"]] }),
  JA(1, 1, "e foi levado pelo Espírito ao deserto,", ["mc-1-12-15", "o impeliu para o deserto."]),
  JA(2, 2, "onde ficou quarenta dias", ["mc-1-12-15", "Ali ficou quarenta dias,"], { tr: "funde", som: [[0.2, "batida"], [0.7, "batida"], [1.2, "batida"]] }),
  JA(2, 2, "e foi tentado pelo diabo.", ["mc-1-12-15", "e foi tentado por Satanás."], { tr: "funde", som: [[0, "sombra"], [0.4, "vento"]] }),
  T4(3, 2, "Não comeu nada naqueles dias", (t, d) => {
    const c = vem(t, d, 1.16, 1), u = ease(t / d), sx = lerp(-200, 1250, u), sy = 520 - 190 * S(u * PI);
    return duna(c, t, "dia", calor(t) + P("jesus", 420, 1215, 2.4, t, { pose: "ora", cara: "reza", cima: 0.3 }) + g(680, 1250, 1.2, cesto("")) + g(850, 1240, 1.2, raposa(t, { k: 1 })), AREIA) + clarao(sx, sy, 300, 1) + `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="62" fill="#fff6cf"/>`;
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  T4(3, 2, "e, no fim, teve fome.", (t, d) => {
    const c = vem(t, d, 1.02, 1.22, 540, 830);
    return duna(c, t, "tarde", clarao(480, 860, 520, 0.6) + P("jesus", 480, 1240, 2.6, t, { ajoelha: 1, pose: [[0, "peito"], [0.6, "barriga"]], cara: "sereno", olhar: [[0, 0.2], [1.2, 0.5]], cima: -0.3 }) + g(850, 1250, 1.25, raposa(t, { k: 2 })));
  }, { som: [[0.4, "vento"]] }),
  T4(4, 3, "Então o diabo lhe disse:", (t, d) => {
    const u = ease(t / (d * 0.8)), c = vem(t, d, 1, 1.1);
    return duna(c, t, "tarde", sombra(lerp(1350, 830, u), 1200, lerp(1, 1.75, u), t, 0.92) + P("jesus", 330, 1220, 2.45, t, { pose: "peito", cara: "serio", olhar: 0.7 }), AREIA_ESCURA) + multiplica("#5a4a90", 0.35 * u) + rajada(t, 6);
  }, { tr: "desliza", som: [[0, "sombra"], [0.5, "vento"]], musica: "tenso" }),
  T4(4, 3, "“Se és Filho de Deus,", (t, d) => {
    const c = vem(t, d, 1.08, 1.25, 540, 760);
    return duna(c, t, "tarde", clarao(560, 800, 620, 0.85) + raios(560, 780, 700, t, 18, 0.25) + sombra(60, 1180, 1.5, t, 0.8) + sombra(1080, 1180, 1.5, t + 2, 0.8) + P("jesus", 560, 1250, 2.8, t, { pose: "noPeito", cara: "serio", olhar: [[0, -0.6], [d * 0.55, 0.6]] }), AREIA_ESCURA);
  }, { som: [[0.2, "sombra"]] }),
  T4(4, 3, "manda que esta pedra", (t, d) => {
    const c = vem(t, d, 1.05, 1.3, 540, 900);
    return duna(c, t, "tarde", sombra(200, 1010, 1.9, t, 0.85) + clarao(560, 1090, 420, 0.75) + g(560, 1130, 3, pedraPao()) + g(830, 1200, 0.8, pedraPao()) + g(300, 1220, 0.65, pedraPao()), AREIA_ESCURA) + rajada(t, 4);
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  T4(4, 3, "se transforme em pão.”", (t, d) => {
    const u = ease((t - 0.25) / 0.7), c = vem(t, d, 1, 1.1);
    return duna(c, t, "tarde", fumaca(760, 1000, 1.9, t, 0.95) + fumaca(700, 900, 1.6, t + 3, 0.8) + clarao(730, 700, 330 * u, 0.9) + g(730, 710 + S(t * 3) * 10, 1.75, op(1 - u, pedraPao()) + op(u, paoGrande())) + op(u, vapor4(730, 590, t)) + g(760, 1240, 1.1, pedraPao()) + P("jesus", 270, 1225, 2.45, t, { pose: "peito", cara: "serio", olhar: [[0, 0.7], [d * 0.6, 0.2]], cima: [[0, 0.4], [d * 0.6, 0]] }), AREIA_ESCURA);
  }, { som: [[0.3, "sombra"]] }),
  T4(5, 4, "Jesus lhe respondeu: “Está escrito:", (t, d) => {
    const c = vem(t, d, 1.05, 1.15), a = Math.min(1, pop(t, 0.4, 0.6)), f = ease(t / d);
    return duna(c, t, "tarde", sombra(980 + 200 * f, 1190, 1.5 - 0.3 * f, t, 0.8 - 0.3 * f) + clarao(420, 840, 760, 0.9) + P("jesus", 330, 1230, 2.6, t, { pose: [[0, "peito"], [0.3, "apontaAlto"]], fala: 1, cara: "sereno", olhar: 0.6 }) + g(760, 800, 1.05, rolo(t, 1, a)), AREIA) + faiscas(760, 800, t, 0.5, 16, 340);
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  T4(5, 4, "Não só de pão vive o homem,", (t, d) => {
    const c = vem(t, d, 1.12, 1), q = d * 0.55;
    return casaDentro(c, t) + cam(c, clarao(540, 820, 620, 0.6) + P("homem", 290, 1190, 2.1, t, { pose: "maos", cara: "feliz", olhar: [[0, 0.5], [q, 0.3]], cima: [[0, -0.3], [q, 0.8]] }) + P("mulher", 790, 1190, 2.05, t, { dir: -1, pose: "maos", cara: "feliz", olhar: [[0, 0.5], [q, 0.3]], cima: [[0, -0.3], [q, 0.8]], k: 3 }) + P("menina", 540, 1200, 2, t, { pose: [[0, "peito"], [q, "maos"]], cara: [[0, "feliz"], [q, "surpresa"]], cima: [[0, -0.4], [q, 0.9]], k: 5 }) + g(540, 1130, 1, mesa(400, g(-170, -30, 1.4, pao()) + g(150, -30, 1.4, pao()) + g(0, -30, 1, paoGrande()))) + feixe(540, -300, 540, 1120, 60, 420, 0.7 * ease((t - q) / 0.5)));
  }, { tr: "funde", som: [[0.2, "risada"]] }),
  T4(5, 4, "mas de toda palavra de Deus.”", (t, d) => {
    const c = vem(t, d, 1.02, 1.12, 540, 760), a = Math.min(1, pop(t, 0.05, 0.6));
    return colinas(c, t, "ouro") + clarao(540, 640, 900, 1) + raios(540, 640, 1100, t, 28, 0.45) + cam(c, vezes(14, (i) => { const x = -420 + i * 150, h = 150 * sai((t - i * 0.05) / 0.8); return `<path d="M${x} 1180 Q${n1(x + S(t * 2 + i) * 10)} ${n1(1180 - h * 0.6)} ${n1(x + S(t * 2 + i) * 16)} ${n1(1180 - h)}" stroke="#d9a03a" stroke-width="10" fill="none"/>${g(x + S(t * 2 + i) * 16, 1180 - h, 1, `<ellipse cy="-24" rx="15" ry="40" fill="#f0c050"/>`)}`; }) + g(540, 660, 1.45, rolo(t, 1, a, 6)) + P("menina", 540, 1260, 2.1, t, { pose: "alegria", cara: "riso", cima: 0.8 }) + P("homem", 260, 1230, 2, t, { pose: "maos", cara: "feliz", olhar: 0.5, cima: 0.7, k: 2 }) + P("mulher", 820, 1230, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.5, cima: 0.7, k: 4 }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  T4(6, 5, "O diabo o levou a um monte alto", (t, d) => {
    const u = ease(t / d), c = [540, lerp(1500, 780, u), lerp(1.05, 1, u)];
    return cume(c, t, "madrugada", { chao: "#5a5488", larg: 0.8, quem: sombra(850, 1150, 1.5, t, 0.9) + P("jesus", 420, 1190, 2, t, { pose: "peito", cara: "serio", olhar: 0.6 }) }) + rajada(t, 8);
  }, { tr: "funde", som: [[0, "vento"], [1, "sombra"]] }),
  T4(6, 5, "e lhe mostrou, num instante,", (t, d) => {
    const q = 0.75, f = Math.exp(-Math.max(0, t - q) * 5) * (t > q ? 1 : 0), c = vem(t, d, 1, 1.06);
    return cume(c, t, t > q ? "ouro" : "madrugada", { chao: t > q ? "#c9b36a" : "#5a5488", u: t > q ? () => 1 : undefined, larg: 0.8, quem: sombra(900, 1150, 1.5, t, 0.9) + P("jesus", 330, 1200, 2.2, t, { pose: "peito", cara: "serio", olhar: 0.6, cima: 0.1 }) }) + ret("#fffbe6", f);
  }, { som: [[0.7, "explosao"]] }),
  T4(6, 5, "todos os reinos da terra.", (t, d) => {
    const c = [lerp(240, 860, ease(t / d)), 760, 1.02];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 620, 1000, 0.8), 0.2) + cam(c, monte(800, 80, 2, "#c79a9c"), 0.4) + cam(c, `<path d="M-1400 1010 Q540 960 2800 1010 V2400 H-1400Z" fill="#c9b36a"/><path d="M-1400 1120 Q300 1060 1300 1110 T2800 1090 V1230 Q1500 1210 600 1250 T-1400 1230Z" fill="#4a9ac4"/>` + [[-420, 1040, 1.7, piramides], [40, 1050, 1.6, zigurate], [540, 1040, 1.6, romano], [1040, 1050, 1.55, palacio4], [1500, 1040, 1.7, piramides]].map(([x, y, s, q], i) => g(x, y + S(t * 2 + i) * 3, s * pop(t, 0.05 + (i % 3) * 0.12, 0.5), q)).join("") + [120, 760, 1300].map((x, i) => g(x + t * 30, 1190, 0.42, barco(t + i))).join("") + vezes(16, (i) => estrelinha(-500 + i * 150, 560 + S(t * 3 + i) * 40 + (i % 3) * 60, 1, t * 80 + i * 30)));
  }, { tr: "sobe", som: [[0.1, "estouro"], [0.25, "estouro"], [0.4, "estouro"]] }),
  T4(7, 6, "E lhe disse:", (t, d) => {
    const c = vem(t, d, 1.05, 1.15);
    return cume(c, t, "tarde", { u: () => 1, larg: 0.8, quem: sombra(790, 1160, 1.9 + 0.2 * ease(t / d), t, 0.93) + P("jesus", 300, 1200, 2.3, t, { pose: "peito", cara: "serio", olhar: 0.6 }) }) + multiplica("#6a5aa0", 0.3);
  }, { som: [[0.1, "sombra"]] }),
  T4(7, 6, "“Eu te darei todo este poder", (t, d) => {
    const c = vem(t, d, 1, 1.08), e = (i) => sai((t - 0.15 - i * 0.16) / 0.6);
    return ret("#1d1838") + clarao(540, 700, 700, 0.35) + cam(c, sombra(540, 1220, 2.7, t, 1) + fumaca(260, 1100, 1.5, t + 1, 0.8) + fumaca(840, 1100, 1.5, t + 4, 0.8) + [[270, 560, 1.4, coroa4()], [540, 420, 1.8, coroa4()], [810, 560, 1.4, coroa4()]].map(([x, y, s, q], i) => clarao(x, y, 200 * e(i), 0.6) + g(x, y + 500 * (1 - e(i)) + S(t * 3 + i) * 12, s * e(i), q, S(t * 2 + i) * 5)).join("") + vezes(3, (i) => g(330 + i * 210, 850 + 300 * (1 - e(i)) + S(t * 4 + i) * 8, 1.2 * e(i), `<path d="M0 90 V-90" stroke="${OURO}" stroke-width="16" stroke-linecap="round"/><circle cy="-104" r="22" fill="#d8483e"/><circle cy="-104" r="32" fill="none" stroke="${OURO}" stroke-width="8"/>`, -20 + i * 20)));
  }, { tr: "funde", som: [[0.15, "sombra"], [0.5, "estouro"]] }),
  T4(7, 6, "e a glória destes reinos,", (t, d) => {
    const c = vem(t, d, 1.14, 1);
    return ret("#1d1838") + cam(c, clarao(540, 720, 760, 0.7) + sombra(540, 1220, 2.7, t, 0.9) + g(540, 850, 1.7, romano) + g(210, 850, 1.2, palacio4) + g(880, 850, 1.2, zigurate) + `<path d="M-40 940 Q540 850 1120 940 Q900 1090 540 1090 Q180 1090 -40 940Z" fill="#2a2450"/>`) + vezes(26, (i) => { const v = (t * 0.55 + sem(i)) % 1; return g(80 + sem(i + 4) * 920, 200 + v * 900, 0.8, `<g transform="scale(${n1(Math.abs(C(t * 6 + i)) + 0.15)} 1)">${moeda4}</g>`); });
  }, { som: [[0.2, "sombra"]] }),
  T4(7, 6, "porque tudo isso me foi entregue,", (t, d) => {
    const u = ease(t / d), c = vem(t, d, 1, 1.06);
    return cume(c, t, "tarde", { u: () => 1, larg: 0.8 }) + cam(c, op(0.85, sombra(-120, 1010, 1.3 + 1.1 * u, t, 0.9) + sombra(1200, 1010, 1.3 + 1.1 * u, t + 3, 0.9) + sombra(540, 1000, 0.6 + 1.2 * u, t + 5, 0.8 * u))) + multiplica("#4a3f80", 0.65 * u);
  }, { tr: "funde", som: [[0, "sombra"], [0.6, "vento"]] }),
  T4(7, 6, "e eu o dou a quem eu quiser.", (t, d) => {
    const u = ease(t / (d * 0.6)), c = vem(t, d, 1.05, 1.16), r = t > d * 0.62;
    return cume(c, t, "tarde", { u: () => 1, larg: 0.8, quem: sombra(930, 1170, 1.8, t, 0.93) + fumaca(lerp(900, 640, u), 960, 0.9, t, 0.8, -0.5) + P("jesus", 280, 1205, 2.4, t, { pose: [[0, "peito"], [d * 0.62, "noPeito"]], cara: "serio", olhar: [[0, 0.6], [d * 0.62, -0.5]], dir: 1 }) + g(lerp(900, 640, u), 760 + S(t * 3) * 12, 1.5, coroa4(), S(t * 2) * 6) }) + multiplica("#6a5aa0", r ? 0.2 : 0.35);
  }, { som: [[0.2, "sombra"]] }),
  T4(8, 7, "Portanto, se te ajoelhares diante de mim", (t, d) => {
    const u = ease(t / d), c = vem(t, d, 1, 1.1, 540, 740);
    return cume(c, t, "tarde", { u: () => 1, larg: 0.8, quem: sombra(740, 1180, 1.8 + 1.1 * u, t, 0.95) + P("jesus", 260, 1205, 2.1, t, { pose: "peito", cara: "serio", olhar: 0.6, cima: 0.5 }) }) + multiplica("#4a3f80", 0.3 + 0.35 * u) + rajada(t, 8);
  }, { som: [[0, "vento"], [0.7, "sombra"]] }),
  T4(8, 7, "e me adorares, tudo será teu.”", (t, d) => {
    const c = vem(t, d, 1.1, 1.3, 540, 760), a = d * 0.55;
    return cume(c, t, "tarde", { u: () => 1, larg: 1, quem: sombra(90, 1150, 1.6, t, 0.85) + sombra(1010, 1150, 1.6, t + 2, 0.85) + clarao(540, 820, 520, 0.8) + vezes(5, (i) => { const q = t * 1.4 + i * 1.257; return g(540 + S(q) * 500, 640 + C(q) * 110, 0.95, coroa4()); }) + P("jesus", 540, 1250, 2.8, t, { pose: "noPeito", cara: "serio", olhar: [[0, 0.5], [a, -0.4]], cima: [[0, 0], [a, 0.6]] }) }) + multiplica("#5a4a90", 0.3);
  }, { som: [[0.2, "sombra"]] }),
  T4(9, 8, "Jesus lhe respondeu: “Está escrito:", (t, d) => {
    const c = vem(t, d, 1.08, 1.16), a = Math.min(1, pop(t, 0.45, 0.6)), f = ease(t / d);
    return cume(c, t, "madrugada", { u: () => 1, larg: 0.9, quem: sombra(1000 + 160 * f, 1180, 1.6 - 0.4 * f, t, 0.85 - 0.3 * f) + clarao(400, 840, 760, 0.95) + P("jesus", 330, 1220, 2.5, t, { pose: [[0, "peito"], [0.35, "nega"], [1.2, "apontaAlto"]], fala: 1, cara: "serio", olhar: 0.6 }) + g(780, 760, 1, rolo(t, 1, a)) }) + faiscas(780, 760, t, 0.5, 16, 320);
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  T4(9, 8, "Adorarás o Senhor, teu Deus,", (t, d) => {
    const u = ease(t / 1.2), c = vem(t, d, 1, 1.08);
    return cume(c, t, "ouro", { u: (i) => 1 - 0.75 * u, chao: "#d9bf74", larg: 0.9, quem: clarao(540, 700, 900, 0.9) + feixe(540, -500, 540, 1230, 120, 420, 0.95) + raios(540, 160, 1300, t, 28, 0.5) + P("jesus", 540, 1240, 2.4, t, { ajoelha: 1, pose: [[0, "maos"], [0.5, "ora"]], cara: "reza", cima: 0.8 }) }) + clarao(540, 160, 460 + S(t * 2) * 20, 1);
  }, { tr: "luz", som: [[0, "coro"]] }),
  T4(9, 8, "e só a ele servirás.”", (t, d) => {
    const c = vem(t, d, 1.12, 1), u = (i) => ease((t - 0.2 - i * 0.1) / 0.6);
    return cume(c, t, "ouro", { chao: "#d9bf74", larg: 0.9, quem: clarao(540, 760, 900, 0.95) + P("jesus", 540, 1220, 2.6, t, { pose: [[0, "peito"], [0.5, "abre"]], fala: 1, cara: "sereno", cima: 0.3 }) }) + [[170, 1130], [900, 1130], [60, 900], [1010, 900]].map(([x, y], i) => op(1 - u(i), g(x, y, 1.1, coroa4())) + vezes(10, (j) => { const q = u(i); return q > 0 && q < 1 ? `<circle cx="${n1(x + (sem(j + i * 7) - 0.3) * 300 * q)}" cy="${n1(y - q * 200 * sem(j) + 60 * q)}" r="${n1(12 * (1 - q) + 3)}" fill="#e6c060" opacity="${(1 - q).toFixed(2)}"/>` : ""; })).join("") + rajada(t, 5);
  }, { som: [[0.2, "vento"], [0.4, "coro"]] }),
  T4(10, 9, "Depois o diabo levou Jesus a Jerusalém,", (t, d) => {
    const c = vem(t, d, 1, 1.12, 540, 800), u = ease(t / d);
    return jeru(c, t, "dia", clarao(540, 800, 700, 0.6) + g(540, 1140, 1.35, temploAlto()) + fumaca(lerp(1500, 1010, u), 760, 1.1, t, 0.85, 1) + P("menina", 170, 1260, 1.7, t, { pose: "acena", cara: "riso", olhar: 0.4, k: 2 }) + g(330, 1270, 0.9, ovelha(t))) + letreiro("Jerusalém", 540, 330, 120, t, 0.3, OURO);
  }, { tr: "desliza", som: [[0, "vento"], [0.4, "passaros"]] }),
  T4(10, 9, "colocou-o na parte mais alta do templo", (t, d) => {
    const u = ease(t / (d * 0.9)), y = 1190, c = [540, lerp(1700, 780, u), 1];
    return pinaculo(c, t, "ouro", sombra(20, y - 20, 1.6, t, 0.9) + P("jesus", 360, y, 2.15, t, { pose: "peito", cara: "serio", olhar: 0.6 })) + bando(700 + t * 60, 520, t, 5, "#fff") + rajada(t, 6);
  }, { tr: "sobe", som: [[0, "vento"], [1, "passaros"]] }),
  T4(10, 9, "e lhe disse:", (t, d) => {
    const c = vem(t, d, 1.15, 1.3, 480, 820);
    return pinaculo(c, t, "tarde", sombra(130, 1180, 1.9, t, 0.93) + P("jesus", 500, 1190, 2.3, t, { pose: "noPeito", cara: "serio", olhar: [[0, 0.5], [0.4, -0.5]] })) + multiplica("#6a5aa0", 0.25);
  }, { som: [[0.1, "sombra"]] }),
  T4(10, 9, "“Se és Filho de Deus,", (t, d) => {
    const c = vem(t, d, 1, 1.12, 540, 760);
    return pinaculo(c, t, "tarde", clarao(420, 780, 620, 0.9) + raios(420, 760, 720, t, 18, 0.25) + sombra(20, 1190, 2.2, t, 0.85) + P("jesus", 420, 1190, 2.5, t, { pose: "noPeito", cara: "serio", olhar: 0.4, cima: 0.3 }));
  }, { som: [[0.2, "sombra"], [0.6, "vento"]] }),
  T4(10, 9, "atira-te daqui para baixo,", (t, d) => {
    const u = t / d, z = lerp(1, 1.12, ease(u)), r = S(t * 1.5) * 1.6, p = cl((t - 0.3) / (d - 0.3));
    return `<g transform="rotate(${n1(r)} 540 800) translate(540 800) scale(${n1(z * 100) / 100}) translate(-540 -800)"><rect x="-900" y="-600" width="2900" height="3200" fill="#c9ab74"/>${vezes(60, (i) => { const x = -700 + (i % 12) * 230 + (Math.floor(i / 12) % 2) * 100, y = 620 + Math.floor(i / 12) * 190; return `<rect x="${x}" y="${y}" width="104" height="86" rx="6" fill="${["#efdcb0", "#e4c890", "#f6e8c6"][i % 3]}"/><path d="M${x} ${y + 86} h104 l-14 26 h-104Z" fill="#8a6a44" opacity=".45"/>`; })}${vezes(24, (i) => `<circle cx="${-620 + (i % 12) * 230 + (i % 5) * 9}" cy="${760 + Math.floor(i / 12) * 380 + (i % 3) * 20}" r="${26 + (i % 3) * 8}" fill="#7aa85a"/><circle cx="${-628 + (i % 12) * 230 + (i % 5) * 9}" cy="${752 + Math.floor(i / 12) * 380 + (i % 3) * 20}" r="12" fill="#98c474"/>`)}<path d="M-900 1090 Q300 1030 900 1120 T2100 1060" stroke="#e9d6a6" stroke-width="46" fill="none"/>${vezes(9, (i) => `<circle cx="${n1(-300 + i * 190 + t * 12)}" cy="${n1(1085 + S(i * 2) * 18)}" r="9" fill="${["#c8453c", "#3f7fa8", "#7a5a9c"][i % 3]}"/>`)}<path d="M-900 -600 H2000 V430 H-900Z" fill="#ead3a0"/>${vezes(36, (i) => `<rect x="${-880 + (i % 12) * 240 + (Math.floor(i / 12) % 2) * 110}" y="${120 + Math.floor(i / 12) * 100}" width="222" height="84" rx="8" fill="${i % 3 ? "#dfc48c" : "#f2dfb4"}"/>`)}<rect x="-900" y="420" width="2900" height="40" fill="${OURO}"/><path d="M-900 460 H2000 V640 H-900Z" fill="#4a3a30" opacity=".35"/></g>` + g(540, lerp(470, 1080, p * p), lerp(1.5, 0.12, p), pedraPao(), t * 200) + bando(200 + t * 220, 760, t, 4, "#fff") + `<g transform="translate(0 0)">${fumaca(120, 520, 1.5, t, 0.9)}${fumaca(960, 520, 1.5, t + 3, 0.9)}</g>` + rajada(t, 8);
  }, { tr: "funde", som: [[0, "vento"], [0.6, "sombra"]] }),
  T4(11, 10, "porque está escrito:", (t, d) => {
    const c = vem(t, d, 1, 1.12, 540, 760), a = Math.min(1, pop(t, 0.2, 0.6));
    return pinaculo(c, t, "tarde", sombra(720, 1180, 2.3, t, 0.93) + g(740, 780, 1.15, rolo(t, 1, a)) + op(0.45, fumaca(740, 900, 1.2, t, 0.8)) + P("jesus", 230, 1190, 2.2, t, { pose: "peito", cara: "serio", olhar: 0.6 }), 700) + multiplica("#5a4a90", 0.3);
  }, { som: [[0.2, "sombra"]] }),
  T4(11, 10, "Deus mandou aos seus anjos", (t, d) => {
    const c = vem(t, d, 1.05, 1), e = (i) => sai((t - i * 0.15) / 0.8);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 300, 1000, 1) + raios(540, 240, 1400, t, 30, 0.45) + cam(c, vezes(7, (i) => nuvem(-420 + i * 320 + S(t + i) * 14, 1180 + (i % 2) * 50, 1.5)) + anjo(540, lerp(200, 740, e(2)), 1.45, t, { pose: "ora", cara: "feliz", k: 4 }) + anjo(lerp(540, 270, e(0)), lerp(300, 1110, e(0)), 1.75, t, { pose: "ora", cara: "feliz", olhar: 0.4 }) + anjo(lerp(540, 810, e(1)), lerp(300, 1110, e(1)), 1.75, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.4, k: 2 }) + anjo(lerp(540, -170, e(2)), lerp(300, 860, e(2)), 1.35, t, { pose: "ora", cara: "feliz", olhar: 0.4, k: 6 }) + anjo(lerp(540, 1250, e(2)), lerp(300, 860, e(2)), 1.35, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.4, k: 8 }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  T4(11, 10, "que cuidem de ti e te guardem,", (t, d) => {
    const x = 470 + t * 40, c = [x + 70, 780, 1.04];
    return colinas(c, t, "ouro") + cam(c, `<path d="M-900 1150 Q540 1110 2400 1150 V1310 Q540 1270 -900 1310Z" fill="#efd9a0"/>` + clarao(x, 860, 640, 0.9) + anjo(x - 260, 1200, 1.95, t, { pose: "ora", cara: "feliz", olhar: 0.6 }) + anjo(x + 300, 1200, 1.95, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6, k: 2 }) + P("menino", x, 1240, 2, t, { anda: "anda", cara: "feliz", olhar: 0.5, k: 4 }) + g(x - 60, 1300, 0.85, ovelha(t * 2)));
  }, { som: [[0.2, "passos"], [0.5, "passaros"]] }),
  T4(12, 11, "e eles te levarão nas palmas das mãos,", (t, d) => {
    const c = vem(t, d, 1, 1.08), v = S(t * 2) * 16;
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 900, 0.95) + raios(540, 700, 1100, t, 24, 0.35) + cam(c, vezes(7, (i) => nuvem(-420 + i * 320 - t * 40, 1190 + (i % 2) * 50, 1.5)) + anjo(540, 1130 + v, 2.6, t, { pose: "segura4", cara: "feliz", olhar: 0.3, cima: -0.4 }) + g(545, 960 + v, 1.7, ovelha(t))) + bando(200 + t * 120, 380, t, 4, "#fff");
  }, { tr: "funde", som: [[0.2, "coro"], [0.8, "vento"]] }),
  T4(12, 11, "para que o teu pé não tropece", (t, d) => {
    const x = 560 + t * 60, c = [x - 20, 860, 1.1];
    return duna(c, t, "ouro", vezes(9, (i) => g(-300 + i * 230, 1250 + (i % 2) * 40, 0.6 + (i % 3) * 0.2, pedraPao())) + clarao(x, 1080, 420, 0.7) + anjo(x - 290, 1190, 2.2, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: -0.2 }) + P("menino", x + 90, 1180 - Math.abs(S(t * 3)) * 60, 2.2, t, { anda: "anda", cara: "riso", olhar: 0.5, cima: -0.4 }));
  }, { som: [[0.2, "passos"]] }),
  T4(12, 11, "em pedra alguma.”", (t, d) => {
    const c = vem(t, d, 1.1, 1.25, 540, 860);
    return pinaculo(c, t, "tarde", sombra(720, 1190, 2, t, 0.93) + g(600, 1165, 1.5, pedraPao()) + P("jesus", 330, 1190, 2.3, t, { pose: "noPeito", cara: "serio", olhar: 0.5, cima: -0.2 }), 700) + multiplica("#5a4a90", 0.3);
  }, { tr: "funde", som: [[0.1, "sombra"]] }),
  T4(13, 12, "Jesus lhe respondeu: “Está dito:", (t, d) => {
    const c = vem(t, d, 1.02, 1.15, 540, 780), f = ease(t / d);
    return pinaculo(c, t, "madrugada", sombra(880 + 160 * f, 1190, 1.8 - 0.3 * f, t, 0.88 - 0.25 * f) + clarao(420, 820, 760, 0.95) + P("jesus", 420, 1190, 2.5, t, { pose: [[0, "peito"], [0.4, "nega"]], fala: 1, cara: "serio", olhar: 0.6 }), 700);
  }, { tr: "luz", som: [[0.3, "coro"]], musica: "gloria" }),
  T4(13, 12, "Não tentarás o Senhor, teu Deus.”", (t, d) => {
    const c = vem(t, d, 1, 1.18, 540, 740), u = ease((t - 0.3) / 0.9);
    return pinaculo(c, t, "ouro", clarao(540, 760, 1000 * u + 300, 1) + raios(540, 740, 1300 * u, t, 30, 0.55) + fumaca(lerp(760, 1700, u), lerp(900, 500, u), 1.5 - 0.7 * u, t * 1.6, 1 - u * 0.7, 1.5) + P("jesus", 540, 1190, 2.7, t, { pose: [[0, "peito"], [0.3, "apontaAlto"]], fala: 1, cara: "serio", olhar: 0, cima: 0.2 }), 900) + rajada(t, 5);
  }, { tr: "luz", som: [[0.3, "explosao"], [0.6, "coro"]] }),
  T4(14, 13, "Depois de tentar Jesus de todas as maneiras,", (t, d) => {
    const c = vem(t, d, 1.14, 1);
    return duna(c, t, "ouro", clarao(540, 820, 820, 0.9) + P("jesus", 480, 1215, 2.5, t, { pose: [[0, "peito"], [0.6, "maos"]], cara: [[0, "reza"], [0.8, "feliz"]], olhar: 0.3, cima: 0.4 }) + g(800, 1240, 1.3, raposa(t)) + vezes(6, (i) => g(80 + i * 190, 1330 + (i % 2) * 24, pop(t, 0.3 + i * 0.12, 0.5), broto(1, t, i)))) + bando(200 + t * 140, 420, t, 5, "#fff");
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  T4(14, 13, "o diabo se afastou dele", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.05];
    return duna(c, t, "ouro", clarao(360, 860, 700, 0.9) + sombra(lerp(740, 960, u), lerp(1150, 830, u), lerp(1.5, 0.22, u), t * 1.4, 0.9 - 0.3 * u) + P("jesus", 330, 1215, 2.45, t, { pose: "noPeito", cara: "serio", olhar: 0.7 })) + rajada(t, 7);
  }, { som: [[0, "vento"], [0.3, "sombra"]] }),
  T4(14, 13, "por algum tempo.", (t, d) => {
    const c = vem(t, d, 1.1, 1), x = 400 + t * 60;
    return duna(c, t, "tarde", passadas(x, 1235) + P("jesus", x, 1225, 2.1, t, { anda: "anda", cara: "sereno", olhar: 0.5 })) + cam(c, fumaca(850 + t * 20, 700, 0.3, t, 0.9), 0.4);
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "sombra"]] }),
];
