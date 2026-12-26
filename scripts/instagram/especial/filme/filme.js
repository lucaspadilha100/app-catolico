// peças do desenho animado: personagens que atuam, câmera, luz e cenários. Cada plano do roteiro é uma função (t, d) que devolve SVG.
const W = 1080, H = 1920, CY = 740;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => { x = cl(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const sai = (x) => 1 - Math.pow(1 - cl(x), 3);
const lerp = (a, b, x) => a + (b - a) * x;
const pop = (t, ini = 0, dur = 0.5) => { const x = cl((t - ini) / dur); return x <= 0 ? 0 : 1 + 2.9 * Math.pow(x - 1, 3) + 1.9 * Math.pow(x - 1, 2); };
const salto = (t, ini, alt, dur = 0.5) => { const x = (t - ini) / dur; return x > 0 && x < 1 ? -alt * 4 * x * (1 - x) : 0; };
const sem = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const S = Math.sin, C = Math.cos, PI = Math.PI;
const n1 = (x) => (+x).toFixed(1);
const g = (x, y, s, c, r = 0, extra = "") => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${(+r).toFixed(2)}) scale(${Array.isArray(s) ? s.map((v) => v.toFixed(3)).join(" ") : (+s).toFixed(3)})" ${extra}>${c}</g>`;
const op = (o, c) => (o <= 0.004 ? "" : `<g opacity="${cl(o).toFixed(3)}">${c}</g>`);
const ret = (cor, o = 1, extra = "") => `<rect x="-1500" y="-1500" width="4080" height="4920" fill="${cor}" opacity="${cl(o).toFixed(3)}" ${extra}/>`;
const vezes = (n, f) => { let s = ""; for (let i = 0; i < n; i++) s += f(i); return s; };
const chaves = (t, ks) => {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const u = ease((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])); return ks[i].slice(1).map((v, j) => lerp(ks[i - 1][j + 1], v, u)); }
  return ks[ks.length - 1].slice(1);
};
const cam = ([x, y, z], c, p = 1) => { const X = 540 + (x - 540) * p, Y = CY + (y - CY) * p, Z = 1 + (z - 1) * p; return `<g transform="translate(540 ${CY}) scale(${Z.toFixed(4)}) translate(${n1(-X)} ${n1(-Y)})">${c}</g>`; };
const treme = (t, forca) => [S(t * 71) * forca, C(t * 63) * forca];

const PELE = ["#f3cba4", "#c98f63", "#8b5a3c", "#e3ad7d", "#5f3c28"];
const OURO = "#f6c95c", OURO2 = "#ffe9ae", TINTA = "#38210f";
const TIPOS = {
  jesus: { tunica: "#f7f1e6", manto: "#b5332f", pele: 0, cabelo: "#5c3a1f", longo: 1, barba: 1, aureola: 1, faixa: "#d9b98a" },
  joao: { tunica: "#a87342", manto: "#7d5230", pele: 1, cabelo: "#3a2312", longo: 1, barba: 1, bagunca: 1, faixa: "#4a2e18", pelo: 1 },
  evangelista: { tunica: "#5fa06a", manto: "#c8453c", pele: 0, cabelo: "#8a5527", longo: 1, aureola: 1, faixa: "#e8c46a" },
  maria: { tunica: "#f3e4d8", manto: "#3e72bd", pele: 0, cabelo: "#6b3f22", veu: "#3e72bd", aureola: 1, faixa: "#3e72bd" },
  jose: { tunica: "#8f5d36", manto: "#c98f4f", pele: 0, cabelo: "#54361d", barba: 1, aureola: 1, faixa: "#54361d" },
  moises: { tunica: "#e3cfa0", manto: "#4f7f74", pele: 1, cabelo: "#f1eee6", longo: 1, barba: 2, faixa: "#7d5230" },
  homem: { tunica: "#7da36c", manto: "#b5653f", pele: 1, cabelo: "#2e1d10", barba: 1, faixa: "#54361d" },
  homem2: { tunica: "#5d86b5", manto: "#d9a94a", pele: 2, cabelo: "#1d120a", faixa: "#33507a" },
  mulher: { tunica: "#e79f86", manto: "#8f62a8", pele: 0, cabelo: "#5c3a1f", veu: "#c46a4f", faixa: "#8f62a8" },
  mulher2: { tunica: "#e8b93f", manto: "#d9663a", pele: 4, cabelo: "#17100a", coque: 1, faixa: "#b8452c" },
  idoso: { tunica: "#b9b2d6", manto: "#6f6296", pele: 0, cabelo: "#f3f0e8", barba: 2, calvo: 1, faixa: "#54487a" },
  idosa: { tunica: "#c9b49a", manto: "#7b6a8a", pele: 3, cabelo: "#ece8df", veu: "#e9e2d4", faixa: "#7b6a8a" },
  menino: { tunica: "#e5744f", manto: "#e5744f", pele: 3, cabelo: "#3b2412", crianca: 1, faixa: "#8a3a22" },
  menina: { tunica: "#58b3a8", manto: "#58b3a8", pele: 0, cabelo: "#a5652c", trancas: 1, crianca: 1, faixa: "#2f7d74" },
  menino2: { tunica: "#f0c04a", manto: "#f0c04a", pele: 4, cabelo: "#17100a", crianca: 1, faixa: "#b5822a" },
  menina2: { tunica: "#d46a9a", manto: "#d46a9a", pele: 1, cabelo: "#1d120a", trancas: 1, crianca: 1, faixa: "#8f3a63" },
  pastor: { tunica: "#c7a873", manto: "#7b5b3b", pele: 1, cabelo: "#3b2412", barba: 1, turbante: "#e9dcc0", faixa: "#54361d" },
  padre: { tunica: "#ffffff", manto: "#f3e3b0", pele: 1, cabelo: "#4a4038", estola: "#d9a94a", faixa: "#ffffff" },
  anjo: { tunica: "#ffffff", manto: "#fff1c2", pele: 0, cabelo: "#eac26a", longo: 1, asas: 1, aureola: 1, faixa: "#f0d58a" },
  estevao: { tunica: "#f4e3bd", manto: "#2f8a7c", pele: 0, cabelo: "#7a4a26", faixa: "#d9a94a" },
  soldado: { tunica: "#a8352c", manto: "#7d211b", pele: 1, elmo: 1, faixa: "#d9b060" },
  fariseu: { tunica: "#dccfa6", manto: "#46588a", pele: 0, cabelo: "#2a1a0c", barba: 2, turbante: "#f1e8d2", faixa: "#46588a" },
  pedro: { tunica: "#4d7396", manto: "#d9b257", pele: 1, cabelo: "#d9d5cc", barba: 1, calvo: 1, faixa: "#2f4a63" },
  andre: { tunica: "#7a9b5f", manto: "#8a5a3a", pele: 1, cabelo: "#3a2413", barba: 1, longo: 1, faixa: "#4a5f38" },
  tiago: { tunica: "#b5653f", manto: "#5d7fa8", pele: 0, cabelo: "#54361d", barba: 1, faixa: "#6b3a22" },
  simeao: { tunica: "#e6ddf0", manto: "#6f5a9a", pele: 0, cabelo: "#f6f3ec", barba: 2, longo: 1, faixa: "#d9a94a" },
  mago1: { tunica: "#2f8078", manto: "#e0b04a", pele: 0, cabelo: "#f1eee6", barba: 2, coroa: 1, faixa: "#e8c46a" },
  mago2: { tunica: "#a83a4a", manto: "#e8c46a", pele: 4, cabelo: "#17100a", barba: 1, coroa: 1, faixa: "#e8c46a" },
  mago3: { tunica: "#3a4f9a", manto: "#d98a4a", pele: 1, cabelo: "#3b2412", barba: 1, coroa: 1, faixa: "#e8c46a" },
  jesusMenino: { tunica: "#f7f1e6", manto: "#f7f1e6", pele: 0, cabelo: "#8a5a2b", crianca: 1, aureola: 1, faixa: "#b5332f" },
  leproso: { tunica: "#a9a398", manto: "#8d8679", pele: 1, cabelo: "#4a3a2c", barba: 1, faixa: "#6b6459", faixas: 1 },
  rei: { tunica: "#7a3f96", manto: "#53286b", pele: 0, cabelo: "#2a1a0c", barba: 1, coroa: 1, faixa: "#e8c46a" },
};

const POSES = {
  parado: (t) => ({ d: [62, -72 + S(t * 2) * 2], e: [-62, -72 + S(t * 2 + 1) * 2] }),
  anda: (t, f) => ({ d: [54 + S(f) * 40, -82], e: [-54 + S(f) * 40, -82] }),
  corre: (t, f) => ({ d: [66 + S(f) * 52, -112 - C(f) * 26], e: [-60 + S(f) * 52, -112 + C(f) * 26] }),
  aponta: (t) => ({ d: [158, -168 + S(t * 6) * 5], e: [-60, -80] }),
  apontaAlto: (t) => ({ d: [112, -300 + S(t * 6) * 6], e: [-74, -96] }),
  prega: (t) => ({ d: [118 + S(t * 4.1) * 20, -196 + S(t * 5.3) * 38], e: [-108 + S(t * 3.3) * 18, -140 + S(t * 4.7 + 1) * 34] }),
  nega: (t) => ({ d: [86 + S(t * 11) * 26, -188], e: [-86 - S(t * 11) * 26, -188], frente: 1 }),
  peito: (t) => ({ d: [8, -118 + S(t * 3) * 2], e: [-62, -76], frente: 1 }),
  ora: (t) => ({ d: [9, -132 + S(t * 2) * 2], e: [-9, -132 + S(t * 2) * 2], frente: 1 }),
  alegria: (t) => ({ d: [92 + S(t * 9) * 14, -304], e: [-92 - S(t * 9 + 1) * 14, -304] }),
  abre: (t) => ({ d: [146, -178 + S(t * 2) * 6], e: [-146, -178 + S(t * 2) * 6] }),
  grita: () => ({ d: [46, -196], e: [-46, -196], frente: 1 }),
  acena: (t) => ({ d: [104 + S(t * 12) * 24, -286], e: [-62, -76] }),
  carrega: (t) => ({ d: [-26, -96 + S(t * 2) * 2], e: [30, -84 + S(t * 2) * 2], frente: 1 }),
  oferece: (t) => ({ d: [116, -132 + S(t * 3) * 4], e: [70, -118 + S(t * 3) * 4], frente: 1 }),
  estende: (t) => ({ d: [142, -112 + S(t * 2) * 3], e: [-58, -80] }),
  bate: (t) => ({ d: [128 + Math.max(0, S(t * 31)) * 20, -170], e: [-58, -80] }),
  procura: () => ({ d: [44, -262], e: [-62, -92], frente: 1 }),
  cobre: () => ({ d: [30, -236], e: [-30, -236], frente: 1 }),
  ergue: (t) => ({ d: [62, -312 + S(t * 3) * 3], e: [-62, -312 + S(t * 3) * 3] }),
  escreve: (t) => ({ d: [34 + S(t * 9) * 7 + ((t * 26) % 60), -84 + C(t * 13) * 4], e: [-50, -74], frente: 1 }),
  lampada: (t) => ({ d: [92, -152 + S(t * 3) * 3], e: [-58, -76] }),
  maos: (t) => ({ d: [44, -118 + S(t * 3) * 3], e: [-44, -118 + S(t * 3) * 3], frente: 1 }),
  despeja: (t) => ({ d: [120, -186 + S(t * 3) * 3], e: [-56, -80], frente: 1 }),
};

