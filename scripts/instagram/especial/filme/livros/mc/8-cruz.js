// inclui: 8-pecas.js
const aldeia = (c, t, n = "dia", luz = 0, cs = ["#e8cfa6", "#f1dcb8", "#dfc297", "#eed6ae"], chao = "#e3c08a") => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 70, 900), 0.12) : cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(720 + t * 9, 210, 0.8), 0.2)) + cam(c, monte(930, 46, 1, n === "noite" ? "#26345f" : "#9fc79a"), 0.35) + cam(c, vezes(9, (i) => g(-420 + i * 230, 1010, 0.82, casa(190, 230 + (i % 3) * 60, cs[(i + 1) % 4], { luz: luz * (i % 2) }))) + g(640, 1010, 0.9, palmeira(t, 2)), 0.62) + cam(c, `<path d="M-900 1070 H2100 V2400 H-900Z" fill="${chao}"/>` + vezes(6, (i) => g(-330 + i * 350, 1090, 1.2, casa(230, 260 + (i % 2) * 60, cs[i % 4], { luz }))) + vezes(9, (i) => `<ellipse cx="${-300 + i * 190}" cy="${1190 + sem(i) * 120}" rx="${20 + sem(i + 3) * 22}" ry="8" fill="#000" opacity=".07"/>`));
const GLORIA = { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" };
const gloria = (x, y, s, t, u, o = {}) => clarao(x, y - 150 * s, 340 * s * u, 1) + raios(x, y - 160 * s, 430 * s * u, t, 26, 0.75 * u) + P("jesus", x, y, s, t, { cara: "feliz", ...o, roupa: u > 0.5 ? GLORIA : {} }) + clarao(x, y - 60 * s, 110 * s * u, 0.35 * u);
const MADEIRA = "#9a6538", MADEIRA2 = "#7d4f2a";
const JO = { tunica: "#5f9a8a", manto: "#e0a04a", faixa: "#3f6a60", pele: 1, cabelo: "#2a1a0e" };
const jo = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 2.4, ...o, roupa: JO });
const RICO = { tunica: "#3a6a9a", manto: "#8a2f5a", faixa: OURO, pele: 0, cabelo: "#3a2413", barba: 1, turbante: "#e8c46a" };
const rico = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 3.7, ...o, roupa: { ...RICO, ...(o.roupa ?? {}) } });
const cruz = (s = 1, a = MADEIRA, b = MADEIRA2) => g(0, 0, s, `<rect x="-17" y="-330" width="34" height="334" rx="6" fill="${a}"/><rect x="-104" y="-262" width="208" height="33" rx="6" fill="${a}"/><path d="M6 -330 H17 V4 H6Z M-104 -238 H104 V-229 H-104Z" fill="${b}"/><path d="M-8 -200 V-120 M-6 -80 V-30 M-80 -246 H-40 M40 -248 H76" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`);
const cruzNoOmbro = (mao = PELE[1], solta = 0) => g(-150, -2, 0.82, `<rect x="-17" y="-330" width="34" height="334" rx="6" fill="${MADEIRA}"/><path d="M6 -330 H17 V4 H6Z" fill="${MADEIRA2}"/><rect x="-88" y="-268" width="176" height="33" rx="6" fill="${MADEIRA}"/><path d="M-88 -244 H88 V-235 H-88Z" fill="${MADEIRA2}"/><path d="M-6 -200 V-130 M-4 -90 V-40" stroke="${MADEIRA2}" stroke-width="5" stroke-linecap="round"/>`, 52) + (solta ? "" : `<circle cx="34" cy="-112" r="16" fill="${mao}"/>`);
const levaCruz = (quem, x, y, s, t, k, mao) => quem + g(x, y - Math.abs(S(t * 8.5 + k)) * 9 * s, s, cruzNoOmbro(mao), S(t * 8.5 + k) * 1.5);
const vela = (t, acesa = 1, s = 1) => g(0, 0, s, `<rect x="-15" y="-64" width="30" height="66" rx="7" fill="#fbf3df"/><path d="M0 -64 V-74" stroke="${TINTA}" stroke-width="5"/>${acesa > 0 ? g(0, -70, acesa, chama(t)) : ""}`);
const moeda = (x, y, s = 1, r = 0) => g(x, y, s, `<circle r="24" fill="${OURO}" stroke="#b5822a" stroke-width="5"/><circle r="12" fill="none" stroke="#b5822a" stroke-width="4"/>`, r);
const mundo = (s, r) => g(0, 0, s, `<circle r="150" fill="url(#terra)"/><path d="M-112 -66 q34 -54 80 -34 q16 32 -16 50 q-40 16 -64 -16Z M24 -112 q54 -6 78 30 q-16 34 -54 24 q-34 -16 -24 -54Z M-40 40 q50 -20 70 24 q-10 50 -50 46 q-30 -30 -20 -70Z" fill="#6cbf5a"/><path d="M-100 -90 Q-60 -130 -20 -134" stroke="#fff" stroke-opacity=".5" stroke-width="12" stroke-linecap="round" fill="none"/>`, r);
const estrada = (cor = "#f0d79c") => `<path d="M-900 1165 Q540 1130 2200 1165 V1310 Q540 1270 -900 1310Z" fill="${cor}"/>`;
const CINZA = { tunica: "#7f8896", manto: "#6f6674", turbante: "#aaa69c", faixa: "#8a8678" };
const MOCO = { tunica: "#4f8fa8", manto: "#d98a4a", faixa: "#2f5a6a", pele: 1, cabelo: "#4a2e18" };
const moco = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 4.2, ...o, roupa: { ...MOCO, ...(o.roupa ?? {}) } });
const NOTURNAS = [["#8b7f9c", "#7c7192", "#93879f", "#82779a"], "#43406b"];
const cupula = (o = 0.45) => `<path d="M-78 0 V-110 Q-78 -160 0 -164 Q78 -160 78 -110 V0Z" fill="#cfe6f2" fill-opacity="${o}" stroke="#fff" stroke-width="7"/><path d="M-52 -20 V-100" stroke="#fff" stroke-opacity=".7" stroke-width="10" stroke-linecap="round"/><circle cy="-176" r="16" fill="#fff"/>`;
const saco8 = `<path d="M-70 20 Q-96 -60 -30 -84 H30 Q96 -60 70 20Z" fill="#a87f4a"/><path d="M-34 -84 H34" stroke="#6b4426" stroke-width="13"/><path d="M-26 -88 q26 -34 52 0" fill="${OURO}"/>`;
const bau = `<path d="M-90 20 V-60 H90 V20Z" fill="#9a6538"/><path d="M-96 -60 Q0 -110 96 -60Z" fill="#b5763f"/><rect x="-16" y="-66" width="32" height="36" rx="7" fill="${OURO}"/>`;
const coroa8 = `<path d="M-60 0 L-72 -74 L-34 -40 L0 -92 L34 -40 L72 -74 L60 0Z" fill="${OURO}" stroke="#b5822a" stroke-width="5" stroke-linejoin="round"/>`;
// balança: a > 0 desce o prato da direita
const balanca8 = (x, y, s, a, esq, dir) => { const r = a * PI / 180, ex = -300 * C(r), ey = -300 * S(r), prato = (px, py, c) => `<path d="M${n1(px)} ${n1(py)} L${n1(px - 120)} ${n1(py + 230)} M${n1(px)} ${n1(py)} L${n1(px + 120)} ${n1(py + 230)}" stroke="#8a6a2a" stroke-width="7"/>${g(px, py + 236, 1, c)}<path d="M${n1(px - 140)} ${n1(py + 228)} H${n1(px + 140)} Q${n1(px + 90)} ${n1(py + 286)} ${n1(px)} ${n1(py + 286)} Q${n1(px - 90)} ${n1(py + 286)} ${n1(px - 140)} ${n1(py + 228)}Z" fill="#d9a03a"/>`; return g(x, y, s, `<path d="M-110 0 H110 L70 -34 H-70Z" fill="#8a5a2e"/><rect x="-13" y="-560" width="26" height="540" fill="#b5763f"/>${prato(ex, -550 + ey, esq)}${prato(-ex, -550 - ey, dir)}<path d="M${n1(ex)} ${n1(-550 + ey)} L${n1(-ex)} ${n1(-550 - ey)}" stroke="#b5822a" stroke-width="22" stroke-linecap="round"/><circle cy="-550" r="28" fill="${OURO}"/>`); };
const nuvens8 = (t, y, n = 9, cor = "#fff6dc") => vezes(n, (i) => nuvem(-640 + i * 290 + S(t * 0.6 + i) * 20, y + (i % 2) * 46, 1.7, 1, i % 3 ? cor : "#ffeab8"));

