// inclui: 14-pecas.js
// peças dos capítulos 16 e 17: a mesma sala da Ceia e o que Jesus vai contando
const Q16 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 16,${v}`, t, d, ...o });
const Y = LARGO ? 850 : 815;
const Z = (t, d, a = 1.02, b = 1.12, x = 540, y = Y) => zum(t, d, a, b, x, y);
const pan = (t, d, x1, x2, z = 1.06, y = Y) => [lerp(x1, x2, ease(t / d)), y, z];

POSES.umDedo = (t) => ({ d: [62, -250 + S(t * 3) * 4], e: [-58, -82] });
POSES.pouquinho = (t) => ({ d: [84, -206 + S(t * 4) * 3], e: [52, -196 - S(t * 4) * 3], frente: 1 });
POSES.tapaOlhos = () => ({ d: [26, -222], e: [-26, -222], frente: 1 });
POSES.espreita = (t) => ({ d: [66, -236 + S(t * 3) * 2], e: [-66, -236 + S(t * 3) * 2], frente: 1 });
POSES.cochicha = (t) => ({ d: [70, -198 + S(t * 6) * 3], e: [-58, -84] });
POSES.maoNoOmbro = (t) => ({ d: [124, -140 + S(t * 2) * 2], e: [-58, -82] });
POSES.barriga = (t) => ({ d: [34, -84 + S(t * 2) * 3], e: [-46, -92], frente: 1 });
POSES.coca16 = (t) => ({ d: [58, -262 + S(t * 14) * 5], e: [-58, -84] });
POSES.pilha = (t) => ({ d: [40, -92 + S(t * 9) * 3], e: [-40, -92 - S(t * 9) * 3], frente: 1 });

// Jesus de perto; deitado, os amigos aparecem dos lados
const rosto = (t, d, jo = {}, o = {}) => cenaculo([540, 720, 1.38], t, { semLampada: 1, luz: o.luz ?? 0.55, janela: o.janela }) + clarao(o.x ?? 540, 780, 860, 0.85)
  + (LARGO ? (o.lados ?? ["andre", "tiago"]).map((n, i) => ap(n, [-190, 1270][i], 1440, 2.6, t, { dir: i ? -1 : 1, olhar: 0.7, pose: ["maos", "peito"][i], cara: o.caras ?? "feliz" })).join("") : "")
  + J(o.x ?? 540, 1450, lerp(o.s ?? 3, (o.s ?? 3) + 0.2, ease(t / d)), t, { fala: 1, cara: "feliz", ...jo });
// na sala, com quem está perto; l segue o molde de G14
const naSala = (t, c, l, o = {}) => cenaculo(c, t, o.sala) + (o.fundo ?? "") + cam(c, clarao(o.lx ?? 540, 870, 640, o.luz ?? 0.75) + G14(t, l) + (o.mesa ? toalha(o.mesa, servida(t, o.mesa)) : "") + (o.frente ?? ""));

const SAULO = { tunica: "#8f4a4a", manto: "#3f4a6a", faixa: "#d9a94a", pele: 1, cabelo: "#2a1a0c", barba: 1 };
const saulo = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 6.2, ...o, roupa: SAULO });
const MADALENA16 = { tunica: "#f3dcb8", manto: "#c2384a", veu: "#c2384a", faixa: "#8f2433", pele: 0, cabelo: "#6b3418" };
const madalena = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 3.3, ...o, roupa: MADALENA16 });

const porta16 = (c, t, u, o = {}) => ret("#c4a274") + cam(c, `<rect x="-1300" y="-300" width="3700" height="1460" fill="${o.cor ?? "#c9a882"}"/>${vezes(30, (i) => `<rect x="${-1250 + (i % 10) * 370 + (Math.floor(i / 10) % 2) * 160}" y="${240 + Math.floor(i / 10) * 290}" width="170" height="60" rx="12" fill="#000" opacity=".05"/>`)}<path d="M230 1160 V560 Q540 260 850 560 V1160Z" fill="#8a6a3f"/><clipPath id="vao16"><path d="M262 1160 V572 Q540 306 818 572 V1160Z"/></clipPath><g clip-path="url(#vao16)"><rect x="200" y="200" width="700" height="1000" fill="${o.dentro ?? "#fff0c4"}"/>${o.meio ?? ""}${[-1, 1].map((l) => { const w = 278 * (1 - u) + 26 * u, x = l < 0 ? 262 : 818 - w; return `<rect x="${n1(x)}" y="250" width="${n1(w)}" height="920" fill="#9a5f35"/><path d="M${n1(x + w * 0.33)} 250 V1170 M${n1(x + w * 0.66)} 250 V1170" stroke="#7d4a28" stroke-width="9"/><path d="M${n1(x)} 620 H${n1(x + w)} M${n1(x)} 980 H${n1(x + w)}" stroke="#6b4426" stroke-width="26"/><circle cx="${n1(l < 0 ? x + w * 0.86 : x + w * 0.14)}" cy="800" r="${n1(20 - 10 * u)}" fill="none" stroke="${OURO}" stroke-width="9"/>`; }).join("")}</g><path d="M230 1160 V560 Q540 260 850 560 V1160" fill="none" stroke="${OURO}" stroke-width="22"/><path d="M-1300 1150 H2400 V2400 H-1300Z" fill="#b8935c"/><path d="M130 1150 H950 L1010 1200 H70Z" fill="#e3cda0"/><path d="M70 1200 H1010 V1226 H70Z" fill="#c9ab76"/>`);
const prisao = (c, t, o = {}) => ret("#3f3a52") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#5a5470"/>${vezes(36, (i) => `<rect x="${-880 + (i % 9) * 320 + (Math.floor(i / 9) % 2) * 150}" y="${170 + Math.floor(i / 9) * 240}" width="250" height="150" rx="20" fill="#000" opacity=".08"/>`)}<rect x="400" y="330" width="280" height="230" rx="14" fill="${o.janela ?? "#ffe7a8"}"/><path d="M456 330 V560 M512 330 V560 M568 330 V560 M624 330 V560" stroke="#2f2b40" stroke-width="18"/><rect x="386" y="316" width="308" height="258" rx="18" fill="none" stroke="#3a354c" stroke-width="26"/>`, 0.8)
  + cam(c, `<rect x="-900" y="1130" width="2900" height="1300" fill="#4a4560"/>${vezes(14, (i) => `<path d="M${-460 + i * 160} ${1180 + (i % 3) * 30} l40 -12 M${-430 + i * 160} ${1200 + (i % 3) * 20} l46 6" stroke="#c9ab62" stroke-width="7" stroke-linecap="round"/>`)}`) + feixe(540, 400, 540, 1400, 130, 460, o.luz ?? 0.7);
