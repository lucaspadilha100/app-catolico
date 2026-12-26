// inclui: 6-pecas.js
// peças dos capítulos 11 e 12 de Lucas: a cena montada, a gente virada para o meio, a casa de noite, as coisas das parábolas
const L11 = (f, v, t, d, o) => ({ ...L1(f, v, t, d, o), ref: `Lc 11,${v}` });
POSES.bate11 = (t) => ({ d: [104 + Math.max(0, S(t * 15)) * 26, -190], e: [-58, -80] });
POSES.empurra11 = (t) => ({ d: [128 + S(t * 3) * 3, -150], e: [92, -118 + S(t * 3) * 3], frente: 1 });
POSES.varre11 = (t) => ({ d: [66 + S(t * 5) * 22, -92], e: [28 + S(t * 5) * 22, -140], frente: 1 });
POSES.carga11 = (t) => ({ d: [44, -206 + S(t * 4) * 3], e: [-44, -206 + S(t * 4) * 3], frente: 1 });
POSES.oculto11 = (t) => ({ d: [16, -108 + S(t * 2) * 2], e: [-16, -96 + S(t * 2) * 2], frente: 1 });

// fundo, câmera [zoom inicial, zoom final] ou [de x, até x, zoom], o que vai dentro e o que vai por cima
const cena11 = (fundo, z, dentro, frente) => (t, d) => {
  const c = z.length === 2 ? zum(t, d, z[0], z[1]) : vai(t, d, z[0], z[1], z[2]);
  return fundo(c, t, d) + cam(c, dentro(t, d, c)) + (frente ? frente(t, d, c) : "");
};
// [quem, x, y, escala, pose, cara, mais]: cada um olha para o meio
const gente11 = (t, ...l) => l.map((q, i) => {
  if (typeof q === "string") return q;
  const [n, x, y, s, pose = "parado", cara = "feliz", o = {}] = q, p = { dir: x > 540 ? -1 : 1, olhar: 0.6, k: i * 1.9 + 1, pose, cara, ...o };
  return typeof n === "function" ? n(x, y, s, t, p) : quem(n, x, y, s, t, p);
}).join("");
const veste11 = (tipo, roupa) => (x, y, s, t, o = {}) => P(tipo, x, y, s, t, { ...o, roupa: { ...roupa, ...(o.roupa ?? {}) } });
const doutor11 = (k) => (x, y, s, t, o = {}) => doutores(t, [[k, x]], y, s, o);
const maeDeus11 = (x, y, s, t, o = {}) => maria(x, y, s, t, o);

const FUNDOS11 = {
  vila: (n = "dia", o = {}) => (c, t) => vila(c, t, n, o),
  colinas: (n = "dia") => (c, t) => colinas(c, t, n),
  serra: (n = "dia", o = {}) => (c, t) => serra(c, t, n, o),
  relva: (n = "dia", o = {}) => (c, t) => relva(c, t, n, o),
  sala: (n = "dia", o = {}) => (c, t) => salaZ(c, t, n, o),
  quarto: (n = "manha", o = {}) => (c, t) => quartoM(c, t, n, o),
  casa: (o = {}) => (c, t) => casaDentro(c, t, o),
  ouro: (o = 1) => (c, t) => cam(c, ceu("ouro"), 0.08) + ceuDoPai(t, o),
  liso: (a, b, y = 1160) => (c) => cam(c, `<rect x="-1400" y="-700" width="3900" height="3600" fill="${a}"/>${vezes(30, (i) => `<rect x="${-1000 + (i % 6) * 520 + (Math.floor(i / 6) % 2) * 240}" y="${120 + Math.floor(i / 6) * 230}" width="300" height="96" rx="16" fill="#000" opacity=".04"/>`)}<rect x="-1400" y="${y}" width="3900" height="1700" fill="${b}"/>`),
};
const F11 = FUNDOS11;

