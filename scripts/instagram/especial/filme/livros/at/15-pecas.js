// inclui: 11-pecas.js
// peças de Atos 15: a sala do Concílio de Jerusalém, a carta, a tenda de Davi, o jugo
const B15 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `At 15,${v}`, t, d, ...o });
// câmera que chega perto (zoom de a até b) ou que anda para o lado
const perto15 = (a, b, x = 540, y = 820) => (t, d) => zum(t, d, a, b, x, y);
const lado15 = (x0, x1, z = 1.02, y = 785) => (t, d) => [lerp(x0, x1, ease(t / d) * 0.5 + (t / d) * 0.5), y, z];
// fundo(c, t), câmera(t, d), lista(t, u, d) no molde de gente9; tras e sobre recebem (t, d, c) e ficam fora da câmera
const q15 = (fundo, camera, lista, o = {}) => (t, d) => { const c = camera(t, d); return fundo(c, t) + (o.tras ? o.tras(t, d, c) : "") + cam(c, gente9(t, ...lista(t, t / d, d))) + (o.sobre ? o.sobre(t, d, c) : ""); };
const nomeNoAlto15 = (txt, x, t, ini = 0.3, tam = 100) => nome9(txt, x, DEITADO ? 322 : 390, t, ini, tam);
POSES.levaCarta15 = (t) => ({ d: [96, -168 + S(t * 3) * 3], e: [-58, -80] });
POSES.leCarta15 = (t) => ({ d: [58, -132 + S(t * 2) * 2], e: [-58, -132 + S(t * 2) * 2], frente: 1 });
POSES.sentaMao15 = (t) => ({ d: [44, -104 + S(t * 2) * 2], e: [-44, -104 + S(t * 2 + 1) * 2], frente: 1 });

const MESTRE15 = [
  veste9("homem", { tunica: "#dcd0a8", manto: "#7a4f5a", faixa: "#51333c", pele: 1, cabelo: "#6f665c", barba: 2, turbante: "#e9dcc0" }, 2.3),
  veste9("homem", { tunica: "#cfc8a4", manto: "#4f6a5a", faixa: "#33483c", pele: 0, cabelo: "#4a2c16", barba: 1, turbante: "#b98a5a" }, 5.1),
];
const FAR15 = [
  veste9("homem", { tunica: "#e4dcc2", manto: "#3f5f6f", faixa: "#2a424e", pele: 1, cabelo: "#2a1a0c", barba: 2, turbante: "#f3ead2" }, 1.7),
  veste9("homem", { tunica: "#d6d2b8", manto: "#6b5a7a", faixa: "#473a54", pele: 2, cabelo: "#17100a", barba: 1, turbante: "#e6d3a6" }, 4.2),
  veste9("idoso", { tunica: "#ece2c8", manto: "#8a6a3f", faixa: "#5c4526", pele: 0, turbante: "#cfd8d0" }, 6.8),
];
const PRES15 = [
  veste9("idoso", { tunica: "#e6dcc6", manto: "#4f6a7a", faixa: "#334853", pele: 3, calvo: 1 }, 3.2),
  veste9("homem", { tunica: "#d9c79a", manto: "#8a5f3a", faixa: "#5c3d22", pele: 1, cabelo: "#9a9088", barba: 2 }, 5.7),
  veste9("idoso", { tunica: "#dfe0cc", manto: "#7a6a8a", faixa: "#4f4360", pele: 0, calvo: 0 }, 7.9),
];
const barsabas15 = veste9("homem", { tunica: "#d8b46a", manto: "#3f7486", faixa: "#294c58", pele: 2, cabelo: "#5a3a22", barba: 2, longo: 1 }, 6.1);
const escriba15 = veste9("homem2", { tunica: "#dfe3c8", manto: "#a5694a", faixa: "#6c422c", pele: 1, cabelo: "#5a351c" }, 2.8);

