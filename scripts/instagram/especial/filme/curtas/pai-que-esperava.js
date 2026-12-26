// inclui: pecas-quaresma.js
const TITULO = "O pai que esperava";
const porco = (t, o = {}) => {
  const k = o.k ?? 0, c = ["#f4aeaa", "#eb9c98", "#d69a78", "#f7c0b6"][(o.cor ?? k) % 4 | 0], e = ["#e2857f", "#d87a77", "#b57652", "#e8988c"][(o.cor ?? k) % 4 | 0], v = o.corre ? 19 : 9, f = t * v + k, m = o.corre || o.anda, pu = m ? -Math.abs(S(f)) * (o.corre ? 26 : 6) : 0;
  const olho = o.olho === "tonto" ? [-6, 24].map((x) => `<circle cx="${x}" cy="-12" r="14" fill="#fff"/><path transform="translate(${x} -12) rotate(${n1(t * 500)})" d="M0 0 q5 -5 7 1 q0 9 -9 8 q-9 -3 -7 -13" stroke="${TINTA}" stroke-width="3.500" fill="none"/>`).join("") : o.olho === "susto" ? [-6, 24].map((x) => `<circle cx="${x}" cy="-13" r="15" fill="#fff"/><circle cx="${n1(x + (o.olha ?? 0) * 6)}" cy="-12" r="6" fill="${TINTA}"/>`).join("") : `<circle cx="-4" cy="-10" r="7" fill="${TINTA}"/><circle cx="25" cy="-10" r="7" fill="${TINTA}"/><circle cx="-2" cy="-13" r="2.400" fill="#fff"/><circle cx="27" cy="-13" r="2.400" fill="#fff"/>`;
  const ore = o.olho ? -22 : S(t * 3 + k) * 8;
  return `<ellipse rx="92" ry="11" fill="#000" opacity=".16"/><g transform="translate(0 ${n1(pu)}) rotate(${n1(o.corre ? S(f) * 7 : 0)})">${[[-52, 0], [-26, PI], [30, PI], [54, 0]].map(([x, a]) => `<path d="M${x} -36 L${n1(x + (m ? S(f + a) * 24 : 0))} ${n1(-6 - (m ? Math.max(0, C(f + a)) * 14 : 0))}" stroke="${e}" stroke-width="22" stroke-linecap="round"/>`).join("")}${o.olho === "tonto" ? `<path d="M-84 -78 L-128 -112" stroke="${e}" stroke-width="9" stroke-linecap="round"/>` : `<path d="M-84 -74 q-22 -4 -20 -20 q12 -14 16 2 q-4 16 -26 8" stroke="${e}" stroke-width="8" fill="none" stroke-linecap="round"/>`}<ellipse cy="-70" rx="92" ry="54" fill="${c}"/><ellipse cx="-10" cy="-92" rx="54" ry="22" fill="#fff" opacity=".16"/>${g(76, -92 + (o.come ? 40 + S(t * 9 + k) * 7 : 0), 1, `<circle cx="6" r="48" fill="${c}"/><path transform="rotate(${n1(ore)} -20 -34)" d="M-34 -24 Q-44 -74 -12 -70 Q8 -56 2 -40Z" fill="${e}"/><path transform="rotate(${n1(-ore)} 30 -36)" d="M20 -42 Q24 -78 50 -68 Q56 -44 42 -26Z" fill="${e}"/>${olho}<ellipse cx="14" cy="14" rx="25" ry="18" fill="${e}"/><ellipse cx="6" cy="14" rx="5" ry="7" fill="#9c4a48"/><ellipse cx="23" cy="14" rx="5" ry="7" fill="#9c4a48"/>${o.olho ? `<ellipse cx="12" cy="40" rx="9" ry="${n1(8 + 4 * Math.abs(S(t * 9)))}" fill="#7a2418"/>` : o.come ? `<path d="M-6 38 q-14 ${n1(16 + S(t * 14) * 6)} -26 10 M4 40 q2 18 -8 26" stroke="#4f9a45" stroke-width="7" fill="none" stroke-linecap="round"/>` : `<path d="M0 36 q12 9 24 0" stroke="#9c4a48" stroke-width="4" fill="none" stroke-linecap="round"/>`}`, o.come ? 12 : S(t * 2 + k) * 4)}</g>`;
};
const PAI = { tunica: "#f3dfb0", manto: "#35669a", faixa: "#d9a03a", calvo: 0, turbante: 0, barba: 2, cabelo: "#f3f0ea", longo: 0, pele: 1 };
const pai = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 2, cara: "feliz", ...o, roupa: PAI });
const RICA = { aureola: 0, tunica: "#fbeecb", manto: "#e07a3a", faixa: OURO, cabelo: "#4a2f1a", pele: 1, longo: 0, barba: 0 };
const TRAPO = { ...RICA, tunica: "#a59472", manto: "#8a7a58", faixa: "#5f5238" };
const novo = (x, y, s, t, o = {}) => P("evangelista", x, y, s, t, { k: 6, ...o, roupa: { ...RICA, ...(o.roupa ?? {}) } });
const pobre = (x, y, s, t, o = {}) => novo(x, y, s, t, { ...o, roupa: TRAPO });
const SV = [{ tunica: "#e3d3b0", manto: "#c9a26a", faixa: "#7d5230", barba: 0, pele: 2, cabelo: "#17100a" }, { tunica: "#e3d3b0", manto: "#9ab08a", faixa: "#7d5230", barba: 1, pele: 0 }, { tunica: "#e3d3b0", manto: "#b58ab0", faixa: "#7d5230", barba: 0, pele: 3, cabelo: "#17100a" }];
const sv = (i, x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: i * 3 + 1, ...o, roupa: SV[i % 3] });
const abracao = (x, y, s, t, o = {}) => { const b = S(t * 2.4) * 1.6, r = o.roupa ?? TRAPO; return novo(x + 60 * s, y + 6 * s, s * 0.88, t, { dir: -1, pose: "peito", cara: "reza", lagrima: 1, tomba: 5 + b, ...(o.filho ?? {}), roupa: r }) + P("idoso", x - 62 * s, y, s, t, { k: 2, pose: "peito", cara: "reza", tomba: 3 + b, ...(o.pai ?? {}), roupa: PAI }) + `<path d="M${n1(x - 44 * s)} ${n1(y - 92 * s)} Q${n1(x + 10 * s)} ${n1(y - 58 * s)} ${n1(x + 74 * s)} ${n1(y - 72 * s)}" stroke="#35669a" stroke-width="${n1(30 * s)}" fill="none" stroke-linecap="round"/><circle cx="${n1(x + 86 * s)}" cy="${n1(y - 74 * s)}" r="${n1(14 * s)}" fill="${PELE[1]}"/>`; };
const casarao = (s = 1, o = {}) => g(0, 0, s, `<ellipse rx="340" ry="22" fill="#000" opacity=".14"/><rect x="-300" y="-330" width="600" height="330" fill="#f1ddb2"/><rect x="60" y="-460" width="240" height="140" fill="#ead2a0"/><rect x="-316" y="-350" width="632" height="32" rx="8" fill="#c9824a"/><rect x="48" y="-480" width="264" height="30" rx="8" fill="#c9824a"/><path d="M-80 0 V-150 Q-80 -220 0 -224 Q80 -220 80 -150 V0Z" fill="${o.luz ? "#ffe9a8" : "#8a5230"}"/><path d="M-80 0 V-150 Q-80 -220 0 -224 Q80 -220 80 -150 V0" fill="none" stroke="#b5714a" stroke-width="16"/>${[[-210, -210], [200, -210], [180, -410]].map(([x, y]) => `<rect x="${x - 34}" y="${y}" width="68" height="80" rx="30" fill="${o.luz ? "#ffd97a" : "#7aa8c0"}"/><path d="M${x} ${y} v80 M${x - 34} ${y + 42} h68" stroke="#b5714a" stroke-width="7"/>`).join("")}${o.luz ? clarao(0, -110, 330, 0.8) : ""}`);
const saco = (s = 1, aberto = 0) => g(0, 0, s, `<path d="M-52 40 Q-78 -40 -26 -70 H26 Q78 -40 52 40 Q0 58 -52 40Z" fill="#a8703a"/><path d="M-30 -70 Q0 -56 30 -70 L42 -100 Q0 -84 -42 -100Z" fill="#8a5a2e"/><path d="M-30 -70 H30" stroke="${OURO}" stroke-width="9" stroke-linecap="round"/>${aberto ? `<path d="M-34 -104 Q0 -84 34 -104" stroke="#5a3a1e" stroke-width="12" fill="none"/>` : ""}`);
const trouxa = (s = 1) => g(0, 0, s, `<path d="M-90 20 Q-120 -90 0 -110 Q120 -90 90 20 Q0 50 -90 20Z" fill="#c9405a"/><path d="M-24 -104 Q-70 -150 -30 -160 Q0 -150 0 -110 Q0 -150 34 -160 Q70 -146 24 -104Z" fill="#e0607a"/><circle cx="-34" cy="-34" r="14" fill="#fff" opacity=".5"/><circle cx="32" cy="-14" r="14" fill="#fff" opacity=".5"/>`);
const bolota = (s = 1) => g(0, 0, s, `<ellipse cy="8" rx="17" ry="22" fill="#b5803f"/><path d="M-21 0 Q-20 -22 0 -24 Q20 -22 21 0Z" fill="#6b4426"/><path d="M0 -24 v-10" stroke="#6b4426" stroke-width="6" stroke-linecap="round"/>`);
const mesa15 = (l, c = "") => `<rect x="${-l}" y="-20" width="${l * 2}" height="190" fill="#fbf3df"/>${vezes(9, (i) => `<path d="M${-l + (i * 2 * l) / 9} 170 q${l / 9} 34 ${(2 * l) / 9} 0" fill="#fbf3df"/>`)}<rect x="${-l}" y="-26" width="${l * 2}" height="36" rx="12" fill="#c9824a"/>${c}`;
const travessa = `<ellipse rx="96" ry="22" fill="#a8643a"/><path d="M-76 -6 Q-70 -92 0 -96 Q70 -92 76 -6Z" fill="#d9a03a"/><circle cy="-102" r="13" fill="${OURO}"/><path d="M-50 -24 Q-44 -66 -10 -74" stroke="#fff" stroke-opacity=".6" stroke-width="9" fill="none" stroke-linecap="round"/>`;
const ceia = g(-300, -46, 1.15, pao()) + g(0, -36, 1.15, travessa) + g(300, -46, 1.15, pao()) + g(-160, -40, 1, `<path d="M-24 -44 H24 Q22 2 6 6 V26 H-6 V6 Q-22 2 -24 -44Z" fill="#c9663f"/>`) + g(170, -40, 1, `<path d="M-24 -44 H24 Q22 2 6 6 V26 H-6 V6 Q-22 2 -24 -44Z" fill="#c9663f"/>`);
const luzes = (t) => `<path d="M-300 230 Q120 360 540 230 T1380 230" stroke="#7d5230" stroke-width="6" fill="none"/>${vezes(9, (i) => { const x = -140 + i * 170; return `<circle cx="${x}" cy="${n1(282 + S(t * 3 + i) * 5)}" r="18" fill="${["#ffd97a", "#ff9fb0", "#9fe0c0"][i % 3]}"/><circle cx="${x}" cy="282" r="70" fill="url(#clarao)" opacity=".7"/>`; })}`;
const festa = (c, t) => casaDentro(c, t, { noite: 1 }) + cam(c, luzes(t), 0.9);
const cidadona = (c, t, n = "tarde") => cam(c, ceu(n), 0.08) + cam(c, vezes(8, (i) => { const h = 380 + sem(i) * 260, x = -300 + i * 220; return `<rect x="${x}" y="${n1(1080 - h)}" width="180" height="${n1(h)}" fill="${["#b57a9a", "#d98a6a", "#8a7ab0"][i % 3]}"/><path d="M${x} ${n1(1080 - h)} Q${x + 90} ${n1(950 - h)} ${x + 180} ${n1(1080 - h)}Z" fill="${["#e0b04a", "#5f9ab0", "#e0b04a"][i % 3]}"/>${vezes(6, (j) => `<rect x="${x + 30 + (j % 2) * 80}" y="${n1(1120 - h + Math.floor(j / 2) * 110)}" width="36" height="54" rx="18" fill="#ffd97a"/>`)}`; }), 0.6) + cam(c, `<path d="M-900 1070 H2100 V2400 H-900Z" fill="#c99a78"/>${vezes(12, (i) => `<ellipse cx="${-500 + i * 190}" cy="${1140 + (i % 3) * 60}" rx="60" ry="13" fill="#000" opacity=".07"/>`)}`);
const chiqueiro = (c, t, n = "tarde") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 14, 280, 1, 0.8) + nuvem(760 + t * 9, 200, 0.8, 0.8), 0.2) + cam(c, monte(1000, 40, 1, "#a99a6a"), 0.5) + cam(c, `<path d="M-900 1080 H2100 V2400 H-900Z" fill="#9a7850"/>${vezes(16, (i) => `<rect x="${-700 + i * 150}" y="880" width="30" height="220" rx="8" fill="#8a6038"/>`)}<path d="M-800 940 H2000 M-800 1020 H2000" stroke="#9a7044" stroke-width="24"/>${[[120, 1240, 170], [620, 1200, 200], [960, 1300, 160]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="30" fill="#7a5a3a"/><ellipse cx="${x - 30}" cy="${y - 6}" rx="${r * 0.5}" ry="10" fill="#fff" opacity=".12"/>`).join("")}`);
const cocho15 = (t) => `<path d="M-190 -70 L-160 0 H160 L190 -70Z" fill="#8a5a34"/><path d="M-190 -70 H190" stroke="#6b4426" stroke-width="14" stroke-linecap="round"/>${vezes(11, (i) => g(-150 + i * 30, -78 - (i % 3) * 10, 0.9, bolota(), i * 40))}`;
const estrada = (c, t, n = "dia") => colinas(c, t, n) + cam(c, `<path d="M-900 1130 Q400 1090 2100 1130 V1330 Q500 1290 -900 1330Z" fill="#e6c98a"/>`);
const passada = (x, y, t, l = 1) => vezes(8, (i) => { const u = (t * 2 + i / 8) % 1; return `<circle cx="${n1(x - l * 190 * u)}" cy="${n1(y - 60 * u - (i % 3) * 14)}" r="${n1(15 + 36 * u)}" fill="#f3e2bd" opacity="${(0.75 * (1 - u)).toFixed(2)}"/>`; });
const dancam = (l, y, s, t) => l.map(([q, x], i) => P(q, x, y - Math.abs(S(t * 6 + i)) * 40 * (s / 2), TIPOS[q].crianca ? s * 0.95 : s, t, { dir: i % 2 ? -1 : 1, pose: ["alegria", "bate", "abre", "ergue"][i % 4], cara: "riso", olhar: S(t * 3 + i) * 0.6, tomba: S(t * 6 + i) * 8, k: i * 2 })).join("");
const sitio = (c, t, n = "dia", o = {}) => colinas(c, t, n) + cam(c, g(o.x ?? 540, 1080, o.s ?? 1.2, casarao(1, o)) + g((o.x ?? 540) - 500, 1090, 1.3, arvore(t, 1)), 0.9);
const manto = (s = 1) => g(0, 0, s, `<path d="M-70 -90 L-120 -40 L-84 -10 L-74 90 H74 L84 -10 L120 -40 L70 -90 Q0 -50 -70 -90Z" fill="#e07a3a"/><path d="M-22 -72 V90 H22 V-72 Q0 -62 -22 -72Z" fill="#fbeecb"/><path d="M-76 20 H76" stroke="${OURO}" stroke-width="14"/>`);
const anel = (s = 1) => g(0, 0, s, `<circle r="34" fill="none" stroke="${OURO}" stroke-width="13"/><path d="M-18 -44 L0 -66 L18 -44 L0 -24Z" fill="#3f9fc0"/>`);
const sapatos = (s = 1) => g(0, 0, s, [-44, 44].map((x) => `<path d="M${x - 34} 20 Q${x - 38} -34 ${x - 6} -34 Q${x + 6} -6 ${x + 36} 2 V20Z" fill="#a5642f"/><path d="M${x - 24} -10 H${x + 8}" stroke="#7d4a22" stroke-width="7"/>`).join(""));

const planos = [
  { f: 0, t: "Um filho foi embora. O que fez o pai?", limpo: 1, som: [[0.3, "vento"], [1.2, "passos"]], d: abertura("O pai que", "esperava", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960), u = t / d;
    return estrada([c[0], c[1] - 160, c[2]], t, "ouro") + cam(c, `<rect x="-900" y="1290" width="2900" height="1300" fill="#7cba66"/><path d="M200 2300 Q420 1700 760 1420 Q900 1320 1300 1290 V1230 Q800 1280 560 1420 Q200 1700 -200 2300Z" fill="#e6c98a"/>` + novo(lerp(830, 960, u), 1330, 1.1, t, { anda: "anda", pose: "maos", olhar: 0.5 }) + g(lerp(800, 930, u), 1200, 0.6, trouxa()) + pai(330, 1610, 2.7, t, { cara: "triste", olhar: 0.7, cima: 0.1, pose: [[0, "peito"], [1.1, "estende"]] }));
  }, "O Evangelho em desenho") },
  Q(1, "Jesus contou: um filho pediu a sua parte dos bens", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 860, 520, 0.6) + pai(290, 1240, 2.5, t, { cara: [[0, "feliz"], [1, "triste"]], olhar: 0.6, pose: "maos" }) + novo(790, 1245, 2.4, t, { dir: -1, fala: 1, cara: "feliz", olhar: 0.6, pose: "oferece" }) + g(545, 1250, 1.1 * pop(t, 1.1, 0.4), saco(1)));
  }, { tr: "luz" }),
  Q(1, "e foi para muito longe.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 800), u = t / d;
    return colinas(c, t, "tarde") + cam(c, `<path d="M180 1420 Q520 1180 700 1060 T980 940 L1000 948 Q820 1040 780 1100 T560 1460Z" fill="#f0dca8"/>` + novo(lerp(560, 860, u), lerp(1130, 1010, u), lerp(1.5, 0.95, u), t, { anda: "anda", pose: "maos", olhar: 0.5 }) + g(lerp(560, 860, u) - 70, lerp(1130, 1010, u) - 150, 0.7, trouxa()) + pai(260, 1245, 2.4, t, { cara: "triste", lagrima: 1, olhar: 0.7, pose: [[0, "estende"], [1.1, "peito"]] }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q(2, "Lá, ele gastou tudo.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return cidadona(c, t, "tarde") + cam(c, novo(540, 1240, 2.7, t, { cara: [[0, "riso"], [1, "surpresa"]], olhar: S(t * 4) * 0.6, pose: [[0, "abre"], [1, "maos"]] }) + vezes(16, (i) => { const u = t * 0.9 + sem(i) * 0.5, l = i % 2 ? 1 : -1; return u < 1.1 ? moeda(540 + l * (220 + 420 * u * (0.5 + sem(i + 3))), 900 - 460 * S(cl(u) * PI * 0.8) + 520 * u * u, 1.3, u * 600) : ""; }));
  }, { tr: "sobe", som: [[0.2, "estouro"], [0.7, "estouro"]] }),
  Q(2, "Veio a fome, e ele foi cuidar de porcos.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return chiqueiro(c, t) + cam(c, g(180 + S(t * 1.5) * 26, 1180, 1.1, porco(t, { k: 1, anda: 1 })) + pobre(560, 1235, 2.5, t, { cara: "triste", olhar: [[0, 0.6], [1.4, -0.3]], cima: -0.3, pose: "maos", tomba: S(t * 2) * 3 }) + g(900, 1230 + S(t * 9) * 5, [-1.3, 1.3], porco(t, { k: 2, cor: 1, come: 1 })) + g(250, 1290, 0.9, cocho15(t)));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  Q(3, "Então, caiu em si:", (t, d) => {
    const c = zu(t, d, 1, 1.16, 540, 800), u = ease((t - 0.4) / 0.6);
    return chiqueiro(c, t, "madrugada") + clarao(540, 700, 900 * u, 0.85) + cam(c, pobre(540, 1240, 2.8, t, { cara: [[0, "triste"], [0.5, "surpresa"], [1, "feliz"]], cima: [[0, -0.7], [0.6, 0.5]], pose: [[0, "maos"], [0.5, "peito"]] }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q(3, "“Vou me levantar, irei ao encontro do meu pai.”", (t, d) => {
    const x = 180 + t * 110, c = [x + 330, 810, 1.05];
    return estrada(c, t, "madrugada") + cam(c, clarao(x + 620, 860, 520, 0.8) + pobre(x + 140, 1250, 2.5, t, { anda: "anda", fala: 1, cara: "feliz", olhar: 0.6, cima: 0.3, pose: "peito" }));
  }, { tr: "luz", som: [[0.2, "passos"], [1, "passos"], [1.8, "passos"]] }),
  Q(4, "Ele ainda estava longe,", (t, d) => {
    const c = zu(t, d, 1, 1.1, 480, 800);
    return estrada(c, t, "ouro") + cam(c, g(70, 1120, 0.8, casarao(1, { luz: 1 })) + pobre(lerp(930, 850, t / d), 1160, 0.95, t, { dir: -1, anda: "anda", cara: "triste" }) + pai(360, 1245, 2.4, t, { cara: [[0, "serio"], [0.9, "surpresa"]], olhar: 0.8, pose: [[0, "peito"], [0.9, "ergue"]] }));
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  Q(4, "e o pai o viu, teve compaixão e correu!", (t, d) => {
    const x = 150 + t * 230, c = [x + 300, 810, 1.05];
    return estrada(c, t, "ouro") + cam(c, passada(x - 40, 1260, t) + pai(x + 60, 1240, 2.5, t, { anda: "corre", pose: "estende", cara: "riso", olhar: 0.6 }) + pobre(x + 720 - t * 60, 1240, 2.2, t, { dir: -1, cara: "surpresa", olhar: 0.6, pose: "maos" }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"], [1.6, "passos"]] }),
  Q(5, "Abraçou o filho e o beijou.", (t, d) => {
    const c = zu(t, d, 1, 1.16, 540, 820);
    return estrada(c, t, "ouro") + clarao(540, 760, 900, 0.95) + raios(540, 780, 1100, t, 24, 0.4) + cam(c, abracao(540, 1240, 2.7, t) + coracao(540, 420, 1.5 * pop(t, 0.6, 0.5), t));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(6, "Deu roupa nova, anel e sapatos.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 820), v = t > 1.5;
    return casaDentro(c, t) + cam(c, clarao(540, 860, 600, 0.8) + pai(230, 1240, 2.3, t, { cara: "riso", olhar: 0.6, pose: "estende" }) + (v ? novo : pobre)(640, 1245, 2.4, t, { dir: -1, cara: [[0, "surpresa"], [1.5, "riso"]], olhar: 0.5, pose: [[0, "maos"], [1.5, "peito"]] }) + (v ? faiscas(640, 940, t, 1.5, 18, 320) : g(640, lerp(420, 900, ease(t / 1.4)), 1.25, manto())) + g(445, 440 + S(t * 3) * 10, 1.6 * pop(t, 0.8, 0.35), anel()) + g(900, 1215, 1.25 * pop(t, 1.3, 0.35), sapatos()));
  }, { tr: "desliza", som: [[0.9, "estouro"], [1.3, "estouro"], [1.6, "coro"]] }),
  Q(6, "E fez uma festa:", (t, d) => {
    const c = zu(t, d, 1.05, 1, 540, 820);
    return festa(c, t) + cam(c, dancam([["mulher", 170], ["menino", 340], ["menina", 740], ["homem2", 920]], 1190, 2, t) + novo(540, 1180, 2.2, t, { cara: "riso", pose: "alegria" }) + g(540, 1200, 0.9, mesa15(330, ceia)));
  }, { tr: "luz", som: [[0.1, "risada"], [0.7, "risada"]] }),
  Q(6, "“Estava perdido e foi encontrado.”", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return festa(c, t) + cam(c, clarao(540, 820, 640, 0.9) + pai(330, 1245, 2.6, t, { fala: 1, cara: "riso", olhar: 0.6, pose: [[0, "abre"], [0.7, "peito"]] }) + novo(770, 1245, 2.5, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "peito" }) + coracao(545, 500, 1.3 * pop(t, 0.5, 0.5), t));
  }, { som: [[0.2, "coro"]] }),
  Q(7, "Deus é assim com quem volta para ele.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800), u = t / d;
    return adro(c, t, "ouro", 540, 0.95) + clarao(540, 420, 1000 * ease(t / 0.9), 0.95) + raios(540, 380, 1200, t, 26, 0.45) + cam(c, P("homem2", 540, lerp(1290, 1235, u), lerp(2.7, 2.4, u), t, { cara: "feliz", cima: 0.8, pose: [[0, "maos"], [0.9, "abre"]] }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(8, "E espera você na confissão.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(560, 820, 620, 0.9) + alva(330, 1235, 2.5, t, { cara: "feliz", olhar: 0.6, cima: -0.2, pose: [[0, "maos"], [0.9, "oferece"]] }) + P("mulher2", 780, 1260, 2.4, t, { dir: -1, ajoelha: 1, cara: [[0, "triste"], [1.1, "feliz"]], olhar: 0.5, cima: 0.4, pose: "ora" }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q(8, "Dê o primeiro passo nesta semana!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800), x = lerp(200, 420, t / d);
    return adro(c, t, "dia", 720, 0.95) + cam(c, clarao(700, 960, 420, 0.8) + P("homem", x, 1245, 2.6, t, { anda: "anda", cara: "riso", olhar: 0.6, pose: "maos" }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"], [1.5, "passaros"]] }),
  { f: 9, ...fecho((t, d) => estrada([540, 820, 1.06], t, "ouro") + clarao(540, 700, 800, 0.9) + P("homem2", 540, 1450, 3.3, t, { cara: "reza", pose: "peito" }), "O exame de consciência no app."), t: "Pai, eu quero voltar para casa!" },
];