function posar(pose, t, f) {
  const lista = Array.isArray(pose) ? pose : [[0, pose ?? "parado"]];
  let i = 0;
  while (i < lista.length - 1 && t >= lista[i + 1][0]) i++;
  const agora = POSES[lista[i][1]](t, f);
  if (i === 0) return agora;
  const u = ease((t - lista[i][0]) / 0.36);
  if (u >= 1) return agora;
  const antes = POSES[lista[i - 1][1]](t, f);
  return { d: [0, 1].map((j) => lerp(antes.d[j], agora.d[j], u)), e: [0, 1].map((j) => lerp(antes.e[j], agora.e[j], u)), frente: agora.frente || antes.frente };
}
const noTempo = (v, t) => { if (!Array.isArray(v)) return v; let r = v[0][1]; for (const [ti, x] of v) if (t >= ti) r = x; return r; };
const suave = (v, t) => (Array.isArray(v) ? chaves(t, v)[0] : v ?? 0);

function braco(lado, mao, cor, pele) {
  const sx = 37 * lado, sy = -146, [hx, hy] = mao;
  const dx = hx - sx, dy = hy - sy, q = Math.hypot(dx, dy) || 1;
  const dobra = Math.max(8, 62 - q * 0.32) * (hy < -150 ? -lado : lado) * (dy > 0 ? -1 : 1);
  const ex = (sx + hx) / 2 - (dy / q) * dobra, ey = (sy + hy) / 2 + (dx / q) * dobra;
  const punho = Math.hypot(hx - ex, hy - ey) || 1, u = Math.min(0.72, Math.max(0, 1 - 17 / punho));
  const px = lerp(ex, hx, u), py = lerp(ey, hy, u);
  return `<path d="M${n1(px)} ${n1(py)} L${n1(hx)} ${n1(hy)}" stroke="${pele}" stroke-width="21" stroke-linecap="round"/><path d="M${sx} ${sy} Q${n1(ex)} ${n1(ey)} ${n1(px)} ${n1(py)}" stroke="${cor}" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M${sx} ${sy} Q${n1(ex)} ${n1(ey)} ${n1(px)} ${n1(py)}" stroke="#000" stroke-opacity=".07" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="${n1(hx)}" cy="${n1(hy)}" r="15" fill="${pele}"/>`;
}

// o: tipo, pose, anda ("anda"|"corre"), cara, olhar (-1..1), cima (-1..1), fala, k, balanca (vento), tomba, colo
function boneco(o, t) {
  const T = { ...TIPOS[o.tipo], ...(o.roupa ?? {}) }, k = o.k ?? 1, pele = PELE[T.pele];
  const vel = o.anda === "corre" ? 15 : 8.5, f = t * vel + k, and = o.anda ? 1 : 0;
  const mao = and && !o.pose ? posar(o.anda, t, f) : posar(o.pose, t, f);
  const pulo = and ? -Math.abs(S(f)) * (o.anda === "corre" ? 20 : 9) : 0;
  const lean = (o.tomba ?? 0) + (and ? (o.anda === "corre" ? 9 : 3.5) : S(t * 1.5 + k) * 1.1);
  const resp = 1 + 0.014 * S(t * 2.6 + k), sw = and ? -S(f) * 9 - 5 : S(t * 1.7 + k) * 3 + (o.balanca ?? 0) * (6 + S(t * 5 + k) * 6);
  const passo = o.anda === "corre" ? 40 : 25;
  const pe = (a) => `<ellipse cx="${n1((and ? S(f + a) * passo : a ? 23 : -23) + 5)}" cy="${n1(-7 - (and ? Math.max(0, C(f + a)) * 17 : 0))}" rx="24" ry="12" fill="#4b2f1a"/>`;
  const corpo = `<path d="M-40 -160 Q-70 -90 ${n1(-64 + sw)} -14 Q0 4 ${n1(64 + sw)} -14 Q70 -90 40 -160 Q0 -178 -40 -160Z" fill="${T.tunica}"/>
    ${T.pelo ? vezes(16, (i) => `<path d="M${-44 + (i % 6) * 17} ${-140 + Math.floor(i / 6) * 44} q4 12 -2 20" stroke="#7d5230" stroke-width="4" fill="none" stroke-linecap="round"/>`) : ""}
    <path d="M14 -168 Q44 -90 ${n1(30 + sw)} -8 Q52 -8 ${n1(64 + sw)} -14 Q70 -90 40 -160Z" fill="#000" opacity=".10"/>
    ${T.manto !== T.tunica ? `<path d="M-42 -160 Q-14 -178 14 -168 Q-6 -96 ${n1(-16 + sw)} -6 Q-44 -5 ${n1(-64 + sw)} -14 Q-72 -90 -42 -160Z" fill="${T.manto}"/>` : ""}
    <path d="M-54 -84 Q0 -70 55 -84" stroke="${T.faixa}" stroke-width="11" fill="none"/>${T.estola ? `<path d="M-20 -166 L-18 -30 M20 -166 L18 -30" stroke="${T.estola}" stroke-width="17"/>` : ""}`;
  const olhar = suave(o.olhar, t), cima = suave(o.cima, t), cara = noTempo(o.cara ?? "feliz", t), fala = noTempo(o.fala ?? 0, t);
  const fx = olhar * 19, fy = -cima * 13;
  const pisc = ((t + sem(k) * 3) % (2.4 + sem(k + 5) * 1.6)) < 0.12 || cara === "dorme" || cara === "reza";
  const olho = (x) => pisc ? `<path d="M${x - 9} -2 q9 8 18 0" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="-3" rx="${cara === "surpresa" ? 10 : 8.2}" ry="${cara === "surpresa" ? 13 : 10.5}" fill="${TINTA}"/><circle cx="${x + 3}" cy="-8" r="3.4" fill="#fff"/><circle cx="${x - 3}" cy="1" r="1.7" fill="#fff" opacity=".7"/>`;
  const sob = o.tipo === "jesus" && (cara === "serio" || cara === "bravo") ? (cara === "serio" ? [-26, -1.5] : [-24, -4]) : { feliz: [-27, 0], surpresa: [-37, 0], triste: [-27, 9], serio: [-22, -6], dorme: [-24, 0], reza: [-25, 3], bravo: [-20, -9] }[cara] ?? [-27, 0];
  const cs = T.cabelo ?? "#3b2412";
  const sobr = `<path d="M-32 ${sob[0] + sob[1]} Q-23 ${sob[0] - 5} -13 ${sob[0] - sob[1] * 0.4} M32 ${sob[0] + sob[1]} Q23 ${sob[0] - 5} 13 ${sob[0] - sob[1] * 0.4}" stroke="${cs}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
  const ab = Math.abs(S(t * 12.5 + k)) * (0.45 + 0.55 * Math.abs(S(t * 4.7)));
  const boca = fala ? `<path d="M-13 20 Q0 ${n1(17)} 13 20 Q${n1(11)} ${n1(26 + 20 * ab * (fala === 2 ? 1.5 : 1))} 0 ${n1(27 + 21 * ab * (fala === 2 ? 1.5 : 1))} Q-11 ${n1(26 + 20 * ab)} -13 20Z" fill="#7a2418"/>`
    : { feliz: `<path d="M-14 19 Q0 33 14 19" stroke="${TINTA}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`, riso: `<path d="M-18 16 Q0 21 18 16 Q14 40 0 40 Q-14 40 -18 16Z" fill="#7a2418"/><path d="M-13 19 Q0 23 13 19 L11 25 Q0 28 -11 25Z" fill="#fff"/>`, surpresa: `<ellipse cx="0" cy="27" rx="9" ry="12" fill="#7a2418"/>`, triste: `<path d="M-12 28 Q0 17 12 28" stroke="${TINTA}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`, serio: `<path d="M-11 24 H11" stroke="${TINTA}" stroke-width="4.5" stroke-linecap="round"/>`, bravo: `<path d="M-12 27 Q0 19 12 27" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/>` }[cara] ?? `<path d="M-10 22 Q0 29 10 22" stroke="${TINTA}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  const v = (o.balanca ?? 0) * (10 + S(t * 6) * 8);
  const cabeca = `${T.aureola ? `<circle cx="0" cy="-8" r="${n1(88 + S(t * 3) * 2)}" fill="url(#clarao)" opacity=".75"/>${T.longo && !T.barba && !T.veu ? `<path d="M-57 48 A80 80 0 1 1 57 48" fill="none" stroke="${OURO}" stroke-width="6" opacity=".9"/>` : `<circle cx="0" cy="-8" r="80" fill="none" stroke="${OURO}" stroke-width="6" opacity=".9"/>`}` : ""}
    ${T.longo ? (T.barba ? `<path d="M-60 -14 Q-72 44 ${n1(-52 - v)} 76 Q0 92 ${n1(50 - v)} 76 Q72 44 60 -14Z" fill="${cs}"/>` : T.veu !== undefined || T.coque !== undefined ? `<path d="M-58 -30 Q-84 34 ${n1(-66 - v)} 98 Q${n1(-46 - v)} 110 ${n1(-34 - v)} 88 Q-46 50 -30 30 L30 30 Q46 50 ${n1(34 - v)} 88 Q${n1(46 - v)} 110 ${n1(66 - v)} 98 Q84 34 58 -30Z" fill="${cs}"/>` : `<path d="M-58 -34 Q-74 0 ${n1(-67 - v * 0.4)} 26 Q${n1(-60 - v * 0.4)} 42 -46 36 L0 10 L46 36 Q${n1(60 - v * 0.4)} 42 ${n1(67 - v * 0.4)} 26 Q74 0 58 -34Z" fill="${cs}"/>`) : ""}
    ${T.trancas ? `<path d="M-52 10 q-26 26 -14 62 M52 10 q26 26 14 62" stroke="${cs}" stroke-width="19" fill="none" stroke-linecap="round"/><circle cx="-66" cy="74" r="9" fill="#f6c95c"/><circle cx="66" cy="74" r="9" fill="#f6c95c"/>` : ""}
    ${T.veu ? `<path d="M-64 84 Q-86 -72 0 -74 Q86 -72 64 84 Q0 104 -64 84Z" fill="${T.veu}"/>` : ""}
    ${T.coque ? `<circle cx="0" cy="-70" r="30" fill="${cs}"/>` : ""}
    ${T.veu ? "" : `<circle cx="${n1(-59 + fx * 0.3)}" cy="4" r="12" fill="${pele}"/><circle cx="${n1(59 + fx * 0.3)}" cy="4" r="12" fill="${pele}"/>`}
    <ellipse cx="0" cy="0" rx="59" ry="57" fill="${pele}"/><path d="M20 -53 Q58 -30 58 6 Q52 46 14 56 Q44 20 20 -53Z" fill="#000" opacity=".06"/>
    ${T.barba ? `<path d="M-57 2 Q-60 ${T.barba > 1 ? 104 : 66} ${n1(fx * 0.5)} ${T.barba > 1 ? 112 : 76} Q60 ${T.barba > 1 ? 104 : 66} 57 2 Q44 18 ${n1(24 + fx)} 11 Q${n1(fx)} 5 ${n1(-24 + fx)} 11 Q-44 18 -57 2Z" fill="${cs}"/>` : ""}
    <g transform="translate(${n1(fx)} ${n1(fy)})"><circle cx="-36" cy="15" r="11" fill="#f0706a" opacity=".33"/><circle cx="36" cy="15" r="11" fill="#f0706a" opacity=".33"/>${T.barba ? `<path d="M-19 13 Q0 5 19 13 Q20 38 0 40 Q-20 38 -19 13Z" fill="${pele}" opacity="${fala || cara === "riso" ? 0 : 0.0}"/>` : ""}${olho(-22)}${olho(22)}${sobr}<path d="M-4 9 q5 5 9 0" stroke="${TINTA}" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>${T.barba && !fala ? boca.replaceAll(TINTA, "#f2d2b4") : boca}${cara === "triste" && o.lagrima ? `<ellipse cx="-24" cy="${n1(14 + ((t * 46) % 34))}" rx="5" ry="8" fill="#8fd4f5"/>` : ""}</g>
    ${T.veu ? `<path d="M-62 26 Q-72 -66 0 -67 Q72 -66 62 26 Q56 -34 ${n1(fx * 0.5)} -40 Q-56 -34 -62 26Z" fill="${T.veu}"/><path d="M-44 -28 Q${n1(fx * 0.5)} -50 44 -28" stroke="${cs}" stroke-width="9" fill="none"/>` : T.calvo ? `<path d="M-60 -2 Q-64 -34 -42 -42 M60 -2 Q64 -34 42 -42" stroke="${cs}" stroke-width="17" fill="none" stroke-linecap="round"/>` : T.elmo ? "" : T.turbante ? `<path d="M-64 -8 Q-72 -78 0 -80 Q72 -78 64 -8 Q0 -44 -64 -8Z" fill="${T.turbante}"/><path d="M-60 -24 Q0 -58 60 -24" stroke="#8a5a33" stroke-width="9" fill="none"/>` : `<path d="M-61 2 Q-70 -68 0 -69 Q70 -68 61 2 Q56 -26 ${n1(34 + fx * 0.4)} -34 Q${n1(6 + fx * 0.5)} -20 ${n1(-18 + fx * 0.4)} -38 Q-52 -30 -61 2Z" fill="${cs}"/>${T.bagunca ? `<path d="M-34 -62 l-12 -20 l22 10 l6 -20 l14 18 l16 -16 l4 22 l20 -6 l-8 20Z" fill="${cs}"/>` : ""}`}
    ${T.elmo ? `<path d="M-64 6 Q-72 -74 0 -76 Q72 -74 64 6 L48 -4 Q0 -36 -48 -4Z" fill="#c2bcb4"/><path d="M-60 -14 Q0 -48 60 -14" stroke="#d9b060" stroke-width="9" fill="none"/><path d="M-30 -70 Q0 -138 56 -108 Q30 -86 26 -66Z" fill="#c23a34"/>` : ""}${T.faixas ? `<path d="M-61 -30 Q0 -64 61 -30 L60 -14 Q0 -48 -60 -14Z M-52 34 L-20 52" fill="#efe9da" stroke="#efe9da" stroke-width="8"/>` : ""}
    ${T.coroa ? `<path d="M-46 -48 L-50 -100 L-24 -74 L0 -108 L24 -74 L50 -100 L46 -48 Q0 -66 -46 -48Z" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>` : ""}`;
  const baixo = o.ajoelha ? 62 * ease(suave(o.ajoelha, t)) : 0;
  const bE = braco(-1, mao.e, T.manto === T.tunica ? T.tunica : T.manto, pele), bD = braco(1, mao.d, T.tunica, pele);
  const altoD = !mao.frente && mao.d[1] < -215;
  const asas = T.asas ? vezes(2, (i) => { const L = i ? 1 : -1, a = S(t * 7 + k) * 20; return `<path d="M${20 * L} -150 Q${110 * L} ${n1(-290 - a)} ${196 * L} ${n1(-230 - a)} Q${180 * L} -140 ${120 * L} -110 Q${70 * L} -80 ${20 * L} -110Z" fill="#fff" opacity=".95"/><path d="M${40 * L} -150 Q${110 * L} ${n1(-230 - a * 0.7)} ${166 * L} ${n1(-200 - a * 0.7)}" stroke="#e9d9a8" stroke-width="6" fill="none"/>`; }) : "";
  const cab = g(0, -218 + (and ? S(f * 2) * 2.5 : S(t * 2.6 + k)), T.crianca ? 1.12 : 1, cabeca, suave(o.inclina, t) + S(t * 1.9 + k) * 2 + olhar * 3);
  const colo = o.colo ? g(10, -112, 1.12, nenem(t, { manta: "#ffe3a3", ...o.colo }), -6) + `<circle cx="-14" cy="-84" r="15" fill="${pele}"/><circle cx="52" cy="-88" r="15" fill="${pele}"/>` : "";
  const e = o.dir ?? 1, esc = T.crianca ? 0.68 : 1;
  const sombra = o.voa ? "" : `<ellipse cx="0" cy="0" rx="78" ry="13" fill="#000" opacity=".18"/>`;
  return `<g transform="scale(${(e * esc).toFixed(3)} ${esc})">${sombra}<g transform="translate(0 ${n1(pulo + baixo)}) rotate(${lean.toFixed(2)}) scale(1 ${resp.toFixed(4)})">${asas}${o.ajoelha ? "" : pe(0) + pe(PI)}${mao.frente ? "" : bE}${corpo}${mao.frente ? bE + bD : altoD ? bD : ""}${colo}${cab}${mao.frente || altoD ? "" : bD}${o.mao ? g(mao.d[0], mao.d[1], 1, o.mao) : ""}</g></g>`;
}
const P = (tipo, x, y, s, t, o = {}) => g(x, y + (o.voa ? S(t * 2.2 + (o.k ?? 1)) * 12 : 0), s, boneco({ tipo, ...o }, t));

