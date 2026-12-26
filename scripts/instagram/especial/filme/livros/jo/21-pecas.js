// inclui: 20-pecas.js
// peças do capítulo 21: a margem ao amanhecer, a rede cheia, as brasas e o rebanho
const N21 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `Jo 21,${v}`, t, d, ...o });
POSES.cinge = (t) => ({ d: [30, -92 + S(t * 7) * 4], e: [-30, -92 - S(t * 7) * 4], frente: 1 });
POSES.puxa21 = (t) => ({ d: [104 + S(t * 6) * 14, -128], e: [70 + S(t * 6) * 14, -100], frente: 1 });
POSES.cajado21 = (t) => ({ d: [92, -150 + S(t * 2.4) * 3], e: [-60, -80] });
POSES.maosAbertas = (t) => ({ d: [150, -166 + S(t * 1.6) * 2], e: [-150, -166 + S(t * 1.6) * 2] });
POSES.colo21 = (t) => ({ d: [-34, -100 + S(t * 2) * 1.5], e: [40, -92 + S(t * 2) * 1.5], frente: 1 });
const CAJADO21 = `<path d="M0 158 V-128 Q0 -186 48 -176 Q84 -162 64 -122" stroke="#7d5230" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-3 150 V-120" stroke="#a87642" stroke-width="5" fill="none" stroke-linecap="round"/>`;
// ---- o rebanho do capítulo 10, com os mesmos rostos ----
const LAS = {
  mel: { la: "#fdf6e6", som: "#e8dcc2", rosto: "#f3cfa8", enfeite: "flor" },
  topete: { la: "#ffffff", som: "#dde4ec", rosto: "#4a3a34", enfeite: "topete" },
  carvao: { la: "#6a5852", som: "#51423e", rosto: "#332626" },
  canela: { la: "#d3a070", som: "#b5814f", rosto: "#7a4e30" },
  malha: { la: "#fdf8ec", som: "#e4dac8", rosto: "#5a4238", manchas: "#a87a55" },
  vovo: { la: "#ebe4d6", som: "#cfc6b4", rosto: "#a08c7c", enfeite: "sobra" },
  pingo: { la: "#fffdf4", som: "#ebe2cd", rosto: "#f7dcc0", cordeiro: 1 },
  pinga: { la: "#f1dcbf", som: "#d9bd97", rosto: "#8a6248", cordeiro: 1 },
};
const NLAS = Object.keys(LAS);
const ov = (n, x, y, s, t, o = {}) => {
  const L = LAS[n], k = o.k ?? NLAS.indexOf(n) * 1.7 + 0.6, e = o.dir ?? 1, corre = o.anda === "corre", f = t * (corre ? 17 : 9.5) + k, a = o.anda && !o.deita ? 1 : 0, q = L.cordeiro ? 0.7 : 1;
  const cara = noTempo(o.cara ?? "feliz", t), olhar = suave(o.olhar, t), baixa = suave(o.baixa, t), orelha = suave(o.orelha, t), fala = noTempo(o.fala ?? 0, t);
  const pulo = a ? -Math.abs(S(f)) * (corre ? 17 : 7) : 0, resp = 1 + 0.02 * S(t * 2.6 + k);
  const pata = ([px, p]) => { const dx = a ? S(f + p) * (corre ? 24 : 15) : 0, dy = a ? -Math.max(0, C(f + p)) * (corre ? 16 : 9) : 0; return `<path d="M${px} -34 L${n1(px + dx)} ${n1(-6 + dy)}" stroke="${L.rosto}" stroke-width="13" stroke-linecap="round"/>`; };
  const la = (l, cor) => l.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor}"/>`).join("");
  const pisc = ((t + sem(k) * 3) % (2.3 + sem(k + 4) * 1.5)) < 0.12, fecha = cara === "dorme" || cara === "reza" || pisc, sus = cara === "susto" ? 1 : 0;
  const ox = olhar * 6, hb = L.cordeiro ? 1.32 : 1.08;
  const olho = (cx) => fecha ? `<path d="M${cx - 8} -7 q8 ${cara === "reza" ? -8 : 7} 16 0" stroke="${TINTA}" stroke-width="4.500" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${cx}" cy="-8" rx="${10 + sus * 2}" ry="${11 + sus * 3}" fill="#fff"/><circle cx="${n1(cx + 1 + ox * 0.6)}" cy="${n1(-7 - suave(o.cima, t) * 4)}" r="${7 - sus * 1.5}" fill="${TINTA}"/><circle cx="${n1(cx + 3 + ox * 0.6)}" cy="${n1(-10 - suave(o.cima, t) * 4)}" r="2.400" fill="#fff"/>`;
  const ore = (l) => `<g transform="translate(${l * 30} -14) rotate(${n1(l * (34 - orelha * 62 + sus * -30 + S(t * 2.4 + k + l) * 5))})"><ellipse cx="${l * 19}" cy="2" rx="22" ry="10" fill="${L.rosto}"/><ellipse cx="${l * 19}" cy="3" rx="13" ry="5" fill="#f0a9a0" opacity=".6"/></g>`;
  const ab = fala ? Math.abs(S(t * 11 + k)) : 0;
  const boca = fala ? `<ellipse cx="${n1(8 + ox)}" cy="21" rx="8" ry="${n1(4 + 7 * ab)}" fill="#7a2418"/>` : { triste: `<path d="M${n1(1 + ox)} 24 q7 -7 14 0" stroke="${TINTA}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`, susto: `<ellipse cx="${n1(8 + ox)}" cy="22" rx="5" ry="6" fill="#7a2418"/>`, riso: `<path d="M${n1(-3 + ox)} 17 q11 4 22 0 q-2 14 -11 14 q-9 0 -11 -14Z" fill="#7a2418"/>` }[cara] ?? `<path d="M${n1(-1 + ox)} 18 q9 9 18 0" stroke="${TINTA}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  const enf = L.enfeite === "flor" ? g(-28, -40, 0.62, vezes(6, (i) => `<ellipse cx="0" cy="-17" rx="11" ry="17" fill="#ff8fa6" transform="rotate(${i * 60})"/>`) + `<circle r="11" fill="${OURO}"/>`, S(t * 2 + k) * 8)
    : L.enfeite === "topete" ? la([[-8, -48, 18], [12, -58, 20], [26, -42, 16]], L.la) + `<path d="M2 -72 q14 -18 26 -4" stroke="${L.la}" stroke-width="13" fill="none" stroke-linecap="round"/>`
    : L.enfeite === "sobra" ? `<path d="M-14 -22 q8 -12 18 -3 M12 -25 q12 -8 19 5" stroke="#fffaf0" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-6 30 q12 24 24 0" fill="#fffaf0"/>` : "";
  const cab = g(56, L.cordeiro ? -88 : -80, hb, `${ore(-1)}${ore(1)}<ellipse rx="33" ry="32" fill="${L.rosto}"/><ellipse cx="${n1(8 + ox)}" cy="14" rx="20" ry="16" fill="#fff" opacity=".28"/>${la([[-20, -28, 15], [-2, -35, 17], [17, -29, 14]], L.la)}<circle cx="-16" cy="9" r="7" fill="#f0706a" opacity=".35"/><circle cx="29" cy="8" r="6" fill="#f0706a" opacity=".35"/>${olho(-9 + ox * 0.6)}${olho(17 + ox * 0.6)}<path d="M${n1(3 + ox)} 9 h10 l-5 6Z" fill="${TINTA}"/>${boca}${cara === "triste" && o.lagrima ? `<ellipse cx="-10" cy="${n1(8 + ((t * 40) % 26))}" rx="4" ry="6" fill="#8fd4f5"/>` : ""}${enf}`, S(t * 1.9 + k) * 4 + baixa);
  const d = o.deita ? 26 : 0;
  return g(x, y, [e * s * q, s * q], `${o.semSombra ? "" : `<ellipse rx="76" ry="11" fill="#000" opacity=".16"/>`}<g transform="translate(0 ${n1(pulo + d)}) rotate(${n1(suave(o.tomba, t))}) scale(1 ${resp.toFixed(4)})">${o.deita ? "" : pata([-36, PI]) + pata([26, 0])}<circle cx="-72" cy="${n1(-66 + S(t * 7 + k) * 5)}" r="15" fill="${L.som}"/>${la([[-46, -46, 31], [-14, -36, 35], [24, -38, 33], [46, -52, 26]], L.som)}${o.deita ? "" : pata([-46, 0]) + pata([38, PI])}${la([[-46, -58, 31], [-20, -76, 34], [14, -78, 33], [40, -62, 30], [-4, -54, 38]], L.la)}${L.manchas ? `<ellipse cx="-30" cy="-72" rx="22" ry="17" fill="${L.manchas}"/><ellipse cx="14" cy="-56" rx="17" ry="13" fill="${L.manchas}"/>` : ""}<path d="M-50 -64 q10 -12 20 -2 M-22 -46 q10 -12 20 -2 M0 -82 q10 -12 20 -2" stroke="${L.som}" stroke-width="5" fill="none" stroke-linecap="round"/>${cab}</g>`);
};
// lista de ovelhas: [nome, x, y, s, opções], a de trás primeiro
const rebanho = (t, l, o = {}) => l.map((q, i) => [q[2], ov(q[0], q[1], q[2], q[3], t, { ...(typeof o === "function" ? o(i, q) : o), ...(q[4] ?? {}) })]).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join("");
const brasas18 = (t, s = 1) => g(0, 0, s, `<circle cy="-40" r="260" fill="url(#clarao)" opacity="${(0.55 + 0.08 * S(t * 9)).toFixed(2)}"/><ellipse cy="14" rx="150" ry="30" fill="#2b2440"/>${vezes(15, (i) => { const x = -118 + (i % 8) * 34 + (i > 7 ? 16 : 0), y = i > 7 ? 14 : -4; return `<ellipse cx="${x}" cy="${y}" rx="24" ry="15" fill="${["#ff8a2e", "#e2562a", "#ffb347"][i % 3]}" opacity="${(0.72 + 0.28 * S(t * 4 + i * 1.7)).toFixed(2)}"/><ellipse cx="${x - 4}" cy="${y - 4}" rx="10" ry="5" fill="#fff0b0" opacity="${(0.5 + 0.4 * S(t * 5 + i)).toFixed(2)}"/>`; })}${[-62, 0, 60].map((x, k) => `<path d="M${x - 16} -8 Q${x - 22} -34 ${n1(x + S(t * 9 + k) * 6)} ${n1(-62 - S(t * 12 + k) * 10)} Q${x + 22} -34 ${x + 16} -8Z" fill="#ff9a2e" opacity=".85"/>`).join("")}${vezes(8, (i) => `<ellipse cx="${-154 + i * 44}" cy="${30 + (i % 2) * 6}" rx="26" ry="13" fill="${i % 2 ? "#6a6a7a" : "#565868"}"/>`)}`);

// Pedro no trabalho: só a túnica curta de linho; depois, vestido
const LINHO = { tunica: "#e6d8b8", manto: "#e6d8b8", faixa: "#8a6a44" };
const pescador = (x, y, s, t, o = {}) => D("pedro", x, y, s, t, { ...o, roupa: LINHO });
const MOCO = { cabelo: "#5a3a22" };
const VELHINHO = { cabelo: "#f6f2ea", barba: 2 };
const QUATRO = ["tome", "joao", "tiago", "natanael"];
// a gente do barco: [nome, x no convés, opções]
const tripula = (t, l, f = () => ({})) => l.map(([n, x, o = {}], i) => { const e = { cara: "feliz", olhar: 0.7, ...f(n, i, x), ...o }; return n === "pescador" ? pescador(x, -6, 1.14, t, e) : D(n, x, -6, 1.1, t, e); }).join("");
const peixes21 = (t, w, h, n = 22) => vezes(n, (i) => g((sem(i) * 2 - 1) * w * 0.82 * S(PI * (0.14 + 0.72 * sem(i + 7))), 20 + sem(i + 7) * (h - 50), [(i % 2 ? -1 : 1) * 0.85, 0.85], peixe(1, ["#7fa8c9", "#f0b35a", "#8fc6b0", "#d98a86", "#b7c4e6"][i % 5]), S(t * 6 + i) * 14));
const redeCheia = (t, w, h, n) => `<path d="M0 -40 Q${-w * 1.1} ${h * 0.3} ${-w * 0.7} ${h * 0.92} Q0 ${h * 1.12} ${w * 0.7} ${h * 0.92} Q${w * 1.1} ${h * 0.3} 0 -40Z" fill="#2f7ba6" opacity=".55"/>` + peixes21(t, w, h, n) + malha(11, 9, (u, v) => { const q = S(PI * (0.04 + 0.7 * v)); return [(2 * u - 1) * w * (0.12 + q), v * h + 30 * (1 - Math.pow(2 * u - 1, 2)) * v + S(t * 5 + u * 6) * 5 * v]; }, "#f3e6c4", 5) + `<path d="M-14 -46 H14 V-20 H-14Z" fill="#c08a4a"/>`;
const chapinha = (x, y, t, n = 6, r = 80) => vezes(n, (i) => { const u = (t * 1.2 + i / n) % 1; return `<ellipse cx="${n1(x + (i - n / 2) * r * 0.5 + S(i * 3) * 14)}" cy="${n1(y - 60 * S(u * PI))}" rx="9" ry="13" fill="#dff3ff" opacity="${(1 - u * 0.6).toFixed(2)}"/>`; });
// a margem vista do barco: areia à direita, com as brasas ao longe
const margem21 = (t, x = 1010, o = {}) => `<path d="M${x - 330} 1190 Q${x - 160} 1040 ${x + 120} 1036 Q${x + 520} 1020 2300 1040 V1300 H${x - 330}Z" fill="#efd6a0"/><path d="M${x - 330} 1190 Q${x - 160} 1040 ${x + 120} 1036" stroke="#fff" stroke-opacity=".7" stroke-width="12" fill="none"/>` + (o.brasa ? fumo21(x + 190, 1030, t) + clarao(x + 190, 1030, 110, 0.9) + `<ellipse cx="${x + 190}" cy="1040" rx="34" ry="10" fill="#ff8a2e"/>` : "");
const fumo21 = (x, y, t, s = 1) => vezes(5, (i) => { const u = (t * 0.3 + i / 5) % 1; return `<ellipse cx="${n1(x + S(u * 6 + i) * 22 * s)}" cy="${n1(y - 260 * u * s)}" rx="${n1((10 + 26 * u) * s)}" ry="${n1((8 + 18 * u) * s)}" fill="#fff" opacity="${(0.4 * S(u * PI)).toFixed(2)}"/>`; });
const longe = (x, y, s, t, o = {}) => clarao(x, y - 130 * s, 520 * s, 1) + P("jesus", x, y, s, t, { pose: "maos", ...o, roupa: GLORIA }) + clarao(x, y - 200 * s, 190 * s, o.veu ?? 0.75);
// a praia da refeição, com as brasas entre Jesus e os discípulos
const praia21 = (c, t, o = {}) => praia(c, t, o.n ?? "ouro") + (o.barco === 0 ? "" : cam(c, g(o.bx ?? 1330, 1090, 0.95, barco(t, "", { semVela: 1 })), 0.8));
const fogo21 = (x, y, s, t, o = {}) => g(x, y, s, brasas18(t) + (o.vazio ? "" : `<path d="M-150 -22 H150" stroke="#6b4426" stroke-width="9" stroke-linecap="round"/>` + g(-46, -44, 1.15, peixe(1, "#d99a5a")) + (o.semPao ? "" : g(190, 6, 0.95, pao()) + g(232, -14, 0.8, pao())) + (o.dois ? g(60, -40, 1, peixe(1, "#c98a4e")) : ""))) + fumo21(x, y - 40 * s, t, s);
// as três respostas de amor: brasas acesas sobre o fogo
const tresBrasas = (x, y, s, t, n, novo = 0.4) => vezes(n, (i) => brasa(x + (i - (n - 1) / 2) * 150 * s, y + S(t * 2 + i) * 8, 0.85 * s, t + i, i === n - 1 ? sai((t - novo) / 0.6) : 1));
const prado21 = (c, t, n = "ouro") => colinas(c, t, n) + cam(c, trilha);
const sombraSerena = (c) => vulto(c, "#6a4a52");
const cupula = (x, y, s) => g(x, y, s, `<path d="M-330 0 V-120 H330 V0Z" fill="#e9cf9f"/><path d="M-130 -120 V-200 H130 V-120Z" fill="#f2dcb0"/><path d="M-120 -200 Q-120 -360 0 -372 Q120 -360 120 -200Z" fill="#c8b48c"/><path d="M-60 -200 Q-60 -340 0 -368 Q60 -340 60 -200 M0 -368 V-200" stroke="#a8946c" stroke-width="7" fill="none"/><path d="M-22 -370 V-410 H22 V-370Z" fill="#f2dcb0"/><path d="M-5 -410 V-470 H5 V-410Z M-20 -452 H20 V-442 H-20Z" fill="#8a5a34"/>${vezes(8, (i) => `<path d="M${-290 + i * 80} 0 V-90 H${-268 + i * 80} V0Z" fill="#cfb27e"/>`)}`);
POSES.rema21 = (t) => ({ d: [70 + S(t * 4) * 26, -126], e: [40 + S(t * 4) * 26, -100], frente: 1 });
const mar21 = (c, t) => cam(c, vezes(8, (i) => `<path d="M${n1(800 - 50 - i * 8 + S(t * 2 + i) * 16)} ${1040 + i * 26} h${100 + i * 16}" stroke="#fff3c0" stroke-opacity=".4" stroke-width="8" stroke-linecap="round"/>`));
const po21 = (x, y, t) => vezes(5, (i) => { const v = (t * 2.2 + i / 5) % 1; return `<circle cx="${n1(x - 30 - v * 150)}" cy="${n1(y - 14 - v * 44 - (i % 2) * 16)}" r="${n1(12 + v * 22)}" fill="#fff3d8" opacity="${(0.6 * (1 - v)).toFixed(2)}"/>`; });
const pertoJ21 = (t, d) => praia([420, 700, 1.4], t, "ouro") + clarao(540, 700, 900, 0.7) + jesus(540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { pose: [[0, "leva"], [0.8, "noPeito"]], cara: "riso", fala: [[0, 1], [d - 0.4, 0]], olhar: 0.4, luz: 0.8 });
const planos = [];