const elo16 = (s = 1) => g(0, 0, s, `<rect x="-30" y="-18" width="60" height="36" rx="18" fill="none" stroke="#a9adba" stroke-width="13"/>`);
const corrente16 = (x, y, n, r, s = 1) => g(x, y, s, vezes(n, (i) => g(i * 48, 0, i % 2 ? [0.55, 1] : 1, elo16())), r);

const igreja16 = (c, t) => ret("#e9d3a8") + cam(c, `<rect x="-900" y="-500" width="2900" height="1660" fill="#ecd9b2"/><path d="M200 1160 V420 Q540 60 880 420 V1160Z" fill="#f8ead0"/>${[-560, -200, 1280, 1640].map((x) => `<path d="M${x - 80} 860 V420 Q${x} 280 ${x + 80} 420 V860Z" fill="#9fd0e8"/><path d="M${x} 330 V860 M${x - 80} 560 H${x + 80} M${x - 80} 710 H${x + 80}" stroke="#c9a05a" stroke-width="12"/><path d="M${x - 80} 860 V420 Q${x} 280 ${x + 80} 420 V860Z" fill="none" stroke="#c9a05a" stroke-width="18"/>`).join("")}${[-20, 1100].map((x) => `<rect x="${x - 44}" y="200" width="88" height="960" fill="#fff6e2"/><rect x="${x + 10}" y="200" width="34" height="960" fill="#000" opacity=".07"/><rect x="${x - 64}" y="180" width="128" height="40" rx="8" fill="${OURO}"/>`).join("")}`, 0.85) + cam(c, `<rect x="-900" y="1150" width="2900" height="1300" fill="#c79b68"/>`);
const altar16 = (t) => g(905, 1200, 1, `<ellipse cy="2" rx="62" ry="12" fill="#000" opacity=".16"/><path d="M-50 0 L-26 -30 H26 L50 0Z" fill="#a8814c"/><rect x="-9" y="-410" width="18" height="384" fill="#c9a05a"/>` + g(0, -400, 0.56, cristoNaCruz(1, 0, { halo: 0 }))) + `<rect x="270" y="1010" width="540" height="190" fill="#fffaf0"/><rect x="250" y="992" width="580" height="34" rx="6" fill="#fff"/><path d="M270 1150 H810" stroke="${OURO}" stroke-width="12"/><path d="M540 1060 V1130 M512 1084 H568" stroke="${OURO}" stroke-width="12" stroke-linecap="round"/>` + g(320, 994, 0.9, vela(t)) + g(760, 994, 0.9, vela(t + 2));