function nenem(t, o = {}) {
  const ac = o.acordado ? !(((t + 1) % 2.7) < 0.12) : false;
  return `${o.santo ? `<circle cx="-34" cy="-8" r="54" fill="url(#clarao)"/><circle cx="-34" cy="-8" r="38" fill="none" stroke="${OURO}" stroke-width="5"/>` : ""}<path d="M-34 -22 Q30 -36 62 4 Q56 34 -20 28Z" fill="${o.manta ?? "#fffaf0"}"/><path d="M-8 -24 Q22 0 -2 28 M20 -24 Q46 0 26 26" stroke="#000" stroke-opacity=".08" stroke-width="5" fill="none"/>${o.acordado ? `<path d="M-6 -6 Q${n1(-2 + S(t * 6) * 8)} -26 ${n1(4 + S(t * 6) * 14)} ${n1(-40 + C(t * 5) * 6)}" stroke="${o.pele ?? PELE[0]}" stroke-width="11" fill="none" stroke-linecap="round"/>` : ""}<circle cx="-34" cy="-4" r="28" fill="${o.pele ?? PELE[0]}"/><path d="M-52 -22 Q-36 -38 -18 -24" stroke="${o.cabelo ?? "#8a5a2b"}" stroke-width="8" fill="none" stroke-linecap="round"/>${ac ? `<circle cx="-43" cy="-3" r="4.6" fill="${TINTA}"/><circle cx="-25" cy="-3" r="4.6" fill="${TINTA}"/><circle cx="-41.500" cy="-5" r="1.500" fill="#fff"/><circle cx="-23.500" cy="-5" r="1.500" fill="#fff"/>` : `<path d="M-48 -3 q5 5 10 0 M-30 -3 q5 5 10 0" stroke="${TINTA}" stroke-width="3" fill="none" stroke-linecap="round"/>`}<path d="M-40 8 q6 7 12 0" stroke="${TINTA}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-50" cy="6" r="5" fill="#f0706a" opacity=".4"/><circle cx="-18" cy="6" r="5" fill="#f0706a" opacity=".4"/>`;
}