// ---- a casa do amigo, de noite: por fora e por dentro ----
const fachada11 = (t, o = {}) => { const k = o.k ?? 0; return `<path d="M-330 0 V-620 H330 V0Z" fill="#7a78a8"/><path d="M150 0 V-620 H330 V0Z" fill="#000" opacity=".1"/>${vezes(10, (i) => `<rect x="${-300 + (i % 4) * 160}" y="${-590 + Math.floor(i / 4) * 120}" width="96" height="40" rx="8" fill="#000" opacity=".06"/>`)}<rect x="-356" y="-650" width="712" height="44" rx="14" fill="#5a5078"/><path d="M-110 0 V-330 Q0 -430 110 -330 V0Z" fill="#3a2a35"/><path d="M-94 0 V-322 Q0 -406 94 -322 V0Z" fill="#7a5236"/><path d="M-46 0 V-366 M0 0 V-384 M46 0 V-366" stroke="#5e3d27" stroke-width="7"/><path d="M-94 -110 H94 M-94 -260 H94" stroke="#4a4258" stroke-width="15"/><circle cx="66" cy="-190" r="13" fill="#c9a062"/><path d="M180 -540 h100 v120 h-100Z" fill="${k ? "#ffd27a" : "#2a2c52"}"/><path d="M230 -540 v120 M180 -480 h100" stroke="#5a5078" stroke-width="10"/>${k ? `<circle cx="230" cy="-480" r="190" fill="url(#clarao)" opacity=".7"/>` : ""}`; };
const ruaNoite11 = (c, t, dentro = "") => vila(c, t, "noite", { luz: 0 }) + cam(c, g(-330, 340, 1, `<circle r="60" fill="#fff6d8"/><circle r="150" fill="url(#clarao)" opacity=".6"/>`), 0.15) + cam(c, dentro);
const dormindo11 = (n, x, y, s, t, manta, k = 0) => g(x, y, s, `<rect x="-330" y="-40" width="660" height="44" rx="20" fill="#b99a6a"/>` + deitado(GENTE[n] ? GENTE[n][0] : n, t + k, { cara: "dorme", manta, roupa: GENTE[n]?.[1] }) + vezes(2, (i) => { const u = (t * 0.4 + i / 2 + k) % 1; return `<text x="${n1(-150 - u * 60)}" y="${n1(-190 - u * 120)}" font-family="Inter" font-weight="700" font-size="${n1(34 + u * 34)}" fill="#fff" opacity="${n1(8 * (1 - u)) / 10}">z</text>`; }));
const casaNoite11 = (c, t, dentro = "") => casaDentro(c, t, { noite: 1 }) + cam(c, dentro);