// a sala do Concílio: bancos de pedra em volta, tapete, janelas
const conc15 = (o = {}) => (c, t) => cenaculo(c, t, { noite: o.n === "noite" ? 1 : 0 }) + (o.n === "tarde" ? ret("#ffb066", 0.13) : "") + cam(c, `<rect x="-1200" y="1004" width="3500" height="30" rx="8" fill="#cda66c"/><rect x="-1200" y="1034" width="3500" height="116" fill="#b58a54"/>${vezes(12, (i) => `<path d="M${-1100 + i * 290} 1034 V1150" stroke="#96703f" stroke-width="7"/>`)}<path d="M40 1176 H1040 L1210 1430 H-130Z" fill="#4f7f7a" opacity=".85"/><path d="M76 1196 H1004 L1150 1406 H-70Z" fill="none" stroke="#f0c98a" stroke-width="9" opacity=".8"/>`) + (o.n === "noite" ? multiplica("#5f5c9c", 0.55) + cam(c, [[-190, 700], [1270, 700]].map(([x, y]) => clarao(x, y, 640, 0.7) + g(x, y, 1.1, `<path d="M-46 0 H50 L28 46 H-24Z" fill="#8a5a34"/>` + chama(t))).join("")) : cam(c, feixe(140, 420, 420, 1330, 80, 300, 0.26) + feixe(840, 420, 700, 1330, 80, 300, 0.2)));
// quem está sentado nos bancos; o meio fica livre para quem fala
const BANCO15 = [[PRES15[0], -400], ["tome", -225], [ANCIAO11[0], -50], ["andre", 125], ["joao", 292], [FAR15[0], 792], [ANCIAO11[1], 962], [FAR15[1], 1132], ["mateus", 1302], [PRES15[1], 1475]];
const banco15 = (t, f = () => ({}), lista = BANCO15) => lista.map(([q, x], i) => quem9(q, x, 1172, 1.55, t, { k: i * 1.7 + 1, ajoelha: 1, dir: x > 540 ? -1 : 1, olhar: 0.6, cara: "sereno", pose: ["maos", "sentaMao15", "peito", "maos", "sentaMao15"][i % 5], ...f(i, x) })).join("");
const sala15 = (camera, lista, o = {}) => q15((c, t) => conc15(o)(c, t) + cam(c, banco15(t, o.banco, o.lista)), camera, lista, o);

// a carta enrolada na mão e a moldura de pergaminho do que a carta diz
const rolinho15 = (s = 1, r = 20) => g(0, 0, s, `<rect x="-17" y="-84" width="34" height="128" rx="14" fill="#f3e2b4" stroke="#c9a062" stroke-width="5"/><path d="M-17 -26 H17" stroke="#8a4a3a" stroke-width="10"/><circle cy="-20" r="9" fill="#8a4a3a"/>`, r);
const folha15 = (t, s = 1) => g(0, 0, s, `<path d="M-66 -40 Q0 -54 66 -40 V52 Q0 40 -66 52Z" fill="#f8ecc9" stroke="#c9a062" stroke-width="5"/>${vezes(4, (i) => `<path d="M-46 ${-20 + i * 18} H${36 - (i % 2) * 18}" stroke="#7d5a38" stroke-width="6" stroke-linecap="round"/>`)}`);
const naCarta15 = (c) => { const [x, y, w, h] = VISTA, e = DEITADO ? 74 : 40; return c + `<radialGradient id="perg15" cx=".5" cy=".44" r=".72"><stop offset=".55" stop-color="#f3dfae" stop-opacity="0"/><stop offset="1" stop-color="#f3dfae" stop-opacity=".95"/></radialGradient><rect ${QUADRO} fill="url(#perg15)"/>` + [x + e / 2, x + w - e / 2].map((q) => `<rect x="${q - e / 2}" y="${y}" width="${e}" height="${h}" fill="#c9a062"/><rect x="${q - e / 2}" y="${y}" width="${e * 0.3}" height="${h}" fill="#fff" opacity=".22"/><rect x="${q + e * 0.22}" y="${y}" width="${e * 0.28}" height="${h}" fill="#000" opacity=".14"/>`).join(""); };