function belemDia(t) { return vezes(4, (i) => g(200 + i * 220, 1090 - (i % 2) * 14, 0.62, casa(180, 190 + (i % 2) * 60, ["#e8cfa6", "#f1dcb8", "#dfc297", "#eed6ae"][i]))) + g(820, 1180, 0.8, ovelha(t)) + g(240, 1190, 0.8, ovelha(t, 2)); }
function mercado(c, t) {
  const cs = ["#e0c08e", "#d4af7b", "#e8cda0", "#d9b888"], tl = ["#d9583c", "#3f8fb0", "#e0a63a", "#6a9a4f"];
  return cam(c, ceu("dia"), 0.08) + cam(c, vezes(8, (i) => g(-320 + i * 240, 1000, 1, casa(220, 330 + (i % 3) * 80, cs[i % 4]))), 0.6)
    + cam(c, `<path d="M-900 1060 H2100 V2400 H-900Z" fill="#e3c08a"/>` + vezes(6, (i) => { const x = -350 + i * 330; return g(x, 1110, 1, `<path d="M-120 0 V-290 M120 0 V-290" stroke="#7d5230" stroke-width="15"/><rect x="-130" y="-96" width="260" height="100" rx="10" fill="#a56d3f"/>${vezes(6, (j) => `<circle cx="${-95 + j * 38}" cy="${-106 - (j % 2) * 12}" r="22" fill="${["#e2583e", "#f0a93a", "#7fb04a"][(i + j) % 3]}"/>`)}<path d="M-156 -262 Q0 -${344 + S(t * 2 + i) * 6} 156 -262 V-230 H-156Z" fill="${tl[i % 4]}"/>${vezes(6, (j) => `<path d="M${-156 + j * 52} -232 a26 26 0 0 0 52 0Z" fill="${j % 2 ? "#fff3da" : tl[i % 4]}"/>`)}`); }) + P("idosa", -20, 1100, 1.5, t, { pose: "prega", fala: 1, k: 2, olhar: 0.5 }) + P("homem2", 960, 1100, 1.5, t, { pose: "oferece", fala: 1, k: 5, dir: -1, olhar: 0.5 }));
}
const multidao = (t, xs, y, s, tipos, o = (i) => ({})) => xs.map((x, i) => P(tipos[i % tipos.length], x, y + (i % 2) * 26, s, t, { k: i * 1.7 + 1, ...o(i) })).join("");
const boneChega = (tipo, de, x, y, s, t, dur, depois, o = {}) => t < dur ? P(tipo, lerp(de, x, sai(t / dur)), y, s, t, { ...o, anda: o.corre ? "corre" : "anda", pose: undefined, dir: x > de ? 1 : -1 }) : P(tipo, x, y, s, t - dur, { ...o, pose: depois });

// luz e atmosfera
const clarao = (x, y, r, o = 1) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(0, r))}" fill="url(#clarao)" opacity="${cl(o).toFixed(3)}" style="mix-blend-mode:screen"/>`;
const multiplica = (cor, o = 1) => ret(cor, o, 'style="mix-blend-mode:multiply"');
function raios(x, y, r, t, n = 16, o = 0.5) {
  let p = "";
  for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + t * 0.22, l = r * (0.72 + 0.28 * S(t * 2.3 + i * 2.1)), w = 0.035 + 0.03 * sem(i); p += `M${n1(x)} ${n1(y)} L${n1(x + C(a - w) * l)} ${n1(y + S(a - w) * l)} L${n1(x + C(a + w) * l)} ${n1(y + S(a + w) * l)}Z `; }
  return `<path d="${p}" fill="url(#raio)" opacity="${o}" style="mix-blend-mode:screen"/>`;
}
const luzViva = (x, y, r, t) => { const q = r * (1 + 0.05 * S(t * 5)); return clarao(x, y, q * 4.4, 0.75) + raios(x, y, q * 4, t, 18, 0.6) + clarao(x, y, q * 1.9, 1) + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(q * 0.62)}" fill="#fffdf2"/>` + vezes(8, (i) => { const a = t * (0.7 + sem(i) * 0.8) + i, l = q * (1.5 + sem(i + 4)); return `<circle cx="${n1(x + C(a) * l)}" cy="${n1(y + S(a) * l)}" r="${n1(q * 0.045 + 1.5)}" fill="#fff6d0"/>`; }); };
const feixe = (x, y, x2, y2, l1, l2, o = 0.5) => `<path d="M${x - l1} ${y} L${x + l1} ${y} L${x2 + l2} ${y2} L${x2 - l2} ${y2}Z" fill="url(#feixe)" opacity="${cl(o).toFixed(3)}" style="mix-blend-mode:screen"/>`;
const estrelas = (t, n = 90, y1 = 1100, k = 0) => vezes(n, (i) => { const o = 0.3 + 0.7 * Math.abs(S(t * (0.7 + sem(i + k) * 1.8) + i)); return `<circle cx="${n1(-400 + sem(i + k) * 1880)}" cy="${n1(-500 + sem(i + 91 + k) * (y1 + 500))}" r="${n1(1.5 + sem(i + 7) * 3.6)}" fill="#fff5d6" opacity="${o.toFixed(2)}"/>`; });
const estrelinha = (x, y, s, r, o = 1) => `<path transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r)}) scale(${Math.max(0, s).toFixed(3)})" d="M0 -24 Q3 -3 24 0 Q3 3 0 24 Q-3 3 -24 0 Q-3 -3 0 -24Z" fill="#fff1b8" opacity="${cl(o).toFixed(2)}"/>`;
const faiscas = (x, y, t, ini, n = 18, r = 260, k = 0) => { const u = (t - ini) / 0.9; return u <= 0 || u >= 1 ? "" : vezes(n, (i) => { const a = (i / n) * 2 * PI + sem(i + k), l = r * sai(u) * (0.5 + sem(i + 3 + k) * 0.7); return estrelinha(x + C(a) * l, y + S(a) * l + 90 * u * u, (1 - u) * (0.6 + sem(i) * 0.8), t * 200 + i * 40); }); };
const coracao = (x, y, s, t) => g(x, y, s * (1 + 0.07 * S(t * 7)), `<circle r="70" fill="url(#clarao)"/><path d="M0 32 C-62 -10 -40 -58 0 -28 C40 -58 62 -10 0 32Z" fill="#ff7272"/><path d="M-26 -22 q8 -12 18 -6" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`);
const poeira = (t, n = 26, cor = "#fff1c0") => vezes(n, (i) => `<circle cx="${n1((sem(i) * 1400 - 160 + t * (12 + sem(i + 2) * 30)) % 1400 - 100)}" cy="${n1(200 + sem(i + 30) * 1000 + S(t * 1.1 + i) * 26)}" r="${n1(2 + sem(i + 9) * 4)}" fill="${cor}" opacity="${(0.15 + 0.4 * Math.abs(S(t * 1.6 + i))).toFixed(2)}"/>`);
const chama = (t, s = 1) => g(0, 0, s, `<circle cy="-26" r="110" fill="url(#clarao)" opacity="${(0.75 + 0.12 * S(t * 17)).toFixed(2)}"/><path d="M-13 0 Q-20 -26 ${n1(S(t * 13) * 5)} ${n1(-58 - S(t * 19) * 6)} Q20 -26 13 0 Q0 9 -13 0Z" fill="#ffb03a"/><path d="M-6 0 Q-9 -16 ${n1(S(t * 13) * 2)} -32 Q9 -16 6 0Z" fill="#fff3c0"/>`);
const lamparina = (t, acesa = 1) => `<path d="M-30 4 Q-34 26 0 28 Q34 26 40 0 L26 4Z" fill="#a8643a"/><path d="M-30 4 Q0 -8 40 0 Q10 12 -30 4Z" fill="#7d4526"/>${acesa > 0 ? g(36, -2, acesa, chama(t)) : ""}`;

// natureza e bichos
const nuvem = (x, y, s, o = 0.95, cor = "#fff") => g(x, y, s, `<g fill="${cor}" opacity="${o}"><circle r="52"/><circle cx="62" cy="-26" r="66"/><circle cx="134" cy="-8" r="56"/><circle cx="184" cy="12" r="38"/><rect x="0" y="-4" width="186" height="56" rx="28"/></g>`);
const monte = (y, a, f, cor, o = 1) => { let d = `M-900 2400 L-900 ${y}`; for (let x = -900; x <= 1980; x += 60) d += ` L${x} ${n1(y - a * S(x / 330 + f) - a * 0.4 * S(x / 140 + f * 2))}`; return `<path d="${d} L1980 2400Z" fill="${cor}" opacity="${o}"/>`; };
const arvore = (t, k = 0, cor = "#4f9a55", cor2 = "#3d7f46") => `<path d="M-14 6 Q-6 -80 -22 -150 L22 -150 Q8 -80 16 6Z" fill="#7d5230"/>${g(0, -150, 1, `<circle cy="-50" r="84" fill="${cor2}"/><circle cx="-56" cy="-14" r="56" fill="${cor}"/><circle cx="54" cy="-20" r="60" fill="${cor}"/><circle cx="6" cy="-78" r="56" fill="${cor}"/><circle cx="-24" cy="-92" r="22" fill="#fff" opacity=".13"/>`, S(t * 1.6 + k) * 2.6)}`;
const palmeira = (t, k = 0) => `<path d="M0 6 Q-22 -140 14 -300" stroke="#8d6038" stroke-width="26" fill="none" stroke-linecap="round"/>${g(14, -300, 1, [-168, -140, -100, -60, -24, 8].map((a) => `<path transform="rotate(${a})" d="M0 0 Q80 -34 170 30 Q84 10 0 0Z" fill="#4b9152"/>`).join("") + `<circle r="13" cy="12" cx="8" fill="#8a4f22"/><circle r="13" cy="16" cx="-12" fill="#8a4f22"/>`, S(t * 1.5 + k) * 4)}`;
const flor = (t, k, cor, s = 1) => g(0, 0, s, `<path d="M0 0 Q${n1(4 + S(t * 2 + k) * 6)} -34 ${n1(S(t * 2 + k) * 10)} -66" stroke="#3d7f46" stroke-width="7" fill="none"/><path d="M0 -22 q26 -20 34 -4 q-14 14 -34 4Z" fill="#4f9a55"/>${g(S(t * 2 + k) * 10, -70, 1, vezes(6, (i) => `<ellipse cx="0" cy="-20" rx="12" ry="19" fill="${cor}" transform="rotate(${i * 60})"/>`) + `<circle r="12" fill="${OURO}"/>`, S(t * 2 + k) * 9)}`);
const borboleta = (t, cor = "#ff9b54") => { const a = 0.35 + 0.65 * Math.abs(S(t * 13)); return `<g transform="scale(${a.toFixed(2)} 1)"><path d="M0 0 Q-46 -58 -58 -14 Q-52 12 0 2 Q-44 16 -36 40 Q-14 44 0 6 M0 0 Q46 -58 58 -14 Q52 12 0 2 Q44 16 36 40 Q14 44 0 6" fill="${cor}"/><circle cx="-38" cy="-18" r="8" fill="#fff" opacity=".75"/><circle cx="38" cy="-18" r="8" fill="#fff" opacity=".75"/></g><rect x="-3.500" y="-18" width="7" height="42" rx="3.500" fill="${TINTA}"/>`; };
const ave = (t, cor = "#fff", k = 0) => { const a = S(t * 12 + k) * 34; return `<path d="M-8 -6 Q-44 ${n1(-46 - a)} -86 ${n1(-26 - a)} Q-52 -8 -8 8Z M8 -6 Q34 ${n1(-52 - a)} 70 ${n1(-36 - a)} Q50 -8 8 8Z" fill="${cor}"/><path d="M-52 8 Q-8 -18 34 -10 Q44 4 20 12 Q-14 20 -52 8Z" fill="${cor}"/><circle cx="38" cy="-9" r="14" fill="${cor}"/><path d="M50 -10 l15 5 l-15 5Z" fill="#e59a2e"/><circle cx="42" cy="-12" r="2.600" fill="${TINTA}"/>`; };
const bando = (x, y, t, n = 5, cor = "#33415c") => vezes(n, (i) => g(x - Math.abs(i - n / 2) * 60, y + (i - n / 2) * 46 + S(t * 3 + i) * 8, 0.5, ave(t, cor, i)));
const ovelha = (t, k = 0) => `<g transform="translate(0 ${n1(-Math.abs(S(t * 3 + k)) * 5)})"><path d="M-34 -14 V8 M34 -14 V8 M-14 -10 V8 M16 -10 V8" stroke="#3a2a22" stroke-width="10" stroke-linecap="round"/>${[[-38, -44, 30], [-8, -62, 34], [28, -58, 32], [48, -38, 26], [6, -34, 38], [-26, -26, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdf8ec"/>`).join("")}${g(66, -54, 1, `<ellipse rx="25" ry="20" fill="#3a2a22"/><ellipse cx="-18" cy="-14" rx="8" ry="15" fill="#3a2a22" transform="rotate(-50 -18 -14)"/><circle cx="7" cy="-5" r="5.500" fill="#fff"/><circle cx="8.500" cy="-4" r="3" fill="#000"/><circle cx="-14" cy="-22" r="13" fill="#fdf8ec"/>`, S(t * 2 + k) * 6)}</g>`;
const jumento = (t, anda = 0) => { const f = t * 8; return `${[[-62, 0], [-40, PI], [44, PI], [64, 0]].map(([x, a]) => `<path d="M${x} -74 Q${n1(x + (anda ? S(f + a) * 10 : 0))} -40 ${n1(x + (anda ? S(f + a) * 24 : 0))} ${n1(-(anda ? Math.max(0, C(f + a)) * 12 : 0))}" stroke="#8d8894" stroke-width="19" fill="none" stroke-linecap="round"/>`).join("")}<path d="M-84 -112 q-30 ${n1(30 + S(t * 4) * 12)} -18 66" stroke="#7a7580" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cy="-108" rx="92" ry="48" fill="#a29dab"/><path d="M58 -126 Q96 -150 104 -196 L132 -176 Q124 -120 84 -92Z" fill="#a29dab"/>${g(122, -196, 1, `<path d="M-18 -20 Q-34 -74 -18 -92 Q0 -70 -2 -24Z M8 -22 Q6 -76 24 -88 Q34 -60 22 -18Z" fill="#a29dab"/><ellipse cx="10" rx="38" ry="30" fill="#a29dab"/><ellipse cx="38" cy="12" rx="25" ry="20" fill="#dcd6de"/><circle cx="10" cy="-6" r="6.500" fill="${TINTA}"/><circle cx="12" cy="-8" r="2.200" fill="#fff"/><path d="M34 20 q8 5 14 -1" stroke="${TINTA}" stroke-width="3" fill="none"/>`, S(t * 2) * 4)}`; };
const vaca = (t) => `<ellipse cy="-62" rx="118" ry="60" fill="#c79a6d"/><ellipse cx="34" cy="-76" rx="40" ry="26" fill="#f3e4d0"/>${g(-104, -96, 1, `<path d="M-36 -34 q-26 -12 -20 -40 M36 -34 q26 -12 20 -40" stroke="#f3ead8" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse rx="52" ry="46" fill="#c79a6d"/><ellipse cy="24" rx="36" ry="24" fill="#f0d3b8"/><circle cx="-12" cy="24" r="4.500" fill="#8a5a40"/><circle cx="12" cy="24" r="4.500" fill="#8a5a40"/><circle cx="-20" cy="-6" r="6.500" fill="${TINTA}"/><circle cx="20" cy="-6" r="6.500" fill="${TINTA}"/><circle cx="-18" cy="-8" r="2" fill="#fff"/><circle cx="22" cy="-8" r="2" fill="#fff"/>`, S(t * 1.6) * 4)}`;
const elefante = (t) => `<path d="M-70 0 V-70 M-26 0 V-60 M40 0 V-60 M82 0 V-70" stroke="#8796a8" stroke-width="36" stroke-linecap="round"/><ellipse cy="-124" rx="124" ry="82" fill="#9fafc2"/>${g(116, -160, 1, `<path d="M34 10 Q84 40 70 ${n1(96 + S(t * 3) * 10)} Q${n1(70 + S(t * 3) * 24)} 120 ${n1(98 + S(t * 3) * 26)} ${n1(96 - S(t * 3) * 34)}" stroke="#9fafc2" stroke-width="32" fill="none" stroke-linecap="round"/><circle r="66" fill="#9fafc2"/><path d="M-20 -48 Q-98 ${n1(-64 + S(t * 4) * 16)} -86 14 Q-58 56 -14 34Z" fill="#8796a8"/><circle cx="24" cy="-10" r="8" fill="${TINTA}"/><circle cx="26" cy="-13" r="2.800" fill="#fff"/>`, S(t * 2) * 3)}`;
const girafa = (t) => `<path d="M-46 0 L-40 -120 M-16 0 V-110 M26 0 V-110 M52 0 L46 -120" stroke="#e2a94a" stroke-width="18" stroke-linecap="round"/><ellipse cy="-146" rx="72" ry="44" fill="#efbc5e"/>${g(46, -160, 1, `<path d="M-14 0 Q4 -120 26 -210 L58 -204 Q40 -110 26 10Z" fill="#efbc5e"/><g fill="#b5742e"><circle cx="12" cy="-50" r="11"/><circle cx="26" cy="-92" r="9"/><circle cx="36" cy="-138" r="9"/></g>${g(48, -218, 1, `<path d="M-12 -20 V-46 M10 -22 V-48" stroke="#b5742e" stroke-width="7" stroke-linecap="round"/><ellipse cx="14" rx="40" ry="24" fill="#efbc5e"/><circle cx="6" cy="-7" r="6" fill="${TINTA}"/><path d="M36 9 q9 3 13 -4" stroke="${TINTA}" stroke-width="3" fill="none"/>`, S(t * 2.4) * 5)}`, S(t * 1.5) * 4)}<g fill="#b5742e"><circle cx="-34" cy="-150" r="13"/><circle cx="0" cy="-130" r="12"/><circle cx="16" cy="-164" r="10"/></g>`;
const leao = (t) => `<path d="M-92 -66 Q-140 ${n1(-110 + S(t * 4) * 20)} -128 -146" stroke="#d99a3e" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="-128" cy="-150" r="15" fill="#8a4a1e"/><path d="M-60 0 V-50 M-26 0 V-46 M30 0 V-46 M58 0 V-50" stroke="#d99a3e" stroke-width="24" stroke-linecap="round"/><ellipse cy="-78" rx="92" ry="46" fill="#e8ae52"/>${g(78, -118, 1, vezes(12, (i) => `<circle cx="${n1(C(i * PI / 6) * 48)}" cy="${n1(S(i * PI / 6) * 48)}" r="24" fill="#a85a22"/>`) + `<circle r="46" fill="#e8ae52"/><circle cx="-15" cy="-8" r="6.500" fill="${TINTA}"/><circle cx="17" cy="-8" r="6.500" fill="${TINTA}"/><path d="M-8 9 h16 l-8 9Z" fill="${TINTA}"/><path d="M0 18 q-10 12 -18 2 M0 18 q10 12 18 2" stroke="${TINTA}" stroke-width="4" fill="none"/>`, S(t * 2) * 4)}`;
const baleia = () => `<path d="M-190 10 Q-120 -96 60 -86 Q190 -70 200 0 Q150 66 20 64 Q-110 60 -190 10Z" fill="#3f7fb8"/><path d="M196 8 Q150 66 20 64 Q-60 62 -120 40 Q60 48 196 8Z" fill="#dcecf5"/><path d="M-170 14 Q-240 -40 -270 -30 Q-250 10 -262 56 Q-214 52 -170 14Z" fill="#3f7fb8"/><path d="M20 40 Q10 100 -40 116 Q-46 70 -20 40Z" fill="#336b9e"/><circle cx="134" cy="-14" r="9" fill="#12263a"/><circle cx="137" cy="-17" r="3" fill="#fff"/><path d="M160 22 q18 0 28 -14" stroke="#12263a" stroke-width="5" fill="none" stroke-linecap="round"/>`;

// cenários (mundo de -600 a 1700; chão perto de y = 1130)
const CEU = { noite: ["#070d24", "#1a2a5c", "#38508f"], madrugada: ["#14204a", "#6a5a9a", "#f2a27a"], dia: ["#4fb3e8", "#a4dcf5", "#fdf0cf"], tarde: ["#e8774e", "#f7ad68", "#fde3b0"], ouro: ["#f0a63e", "#fbd277", "#fff3c9"], breu: ["#020409", "#070b1a", "#101a36"], tempestade: ["#1b2333", "#39455c", "#6d7488"] };
const ceu = (n) => `<rect x="-1500" y="-900" width="4080" height="3600" fill="url(#ceu-${n})"/>`;
const casa = (w, h, cor, o = {}) => { const lz = o.luz ?? 0; return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h + 10}" rx="8" fill="${cor}"/><rect x="${w * 0.22}" y="${-h}" width="${w * 0.28}" height="${h + 10}" fill="#000" opacity=".09"/><rect x="${-w / 2 - 10}" y="${-h - 16}" width="${w + 20}" height="26" rx="8" fill="#a57b52"/><path d="M-32 6 V-74 Q0 -112 32 -74 V6Z" fill="${lz > 0.5 ? "#ffd27a" : "#5c3b22"}"/>${[-w * 0.3, w * 0.3].map((x) => `<rect x="${x - 20}" y="${-h + 34}" width="40" height="46" rx="18" fill="${lz > 0.5 ? "#ffd27a" : "#2a2f4a"}"/>`).join("")}${lz > 0 ? `<circle cy="-60" r="${n1(130 * lz)}" fill="url(#clarao)" opacity=".7"/>` : ""}`; };
function deserto(c, t, n = "madrugada", cs = ["#b98a8f", "#d99a70", "#eab677"]) { return cam(c, ceu(n), 0.1) + cam(c, monte(980, 60, 0.4, cs[0]), 0.35) + cam(c, monte(1060, 46, 2, cs[1]), 0.65) + cam(c, monte(1140, 26, 4.2, cs[2])); }
function jordao(c, t, n = "dia") {
  return cam(c, ceu(n), 0.08) + cam(c, nuvem(100 + t * 12, 330, 0.9) + nuvem(760 + t * 8, 230, 0.7), 0.2) + cam(c, monte(900, 50, 1, "#a9cfa0") , 0.35) + cam(c, monte(980, 34, 3, "#7fb878") + g(80, 985, 0.9, palmeira(t)) + g(1010, 975, 1, arvore(t, 2)) + g(-160, 990, 1, arvore(t, 4)), 0.65)
    + cam(c, `<rect x="-900" y="990" width="2900" height="190" fill="#3f9fd0"/>${vezes(22, (i) => `<path d="M${n1(((sem(i) * 2400 + t * (30 + sem(i + 3) * 40)) % 2400) - 700)} ${n1(1005 + sem(i + 8) * 150)} q34 -9 68 0" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>`)}<path d="M-900 1150 Q-300 1108 240 1140 T1200 1130 T2000 1150 V2400 H-900Z" fill="#8fbf6b"/><path d="M-900 1150 Q-300 1108 240 1140 T1200 1130 T2000 1150" stroke="#d9c58a" stroke-width="14" fill="none"/>${vezes(9, (i) => g(-300 + i * 190, 1142, 0.8, `<path d="M0 0 Q${n1(-6 + S(t * 2 + i) * 6)} -40 ${n1(-10 + S(t * 2 + i) * 14)} -84 M10 0 Q14 -34 ${n1(18 + S(t * 2 + i) * 12)} -66" stroke="#5a9448" stroke-width="7" fill="none" stroke-linecap="round"/>`))}`);
}
const pedra = (w = 1) => `<path d="M${-150 * w} 14 Q${-160 * w} -70 ${-90 * w} -96 Q0 -124 ${90 * w} -98 Q${166 * w} -70 ${150 * w} 14Z" fill="#9a8f86"/><path d="M${-90 * w} -96 Q0 -124 ${90 * w} -98 Q${40 * w} -78 ${-90 * w} -96Z" fill="#b8ada3"/><path d="M${30 * w} -60 l${20 * w} 30 l${-14 * w} 30" stroke="#7f756d" stroke-width="6" fill="none"/>`;
function colinas(c, t, n = "dia") { return cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(700 + t * 9, 200, 0.8), 0.2) + cam(c, monte(960, 60, 0.8, "#a7d58c"), 0.4) + cam(c, monte(1040, 44, 2.6, "#84c072") + g(-40, 1040, 1, arvore(t, 1)) + g(1080, 1030, 1.15, arvore(t, 3)), 0.7) + cam(c, monte(1140, 20, 4, "#68ab5b") + vezes(12, (i) => g(-320 + i * 150 + sem(i) * 60, 1170 + sem(i + 5) * 70, 0.7, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#ffb06a"][i % 4])))); }
function belem(c, t, luz = [1, 1, 1, 1, 1]) {
  const cs = ["#8b7f9c", "#7c7192", "#93879f", "#82779a", "#8b7f9c"];
  return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 80, 900), 0.12) + cam(c, monte(950, 40, 1, "#26345f"), 0.35) + cam(c, vezes(7, (i) => g(-300 + i * 250, 1010, 0.72, casa(170, 180 + (i % 3) * 50, "#4c4a78", { luz: i % 2 ? 0.6 : 0 }))), 0.6) + cam(c, `<path d="M-900 1090 Q300 1050 2000 1090 V2400 H-900Z" fill="#43406b"/>` + vezes(5, (i) => g(-160 + i * 340, 1100, 1.25, casa(210, 230 + (i % 2) * 50, cs[i], { luz: luz[i] }))));
}
function estabulo(c, t) {
  return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 70, 1000), 0.12) + cam(c, monte(1060, 30, 1, "#22315a"), 0.4) + cam(c, `<path d="M-900 1120 Q500 1090 2000 1120 V2400 H-900Z" fill="#3a3a5c"/><path d="M60 1130 V640 L540 400 L1020 640 V1130Z" fill="#4a2f22"/><path d="M60 1130 V640 L540 400 L1020 640 V1130Z" fill="url(#dentro)"/>${vezes(7, (i) => `<path d="M${130 + i * 137} 1130 V${n1(620 - (3 - Math.abs(3 - i)) * 56)}" stroke="#2f1d15" stroke-width="7" opacity=".6"/>`)}<path d="M100 1140 V630 M980 1140 V630" stroke="#8a5a34" stroke-width="42"/><path d="M0 690 L540 384 L1080 690" stroke="#b07a45" stroke-width="58" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 672 L540 366 L1080 672" stroke="#e0b86a" stroke-width="20" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 1130 Q540 1090 1040 1130 L1060 1190 H20Z" fill="#d9ae5a"/>${vezes(24, (i) => `<path d="M${60 + i * 42} ${n1(1130 + sem(i) * 40)} l${n1(20 - sem(i + 2) * 40)} -20" stroke="#f3d38a" stroke-width="5" stroke-linecap="round"/>`)}`);
}
const cocho = (t, o = {}) => `<path d="M-110 84 L-70 -6 M110 84 L70 -6 M-70 84 L-104 0 M70 84 L104 0" stroke="#6b4426" stroke-width="16" stroke-linecap="round"/>${g(6, -34, 1.35, nenem(t, { santo: 1, acordado: 1, ...o }))}<path d="M-124 -14 Q-60 -40 0 -18 Q60 -40 124 -14 L100 40 H-100Z" fill="#9a6538"/><path d="M-116 -14 Q-92 -40 -70 -14 Q-46 -38 -20 -14 Q4 -34 30 -14 Q56 -38 80 -14 Q100 -34 118 -12" stroke="#f3d38a" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-108 12 H108" stroke="#7d4f2a" stroke-width="6"/>`;
const LARGURA = (ch) => (/[mwMW]/.test(ch) ? 1.5 : /[A-ZÀ-Ú]/.test(ch) ? 1.18 : /[iíljIÍ1!.,']/.test(ch) ? 0.62 : /[ftrs ]/.test(ch) ? 0.78 : 1);
const letreiro = (txt, x, y, tam, t, ini, cor = "#fff", passo = 0.045, larg = 0.58) => { const l = [...txt], cs = l.map((ch) => tam * larg * (txt === txt.toUpperCase() ? (/[I1Í]/.test(ch) ? 0.7 : /[MW]/.test(ch) ? 1.25 : 1) : LARGURA(ch))), total = cs.reduce((q, v) => q + v, 0); let px = x - total / 2; return l.map((ch, i) => { const cx = px + cs[i] / 2; px += cs[i]; const s = pop(t, ini + i * passo, 0.4); return s <= 0 ? "" : g(cx, y, s, `<text text-anchor="middle" y="${n1(tam * 0.34)}" font-family="Literata" font-weight="700" font-size="${tam}" fill="${cor}" stroke="#2a1608" stroke-width="${n1(tam * 0.09)}" stroke-linejoin="round" paint-order="stroke">${ch}</text>`, (1 - Math.min(1, s)) * -20); }).join(""); };

// abertura com o título por cima da cena, e fecho com a marca
const abertura = (l1, l2, cena, sub = "O Evangelho do dia em desenho") => (t, d) => cena(t, d) + `<rect width="1080" height="760" fill="url(#topo)"/>` + letreiro(l1, 540, 330, Math.min(118, 1500 / l1.length), t, 0.12) + letreiro(l2, 540, 460, Math.min(118, 1500 / l2.length), t, 0.4, OURO) + op((t - 0.9) / 0.4, `<text x="540" y="566" text-anchor="middle" font-family="Inter" font-weight="700" font-size="40" letter-spacing="2" fill="#fff" stroke="#2a1608" stroke-width="7" paint-order="stroke">${sub}</text>`);
const fecho = (cena, l1 = "O Evangelho de cada dia no app.", l2 = "Link no perfil") => ({ t: "Palavra da Salvação.", limpo: 1, claro: 1.45, sobra: 2.1, tr: "funde", som: [[0.2, "coro"]], d: (t, d) => cena(t, d) + op(ease((t - 1.45) / 0.55), `<rect width="1080" height="1920" fill="#FBF0DD"/><image href="SIMBOLO" x="430" y="470" width="220" height="220"/><text x="540" y="800" text-anchor="middle" font-family="Literata" font-weight="600" font-size="84" fill="#341E0D">Minha Igrejinha</text><text x="540" y="910" text-anchor="middle" font-family="Inter" font-weight="500" font-size="46" fill="#5a4330">${l1}</text><text x="540" y="1040" text-anchor="middle" font-family="Inter" font-weight="700" font-size="46" fill="#A9792A">${l2}</text>`) });
const balao = (x, y, s, c, pensa = 1) => g(x, y, s, `<path d="M-150 -90 Q-150 -170 -60 -170 H70 Q160 -170 160 -90 V10 Q160 90 70 90 H-60 Q-150 90 -150 10Z" fill="#fff"/>${pensa ? `<circle cx="-110" cy="126" r="24" fill="#fff"/><circle cx="-146" cy="172" r="14" fill="#fff"/>` : `<path d="M-90 70 L-130 160 L-20 84Z" fill="#fff"/>`}${c}`);
const chuva = (t, n = 70, o = 0.55) => vezes(n, (i) => { const y = (sem(i + 7) * 2000 + t * (1700 + sem(i) * 500)) % 2000 - 60, x = (sem(i) * 1400 + t * 260) % 1400 - 160; return `<path d="M${n1(x)} ${n1(y)} l-12 62" stroke="#d3e6f7" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`; });
const rajada = (t, n = 9) => vezes(n, (i) => { const x = 1300 - ((t * (900 + sem(i) * 700) + sem(i + 2) * 1900) % 1900); return `<path d="M${n1(x)} ${n1(300 + sem(i + 5) * 800)} q${n1(-90)} ${n1(S(t * 6 + i) * 34)} -240 0" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".45"/>`; });
function palacio(c, t) { return ret("#4b2a5c") + cam(c, `<rect x="-600" y="-400" width="2300" height="1550" fill="#6a3f80"/>${vezes(6, (i) => g(-300 + i * 330, 1140, 1, `<rect x="-46" y="-1100" width="92" height="1100" fill="#8a5fa0"/><rect x="10" y="-1100" width="36" height="1100" fill="#000" opacity=".12"/><rect x="-64" y="-34" width="128" height="40" fill="#a57abf"/>`))}${[-140, 860].map((x) => `<path d="M${x} -100 H${x + 340} Q${x + 200} ${n1(460 + S(t * 1.6) * 8)} ${x} 640Z" fill="#b8323f"/>`).join("")}`, 0.7) + cam(c, `<rect x="-600" y="1120" width="2300" height="1300" fill="#8f6aa8"/><path d="M380 1120 H700 L980 2300 H100Z" fill="#c23a44"/><path d="M400 1120 H416 L160 2300 H124Z M664 1120 H680 L956 2300 H920Z" fill="${OURO}"/>`); }
const trono = `<path d="M-130 0 V-330 Q0 -460 130 -330 V0Z" fill="${OURO}"/><path d="M-96 0 V-306 Q0 -400 96 -306 V0Z" fill="#a8323f"/><circle cy="-402" r="26" fill="#d9525c"/><rect x="-170" y="-130" width="44" height="130" rx="14" fill="#d9a03a"/><rect x="126" y="-130" width="44" height="130" rx="14" fill="#d9a03a"/>`;
function sinagoga(c, t) { return ret("#a98a63") + cam(c, `<rect x="-600" y="-400" width="2300" height="1550" fill="#dcc096"/>${vezes(5, (i) => g(-240 + i * 390, 1140, 1, `<path d="M-120 0 V-560 Q0 -740 120 -560 V0Z" fill="#c4a274"/><path d="M-70 -260 V-500 Q0 -600 70 -500 V-260Z" fill="#a9d8f0"/>`))}`, 0.7) + cam(c, `<rect x="-600" y="1120" width="2300" height="1300" fill="#b98f5e"/>${vezes(9, (i) => `<path d="M${-500 + i * 260} 1120 L${-900 + i * 360} 2300" stroke="#a37a4a" stroke-width="7"/>`)}`); }
const templo = (c, t) => cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-40 + t * 14, 250, 0.9) + nuvem(760 + t * 9, 170, 0.8), 0.2) + cam(c, `<rect x="-160" y="430" width="1400" height="660" fill="#f0e2c0"/><path d="M-200 440 L540 220 L1280 440Z" fill="#fbf1d8"/><path d="M-60 426 L540 256 L1140 426Z" fill="#e8d3a0"/><rect x="-210" y="430" width="1500" height="44" fill="#d9bd84"/><path d="M400 1090 V680 Q540 560 680 680 V1090Z" fill="#8a5a2e"/><path d="M400 1090 V680 Q540 560 680 680 V1090" fill="none" stroke="${OURO}" stroke-width="20"/>${[-90, 90, 250, 830, 990, 1170].map((x) => `<rect x="${x - 38}" y="474" width="76" height="616" fill="#fff8e6"/><rect x="${x + 10}" y="474" width="28" height="616" fill="#000" opacity=".07"/><rect x="${x - 54}" y="474" width="108" height="30" fill="${OURO}"/>`).join("")}`, 0.75) + cam(c, vezes(3, (i) => `<rect x="${-700 - i * 60}" y="${1080 + i * 30}" width="${2480 + i * 120}" height="34" fill="${["#efe0bd", "#e2cfa4", "#d6bf90"][i]}"/>`) + `<path d="M-900 1168 H2100 V2400 H-900Z" fill="#cdb27e"/>`);
// cenários e objetos que voltam em muitos Evangelhos
function mar(c, t, o = {}) {
  const f = o.tempestade ? 3.2 : 1, n = o.ceu ?? (o.tempestade ? "tempestade" : "dia"), cs = o.tempestade ? ["#3d5570", "#34495f", "#2b3d50", "#223142"] : n === "noite" ? ["#2c5a94", "#244c80", "#1d3f6d", "#17335a"] : n === "ouro" || n === "tarde" ? ["#e0a05a", "#b9835f", "#8f6b68", "#6a5670"] : ["#4aa9d8", "#3a97c8", "#2d84b5", "#2370a0"];
  const onda = (r) => { let p = ""; for (let x = -900; x <= 1980; x += 45) p += ` L${x} ${n1(1010 + r * 85 + S(x / 95 + t * (2.2 + r * 0.4) * (o.tempestade ? 1.5 : 1) + r * 2) * 11 * f)}`; return `<path d="M-900 ${1010 + r * 85}${p} V2400 H-900Z" fill="${cs[r]}"/>`; };
  const boia = S(t * (o.tempestade ? 3.1 : 1.6));
  return cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 70, 900), 0.15) : cam(c, nuvem(-40 + t * 14, 300, 1, 0.9, o.tempestade ? "#4a5368" : "#fff") + nuvem(720 + t * 9, 210, 0.9, 0.9, o.tempestade ? "#566078" : "#fff"), 0.2)) + cam(c, monte(985, 40, 1, n === "noite" ? "#1d2c55" : o.tempestade ? "#3c4658" : "#93bf97"), 0.45) + cam(c, onda(0) + onda(1) + (o.atras ?? "") + (o.barco ? g((o.x ?? 540), 1130 + boia * 12 * f, o.barco === true ? 1.5 : o.barco, barco(t, o.gente ?? "", o), boia * 2.4 * f) : "") + (o.frente ?? "") + onda(2) + onda(3));
}
// gente: personagens em coordenadas do barco (convés em y = -30, de x = -230 a 230), escala perto de 1
const barco = (t, gente = "", o = {}) => `<path d="M-8 -30 V-520" stroke="#6b4426" stroke-width="18"/>${o.semVela ? "" : `<path d="M8 -500 Q${n1(190 + S(t * 3) * 16)} -330 8 -150Z" fill="#f6eeda"/><path d="M8 -400 Q${n1(150 + S(t * 3) * 14)} -330 8 -262Z" fill="#e2b45a"/>`}${gente}<path d="M-310 -70 Q-270 60 -190 70 H190 Q270 60 320 -84 Q240 -34 0 -30 Q-240 -34 -310 -70Z" fill="#9a6538"/><path d="M-310 -70 Q-240 -34 0 -30 Q240 -34 320 -84 L316 -58 Q240 -8 0 -4 Q-240 -8 -302 -46Z" fill="#7d4f2a"/><path d="M-270 26 Q0 44 272 18" stroke="#7d4f2a" stroke-width="7" fill="none"/>`;
function praia(c, t, n = "dia") { return cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 14, 280, 1) + nuvem(740 + t * 9, 190, 0.8), 0.2) + cam(c, monte(950, 34, 2, n === "dia" ? "#8fc0a4" : "#c98f6a"), 0.45) + cam(c, `<rect x="-900" y="950" width="2900" height="210" fill="${n === "dia" ? "#3f9fd0" : "#c98a62"}"/>${vezes(20, (i) => `<path d="M${n1(((sem(i) * 2400 + t * 60) % 2400) - 700)} ${n1(970 + sem(i + 8) * 130)} q34 -9 68 0" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>`)}<path d="M-900 ${n1(1110 + S(t * 1.8) * 8)} Q-200 1070 340 1112 T1300 1096 T2100 1110 V2400 H-900Z" fill="#fff" opacity=".8"/><path d="M-900 1128 Q-200 1088 340 1130 T1300 1114 T2100 1128 V2400 H-900Z" fill="#efd6a0"/>${vezes(9, (i) => `<path d="M${-300 + i * 190} ${1190 + sem(i) * 90} q16 -12 32 0" stroke="#d3b377" stroke-width="6" fill="none" stroke-linecap="round"/>`)}`); }
function casaDentro(c, t, o = {}) { const noite = o.noite; return ret(noite ? "#4a3a52" : "#d9ab74") + cam(c, `<rect x="-600" y="-400" width="2300" height="1550" fill="${noite ? "#6b5470" : "#e6bd86"}"/>${vezes(24, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${120 + Math.floor(i / 6) * 260}" width="250" height="96" rx="16" fill="#000" opacity=".045"/>`)}<path d="M-600 90 H1700" stroke="#8a5a34" stroke-width="44"/>${vezes(9, (i) => `<rect x="${-420 + i * 240}" y="60" width="44" height="74" fill="#6b4426"/>`)}<path d="M690 700 V500 Q800 390 910 500 V700Z" fill="${noite ? "#16204d" : "#a9def5"}"/>${noite ? `<circle cx="830" cy="540" r="26" fill="#fff6d8"/>` : ""}<path d="M690 700 V500 Q800 390 910 500 V700Z" fill="none" stroke="#8a5a34" stroke-width="20"/><rect x="60" y="560" width="260" height="20" rx="8" fill="#8a5a34"/><path d="M90 560 q-22 -60 22 -76 h26 q44 16 22 76Z" fill="#c9663f"/><path d="M220 560 v-54 h54 v54Z" fill="#6f9fc4"/>`, 0.75) + cam(c, `<rect x="-600" y="1130" width="2300" height="1300" fill="${noite ? "#54404c" : "#b5834f"}"/><path d="M160 1190 H920 L1060 1420 H20Z" fill="#c2543f" opacity=".75"/><path d="M190 1210 H890 L1000 1396 H80Z" fill="none" stroke="#f0c060" stroke-width="9" opacity=".8"/>`) + (noite ? cam(c, clarao(230, 520, 520, 0.7) + g(230, 520, 1.2, chama(t))) : ""); }
const mesa = (l = 360, c = "") => `<path d="M${-l * 0.82} 0 L${-l * 0.86} 150 M${l * 0.82} 0 L${l * 0.86} 150" stroke="#6b4426" stroke-width="26" stroke-linecap="round"/><rect x="${-l}" y="-24" width="${l * 2}" height="42" rx="14" fill="#a56d3f"/>${c}`;
const pao = (s = 1) => g(0, 0, s, `<ellipse rx="44" ry="26" fill="#d99a4e"/><path d="M-20 -10 l10 16 M0 -14 l10 18 M20 -12 l8 14" stroke="#a86a2a" stroke-width="6" stroke-linecap="round"/>`);
const peixe = (s = 1, cor = "#7fa8c9") => g(0, 0, s, `<path d="M-52 0 Q0 -34 48 0 Q0 32 -52 0Z M-44 0 L-82 -24 V24Z" fill="${cor}"/><circle cx="26" cy="-4" r="5.500" fill="${TINTA}"/><path d="M4 -12 q10 12 0 24" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none"/>`);
const cesto = (c = "", s = 1) => g(0, 0, s, `${c}<path d="M-92 -20 H92 L70 70 H-70Z" fill="#c08a4a"/><path d="M-88 4 H88 M-82 28 H82 M-76 50 H76" stroke="#8a5a2e" stroke-width="7"/><rect x="-102" y="-34" width="204" height="24" rx="12" fill="#a56d3f"/>`);
const rolo = (t, s = 1, abre = 1, linhas = 6) => g(0, 0, s, `<rect x="${n1(-190 * abre)}" y="-130" width="${n1(380 * abre)}" height="260" fill="#f8ecc9"/>${abre > 0.7 ? vezes(linhas, (i) => `<path d="M-150 ${-96 + i * 36} H${n1(-150 + cl(t * 420 - i * 150, 0, 300 - (i % 3) * 40))}" stroke="#7d5a38" stroke-width="9" stroke-linecap="round"/>`) : ""}${[-1, 1].map((l) => `<rect x="${n1(l * 190 * abre - 18)}" y="-156" width="36" height="312" rx="16" fill="#c9a062"/><circle cx="${n1(l * 190 * abre)}" cy="-162" r="16" fill="#8a5a2e"/><circle cx="${n1(l * 190 * abre)}" cy="162" r="16" fill="#8a5a2e"/>`).join("")}`);
// crucifixo de igreja, sem sangue: o pé da cruz em (0,0) (IGMR 308)
const cristoNaCruz = (s, t, o = {}) => {
  const m = o.mad ?? "#7d5230", p = o.pele ?? "#d9a981", cb = o.cabelo ?? "#5c3a1f", pn = o.pano ?? "#fdf6ea", q = 8;
  return g(0, 0, s, `<rect x="-19" y="-640" width="38" height="650" rx="5" fill="${m}"/><rect x="-206" y="-462" width="412" height="38" rx="5" fill="${m}"/>` + (o.semCorpo ? "" : `${o.halo === 0 ? "" : clarao(6, -462, 190, 0.75) + `<circle cx="6" cy="-462" r="62" fill="none" stroke="${OURO}" stroke-width="5" opacity=".95"/>`}<path d="M-30 -394 Q-88 -402 -160 -440 M30 -394 Q88 -402 160 -440" stroke="${p}" stroke-width="25" fill="none" stroke-linecap="round"/><circle cx="-164" cy="-442" r="14" fill="${p}"/><circle cx="164" cy="-442" r="14" fill="${p}"/><path d="M-26 -236 Q-26 -160 -13 -104 H15 Q26 -160 26 -236Z" fill="${p}"/><ellipse cx="2" cy="-98" rx="19" ry="13" fill="${p}"/><path d="M-42 -406 Q0 -420 42 -406 Q44 -336 30 -276 H-30 Q-44 -336 -42 -406Z" fill="${p}"/><path d="M-36 -296 Q0 -280 36 -296 L42 -216 Q4 -200 -38 -214Z" fill="${pn}"/><path d="M30 -292 q24 22 18 84 l-20 -8 q-6 -40 2 -76Z" fill="${pn}"/>` + g(0, -424, 1, `<path d="M-42 -42 Q-50 6 -34 26 Q0 38 34 26 Q50 6 42 -42Z" fill="${cb}"/><ellipse cy="-36" rx="38" ry="37" fill="${p}"/><path d="M-37 -34 Q-38 10 0 16 Q38 10 37 -34 Q24 -26 14 -28 Q0 -32 -14 -28 Q-24 -26 -37 -34Z" fill="${cb}"/>${o.vulto ? "" : `<path d="M-22 -40 q8 7 15 0 M7 -40 q8 7 15 0" stroke="${TINTA}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-7 -17 q7 4 14 0" stroke="#e8c4a4" stroke-width="3.500" fill="none" stroke-linecap="round"/>`}<path d="M-40 -34 Q-46 -78 0 -78 Q46 -78 40 -34 Q34 -56 0 -58 Q-34 -56 -40 -34Z" fill="${cb}"/>`, q)));
};
const cama = (c = "") => `<rect x="-330" y="-20" width="660" height="60" rx="18" fill="#8a5a34"/><rect x="-320" y="-62" width="640" height="56" rx="26" fill="#efe3c8"/>${c}<path d="M-300 40 V90 M300 40 V90" stroke="#6b4426" stroke-width="24" stroke-linecap="round"/>`;
const deitado = (tipo, t, o = {}) => g(96, -74, 1, `<g transform="rotate(-90)">${boneco({ tipo, pose: "parado", ...o, voa: 1 }, t)}</g>`) + `<path d="M-74 -150 Q40 -178 210 -120 Q262 -90 250 -28 H-84 Q-96 -90 -74 -150Z" fill="${o.manta ?? "#6f8fc0"}"/><path d="M-74 -150 Q-96 -90 -84 -28 H-54 Q-64 -92 -44 -156Z" fill="#fff" opacity=".45"/>`;
const palma = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 30 Q18 -110 70 -230" stroke="#3d7f46" stroke-width="10" fill="none" stroke-linecap="round"/>${vezes(11, (i) => { const u = i / 10, x = 6 + 64 * u * u + 10 * u, y = -30 - 190 * u, l = 92 * (1 - u * 0.55); return `<path d="M${n1(x)} ${n1(y)} q${n1(l * 0.5)} ${n1(-l * 0.55)} ${n1(l)} ${n1(-l * 0.35)} q${n1(-l * 0.4)} ${n1(l * 0.3)} ${n1(-l)} ${n1(l * 0.35)}Z M${n1(x)} ${n1(y)} q${n1(-l * 0.35)} ${n1(-l * 0.65)} ${n1(-l * 0.8)} ${n1(-l * 0.7)} q${n1(l * 0.2)} ${n1(l * 0.6)} ${n1(l * 0.8)} ${n1(l * 0.7)}Z" fill="${i % 2 ? "#5fae5a" : "#4f9a55"}"/>`; })}`, r);
const cartela = (x, y, s, r, c, cor = "#f6e4b8") => g(x, y, s, `<rect x="-260" y="-260" width="520" height="520" rx="22" fill="#6b4426"/><rect x="-226" y="-226" width="452" height="452" rx="10" fill="${cor}"/>${c}`, r);

