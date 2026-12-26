// inclui: pecas-quaresma.js
const TITULO = "Jesus no templo";
const pomba = pombaVoa;
const boi = (t, o = {}) => { const c = o.cor ?? "#b5794a", e = o.cor2 ?? "#8f5c34", f = t * 8 + (o.k ?? 0), m = o.anda; return `<ellipse rx="150" ry="15" fill="#000" opacity=".15"/>${[[-78, 0], [-42, PI], [48, PI], [84, 0]].map(([x, a]) => `<path d="M${x} -60 L${n1(x + (m ? S(f + a) * 26 : 0))} ${n1(-8 - (m ? Math.max(0, C(f + a)) * 16 : 0))}" stroke="${e}" stroke-width="28" stroke-linecap="round"/>`).join("")}<path d="M-136 -130 q-34 20 ${n1(-22 + S(t * 6) * 18)} 78" stroke="${e}" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cy="-116" rx="146" ry="78" fill="${c}"/><ellipse cx="-34" cy="-134" rx="46" ry="30" fill="#f6e6cf"/>${g(134, -176, 1, `<path d="M-40 -32 q-36 -10 -34 -52 M40 -32 q36 -10 34 -52" stroke="#f3ead8" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-46 -14 Q-92 -18 -80 14 Q-58 20 -42 6Z M46 -14 Q92 -18 80 14 Q58 20 42 6Z" fill="${e}"/><ellipse rx="56" ry="52" fill="${c}"/><ellipse cy="28" rx="44" ry="28" fill="#f6e6cf"/><circle cx="-14" cy="26" r="6" fill="#8a5a40"/><circle cx="14" cy="26" r="6" fill="#8a5a40"/><circle cx="-22" cy="-8" r="${o.susto ? 13 : 9}" fill="${o.susto ? "#fff" : TINTA}"/><circle cx="22" cy="-8" r="${o.susto ? 13 : 9}" fill="${o.susto ? "#fff" : TINTA}"/>${o.susto ? `<circle cx="-20" cy="-8" r="6" fill="${TINTA}"/><circle cx="24" cy="-8" r="6" fill="${TINTA}"/>` : `<circle cx="-19" cy="-11" r="2.800" fill="#fff"/><circle cx="25" cy="-11" r="2.800" fill="#fff"/>`}`, S(t * 2.2 + (o.k ?? 0)) * 5)}`; };
const cordeiro = (x, y, s, t, k = 0) => g(x, y - Math.abs(S(t * 9 + k)) * 30, s, ovelha(t + k), S(t * 9 + k) * 5);
const gaiola = (s, t, o = {}) => g(0, 0, s, `${o.vazia ? "" : pomba(-6, -44, 0.42, t * 0.25)}<path d="M-64 0 V-80 Q-60 -136 0 -140 Q60 -136 64 -80 V0Z M-32 0 V-124 M0 0 V-140 M32 0 V-124" fill="none" stroke="#9a6538" stroke-width="8"/><rect x="-74" y="-6" width="148" height="18" rx="8" fill="#7d4f2a"/>${o.aberta ? `<path d="M64 -80 L112 -112 V-10 L64 0Z" fill="none" stroke="#9a6538" stroke-width="8"/>` : ""}<circle cy="-150" r="12" fill="none" stroke="#9a6538" stroke-width="7"/>`);
const mesinha = (c = "", s = 1) => g(0, 0, s, `<path d="M-120 -96 L-140 0 M120 -96 L140 0" stroke="#7d4f2a" stroke-width="22" stroke-linecap="round"/><rect x="-170" y="-120" width="340" height="32" rx="10" fill="#a56d3f"/><rect x="-170" y="-120" width="340" height="12" rx="6" fill="#c08a55"/>${c}`);
const pilhas = `${[[-110, 4], [-50, 6], [10, 3], [70, 5], [120, 2]].map(([x, n]) => vezes(n, (i) => `<ellipse cx="${x}" cy="${-126 - i * 11}" rx="26" ry="9" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`)).join("")}`;
const toldo = (x, y, s, a, b) => g(x, y, s, `<path d="M-170 0 V-330 M170 0 V-330" stroke="#8a5a34" stroke-width="16"/>${vezes(6, (i) => `<path d="M${-190 + i * 63.300} -330 L${-160 + i * 53.300} -420 H${-107 + i * 53.300} L${-127 + i * 63.300} -330 Q${-158 + i * 63.300} -290 ${-190 + i * 63.300} -330Z" fill="${i % 2 ? a : b}"/>`)}`);
const patio = (c, t, vazio = 0) => templo(c, t) + (vazio ? "" : cam(c, toldo(-20, 1100, 1, "#c9405a", "#fff4dc") + toldo(1090, 1100, 1, "#3f7fa8", "#fff4dc"), 0.95));
const VEND = [{ tunica: "#d9b27a", manto: "#8a4f6a", faixa: "#5a3a26", turbante: "#e0a63a", barba: 1, pele: 1, cabelo: "#2a1a0c" }, { tunica: "#cfd0a0", manto: "#4f7a6a", faixa: "#5a3a26", turbante: 0, barba: 1, pele: 0, cabelo: "#5a3a1f" }, { tunica: "#e0b58a", manto: "#4a5f9a", faixa: "#5a3a26", turbante: "#c9405a", barba: 0, pele: 3 }, { tunica: "#e3d3b0", manto: "#a0583a", faixa: "#5a3a26", turbante: "#7fa86a", barba: 2, pele: 2, cabelo: "#cfc8bc" }];
const vend = (i, x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: i * 3 + 1, ...o, roupa: VEND[i % 4] });
const poeirada = (x, y, t, l = 1) => vezes(8, (i) => { const u = (t * 1.9 + i / 8) % 1; return `<circle cx="${n1(x - l * 180 * u)}" cy="${n1(y - 60 * u - (i % 3) * 14)}" r="${n1(16 + 36 * u)}" fill="#f3e6c4" opacity="${(0.75 * (1 - u)).toFixed(2)}"/>`; });
const miniTemplo = (u = 1, luz = 0) => `${luz ? clarao(0, -160, 480 * luz, 0.9) : ""}<g clip-path="url(#mt${Math.round(u * 100)})"><clipPath id="mt${Math.round(u * 100)}"><rect x="-340" y="${n1(-460 * u)}" width="680" height="${n1(460 * u + 20)}"/></clipPath><rect x="-250" y="-280" width="500" height="280" fill="#f0e2c0"/><path d="M-290 -280 L0 -440 L290 -280Z" fill="#fbf1d8"/><path d="M-220 -290 L0 -412 L220 -290Z" fill="#e8d3a0"/><rect x="-296" y="-290" width="592" height="28" fill="#d9bd84"/><path d="M-60 0 V-150 Q0 -220 60 -150 V0Z" fill="#8a5a2e" stroke="${OURO}" stroke-width="12"/>${[-220, -130, 130, 220].map((x) => `<rect x="${x - 24}" y="-262" width="48" height="262" fill="#fff8e6"/><rect x="${x - 32}" y="-262" width="64" height="18" fill="${OURO}"/>`).join("")}<rect x="-310" y="-14" width="620" height="22" fill="#e2cfa4"/></g>`;
POSES.marcas = (t) => ({ d: [138, -196 + S(t * 2) * 3], e: [-138, -196 + S(t * 2) * 3] });
const chaga = `<ellipse rx="6" ry="7.500" fill="#b9584e"/>`;
const ressuscitado = (x, y, s, t, o = {}) => { const q = { pose: "marcas", cara: "feliz", k: 1, ...o }; return clarao(x, y - 150 * s, 340 * s, 1) + raios(x, y - 160 * s, 430 * s, t, 26, 0.6) + P("jesus", x, y, s, t, { ...q, mao: chaga }) + junto("jesus", x, y, s, t, q, g(-138, -196 + S(t * 2) * 3, 1, chaga)); };

