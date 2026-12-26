// inclui: ../ss/quinta-pecas.js
// peças do capítulo 22 de Lucas. d pode ser um desenho ou [parte, frase] de um capítulo pronto
const L22 = (f, v, t, d, o = {}) => ({ f: `l${f}`, ref: `Lc 22,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const DE = (n) => (frase) => [n, frase];
const BET = DE("14-betania"), CEI = DE("14-ceia"), GET = DE("14-getsemani"), PRI = DE("14-prisao"), SIN = DE("14-sinedrio"), MOE = DE("quarta-moedas"), QCE = DE("quinta-ceia"), HOR = DE("quinta-horto"), QPR = DE("quinta-prisao"), CAS = DE("sexta1-casa"), JUD = DE("sexta1-judas");
const gente22 = (t, l) => l.map(([n, x, y, s, o = {}], i) => P(n, x, y, s, t, { k: i * 1.7 + 1, cara: "feliz", ...o })).join("");
const ervas = (s = 1) => prato(s, vezes(5, (i) => `<path d="M${-44 + i * 20} -4 q-8 -26 4 -40 q12 16 4 40Z" fill="${i % 2 ? "#5f9f4f" : "#7fb85f"}"/>`));
const luzes = (t, y, xs = [-190, 285, 795, 1270]) => xs.map((x, i) => g(x, y - 6, 0.8, lamparina(t + i))).join("");
// a mesa posta, antes; e a mesa limpa, depois que o pão foi partido. Nunca há taça solta: o cálice é um só
const posta = (t, y) => [[-400, () => chato(0.95)], [-290, () => ervas(0.8)], [-60, () => chato(0.95)], [90, () => prato(0.85)], [890, () => chato(0.95)], [1010, () => ervas(0.8)], [1140, () => chato(0.95)], [1400, () => prato(0.8)]].map(([x, f]) => g(x, y - 6, 1, f())).join("") + luzes(t, y);
const ceia22 = (t, c, j = {}, f, o = {}) => cenaculo(c, t, o.sala) + (o.fundo ?? "") + cam(c, doze(t, f, o) + clarao(540, 820, 430, o.luz ?? 0.55) + (o.antes ?? "") + (o.semJesus ? "" : J(540, 1180, 2.05, t, { cara: "feliz", ...j })) + (o.depois ?? "") + toalha(1040, o.posta ? posta(t, 1040) : luzes(t, 1040)) + (o.sobre ?? ""));
const fala22 = (t, d, o = {}, fundo = "") => salaPerto(t) + fundo + clarao(540, 800, 820, 0.75) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: "maos", fala: 1, olhar: S(t * 1.3) * 0.5, ...o });
const adoram = (n, i) => ({ cara: n === "judas" ? "triste" : i % 4 === 1 ? "reza" : "feliz", pose: i % 2 ? "ora" : "peito", olhar: 0.8, cima: n === "judas" ? -0.6 : 0.6 });
const penumbra = (t, c, o = 0.55) => cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#3a2c4a", o);
const maosDele = (x, y, s, abre = 0) => maozona(x - (150 + abre) * s, y + 46 * s, -12, 1.3 * s, "#b5332f", PELE[0]) + maozona(x + (150 + abre) * s, y + 46 * s, 192, 1.3 * s, TM, PM);
const gloria22 = (c, t, y = 520, u = 1) => cam(c, ceu("ouro"), 0.08) + clarao(540, y, 1200, 1) + raios(540, y, 1700, t, 38, 0.6 * u);
const lembranca = (t) => `<radialGradient id="mem22" cx=".5" cy=".42" r=".72"><stop offset=".5" stop-color="#fff3d2" stop-opacity="0"/><stop offset="1" stop-color="#fff3d2" stop-opacity=".8"/></radialGradient><rect x="-900" y="0" width="2900" height="1920" fill="url(#mem22)"/>`;
// fumaça escura, sem forma de gente: é só sombra
const fumaca = (x, y, s, t, o = 0.6, cor = "#1c1230") => op(o, vezes(9, (i) => { const a = i * 0.9 + t * 0.5; return `<ellipse cx="${n1(x + C(a) * (60 + i * 22) * s)}" cy="${n1(y - i * 62 * s + S(t * 1.3 + i) * 16)}" rx="${n1((210 - i * 12) * s)}" ry="${n1((92 - i * 4) * s)}" fill="${cor}" opacity="${(0.6 - i * 0.045).toFixed(2)}"/>`; }));
const embainhada = (s = 1) => g(0, 0, s, `<path d="M-15 -8 L-11 150 L0 172 L11 150 L15 -8Z" fill="#7d5230"/><path d="M-15 10 H15 M-13 120 H13" stroke="#b5822a" stroke-width="9"/><path d="M0 -8 V-50" stroke="#5a3a22" stroke-width="16" stroke-linecap="round"/><path d="M-30 -10 H30" stroke="#b5822a" stroke-width="13" stroke-linecap="round"/>`);
const alforje = (s = 1) => g(0, 0, s, `<path d="M-70 -70 Q0 -210 74 -70" stroke="#6b4426" stroke-width="15" fill="none"/><path d="M-88 -72 H88 Q104 40 64 74 Q0 96 -64 74 Q-104 40 -88 -72Z" fill="#b5854f"/><path d="M-94 -76 H94 Q84 14 0 20 Q-84 14 -94 -76Z" fill="#8f6236"/><circle cy="14" r="11" fill="#e0b070"/>`);
const dorme22 = (n, x, y, s, t, i = 14) => apDeJoelhos(n, x, y, s, t * 0.6, { cara: "dorme", pose: "maos", inclina: i });
const cabo = (t, l) => l.map(([n, x, y, s, o = {}]) => ap(n, x, y, s, t, { cara: "feliz", ...o })).join("");
const gota = (x, y, s, o = 1) => op(o, g(x, y, s, `<circle r="26" fill="url(#clarao)" opacity=".9"/><path d="M0 -15 Q10 0 8 7 Q5 14 0 14 Q-5 14 -8 7 Q-10 0 0 -15Z" fill="#ffdf9a"/><path d="M-3 0 Q-4 6 0 9" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>`));
POSES.abraco = (t) => ({ d: [118, -122 + S(t * 2) * 2], e: [-118, -122 + S(t * 2) * 2] });
POSES.carrega = (t) => ({ d: [40, -104 + S(t * 3) * 2], e: [-26, -104 + S(t * 3) * 2], frente: 1 });
const grave22 = (s) => s.replaceAll("M-10 22 Q0 29 10 22", "M-10 26 Q0 21 10 26");
POSES.escuta22 = (t) => ({ d: [70, -128 + S(t * 2) * 3], e: [36, -120 + S(t * 2) * 3], frente: 1 });
const planos = [];