const VISTA = window.FORMATO === "deitado" ? [-484, 168, 2048, 1152] : [0, 0, W, H];
const QUADRO = `x="${VISTA[0]}" y="${VISTA[1]}" width="${VISTA[2]}" height="${VISTA[3]}"`;
const DEFS = `<defs><clipPath id="tela-inteira"><rect ${QUADRO}/></clipPath>
<radialGradient id="clarao"><stop offset="0" stop-color="#fffbe6"/><stop offset=".22" stop-color="#ffdf85" stop-opacity=".85"/><stop offset=".55" stop-color="#ffa52e" stop-opacity=".34"/><stop offset="1" stop-color="#ff7a10" stop-opacity="0"/></radialGradient>
<radialGradient id="raio"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#ffc658" stop-opacity="0"/></radialGradient>
<radialGradient id="treva"><stop offset="0" stop-color="#03040b"/><stop offset=".6" stop-color="#05071a" stop-opacity=".8"/><stop offset="1" stop-color="#05071a" stop-opacity="0"/></radialGradient>
<radialGradient id="vinheta" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>
<radialGradient id="dentro" cx=".5" cy=".8" r=".6"><stop offset="0" stop-color="#ffc266" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<linearGradient id="topo" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#0a0818" stop-opacity=".62"/><stop offset="1" stop-color="#0a0818" stop-opacity="0"/></linearGradient>
<linearGradient id="feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c0" stop-opacity=".9"/><stop offset="1" stop-color="#ffd97a" stop-opacity=".12"/></linearGradient>
<linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a16" stop-opacity="0"/><stop offset=".35" stop-color="#070a16" stop-opacity=".5"/><stop offset="1" stop-color="#070a16" stop-opacity=".82"/></linearGradient>
<radialGradient id="terra" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#6cc6f2"/><stop offset="1" stop-color="#1d5fa8"/></radialGradient>
${Object.entries(CEU).map(([n, c]) => `<linearGradient id="ceu-${n}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1150"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`).join("")}
</defs>`;