// Jesus ressuscitado, de branco, na luz
const vivo = (x, y, s, t, o = {}) => clarao(x, y - 150 * s, 330 * s * (o.luz ?? 1), 0.95) + raios(x, y - 170 * s, 430 * s * (o.luz ?? 1), t, 26, 0.45) + J(x, y, s, t, { ...o, roupa: VESTE });
const subida = (t, c, y, s, n = "dia", gente = "", o = {}) => campo(c, t, n, { semFlor: 1 }) + clarao(540, 160, 1000, 0.95) + raios(540, 160, 1400, t, 34, 0.45) + cam(c, vivo(540, y, s, t, { pose: "acolhe", cara: "feliz", olhar: 0, cima: -0.3, ...o }) + g(540, y + 10, 1, nuvem(-150, 10, 1.5, 0.96) + nuvem(20, 24, 1.7, 0.98) + nuvem(150, 8, 1.4, 0.96)) + gente);
const ceuAberto = (t, n = "ouro", y = 60, o = 0.55) => cam([540, 740, 1], ceu(n), 1) + (n === "noite" || n === "madrugada" ? estrelas(t, 90, 1300) : "") + clarao(540, y, 1300, 1) + raios(540, y, 1800, t, 38, o);
const linguas = (t, l, u = 1) => l.map(([x, y], i) => (u > 0 ? g(x, y + S(t * 5 + i) * 5, 0.95 * pop(u, i * 0.06, 0.4), chama(t * 1.1 + i)) : "")).join("");
const MARIA16 = (x, y, s, t, o = {}) => P("maria", x, y, s, t, { pose: "ora", cara: "reza", cima: 0.4, k: 2.2, ...o });
const crianca = (n) => n.startsWith("meni");
// povo de todos os tempos numa fileira só
const POVO16 = ["frade", "mulher", "pai", "menina2", "irma", "jovem", "idosa", "menino", "medico", "mae", "avo", "homem", "menino2", "moca", "escriba", "menina"];
const fileira = (t, l, xs, y, s, f = () => ({})) => xs.map((x, i) => [x, l[i % l.length], i]).sort((a, b) => crianca(a[1]) - crianca(b[1])).map(([x, n, i]) => quem(n, x, y + (i % 2) * 20 + (crianca(n) ? 14 : 0), s, t, { dir: x < 540 ? 1 : -1, cara: i % 3 ? "riso" : "feliz", olhar: 0.5, pose: ["maos", "peito", "ora"][i % 3], k: i * 1.6 + 1, ...f(i, x, n) })).join("");
const semear = (t, u, n = 20, y = 1190) => vezes(n, (i) => { const x = -420 + i * (1920 / n) + sem(i) * 40, q = pop(u, i / n * 0.6, 0.3); return q <= 0 ? "" : g(x, y + sem(i + 4) * 70, (0.9 + sem(i + 3) * 0.6) * q, flor(t, i, ["#ff8fa6", "#fff1a0", "#fff", "#ffb06a", "#b9a2ff"][i % 5])); });
const leito = (t, x, y, s, quemEsta) => g(x, y, s, `<rect x="-250" y="-330" width="500" height="330" rx="40" fill="#7d4f2a"/><rect x="-190" y="-300" width="380" height="170" rx="60" fill="#fffaf0"/>`) + quemEsta + g(x, y, s, `<path d="M-262 -96 Q-120 -132 0 -112 Q130 -134 262 -96 L276 20 H-276Z" fill="#6f9fc4"/><path d="M-262 -96 Q-120 -132 0 -112 Q130 -134 262 -96 L264 -66 Q130 -102 0 -80 Q-120 -100 -264 -66Z" fill="#fff"/><path d="M-120 -40 Q-90 -10 -110 14 M90 -44 Q70 -10 96 14" stroke="#4f7fa8" stroke-width="8" fill="none" stroke-linecap="round"/>`);
const PAPAI = { tunica: "#7aa06a", manto: "#c9803f", faixa: "#5a3a1f", pele: 1, cabelo: "#2e1d10", barba: 1 };
const papai = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 4.6, ...o, roupa: PAPAI });
const MAMAE = { tunica: "#7fb3d0", manto: "#6f9fc0", veu: "#e8d3b0", faixa: "#f0cf74", pele: 1, cabelo: "#3a2413" };
const mamae = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 1.4, ...o, roupa: MAMAE });
const espera = (x, y, s, t, o = {}) => { const e = o.dir ?? 1; return mamae(x, y, s, t, { pose: "parado", ...o }) + g(x, y, [s * e, s], `<ellipse cx="14" cy="-82" rx="${n1(50 + S(t * 2) * 1)}" ry="46" fill="#7fb3d0"/><path d="M-30 -56 Q12 -22 58 -56" stroke="#000" stroke-opacity=".12" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-46 -148 Q-54 -110 -8 -84" stroke="#6391b3" stroke-width="27" fill="none" stroke-linecap="round"/><circle cx="4" cy="-80" r="14" fill="${PELE[1]}"/>`); };
const comBebe = { pose: "carrega", colo: { acordado: 1, pele: PELE[1], cabelo: "#3a2413", manta: "#fff3d6" } };
const chuvaDeLuz = (t, n = 26, o = 0.9) => vezes(n, (i) => { const u = (t * (0.25 + sem(i) * 0.25) + sem(i + 6)) % 1; return `<circle cx="${n1(-460 + sem(i + 1) * 2000 + S(t + i) * 20)}" cy="${n1(120 + 1050 * u)}" r="${n1(5 + sem(i + 2) * 6)}" fill="#fff6c8" opacity="${(o * S(u * PI)).toFixed(2)}"/>`; });
const planos = [];
POSES.pena = (t) => ({ d: [58 + S(t * 7) * 14, -112 + S(t * 14) * 4], e: [-46, -104], frente: 1 });
const PENA16 = g(4, -10, 1, `<path d="M0 0 L16 -52" stroke="#6b4426" stroke-width="7" stroke-linecap="round"/><path d="M14 -46 Q10 -112 54 -138 Q62 -80 22 -44Z" fill="#fff"/><path d="M18 -48 Q28 -90 50 -130" stroke="#c9bfa8" stroke-width="4" fill="none"/>`);
const escreve16 = (n, x, y, s, t, o = {}) => ap(n, x, y, s, t, { pose: "pena", mao: PENA16, ...o }) + g(x, y, s, `<rect x="-150" y="-76" width="300" height="26" rx="8" fill="#a5713f"/><rect x="-128" y="-52" width="24" height="60" fill="#7d4f2a"/><rect x="104" y="-52" width="24" height="60" fill="#7d4f2a"/><path d="M-96 -80 L96 -80 L82 -100 H-82Z" fill="#fff6dc"/><path d="M-60 -92 H-10 M-64 -86 H24" stroke="#8a6a44" stroke-width="4" stroke-linecap="round"/>`);
const fio16 = (t, x0, y0, x1, y1, n = 12, o = 0.9) => vezes(n, (i) => { const u = (t * 0.55 + i / n) % 1, x = lerp(x0, x1, u), y = lerp(y0, y1, u) - S(u * PI) * 90; return clarao(x, y, 60, 0.55 * S(u * PI)) + `<circle cx="${n1(x)}" cy="${n1(y)}" r="9" fill="#fffbe0" opacity="${(o * S(u * PI)).toFixed(2)}"/>`; });
const pia16 = (t) => `<path d="M-120 -170 H120 Q110 -80 40 -66 V-20 H90 V10 H-90 V-20 H-40 V-66 Q-110 -80 -120 -170Z" fill="#f2e6cf"/><path d="M20 -66 Q100 -80 112 -170 H120 Q110 -80 40 -66Z" fill="#000" opacity=".08"/><ellipse cx="0" cy="-170" rx="120" ry="24" fill="#fffaf0"/><ellipse cx="0" cy="-168" rx="100" ry="16" fill="#6fc3e8"/>`;
const TREVA = (x, y, s, t, o = 1) => op(o, vezes(11, (i) => nuvem(x + S(i * 2.4 + t * 0.7) * 120 * s - 60 * s, y - (40 + i * 36) * s + C(t + i) * 10, (1.7 - i * 0.07) * s, 0.75, i % 2 ? "#1c1430" : "#2a1f45")));
const aguas16 = (t, y, h, cor = "#4f9fd6", brilho = "#fff") => `<rect x="-1200" y="${y}" width="3500" height="${h}" fill="${cor}"/>` + vezes(26, (i) => `<path d="M${n1(((sem(i) * 3000 + t * (24 + sem(i + 3) * 40)) % 3000) - 1000)} ${n1(y + 14 + sem(i + 8) * (h - 26))} q38 -10 76 0" stroke="${brilho}" stroke-opacity=".5" stroke-width="7" fill="none" stroke-linecap="round"/>`);
// o terraço da casa da Ceia, à noite, com a cidade ao fundo
const terraco16 = (c, t, o = {}) => cam(c, ceu(o.ceu ?? "noite"), 0.08) + cam(c, estrelas(t, 110, 1050), 0.15) + cam(c, lua(o.lua ?? 830, 330, 62, 0.45), 0.2) + cam(c, vezes(12, (i) => g(-760 + i * 230, 1010, 0.9, casa(200, 210 + ((i * 7) % 5) * 46, ["#3d4680", "#46508c", "#363f76"][i % 3], { luz: i % 3 === 1 ? 0.9 : 0.25 }))) + `<rect x="430" y="560" width="230" height="460" fill="#56609c"/><path d="M400 570 H690 L545 480Z" fill="#6a74b0"/><path d="M505 1010 V760 Q545 700 585 760 V1010Z" fill="#ffdf8f" opacity=".85"/>`, 0.6)
  + cam(c, `<rect x="-1200" y="925" width="3500" height="230" fill="#8f7a86"/><rect x="-1200" y="900" width="3500" height="40" rx="8" fill="#b39aa0"/>${vezes(20, (i) => `<rect x="${-1150 + i * 175 + (i % 2) * 20}" y="${980 + (i % 2) * 70}" width="120" height="44" rx="10" fill="#000" opacity=".08"/>`)}<rect x="-1200" y="1150" width="3500" height="1300" fill="#6e5a72"/><path d="M-1200 1150 H2300" stroke="#57465e" stroke-width="10"/>` + g(-330, 905, 1, lamparina(t)) + g(1420, 905, 1, lamparina(t + 2)) + g(LARGO ? 1180 : 960, 905, 0.9, lamparina(t + 1)) + clarao(540, 960, 760, o.luz ?? 0.55));