const planos = [
  V8(1, 34, "Chamando a multidão", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.2], [d, 540, 780, 0.98]]), l = [["homem", 70, 1200, 1.85], ["mulher", 240, 1235, 1.9], ["menino", 370, 1290, 2.1], ["menina2", 715, 1290, 2.1], ["idoso", 850, 1235, 1.9], ["mulher2", 1015, 1200, 1.85]];
    return colinas(c, t) + cam(c, povo(t, 1010, 1080, 2, 0.8, 0.95, { ...LARGO8, bracos: 1, pula: 10 }) + clarao(540, 760, 520, 0.6) + g(540, 1230, 1.5, pedra()) + P("jesus", 540, 1085, 2.2, t, { pose: [[0, "acena"], [d * 0.7, "abre"]], fala: 1, cara: "riso", olhar: S(t * 3) * 0.8 }) + l.map(([n, x, y, s], i) => { const e = x < 540 ? -1 : 1, u = sai((t - (i % 3) * 0.1) / (d * 0.55)); return P(n, x + e * 620 * (1 - u), y, s, t, { dir: -e, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "maos", cara: "riso", olhar: 0.7, cima: 0.4, k: i * 1.7 }); }).join(""));
  }, { tr: "luz", musica: "sereno", som: [[0.1, "passos"], [0.7, "passos"]] }),
  V8(1, 34, "junto com os seus discípulos, disse-lhes:", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.12], [d, 600, 790, 1.08]]);
    return colinas(c, t) + cam(c, povo(t, 1000, 1070, 2, 0.8, 0.95, { ...LARGO8, senta: 1 }) + ap("pedro", 110, 1210, 2.05, t, { pose: "estende", cara: "riso", olhar: 0.6, cima: -0.3 }) + P("idosa", 330, 1240, 1.95, t, { ajoelha: [[0, 0], [0.7, 1]], cara: "riso", olhar: 0.6, pose: "maos" }) + ap("andre", 990, 1200, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + P("menino2", 520, 1280, 2.1, t, { ajoelha: [[0.3, 0], [0.8, 1]], pose: "maos", cara: "riso", olhar: 0.5, cima: 0.6, k: 3 }) + clarao(760, 850, 440, 0.6) + P("jesus", 760, 1200, 2.35, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "oferece"]], fala: [[0, 0], [d * 0.5, 1]], cara: "feliz", olhar: 0.6 }));
  }),
  V8(1, 34, "“Se alguém quer me seguir,", (t, d) => {
    const x = 420 + t * 130, c = [x + 60, 800, 1.04], pas = (q) => vezes(16, (i) => { const px = -600 + i * 92; return px < q - 40 ? clarao(px, 1215 + (i % 2) * 26, 46, 0.8) + `<ellipse cx="${px}" cy="${1215 + (i % 2) * 26}" rx="26" ry="11" fill="#c9964a" opacity=".8"/>` : ""; });
    return ermo(c, t, "ouro") + cam(c, pas(x + 340) + P("jesus", x + 330, 1200, 2.25, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.5], [0.8, -0.8]] }) + jo(x + 10, 1210 + salto((t * 1.7) % 1, 0, 46, 0.6), 2.05, t, { anda: "anda", cara: "riso", olhar: 0.3, cima: -0.7, tomba: S(t * 10) * 7 }) + P("menino", x - 225, 1240 + salto((t * 1.7 + 0.35) % 1, 0, 50, 0.6), 2, t, { pose: "abre", cara: "riso", olhar: 0.3, cima: -0.7, tomba: S(t * 10 + 2) * 9 }) + g(x - 430, 1245 + salto((t * 1.7 + 0.7) % 1, 0, 40, 0.6), 1.25, cabra(t * 1.4)));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V8(1, 34, "negue a si mesmo,", (t, d) => {
    const h = 0.4, u = ease((t - h) / 0.45), v = ease((t - 0.1) / 0.45), c = [540, 790, 1.05];
    return colinas(c, t) + cam(c, g(640, 1210, 1.85, jumento(t, 0)) + (v < 1 ? jo(lerp(630, 280, v), lerp(1040, 1210, v) - 120 * S(PI * v), 2, t, { pose: "abre", cara: "feliz", olhar: 0.5 }) : jo(280, 1210, 2.1, t, { pose: "oferece", cara: "riso", olhar: 0.7, cima: 0.2 })) + P("idosa", lerp(1010, 630, u), lerp(1220, 1045, u) - 90 * S(PI * u), 1.85, t, { dir: -1, pose: [[0, "peito"], [h + 0.3, "maos"]], cara: [[0, "triste"], [h, "surpresa"], [h + 0.5, "riso"]], olhar: 0.7 }));
  }, { som: [[0.3, "passos"], [0.9, "risada"]] }),
  V8(1, 34, "tome a sua cruz", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.12], [d, 540, 790, 1]]), l = [["mulher", 235, 1190, 1.9, 0.1, PELE[0]], [0, 560, 1225, 2.15, 0.3, PELE[1]], ["idoso", 900, 1190, 1.85, 0.5, PELE[0]]];
    return aldeia(c, t, "madrugada", 0.6) + clarao(900, 640, 620, 0.8) + cam(c, l.map(([n, x, y, s, q, m], i) => { const e = ease((t - q) / 0.55), o = { pose: e < 0.5 ? "oferece" : "peito", cara: [[0, "feliz"], [q + 0.5, "riso"]], olhar: 0.7, cima: e < 0.5 ? -0.3 : 0.3, k: i * 2.3 }; return (n ? P(n, x, y, s, t, o) : jo(x, y, s, t, o)) + g(x + 150 * (1 - e), y + 14 * (1 - e), s, cruzNoOmbro(m, e < 0.6), 40 * (1 - e)); }).join(""));
  }, { som: [[0.4, "batida"], [0.9, "batida"]] }),
  V8(1, 34, "e siga-me.", (t, d) => {
    const x = 340 + t * 110, c = [x + 170, 790, 1.02];
    return colinas(c, t, "ouro") + cam(c, clarao(x + 520, 800, 520, 0.8) + estrada("#f6e2ae") + levaCruz(P("homem2", x - 560, 1195, 1.75, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.7, k: 1 }), x - 560, 1195, 1.75, t, 1, PELE[2]) + levaCruz(P("idoso", x - 330, 1200, 1.75, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.7, k: 8 }), x - 330, 1200, 1.75, t, 8, PELE[0]) + levaCruz(P("mulher", x - 90, 1195, 1.85, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.7, k: 5 }), x - 90, 1195, 1.85, t, 5, PELE[0]) + levaCruz(jo(x + 140, 1210, 1.95, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.7 }), x + 140, 1210, 1.95, t, 2.4) + levaCruz(P("menino", x + 20, 1290, 1.9, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.7, k: 3 }), x + 20, 1290, 1.25, t, 3, PELE[3]) + P("jesus", x + 490, 1190, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.2, "oferece"]], cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0, "passos"], [0.3, "coro"]] }),
  V8(2, 35, "Pois quem quiser salvar a sua vida", (t, d) => {
    const h = d * 0.55, u = ease((t - h) / 0.3), c = [540, 780, lerp(1.1, 1.25, t / d)], ab = Math.max(0.35, 1 - 0.65 * u);
    return casaDentro(c, t, { noite: 1 }) + multiplica("#3a3468", 0.35 + 0.2 * u) + cam(c, clarao(560, 960, 460 * ab, 0.9) + rico(500, 1210, 2.6, t, { pose: [[0, "maos"], [h * 0.5, "carrega"], [h, "maos"]], cara: [[0, "feliz"], [h * 0.4, "bravo"]], olhar: [[0, 0.3], [h * 0.4, -0.9], [h * 0.8, 0.9], [h + 0.2, 0]], cima: [[h, 0], [h + 0.3, -0.7]], tomba: S(t * 7) * 3 }) + g(560, 1175, 1.5, vela(t, ab)) + g(lerp(900, 560, u), lerp(1130, 1180, u) - 90 * S(PI * u), 1.5, cupula()) + g(560, 1210, 1, mesa(260)));
  }, { tr: "funde", som: [[1.1, "batida"]] }),
  V8(2, 35, "vai perdê-la;", (t, d) => {
    const u = ease((t - 0.15) / 0.5), l = 1 - u;
    return casaDentro([540, 760, 1.5], t, { noite: 1 }) + multiplica("#1b1836", 0.4 + 0.42 * u) + clarao(620, 980, 620 * l, 0.9) + rico(420, 1470, 3.2, t, { pose: [[0, "maos"], [0.5, "grita"]], cara: [[0, "surpresa"], [0.6, "triste"]], olhar: 0.7, cima: -0.4 }) + g(800, 1240, 2.6, vela(t, l * (0.8 + 0.2 * S(t * 30)))) + g(800, 1250, 2.5, cupula(0.25)) + (u > 0.6 ? vezes(4, (i) => { const v = (t * 0.7 + i / 4) % 1; return `<circle cx="${n1(800 + S(v * 8 + i) * 34)}" cy="${n1(1050 - 160 * v)}" r="${n1(16 + 26 * v)}" fill="#cfcbe0" opacity="${(0.5 * (1 - v)).toFixed(2)}"/>`; }) : "");
  }, { som: [[0.3, "vento"]] }),
  V8(2, 35, "mas quem perder a sua vida", (t, d) => {
    const h = d * 0.45, u = ease(t / h), a = pop(t, h, 0.35), c = [540, 790, 1.12];
    return aldeia(c, t, "noite", 0.3, ...NOTURNAS) + cam(c, clarao(500, 940, 420, 0.8) + clarao(720, 960, 420 * a, 0.8) + jo(lerp(250, 340, u), 1210, 2.4, t, { pose: [[0, "lampada"], [h * 0.4, "estende"], [h + 0.5, "lampada"]], cara: [[0, "feliz"], [h, "riso"]], olhar: 0.7, tomba: 8 * u, mao: g(0, 10, 0.75, vela(t)) }) + P("menina", 800, 1230, 2.5, t, { dir: -1, pose: "lampada", cara: [[0, "triste"], [h, "surpresa"], [h + 0.35, "riso"]], olhar: 0.7, mao: g(0, 10, 0.95, vela(t + 1, a)) }));
  }, { tr: "desliza", som: [[0.8, "coro"]] }),
  V8(2, 35, "por causa de mim e do Evangelho", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.2], [d, 540, 780, 0.98]]), gente = [["idoso", 110, 1170, 0.7], ["mulher", 300, 1200, 0.3], ["homem", 780, 1200, 0.3], ["mulher2", 970, 1170, 0.7], ["menino2", 200, 1290, 1], ["menina2", 880, 1290, 1]];
    return aldeia(c, t, "noite", cl(t / d), ...NOTURNAS) + cam(c, gente.map(([p, x, y, q], i) => { const a = pop(t, q, 0.35), e = x > 540 ? -1 : 1, s = TIPOS[p].crianca ? 2.1 : 1.85; return clarao(x + e * 150, y - 300, 300 * a, 0.8) + P(p, x, y, s, t, { dir: e, pose: "lampada", cara: a > 0.5 ? "riso" : "feliz", olhar: 0.5, k: i * 2, mao: g(0, 10, 0.8, vela(t + i, a)) }); }).join("") + clarao(540, 900, 460, 0.9) + jo(540, 1220, 2.2, t, { pose: "oferece", fala: 1, cara: "riso", olhar: S(t * 3) * 0.5 }) + g(560, 1040, 0.95, rolo(t, 0.95, lerp(0.3, 1, sai(t / 0.6)), 4)));
  }, { som: [[0.2, "coro"]] }),
  V8(2, 35, "vai salvá-la.", (t, d) => {
    const u = sai(t / 0.6), c = [540, 780, lerp(1, 1.14, t / d)];
    return colinas(c, t, "ouro") + cam(c, clarao(540, 640, 1000, 1) + raios(540, 640, 1200 * u, t, 28, 0.5), 0.4) + cam(c, P("jesus", 770, 1190, 2.45, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + jo(lerp(-100, 250, u), 1215, 2.2, t, { anda: u < 0.95 ? "corre" : 0, pose: "lampada", cara: "riso", olhar: 0.6, cima: 0.3, mao: g(0, 10, 0.9, vela(t)) })) + faiscas(480, 860, t, 0.5, 22, 460) + bando(100 + t * 300, 330, t, 5, "#fff");
  }, { tr: "luz", som: [[0.1, "coro"], [0.6, "risada"]] }),
  V8(3, 36, "De que adianta ao homem", (t, d) => {
    const x = lerp(240, 520, t / d), c = [540, 790, 1.04];
    return mercado(c, t) + cam(c, P("menina2", 930, 1210, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.3 }) + rico(x, 1225, 2.25, t, { anda: "anda", pose: "carrega", cara: "riso", olhar: 0.6, tomba: S(t * 8) * 5 }) + g(x, 1010 + S(t * 8.5) * 6, 1.25, saco8) + g(x + 8 * S(t * 8), 640 - 22 + S(t * 8.5) * 6, 0.9, bau, S(t * 8) * 5)) + vezes(5, (i) => { const u = (t * 1.2 + i / 5) % 1; return moeda(540 + (x - 540) * 1.04 - 60 - 130 * u, 960 + 300 * u * u, 0.8, t * 400); });
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "batida"]] }),
  V8(3, 36, "ganhar o mundo inteiro", (t, d) => {
    const n = Math.min(7, 1 + Math.floor(t * 4)), b = S(t * 6) * (2 + t * 1.6), c = chaves(t, [[0, 540, 880, 1.2], [d, 540, 760, 0.98]]), giro = DEITADO ? 40 : 0;
    return mercado(c, t) + cam(c, rico(540, 1230, 2.1, t, { pose: "ergue", cara: "riso", olhar: S(t * 5) * 0.8, cima: 0.5, tomba: b }) + g(200, 1220, 1.25, g(0, -40, 1, casa(190, 120, "#e8cfa6"))) + g(880, 1240, 1.15, g(0, -20, 0.95, bau)) + vezes(16, (i) => (i / 3 < n ? moeda(120 + sem(i) * 840, 1230 + sem(i + 4) * 50, 0.9) : "")) + g(540 + b * 7, 478 + giro - 30 * Math.abs(S(t * 6)), 0.5 + 0.6 * ease(t / 1.2), mundo(1, t * 60))) + vezes(14, (i) => { const u = (t * 1.1 + i / 14) % 1; return moeda(-300 + sem(i) * 1680, -60 + 1300 * u, 0.95, t * 400 + i * 40); });
  }, { som: [[0.2, "batida"], [1, "risada"]] }),
  V8(3, 36, "e perder a sua alma?", (t, d) => {
    const u = cl((t - 0.25) / 1), c = [540, 800, 1.12], x = lerp(610, 1040, u), y = lerp(1010, DEITADO ? 1070 : 1205, cl(u * 2.4)) - 70 * Math.abs(S(u * 11)) * (1 - u);
    return mercado(c, t) + multiplica("#7a7a9a", 0.65 * u) + cam(c, rico(430, 1220, 2.2, t, { pose: "ergue", cara: [[0, "riso"], [0.9, "surpresa"]], olhar: [[0, -0.4], [0.9, -0.4], [1.2, 0.8]], cima: [[0, 0.8], [0.8, 0.8], [1.2, -0.3]], roupa: u > 0.35 ? CINZA : {} }) + g(430, 490, 0.95, mundo(1, t * 40)) + clarao(x - 60, y - 40, 240, 0.8) + coracao(x - 60, y, 1.9, t));
  }, { som: [[0.3, "sombra"], [0.8, "vento"]] }),
  V8(4, 37, "Ou o que o homem poderá dar", (t, d) => {
    const n = Math.floor(t / (d / 4.4)), c = [540, 790, 1], a = 15 - S(t * 9) * 1.5 * Math.exp(-((t % (d / 4.4)) * 5)), itens = [g(-50, -4, 0.9, saco8), g(52, -4, 0.75, bau), g(-30, -78, 0.8, coroa8), g(20, -130, 0.55, mundo(1, t * 30))];
    return palacio(c, t) + cam(c, clarao(810, 1040, 420, 0.7) + balanca8(560, 1240, 1, a, itens.map((q, i) => { const v = cl((t - i * (d / 4.4) - 0.12) / 0.2); return v <= 0 ? "" : g(0, -260 * (1 - v * v), 1, q); }).join(""), coracao(0, -58, 1.35, t)) + rico(560, 1300, 1.85, t, { dir: -1, pose: Math.floor(t * 2.6) % 2 ? "oferece" : "ergue", cara: "serio", olhar: 0.7, cima: 0.4, tomba: 5 }));
  }, { tr: "funde", som: [[0.3, "batida"], [0.85, "batida"], [1.4, "batida"]] }),
  V8(4, 37, "em troca da sua alma?", (t, d) => {
    const c = chaves(t, [[0, 620, 800, 1.02], [d, 640, 820, 1.16]]);
    return palacio(c, t) + cam(c, clarao(840, 1010, 520, 0.9) + balanca8(560, 1240, 1, 15 + S(t * 3), itensDados(t), coracao(0, -58, 1.35, t)) + rico(480, 1300, 1.9, t, { pose: [[0, "abre"], [d * 0.5, "peito"]], cara: [[0, "surpresa"], [d * 0.45, "triste"]], olhar: [[0, -0.7], [d * 0.45, 0.8]], cima: 0.2, roupa: { turbante: 0, cabelo: "#3a2413" } }));
  }, { som: [[0.6, "sombra"]] }),
  V8(5, 38, "Se alguém, nesta geração adúltera e pecadora,", (t, d) => {
    const c = [540, 790, 1.05], x = (i) => ((i * 210 + t * 190) % 2300) - 700;
    return mercado(c, t) + multiplica("#5a5a80", 0.55) + cam(c, vezes(11, (i) => recorte8(P(["homem", "mulher", "fariseu", "idoso", "mulher2"][i % 5], x(i), 1150 - (i % 2) * 40, 1.85, t, { anda: "anda", k: i * 1.7 }))) + clarao(540, 900, 420, 0.8) + moco(540, 1235, 2.35, t, { pose: [[0, "maos"], [d * 0.5, "peito"]], cara: [[0, "surpresa"], [d * 0.6, "triste"]], olhar: [[0, -0.8], [0.7, 0.8], [1.5, -0.8], [2.2, 0.8]] }));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [1.2, "passos"]] }),
  V8(5, 38, "se envergonhar de mim", (t, d) => {
    const c = [540, 790, 1.06], x = lerp(980, 780, t / d);
    return aldeia(c, t, "tarde") + cam(c, clarao(x, 860, 480, 0.8) + P("jesus", x, 1190, 2.25, t, { dir: -1, anda: "anda", pose: "acena", cara: "feliz", olhar: 0.6 }) + moco(270, 1225, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.45, "cobre8"]], cara: "triste", olhar: 0.4, cima: -0.4, inclina: 9, tomba: 7 }));
  }, { som: [[0.3, "passos"]] }),
  V8(5, 38, "e das minhas palavras,", (t, d) => {
    const h = d * 0.4, u = ease((t - h) / 0.35);
    return aldeia([540, 760, 1.35], t, "tarde") + P("homem", 140, 1400, 2.5, t, { pose: "peito", cara: "serio", olhar: 0.8 }) + P("mulher2", 960, 1400, 2.5, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.8 }) + g(545 - 130 * u, lerp(1130, 1190, u), 1.5, rolo(t, 0.95, 1 - 0.9 * u, 4), -24 * u) + moco(560, 1470, 3.1, t, { pose: [[0, "oferece"], [h, "peito"]], cara: [[0, "feliz"], [h, "triste"]], olhar: [[0, 0], [h * 0.7, -0.8], [h + 0.3, 0.8]] }) + (u < 0.5 ? g(560, 1160, 1.35, rolo(t, 0.95, 1 - 0.9 * u, 4)) : "");
  }, { som: [[0.8, "batida"]] }),
  V8(5, 38, "também o Filho do Homem se envergonhará dessa pessoa,", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.12], [d, 540, 790, 1.02]]), u = ease(t / d);
    return colinas(c, t, "madrugada") + multiplica("#4a4a80", 0.35) + cam(c, clarao(760, 840, 560, 0.9) + P("jesus", lerp(740, 780, u), 1190, 2.4, t, { dir: 1, pose: "peito", cara: "triste", olhar: [[0, -0.6], [d * 0.5, 0.3]], cima: [[0, 0], [d * 0.5, -0.5]], inclina: 7 * u }) + moco(lerp(290, 220, u), 1235, 2.1, t, { pose: [[0, "maos"], [d * 0.5, "estende"]], cara: "triste", olhar: 0.8, cima: 0.4 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V8(5, 38, "quando vier na glória do seu Pai", (t, d) => {
    const u = ease(t / (d * 0.7)), c = chaves(t, [[0, 540, 680, 1.15], [d, 540, 780, 1]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 300, 1400 * u, 1) + raios(540, 300, 1700 * u, t, 34, 0.75), 0.4) + cam(c, nuvens8(t, 1010, 9, "#ffeab8"), 0.7) + cam(c, gloria(540, lerp(1080, 1170, u), lerp(1.7, 2.3, u), t, 1, { pose: "abre", cara: "riso", cima: 0.2 }) + nuvens8(t, 1190)) + faiscas(540, 600, t, 0.3, 30, 720);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  V8(5, 38, "com os santos anjos.”", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.12], [d, 540, 770, 0.96]]), l = [[-330, 860, 1.15], [1410, 860, 1.15], [80, 830, 1.15], [1000, 830, 1.15], [-110, 1130, 1.5], [1190, 1130, 1.5], [195, 1180, 1.6], [885, 1180, 1.6]];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 420, 1300, 1) + raios(540, 420, 1600, t, 34, 0.7), 0.4) + cam(c, nuvens8(t, 960, 9, "#ffeab8"), 0.7) + cam(c, l.map(([x, y, s], i) => P("anjo", x, y + 60 * (1 - pop(t, 0.05 + (7 - i) * 0.05, 0.4)), s, t, { dir: x < 540 ? 1 : -1, voa: 1, pose: i % 2 ? "ora" : "alegria", cara: "riso", olhar: 0.6, cima: 0.3, k: i * 1.9, roupa: [{}, { pele: 3, cabelo: "#2a1a0e" }, { pele: 4, cabelo: "#17100a" }, { pele: 1, cabelo: "#6b3f22" }, {}, { pele: 2, cabelo: "#3b2412" }, { pele: 3, cabelo: "#2a1a0e" }, {}][i] })).join("") + clarao(540, 840, 420, 0.8) + P("jesus", 540, 1165, 2.4, t, { pose: "maos", cara: "riso", cima: 0.2, roupa: GLORIA }) + nuvens8(t, 1200)) + faiscas(540, 640, t, 0.1, 34, 760);
  }, { som: [[0.1, "coro"]] }),
];
const itensDados = (t) => g(-50, -4, 0.9, saco8) + g(52, -4, 0.75, bau) + g(-30, -78, 0.8, coroa8) + g(20, -130, 0.55, mundo(1, t * 30));
const recorte8 = (c) => `<g opacity=".55"><filter id="m8r" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="#2c2f52"/><feComposite in2="SourceAlpha" operator="in"/></filter><g filter="url(#m8r)">${c}</g></g>`;
const LARGO8 = { de: () => -640, ate: 1720 };
POSES.cobre8 = () => ({ d: [26, -212], e: [-62, -88] });