const planos = [
  { f: 0, t: "Por que Jesus virou as mesas no templo?", limpo: 1, som: [[0.9, "batida"], [1.2, "estouro"]], d: abertura("Por que Jesus", "virou as mesas?", (t, d) => {
    const c = zu(t, d, 1.04, 1, 540, 960), u = cl((t - 0.7) / 0.45);
    return patio([c[0], c[1] - 150, c[2]], t) + cam(c, `<rect x="-900" y="1330" width="2900" height="1200" fill="#cdb27e"/>` + clarao(380, 1200, 520, 0.6) + P("jesus", 330, 1590, 2.5, t, { pose: [[0, "maos"], [0.5, "estende"]], cara: "serio", olhar: 0.6 }) + g(790 + 60 * u, 1600 - 110 * S(u * PI), 1.25, mesinha(u < 0.1 ? pilhas : ""), u * u * 105) + (u > 0 ? vezes(12, (i) => { const v = cl((t - 0.7) / (0.6 + sem(i) * 0.6)); return moeda(780 + (sem(i + 2) * 2 - 1) * 260 * v, lerp(1440, 1600 + sem(i + 5) * 60, v * v) - 260 * S(v * PI) * (0.4 + sem(i + 7) * 0.6), 1, v * 700); }) : ""));
  }, "3º domingo da Quaresma") },
  Q(1, "A Páscoa estava chegando em Jerusalém.", (t, d) => {
    const c = zu(t, d, 1.1, 1, 540, 800), x = lerp(230, 340, ease(t / d));
    return templo(c, t) + cam(c, clarao(x, 860, 520, 0.6) + P("pedro", x + 240, 1200, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.5, cima: 0.5 }) + P("evangelista", x + 470, 1215, 1.9, t, { anda: "anda", cara: "feliz", olhar: 0.5, cima: 0.5, roupa: { aureola: 0 } }) + P("jesus", x, 1235, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.5, cima: 0.5 }));
  }, { tr: "luz", som: [[0.2, "passos"], [1, "passos"]] }),
  Q(1, "No templo, ele achou bois, ovelhas e pombas à venda", (t, d) => {
    const c = zu(t, d, 1, 1.05, 520, 800, 550, 800);
    return patio(c, t) + cam(c, g(330, 1120, 1.05, boi(t, { k: 1 })) + vend(0, 150, 1235, 2, t, { pose: "maos", fala: 1, cara: "riso", olhar: 0.5 }) + cordeiro(420, 1262, 1.6, t * 0.6, 1) + cordeiro(620, 1244, 1.5, t * 0.6, 2) + vend(2, 930, 1235, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }) + g(770, 1250, 1.15, gaiola(1, t)));
  }, { tr: "desliza", som: [[0.3, "passaros"]] }),
  Q(1, "e gente trocando dinheiro.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return patio(c, t) + cam(c, vend(1, 330, 1160, 2.3, t, { pose: "maos", cara: "feliz", olhar: 0.6, cima: -0.4 }) + vend(3, 800, 1160, 2.2, t, { dir: -1, pose: "estende", cara: "feliz", olhar: 0.6, cima: -0.4 }) + g(560, 1255, 1.45, mesinha(pilhas)) + vezes(4, (i) => { const u = (t * 0.8 + i / 4) % 1; return moeda(lerp(690, 520, u), 1060 - 120 * S(u * PI), 1.05, u * 500); }));
  }, { som: [[0.2, "estouro"]] }),
  Q(2, "Jesus expulsou todos", (t, d) => {
    const c = zu(t, d, 1.06, 1, 540, 820), u = t / d;
    return patio(c, t) + cam(c, g(lerp(600, 1120, u), 1110, 0.95, boi(t, { anda: 1, susto: 1 })) + vend(0, lerp(690, 1080, u), 1215, 2, t, { anda: "corre", cara: "surpresa" }) + cordeiro(lerp(500, 960, u), 1262, 1.5, t, 1) + cordeiro(lerp(660, 1130, u), 1270, 1.5, t, 2) + P("jesus", 270, 1235, 2.6, t, { pose: [[0, "maos"], [0.3, "aponta"]], cara: "serio", fala: 1, olhar: 0.7 }) + poeirada(lerp(560, 980, u), 1275, t));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q(2, "e derrubou as mesas.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 820), v = cl((t - 0.35) / 0.45);
    return patio(c, t) + cam(c, P("jesus", 300, 1235, 2.6, t, { pose: [[0, "maos"], [0.2, "estende"]], cara: "serio", olhar: 0.7 }) + g(730 + 30 * v, 1240 - 110 * S(v * PI), 1.3, mesinha(v < 0.1 ? pilhas : ""), v * v * 105) + (v > 0 ? vezes(14, (i) => { const w = cl((t - 0.35) / (0.6 + sem(i) * 0.5)); return moeda(740 + (sem(i + 2) * 2 - 1) * 300 * w, lerp(1080, 1215 + sem(i + 5) * 50, w * w) - 300 * S(w * PI) * (0.4 + sem(i + 7) * 0.6), 1, w * 700); }) : ""));
  }, { som: [[0.7, "batida"], [0.9, "estouro"]] }),
  Q(3, "E disse: “Não façais da casa de meu Pai", (t, d) => {
    const c = zu(t, d, 1.02, 1.14, 540, 800), u = ease(t / 0.9);
    return templo(c, t) + clarao(540, 260, 900 * u, 0.95) + raios(540, 240, 1100 * u, t, 24, 0.45) + cam(c, P("jesus", 540, 1240, 2.7, t, { fala: 1, cara: "serio", cima: [[0, 0.2], [1.2, 0.7]], pose: [[0, "maos"], [1.2, "abre"]] }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  Q(3, "uma casa de comércio.”", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return templo(c, t) + cam(c, g(250, 1235, 0.9, mesinha(), -100) + vezes(9, (i) => moeda(110 + i * 62, 1262 + (i % 3) * 14, 0.95)) + P("jesus", 620, 1235, 2.6, t, { dir: -1, fala: 1, cara: "serio", olhar: 0.5, cima: -0.2, pose: [[0, "nega"], [1, "peito"]] }));
  }, {}),
  Q(4, "Não era um acesso de raiva:", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return templo(c, t) + cam(c, clarao(540, 800, 560, 0.7) + P("andre", 310, 1240, 2.4, t, { cara: "surpresa", olhar: [[0, 0.6], [1, 0.2]], pose: "maos" }) + P("pedro", 760, 1240, 2.4, t, { dir: -1, cara: [[0, "surpresa"], [1, "feliz"]], fala: [[0, 0], [0.9, 1]], olhar: 0.6, pose: [[0, "maos"], [0.7, "peito"]], k: 5 }));
  }, { tr: "funde" }),
  Q(4, "era amor pela casa do Pai.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return templo(c, t) + clarao(540, 320, 900, 0.95) + raios(540, 300, 1200, t, 24, 0.4) + cam(c, clarao(540, 900, 520, 0.8) + P("jesus", 540, 1240, 2.8, t, { cara: "reza", pose: "peito" }) + pombaVoa(180 + t * 30, 620, 0.9, t) + pombaVoa(900 - t * 30, 540, 0.8, t + 1, -1));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "E ele falou de outro templo:", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return colinas(c, t, "ouro") + cam(c, clarao(720, 900, 560, 0.9) + g(700, 1130, 1.15, miniTemplo()) + P("jesus", 250, 1240, 2.5, t, { fala: 1, cara: "feliz", olhar: 0.6, pose: [[0, "maos"], [0.5, "aponta"]] }));
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  Q(5, "“Destruí este Templo,", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 800);
    return colinas(c, t, "tarde") + cam(c, clarao(700, 940, 500, 0.6) + g(700, 1150, 1.2, miniTemplo(1 - 0.75 * ease((t - 0.3) / 0.9))) + poeirada(700, 1150, t) + P("jesus", 240, 1240, 2.5, t, { fala: 1, cara: "serio", olhar: 0.5, pose: "peito" }));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  Q(5, "e eu o levantarei em três dias.”", (t, d) => {
    const u = cl(t / d), k = u * 3, q = Math.min(2, Math.floor(k)), v = k % 1, c = zu(t, d, 1, 1.08, 540, 800);
    return cam(c, ceu(["noite", "madrugada", "ouro"][q]), 0.08) + (q === 0 ? cam(c, estrelas(t, 60, 800), 0.1) : "") + clarao(lerp(80, 1000, v), 640 - 300 * S(v * PI), 300, 0.9) + `<circle cx="${n1(lerp(80, 1000, v))}" cy="${n1(640 - 300 * S(v * PI))}" r="56" fill="#ffe27a"/>` + cam(c, `<path d="M-900 1130 Q540 1080 2000 1130 V2400 H-900Z" fill="${["#33405f", "#6a7a6a", "#84c46a"][q]}"/>` + clarao(700, 940, 640 * ease((u - 0.55) / 0.3), 1) + g(700, 1150, 1.2, miniTemplo(cl(0.25 + 0.75 * ease(u * 1.2)))) + P("jesus", 240, 1240, 2.5, t, { fala: 1, cara: "feliz", olhar: 0.5, pose: "maos" }));
  }, { tr: "funde", som: [[1.2, "coro"]] }),
  Q(6, "Falava do seu próprio corpo,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 760);
    return cam(c, ceu("tarde"), 0.08) + clarao(540, 620, 800, 0.8) + cam(c, monte(1140, 30, 1, "#7a4a5a") + g(540, 1175, 1.2, crucifixo(1, t, {})));
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  Q(6, "que ia morrer e ressuscitar!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.1) / 0.6);
    return cam(c, ceu("ouro"), 0.08) + cam(c, monte(1040, 40, 1, "#9fc48a"), 0.5) + cam(c, monte(1150, 14, 2, "#8fc277") + op(u, ressuscitado(540, 1240, 2.6, t)) + vezes(9, (i) => g(-60 + i * 150, 1262 + (i % 2) * 18, 1.1, flor(t, i, ["#fff", "#fff1a0", "#ffd0dc"][i % 3])))) + faiscas(540, 820, t, 0.3, 22, 480);
  }, { tr: "luz", som: [[0, "coro"], [0.3, "estouro"]] }),
  Q(7, "O nosso coração também é morada de Deus.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 50, 600), 0.12) + cam(c, monte(1130, 22, 2, "#6a5088") + clarao(540, 960, 620, 0.9) + P("mulher", 540, 1400, 3.1, t, { cara: "reza", pose: "peito" }) + coracao(540, 1090, lerp(1, 2, ease(t / d)), t));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(8, "Nesta semana, tire uma bagunça lá de dentro", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.5) / 1.2);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, monte(1130, 22, 2, u > 0.5 ? "#8fc277" : "#6a5088") + clarao(540, 900, 640 * u, 0.9) + P("homem2", 540, 1250, 2.8, t, { cara: [[0, "triste"], [1.2, "feliz"]], pose: [[0, "peito"], [1.1, "abre"]], cima: 0.3 }) + [[-1, 300, 880], [1, 790, 900], [-1, 340, 640], [1, 760, 620]].map(([l, x, y], i) => op(1 - u, nuvem(x - 90 + l * 480 * u + S(t * 3 + i) * 12, y, 0.85, 0.9, "#4a4466"))).join(""));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  Q(8, "e abra espaço para rezar.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t) + cam(c, clarao(640, 860, 600, 0.85) + P("homem2", 300, 1250, 2.5, t, { ajoelha: 1, cara: "reza", pose: "ora", olhar: 0.3 }) + P("menina2", 560, 1280, 2.4, t, { cara: "reza", pose: "ora", k: 4 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  { f: 9, ...fecho((t, d) => capela([540, 820, 1.06], t) + clarao(540, 800, 700, 0.85) + P("mulher2", 540, 1450, 3.3, t, { cara: "reza", pose: "ora" }), "O Evangelho de cada dia no app."), t: "Senhor, limpai o meu coração!" },
];