const noTerraco = (t, c, l, o = {}) => terraco16(c, t, o) + cam(c, G14(t, l) + (o.frente ?? ""));
// as mãos de Tomé por cima dos olhos; a = 0 fechadas, 1 espiando
const maosNosOlhos = (x, y, s, a, u = 1) => u <= 0 ? "" : g(x, y, s, [-1, 1].map((l) => { const px = l * (27 + a * 24), py = -226 + a * 4 + (1 - u) * 110; return `<path d="M${l * 50} -138 Q${l * (84 + a * 8)} -176 ${n1(px + l * 12)} ${n1(py + 20)}" stroke="${l > 0 ? "#b5773a" : "#5d94a8"}" stroke-width="30" fill="none" stroke-linecap="round"/><ellipse cx="${n1(px)}" cy="${n1(py)}" rx="22" ry="25" fill="${PELE[1]}"/><path d="M${n1(px - 7)} ${n1(py - 22)} V${n1(py - 4)} M${n1(px + 6)} ${n1(py - 22)} V${n1(py - 4)}" stroke="#000" stroke-opacity=".16" stroke-width="4" stroke-linecap="round"/>`; }).join(""));
POSES.some16 = () => ({ d: [50, -160], e: [-50, -160], frente: 1 });
POSES.ombro16 = (t) => ({ d: [112, -150 + S(t * 2) * 2], e: [-58, -84] });
const coracao16 = `<path d="M0 40 C-70 -6 -50 -62 -18 -56 Q-4 -54 0 -36 Q4 -54 18 -56 C50 -62 70 -6 0 40Z" fill="#ff7f93"/><path d="M-30 -34 q8 -14 20 -10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`;
POSES.levanta16 = (t) => ({ d: [40, -326 + S(t * 4) * 6], e: [-40, -326 + S(t * 4) * 6] });
POSES.bencao16 = (t) => ({ d: [104, -268 + S(t * 2) * 4], e: [-116, -190] });
POSES.envolve16 = (t) => ({ d: [118, -128 + S(t * 2) * 2], e: [-50, -96], frente: 1 });
function jarro16() { return `<path d="M-60 -10 Q-90 -110 -34 -160 L-40 -200 H40 L34 -160 Q90 -110 60 -10 Q0 10 -60 -10Z" fill="#b8693f"/><path d="M34 -160 Q90 -110 60 -10 Q30 2 10 2 Q50 -90 10 -160Z" fill="#000" opacity=".12"/>`; }
const poco16 = () => `<path d="M-130 0 V-120 H130 V0 Q0 40 -130 0Z" fill="#b9a487"/>${vezes(6, (i) => `<rect x="${-120 + (i % 3) * 82}" y="${-96 + Math.floor(i / 3) * 52}" width="66" height="36" rx="10" fill="#9a8468"/>`)}<ellipse cx="0" cy="-122" rx="140" ry="34" fill="#d3bf9f"/><ellipse cx="0" cy="-122" rx="104" ry="22" fill="#3f7fa8"/>`;
function colinasLonge16() { return `<path d="M-900 980 Q-500 760 -100 930 Q300 700 700 920 Q1100 740 1500 930 Q1800 840 2100 960 V1200 H-900Z" fill="#8fb8d8"/>`; }