// o jugo de madeira sobre os ombros
const jugo15 = `<path d="M-64 -4 Q-64 70 0 74 Q64 70 64 -4" stroke="#7a5230" stroke-width="15" fill="none"/><path d="M-176 8 Q-120 -34 0 -16 Q120 -34 176 8 L170 34 Q110 4 0 20 Q-110 4 -170 34Z" fill="#9a6a40" stroke="#6b4426" stroke-width="6"/><path d="M-120 -4 Q0 -14 120 -4" stroke="#c08f5c" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const comJugo15 = (quem, x, y, s, t, o = {}) => quem9(quem, x, y, s, t, { tomba: 7, cara: "triste", pose: "agarra9", ...o }) + g(x + 20 * s * (o.dir ?? 1), y - 140 * s + 5 * S(t * 5), s, jugo15, 7 * (o.dir ?? 1));
// a tenda de Davi, caída (u = 0) e levantada (u = 1)
const tenda15 = (u, t) => { const h = lerp(74, 470, u), w = 360, b = S(t * 2) * 7 * u; return `<ellipse rx="${w + 40}" ry="24" fill="#000" opacity=".16"/><path d="M${-w * 0.32} 0 L${n1(lerp(-w * 0.95, -w * 0.06, u))} ${n1(lerp(-50, -h - 46, u))} M${w * 0.32} 0 L${n1(lerp(w * 0.9, w * 0.06, u))} ${n1(lerp(-36, -h - 46, u))}" stroke="#7a5230" stroke-width="20" stroke-linecap="round"/><path d="M${-w} 0 Q${n1(-w * 0.62 + b)} ${n1(-h * 0.4)} ${-w * 0.2} ${n1(-h)} Q0 ${n1(-h - 18)} ${w * 0.2} ${n1(-h * lerp(0.6, 1, u))} Q${n1(w * 0.62 + b)} ${n1(-h * 0.4)} ${w} 0Z" fill="#d9b06a"/>${[-0.62, -0.3, 0.3, 0.62].map((q) => `<path d="M${n1(q * w * 1.12)} 0 Q${n1(q * w * 0.7 + b)} ${n1(-h * 0.45)} ${n1(q * w * 0.3)} ${n1(-h * lerp(0.7, 0.97, u))}" stroke="#a8573f" stroke-width="22" fill="none"/>`).join("")}${op((u - 0.55) / 0.4, `<path d="M-74 0 Q-58 -170 0 ${n1(-h * 0.62)} Q58 -170 74 0Z" fill="#6b4426"/><path d="M-74 0 Q-58 -170 0 ${n1(-h * 0.62)} Q58 -170 74 0Z" fill="url(#dentro)"/>`)}`; };
// pedras soltas que voltam ao lugar no muro
const muro15 = (u, t, n = 9, cor = ["#ead2a4", "#d8ba86", "#f1dfb8"]) => vezes(n * 3, (i) => { const l = Math.floor(i / n), k = i % n, v = ease(cl(u * 2.2 - (l * 0.4 + sem(i) * 0.5))), x = -n * 55 + k * 110 + (l % 2) * 55, y = -l * 74; return g(lerp(x + (sem(i + 3) - 0.5) * 260, x, v), lerp(30 + sem(i + 8) * 40, y, v) - 60 * S(v * PI), 1, `<rect x="-52" y="-70" width="104" height="70" rx="9" fill="${cor[i % 3]}"/><path d="M-52 -10 H52" stroke="#000" stroke-opacity=".12" stroke-width="8"/>`, (1 - v) * (sem(i) * 80 - 40)); });
// imagem coberta por um pano, sem rosto, e a fumaça do altar pagão
const coberta15 = (t, s = 1) => g(0, 0, s, `<ellipse rx="130" ry="16" fill="#000" opacity=".18"/><path d="M-100 0 V-120 H100 V0Z" fill="#b9b2a6"/><rect x="-120" y="-140" width="240" height="28" rx="6" fill="#cfc9bd"/><path d="M-70 -138 Q-84 -300 -40 -390 Q0 -440 40 -390 Q84 -300 70 -138Z" fill="#a59d90"/><path d="M-30 -140 Q-40 -290 -14 -400 M24 -140 Q40 -280 14 -402" stroke="#8d857a" stroke-width="9" fill="none"/>`);
const fumo15 = (x, y, t, cor = "#8d8a94") => vezes(9, (i) => { const u = (sem(i) + t * 0.22) % 1; return `<circle cx="${n1(x + S(u * 6 + i) * 40 * u + 20)}" cy="${n1(y - u * 420)}" r="${n1(20 + 54 * u)}" fill="${cor}" opacity="${(0.42 * (1 - u)).toFixed(2)}"/>`; });
const POVOS15 = [ANT11[0], CIRENE11[0], ANT11[1], "mulher2", GREGO9[1], ANT11[4], PARENTE10[2], CIRENE11[1], ANT11[2], CIRENE11[2], "pastor", PARENTE10[3]];
// gente de muitos povos em fileiras, a caminho da luz
const povos15 = (t, y = 1190, s = 1.5, o = {}) => vezes(16, (i) => { const f = Math.floor(i / 8), x = -330 + (i % 8) * 245 + f * 120; return quem9(POVOS15[(i * 5) % 12], x + (o.anda ?? 0) * t, y + f * 96, s, t, { k: i * 1.3, dir: x > 540 ? -1 : 1, pose: ["peito", "alegria", "ora", "abre"][i % 4], cara: "riso", cima: 0.7, olhar: 0.4, ...o.mais }); });
const trilhaDeLuz15 = (t, x = 540, y = 300, u = 1) => clarao(x, y, 1000 * u, 0.95) + raios(x, y, 1600 * u, t, 34, 0.45 * u);
Object.assign(LUGAR9, { Síria: [840, 560], Cilícia: [470, 290] });
const mar15 = (n = "dia") => (c, t) => praia(c, t, n);
// o cais, com o barco pronto; o barco afasta-se com u
const cais15 = (n = "dia", o = {}) => (c, t) => beiraMar9(n, { barcos: 0, ...o })(c, t);
