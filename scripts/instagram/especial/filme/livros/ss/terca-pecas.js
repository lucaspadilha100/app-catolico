// inclui: ../mc/14-ceia.js
// peças da Terça-feira Santa: a mesma sala da ceia, mais escura, com João junto ao peito de Jesus
Object.assign(DOZE.judas[1], { pele: 0 });
const LARGO = VISTA[0] !== 0;
const cena = (ref, f, t, d, o = {}) => ({ f, ref, t, d, ...o });
const j13 = (v, f, t, d, o) => cena(`Jo 13,${v}`, f, t, d, o);
const placa = (txt, x, y, t, ini = 0.2, tam = 110) => letreiro(txt, x, y, tam, t, ini, "#fff");
const sala = (c, t, o = {}) => cenaculo(c, t, { semLampada: 1, luz: 0.5, ...o }) + multiplica("#5f5a8a", o.treva ?? 0.35);
const mesa3 = (t, c, gente, o = {}) => sala(c, t, o) + cam(c, gente + toalha(o.y ?? 1090, servida(t, o.y ?? 1090, o)) + (o.sobre ?? ""));
const joaoAoPeito = (x, y, s, t, o = {}) => ap("joao", x, y, s, t, { tomba: 13, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3, ...o });
const bocado = (s = 1) => g(0, 0, s, `<path d="M-46 -14 Q-40 -44 -4 -42 Q40 -44 46 -10 Q40 26 0 28 Q-42 26 -46 -14Z" fill="#f3dcab" stroke="#d9ab6c" stroke-width="7"/><path d="M-40 6 Q0 26 42 4 Q34 26 0 28 Q-34 26 -40 6Z" fill="#a8502f"/>`);
const portaNoite = (x, y, s, t, u) => g(x, y, s, `<rect x="-190" y="-700" width="380" height="706" rx="14" fill="#4a2c20"/><clipPath id="porta-n"><path d="M-150 0 V-500 Q0 -720 150 -500 V0Z"/></clipPath><g clip-path="url(#porta-n)"><rect x="-200" y="-760" width="400" height="800" fill="#141a48"/>${vezes(16, (i) => `<circle cx="${n1(-150 + sem(i) * 300)}" cy="${n1(-640 + sem(i + 9) * 460)}" r="${3 + (i % 3)}" fill="#fff5d6" opacity="${n1(0.4 + 0.6 * Math.abs(S(t * 1.4 + i)))}"/>`)}<path d="M-200 -120 L-60 -150 L60 -140 L200 -170 V40 H-200Z" fill="#23295c"/></g><g transform="translate(-150 0) scale(${n1(1 - 0.84 * u)} 1)"><path d="M0 0 V-500 Q150 -720 300 -500 V0Z" fill="#8a5a34"/><path d="M74 0 V-600 M150 0 V-622 M226 0 V-600" stroke="#6b4426" stroke-width="9"/><circle cx="258" cy="-270" r="16" fill="#3a2218"/></g>`);
const vento = (t, x, y, n = 6, cor = "#c9cfff", l = 1) => vezes(n, (i) => { const u = (t * 0.7 + i / n) % 1; return `<path d="M${n1(x + l * (u * 900 - 300))} ${n1(y + (i % 3) * 120 + S(u * 6 + i) * 26)} q${70 * l} -46 ${140 * l} 0 t${140 * l} -8" stroke="${cor}" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(0.45 * S(u * PI)).toFixed(2)}"/>`; });
POSES.junto = (t) => ({ d: [58, -112 + S(t * 3) * 2], e: [-62, -80], frente: 1 });
POSES.sinal = (t) => ({ d: [106 + S(t * 7) * 12, -146 + S(t * 7) * 8], e: [-58, -84] });
POSES.poeOmbro = (t) => ({ d: [112, -138 + S(t * 2) * 2], e: [-58, -80] });
POSES.envolve = (t) => ({ d: [66, -100], e: [-104, -122 + S(t * 2) * 2] });
POSES.daPao = (t) => ({ d: [138, -132 + S(t * 2) * 2], e: [-58, -80] });