// ---- as coisas das parábolas ----
const seixo11 = (s = 1) => g(0, 0, s, `<path d="M-52 24 Q-60 -26 -20 -38 Q32 -48 52 -8 Q60 28 22 36 Q-32 44 -52 24Z" fill="#8f8a96"/><path d="M-28 -18 Q0 -34 24 -22" stroke="#fff" stroke-opacity=".4" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-10 8 l16 10 M18 -2 l14 8" stroke="#6f6a78" stroke-width="6" stroke-linecap="round"/>`);
const cobra11 = (t, s = 1) => g(0, 0, s, `<path d="M-150 34 Q-110 ${n1(-6 + S(t * 3) * 8)} -70 34 T10 34 Q60 40 66 ${n1(-10)} Q70 -60 104 ${n1(-66 + S(t * 3) * 4)}" stroke="#6f8f4a" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-120 18 l12 10 M-56 28 l14 -8 M10 30 l14 -10 M62 0 l16 4" stroke="#d9c36a" stroke-width="8" stroke-linecap="round"/><ellipse cx="112" cy="-70" rx="30" ry="21" fill="#6f8f4a"/><circle cx="120" cy="-78" r="5" fill="#241a10"/><path d="M138 -66 q16 2 22 ${n1(-6 + S(t * 12) * 5)} M138 -66 q16 4 24 8" stroke="#c23a34" stroke-width="4" fill="none"/>`);
const escorpiao11 = (t, s = 1) => g(0, 0, s, `<path d="M58 6 Q130 0 128 -70 Q118 -116 ${n1(70 + S(t * 3) * 5)} -108" stroke="#7a4a35" stroke-width="20" fill="none" stroke-linecap="round" stroke-dasharray="26 5"/><path d="M74 -112 l-28 22 l8 -30Z" fill="#4a2a20"/><ellipse rx="66" ry="30" fill="#8a5540"/><path d="M-20 -28 V28 M8 -30 V30 M34 -26 V26" stroke="#6b3f2e" stroke-width="6"/>${[-30, -4, 22, 44].map((x) => `<path d="M${x} 22 l-12 28 M${x} -22 l-8 -22" stroke="#6b3f2e" stroke-width="8" stroke-linecap="round"/>`).join("")}<path d="M-58 -10 Q-104 -34 -112 -8 M-58 10 Q-104 34 -112 12" stroke="#8a5540" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-112 -8 q-28 -6 -22 -26 q14 -2 22 14Z M-112 12 q-28 4 -22 24 q16 2 22 -14Z" fill="#8a5540"/><circle cx="-50" cy="-8" r="5" fill="#1b120a"/>`);
const ovo11 = (s = 1) => g(0, 0, s, `<path d="M0 -46 Q38 -20 36 14 Q30 44 0 44 Q-30 44 -36 14 Q-38 -20 0 -46Z" fill="#fff6e2"/><path d="M8 -38 Q38 -14 34 16 Q28 40 4 43 Q30 14 8 -38Z" fill="#000" opacity=".07"/>`);
const castical11 = (t, s = 1, luz = 1) => g(0, 0, s, `<ellipse rx="70" ry="12" fill="#000" opacity=".2"/><path d="M-54 0 H54 L20 -30 H-20Z" fill="#a8702e"/><path d="M0 -24 V-300" stroke="#c98f3a" stroke-width="22"/><circle cy="-120" r="20" fill="${OURO}"/><circle cy="-220" r="16" fill="${OURO}"/><path d="M-64 -312 H64 L40 -290 H-40Z" fill="${OURO}"/>${g(0, -340, 1.1, lamparina(t, luz))}`);
const armadura11 = `<path d="M-46 -160 Q0 -178 46 -160 L52 -70 Q0 -50 -52 -70Z" fill="#a9a4b4"/><path d="M-40 -130 Q0 -118 40 -130 M-44 -100 Q0 -88 44 -100" stroke="#7d7890" stroke-width="7" fill="none"/>`;
const forte11 = (x, y, s, t, o = {}) => P("homem", x, y, [s * 1.28 * (o.dir ?? 1), s], t, { k: 4, ...o, dir: 1, roupa: { tunica: "#7a5a4a", manto: "#3f4a5a", pele: 1, cabelo: "#1f140c", barba: 1, faixa: "#c9973a", turbante: "#8f8a96" } });
const escudo11 = (s = 1) => g(0, 0, s, `<circle r="88" fill="#8f5a34"/><circle r="88" fill="none" stroke="#c9a062" stroke-width="14"/><circle r="26" fill="#c9a062"/><path d="M0 -76 V76 M-76 0 H76" stroke="#6b4026" stroke-width="8"/>`);
const lanca11 = `<path d="M0 -330 V170" stroke="#7d5230" stroke-width="13" stroke-linecap="round"/><path d="M-20 -322 L0 -400 L20 -322Z" fill="#c9c4bc"/>`;
const espada11 = (s = 1) => g(0, 0, s, `<path d="M-12 0 V-190 L0 -222 L12 -190 V0Z" fill="#d2cdc6"/><path d="M-44 0 H44" stroke="#c9973a" stroke-width="16" stroke-linecap="round"/><path d="M0 0 V54" stroke="#6b4026" stroke-width="16" stroke-linecap="round"/>`);
const bau11 = (s = 1, aberto = 0) => g(0, 0, s, `<rect x="-110" y="-106" width="220" height="112" rx="12" fill="#8a5a34"/>${aberto ? `<path d="M-110 -112 L-92 -196 H92 L110 -112Z" fill="#6b4026"/>${vezes(11, (i) => `<circle cx="${-88 + i * 17.6}" cy="${-110 - (i % 3) * 13}" r="17" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`)}` : `<path d="M-116 -100 Q-116 -172 0 -174 Q116 -172 116 -100Z" fill="#a56d3f"/>`}<path d="M-70 -104 V4 M70 -104 V4" stroke="#6b4426" stroke-width="16"/><rect x="-24" y="-118" width="48" height="46" rx="10" fill="${OURO}"/>`);
const vassoura11 = `<path d="M0 -190 V60" stroke="#a5703f" stroke-width="13" stroke-linecap="round"/><path d="M-20 56 H20 L46 140 H-46Z" fill="#d9ae52"/><path d="M-26 92 H26" stroke="#8a5a2e" stroke-width="8"/>`;
const fardo11 = (s = 1, k = 0) => g(0, 0, s, `<path d="M-96 0 Q-124 -96 -40 -124 H40 Q124 -96 96 0 Q0 22 -96 0Z" fill="${["#a87f4a", "#8a7a5a", "#9a6a4a"][k % 3]}"/><path d="M-44 -122 Q-60 -50 -40 8 M44 -122 Q60 -50 40 8 M-108 -56 Q0 -30 108 -56" stroke="#6b4426" stroke-width="10" fill="none"/>`);
const tumulo11 = (s = 1, o = {}) => g(0, 0, s, `<path d="M-190 0 V-250 Q-190 -330 0 -372 Q190 -330 190 -250 V0Z" fill="${o.cor ?? "#efe6d4"}"/><path d="M80 -350 Q190 -326 190 -250 V0 H80Z" fill="#000" opacity=".08"/><path d="M-78 0 V-170 Q0 -240 78 -170 V0Z" fill="#6f6675"/><path d="M-212 -248 H212" stroke="#d9cbb0" stroke-width="22" stroke-linecap="round"/>${[-150, 150].map((x) => `<rect x="${x - 16}" y="-238" width="32" height="238" fill="#fff" opacity=".5"/>`).join("")}`);
const chaveCiencia11 = (s = 1, r = 0) => g(0, 0, s, `<circle cy="-120" r="64" fill="none" stroke="${OURO}" stroke-width="28"/><path d="M0 -58 V150 M0 88 H56 M0 138 H70" stroke="${OURO}" stroke-width="28" stroke-linecap="round"/><path d="M0 -58 V150" stroke="#c98f2e" stroke-width="8"/>`, r);
const hortela11 = (t, k = 0, cor = "#6fae5a") => `<path d="M0 0 Q${n1(6 + S(t * 2 + k) * 4)} -60 0 -130" stroke="#4f8a45" stroke-width="8" fill="none"/>${vezes(4, (i) => `<path d="M0 ${-24 - i * 30} q-40 -26 -54 4 q24 22 54 -4Z M0 ${-24 - i * 30} q40 -26 54 4 q-24 22 -54 -4Z" fill="${cor}"/>`)}<path d="M0 -130 q-22 -30 0 -46 q22 16 0 46Z" fill="${cor}"/>`;
const arruda11 = (t, k = 0) => `<path d="M0 0 V-120 M0 -40 L-40 -90 M0 -50 L40 -104" stroke="#6a8f6a" stroke-width="8" fill="none"/>${vezes(12, (i) => `<ellipse cx="${n1(-46 + (i % 4) * 30 + S(t * 2 + k) * 3)}" cy="${-84 - Math.floor(i / 4) * 26}" rx="12" ry="9" fill="${i % 2 ? "#8fb58a" : "#a3c79a"}"/>`)}<circle cx="0" cy="-140" r="10" fill="#f0d44a"/><circle cx="34" cy="-126" r="9" fill="#f0d44a"/>`;
const balanca11 = (t, giro, a = "", b = "", s = 1) => g(0, 0, s, `<path d="M-70 0 H70 L30 -26 H-30Z M0 -20 V-420" fill="#c98f3a" stroke="#c98f3a" stroke-width="20"/><circle cy="-430" r="22" fill="${OURO}"/>${g(0, -410, 1, `<path d="M-230 0 H230" stroke="#c98f3a" stroke-width="18" stroke-linecap="round"/>`, giro)}${[-1, 1].map((l) => { const y = -410 + l * 230 * S(giro * PI / 180); return `<path d="M${l * 226} ${n1(y)} l-70 170 M${l * 226} ${n1(y)} l70 170" stroke="#a5703f" stroke-width="6"/>${g(l * 226, y + 172, 1, l < 0 ? a : b)}<path d="M${l * 226 - 86} ${n1(y + 168)} Q${l * 226} ${n1(y + 232)} ${l * 226 + 86} ${n1(y + 168)}Z" fill="${OURO}"/>`; }).join("")}`);
const olho11 = (t, s = 1, cor = "#7a9a4a", luz = 1) => { const px = S(t * 1.3) * 16, ab = (t % 2.6) < 0.14 ? 0.08 : 1; return g(0, 0, s, `<path d="M-250 0 Q0 -190 250 0 Q0 190 -250 0Z" fill="${luz ? "#fffaf0" : "#8a86a0"}"/><g transform="scale(1 ${ab})"><circle cx="${n1(px)}" r="104" fill="${cor}"/><circle cx="${n1(px)}" r="104" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="14"/><circle cx="${n1(px)}" r="50" fill="#1b120a"/>${luz ? `<circle cx="${n1(px - 34)}" cy="-36" r="24" fill="#fff"/>` : ""}</g><path d="M-250 0 Q0 -190 250 0" stroke="#5c3a1f" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-250 0 Q0 190 250 0" stroke="#5c3a1f" stroke-width="9" fill="none"/>${[-150, -76, 0, 76, 150].map((x) => `<path d="M${x} ${n1(-Math.sqrt(1 - (x / 250) ** 2) * 98 - 6)} l${n1(x * 0.16)} -44" stroke="#5c3a1f" stroke-width="13" stroke-linecap="round"/>`).join("")}`); };
const fumaca11 = (x, y, s, t, n = 1, o = 1) => vezes(n, (i) => nuvemNegra6(x + S(t * 1.6 + i * 2.1) * (n > 1 ? 250 : 14) * s, y + C(t * 1.3 + i * 1.7) * (n > 1 ? 130 : 10) * s, s * (n > 1 ? 0.62 : 1), t + i, o));
// a mesa do fariseu, comprida, com pano e louça
const banquete11 = (l = 420) => mesa(l, `<path d="M${-l + 8} -20 H${l - 8} V40 H${-l + 8}Z" fill="#f3e4d0"/>` + [[-0.8, prato5(pao(1))], [-0.4, taca5(0.9)], [0, prato5(g(0, -16, 0.8, peixe(1)))], [0.4, taca5(0.9)], [0.8, prato5(g(0, -8, 0.8, uvas(0.9)))]].map(([k, c]) => g(k * l, -40, 0.95, c)).join(""));

const casinha11 = (t, o = {}) => `<path d="M-260 0 V-330 H260 V0Z" fill="${o.cor ?? "#f1dcb8"}"/><path d="M120 0 V-330 H260 V0Z" fill="#000" opacity=".08"/><rect x="-286" y="-362" width="572" height="44" rx="14" fill="#a57b52"/><path d="M-70 0 V-190 Q0 -262 70 -190 V0Z" fill="${o.porta ?? "#7a4a2c"}"/>${[-170, 170].map((x) => `<rect x="${x - 38}" y="-250" width="76" height="90" rx="34" fill="${o.janela ?? "#ffd98a"}"/>`).join("")}`;

const planos = [];