const legendas = (palavras) => {
  const blocos = [];
  let b = [];
  for (const p of palavras) {
    const tam = b.reduce((s, q) => s + q[0].length + 1, 0);
    if (b.length && (tam + p[0].length > 58 || (tam > 30 && /[,;:.!?]["”’]*$/.test(b[b.length - 1][0])))) { blocos.push(b); b = []; }
    b.push(p);
  }
  if (b.length) blocos.push(b);
  if (blocos.length > 1 && blocos[blocos.length - 1].length < 3) { const u = blocos.pop(); blocos[blocos.length - 1].push(...u); }
  return blocos;
};

window.montar = (dados, planos) => {
  const svg = document.getElementById("tela"), leg = document.getElementById("legenda"), ref = document.getElementById("ref");
  const ps = dados.planos.map((p, i) => ({ ...p, ...planos[i], blocos: legendas(p.palavras) }));
  window.total = dados.total;
  let ultimo = "";
  window.quadro = (T) => {
    let i = ps.length - 1;
    while (i > 0 && T < ps[i].ini) i--;
    const p = ps[i], t = T - p.ini;
    let s = p.d(t, p.dur);
    const D = p.tr === "luz" ? 0.4 : 0.3;
    if (i > 0 && p.tr && t < D) {
      const u = t / D, a = ps[i - 1];
      if (p.tr === "luz") s += ret("#fff6d6", 1 - ease(u));
      else {
        const ant = a.d(a.dur + t, a.dur);
        if (p.tr === "funde") s = ant + op(ease(u), s);
        if (p.tr === "desliza") s = g(-VISTA[2] * ease(u), 0, 1, ant) + `<g transform="translate(${n1(VISTA[2] * (1 - ease(u)))} 0)" clip-path="url(#tela-inteira)">${s}</g>`;
        if (p.tr === "sobe") s = g(0, VISTA[3] * ease(u), 1, ant) + `<g transform="translate(0 ${n1(-VISTA[3] * (1 - ease(u)))})" clip-path="url(#tela-inteira)">${s}</g>`;
      }
    }
    if (VISTA[0]) {
      s = s.replaceAll('<rect width="1080" height="1920"', `<rect ${QUADRO}`).replaceAll('<rect width="1080" height="760"', `<rect x="${VISTA[0]}" y="${VISTA[1]}" width="${VISTA[2]}" height="600"`);
      if (p.larga) s = cam(p.larga, s);
    }
    svg.innerHTML = DEFS + s + (p.claro && t > p.claro ? "" : `<rect ${QUADRO} fill="url(#vinheta)"/>`) + (p.limpo ? "" : (VISTA[0] ? `<rect x="${VISTA[0]}" y="1040" width="${VISTA[2]}" height="280" fill="url(#base)"/>` : `<rect y="1130" width="${W}" height="790" fill="url(#base)"/>`));
    let html = "";
    if (!p.limpo) {
      let b = p.blocos[0];
      for (const x of p.blocos) if (T >= x[0][1] - 0.08) b = x;
      let atual = -1;
      b.forEach((w, j) => { if (T >= w[1] - 0.04) atual = j; });
      html = b.map((w, j) => `<span class="${j === atual ? "a" : j < atual ? "f" : ""}">${w[0]}</span>`).join(" ");
    }
    if (html !== ultimo) { leg.innerHTML = html; ultimo = html; }
    ref.textContent = p.limpo ? "" : p.ref ?? "";
  };
};
