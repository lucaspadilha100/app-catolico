// inclui: pecas.js
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const LILAS = "#b9a0d8";
const nave = (c, t, o = 0.32) => igreja(c, t) + multiplica(LILAS, o);
const zoom = (t, d, a, b, x = 540, y = 820, x2 = x, y2 = y) => [lerp(x, x2, ease(t / d)), lerp(y, y2, ease(t / d)), lerp(a, b, ease(t / d))];

POSES.colo = (t) => ({ d: [34, -92 + S(t * 2) * 2], e: [-34, -92 + S(t * 2) * 2], frente: 1 });
POSES.atado = (t) => ({ d: [14, -84 + S(t * 2) * 2], e: [-12, -80 + S(t * 2) * 2], frente: 1 });
POSES.absolve = (t) => ({ d: [138, -232 + S(t * 2) * 2], e: [-20, -100], frente: 0 });
POSES.leva = (t) => ({ d: [104, -178 + S(t * 3) * 2], e: [52, -140 + S(t * 3) * 2], frente: 1 });
POSES.batePeito = (t) => { const q = Math.max(0, S(t * 5.2)); return { d: [-4 + 50 * q, -124 - 10 * q], e: [18, -104 + S(t * 2) * 2], frente: 1 }; };
POSES.dedo = (t) => ({ d: [104 + S(t * 9) * 20, -214], e: [-62, -78] });
POSES.silencio = () => ({ d: [34, -146], e: [-62, -78], frente: 1 });
POSES.conta = (t) => ({ d: [92, -150 + S(t * 4) * 10], e: [-14, -112 + S(t * 3) * 3], frente: 1 });
POSES.chagas = () => ({ d: [138, -196], e: [-138, -196] });
POSES.segura = (t) => ({ d: [70, -128 + S(t * 2) * 2], e: [30, -112 + S(t * 2) * 2], frente: 1 });

// padre na Confissão: alva branca e estola roxa
const ALVA = { tunica: "#ffffff", manto: "#ffffff", faixa: "#e4ddd0", estola: ROXO, pele: 0, cabelo: "#6b5a4a" };
const confessor = (x, y, s, t, o = {}) => P("padre", x, y, s, t, { k: 3, ...o, roupa: { ...ALVA, ...(o.roupa ?? {}) } });

const joelho = (x, y, s, dir, cor, pele, desenho) => g(x, y, s, `<ellipse cx="${-30 * dir}" cy="4" rx="128" ry="15" fill="#000" opacity=".2"/><g transform="scale(${dir} 1)"><ellipse cx="-140" cy="-8" rx="22" ry="12" fill="${pele}"/><path d="M-40 -70 Q-128 -46 -138 -4 Q-70 12 60 5 Q74 -20 58 -52Z" fill="${cor}"/><path d="M-96 -34 Q-60 -26 -50 2" stroke="#000" stroke-opacity=".1" stroke-width="6" fill="none"/></g><clipPath id="noChao"><rect x="-500" y="-600" width="1000" height="605"/></clipPath><g clip-path="url(#noChao)">${desenho}</g>`);
const ajoelhado = (tipo, x, y, s, t, o = {}) => { const T = { ...TIPOS[tipo], ...(o.roupa ?? {}) }, m = T.crianca ? 0.68 : 1; return joelho(x, y, s * m, o.dir ?? 1, T.tunica, PELE[T.pele], P(tipo, 0, 0, 1 / m, t, { pose: "ora", cara: "reza", ...o, ajoelha: 1 })); };
// sentado de frente num banco; y é o chão
const sentado = (tipo, x, y, s, t, o = {}) => {
  const T = { ...TIPOS[tipo], ...(o.roupa ?? {}) }, e = o.dir ?? 1;
  return g(x, y, s, `<ellipse cy="4" rx="96" ry="13" fill="#000" opacity=".2"/>${o.semEncosto ? "" : `<rect x="-82" y="-212" width="164" height="170" rx="18" fill="#7d4f2a"/><rect x="-64" y="-196" width="128" height="150" rx="12" fill="#9a6538"/>`}<path d="M-74 -46 V2 M74 -46 V2" stroke="#4a2c20" stroke-width="16" stroke-linecap="round"/><rect x="-98" y="-62" width="196" height="22" rx="8" fill="#7d4f2a"/>${[-24, 24].map((q) => `<ellipse cx="${q + 4 * e}" cy="-6" rx="25" ry="13" fill="#4b2f1a"/>`).join("")}`)
    + P(tipo, x, y - 126 * s, s, t, { pose: "colo", ...o, ajoelha: 1, voa: 0, semSombra: 1 }).replace(/<ellipse cx="0" cy="0" rx="78" ry="13" fill="#000" opacity="\.18"\/>/, "")
    + g(x, y, [s * e, s], `<path d="M-60 -112 Q-86 -84 -78 -42 Q-40 -24 0 -30 Q40 -24 78 -42 Q86 -84 60 -112 Q0 -92 -60 -112Z" fill="${T.tunica}"/>${T.manto !== T.tunica ? `<path d="M-60 -112 Q-86 -84 -78 -42 Q-52 -30 -22 -30 Q-14 -70 -20 -102 Q-40 -104 -60 -112Z" fill="${T.manto}"/>` : ""}${T.estola ? `<path d="M-20 -106 L-24 -40 M20 -106 L24 -40" stroke="${T.estola}" stroke-width="17"/>` : ""}<path d="M-2 -88 Q-6 -56 0 -30" stroke="#000" stroke-opacity=".13" stroke-width="7" fill="none" stroke-linecap="round"/>`);
};
// confessionário com a grade fixa entre os dois lados; base em y = 0
const grade = (x, y, w, h) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="8" fill="#f3dfb4"/>${vezes(Math.round(w / 22), (i) => `<path d="M${x - w / 2 + 11 + i * 22} ${y - h / 2} v${h}" stroke="#6b4426" stroke-width="7"/>`)}${vezes(Math.round(h / 24), (i) => `<path d="M${x - w / 2} ${y - h / 2 + 12 + i * 24} h${w}" stroke="#6b4426" stroke-width="7"/>`)}<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="8" fill="none" stroke="#54351e" stroke-width="12"/>`;
const confessionario = (x, y, s, t, padre, fiel) => g(x, y, s, `<ellipse cy="6" rx="500" ry="24" fill="#000" opacity=".18"/><path d="M-470 -860 L0 -1010 L470 -860Z" fill="#7d4f2a"/><path d="M0 -930 v-76 M-26 -982 H26" stroke="${OURO}" stroke-width="15" stroke-linecap="round"/><rect x="-450" y="-870" width="900" height="872" fill="#8a5a34"/><path d="M-410 -20 V-700 Q-235 -850 -60 -700 V-20Z" fill="#4a2f22"/><path d="M60 -20 V-700 Q235 -850 410 -700 V-20Z" fill="#5a3a28"/>${clarao(-235, -470, 300, 0.55)}${clarao(235, -470, 300, 0.45)}`
  + padre + fiel + `<rect x="-56" y="-870" width="112" height="872" fill="#8a5a34"/>${grade(0, -430, 78, 220)}<rect x="-424" y="-190" width="370" height="192" rx="6" fill="#9a6538"/><rect x="-396" y="-164" width="314" height="140" rx="6" fill="none" stroke="#7d4f2a" stroke-width="10"/><path d="M-239 -132 v80 M-263 -106 h48" stroke="${OURO}" stroke-width="10" stroke-linecap="round"/>`);
const aoPadre = (tipo, x, y, s, t, op = {}, of = {}) => confessionario(x, y, s, t, confessor(-238, -10, 2, t, { olhar: 0.7, cima: -0.2, pose: "colo", ...op }), g(0, 0, 1, `<rect x="100" y="-64" width="300" height="60" rx="10" fill="#7a3f96"/>`) + ajoelhado(tipo, 262, -60, TIPOS[tipo].crianca ? 2.7 : 2.1, t, { dir: -1, olhar: 0.7, cima: 0.1, ...of }));
// padre sentado ao lado, conversa de frente
const conversa = (tipo, t, op = {}, of = {}) => sentado("padre", 300, 1240, 2.4, t, { k: 3, olhar: 0.7, ...op, roupa: ALVA }) + sentado(tipo, 790, 1240, TIPOS[tipo].crianca ? 2.9 : 2.4, t, { dir: -1, olhar: 0.7, k: 5, ...of });
const cruzNoMeio = (t, x = 545, y = 600, s = 0.7) => g(x, y, s, cristoNaCruz(1, t));

const numero = (n, x, y, s = 1) => g(x, y, s, `<circle r="78" fill="${ROXO}"/><circle r="78" fill="none" stroke="${OURO}" stroke-width="10"/>` + txt(0, 4, 104, n, "#fff"));
const pombaDeLuz = (x, y, s, t) => { const a = S(t * 6) * 20; return clarao(x, y, 260 * s, 0.95) + raios(x, y, 300 * s, t, 20, 0.5) + g(x, y, s, `<path d="M-16 -4 Q-60 ${n1(-60 - a)} -128 ${n1(-44 - a)} Q-84 -10 -20 20Z M16 -4 Q60 ${n1(-60 - a)} 128 ${n1(-44 - a)} Q84 -10 20 20Z" fill="#fff"/><path d="M0 -46 Q26 -34 22 10 Q14 50 30 84 H-30 Q-14 50 -22 10 Q-26 -34 0 -46Z" fill="#fff"/><circle cy="-48" r="21" fill="#fff"/><path d="M-6 -34 L0 -20 L6 -34Z" fill="#e8a23a"/><circle cx="-8" cy="-50" r="3.500" fill="${TINTA}"/><circle cx="8" cy="-50" r="3.500" fill="${TINTA}"/>`); };
// livro da Bíblia aberto
const biblia = (s = 1, r = 0) => g(0, 0, s, `<path d="M-130 -76 H130 V84 H-130Z" fill="#6b2f2a"/><path d="M0 -70 Q-60 -96 -120 -80 V66 Q-60 50 0 76 Q60 50 120 66 V-80 Q60 -96 0 -70Z" fill="#fffaf0"/><path d="M0 -70 V76" stroke="#c9b48a" stroke-width="5"/>${vezes(5, (i) => `<path d="M-104 ${-56 + i * 24} Q-60 ${-70 + i * 24} -18 ${-52 + i * 24} M104 ${-56 + i * 24} Q60 ${-70 + i * 24} 18 ${-52 + i * 24}" stroke="#a8906a" stroke-width="5" fill="none"/>`)}<path d="M62 -86 V10 l10 -12 l10 12 V-84Z" fill="${ROXO}"/>`, r);
const tabuas = (s = 1) => g(0, 0, s, `<path d="M-124 100 V-80 Q-124 -144 -62 -144 Q0 -144 0 -80 V100Z M8 100 V-80 Q8 -144 70 -144 Q132 -144 132 -80 V100Z" fill="#cfc6b8" stroke="#8d8374" stroke-width="8"/>${["I", "II", "III"].map((r, i) => txt(-62, -78 + i * 60, 40, r, "#5f574b")).join("")}${["IV", "V", "VI", "VII", "VIII", "IX", "X"].map((r, i) => txt(70, -100 + i * 28, 23, r, "#5f574b")).join("")}`);
const janelinha = (x, y, s = 1) => g(x, y, s, `<path d="M-90 110 V-40 Q0 -160 90 -40 V110Z" fill="#9fd0e8"/><path d="M0 -112 V110 M-90 20 H90" stroke="#c9a05a" stroke-width="12"/><path d="M-90 110 V-40 Q0 -160 90 -40 V110Z" fill="none" stroke="#8a5a34" stroke-width="16"/>`);
const cruzNaParede = (x, y, s = 1) => g(x, y, s, `<path d="M0 -90 V110 M-62 -26 H62" stroke="#8a5a34" stroke-width="26" stroke-linecap="round"/>`);

// Jesus com a cruz ao ombro, sem sangue
const ESPINHOS = `<path d="M-60 -18 Q0 -58 60 -18" stroke="#5a3d22" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-61 -27 Q0 -50 61 -25" stroke="#8a6238" stroke-width="6" fill="none" stroke-linecap="round"/>${vezes(9, (i) => { const x = -54 + i * 13.5, y = -20 - 21 * (1 - (x / 60) ** 2); return `<path d="M${n1(x)} ${n1(y)} l${i % 2 ? 7 : -7} ${i % 3 ? -13 : 9}" stroke="#5a3d22" stroke-width="4" stroke-linecap="round"/>`; })}`;
const madeiro = (r = 0, l = 640) => g(0, 0, 1, `<rect x="-19" y="${-l}" width="38" height="${l}" rx="6" fill="#9a6538"/><path d="M6 ${-l} H19 V0 H6Z" fill="#7d4f2a"/><rect x="-150" y="${-l + 116}" width="300" height="38" rx="6" fill="#a06b3d"/><path d="M-150 ${-l + 143} H150 V${-l + 154} H-150Z" fill="#7d4f2a"/>`, r);
const comACruz = (x, y, s, t, o = {}) => g(x - 372 * s, y - 26 * s - (o.anda === 0 ? 0 : Math.abs(S(t * 8.5 + 1)) * 5 * s), s, madeiro(71.5)) + P("jesus", x, y, s, t, { anda: "anda", pose: "leva", tomba: 3, olhar: 0.4, cara: "triste", ...o, roupa: { coroa: 1 } }).replace(/<path d="M-46 -48 L-50 -100[^>]*\/>/, ESPINHOS);
const chaga = `<ellipse rx="6" ry="7.500" fill="#b9584e"/>`;
const ressuscitado = (x, y, s, t, o = {}) => { const q = { pose: "chagas", cara: "feliz", k: 1, ...o, roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } }; return clarao(x, y - 150 * s, 340 * s, 1) + raios(x, y - 160 * s, 430 * s, t, 26, 0.6) + P("jesus", x, y, s, t, { ...q, mao: chaga }) + junto("jesus", x, y, s, t, q, g(-138, -196, 1, chaga)); };
const sepulcro = (x, y, s, u, t) => g(x, y, s, `<path d="M-440 20 Q-430 -330 -140 -410 Q170 -450 350 -270 Q470 -120 460 20Z" fill="#a8949a"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10Z" fill="${u > 0.1 ? "#fff3c0" : "#2b2438"}"/>`) + (u > 0 ? clarao(x - 20 * s, y - 130 * s, 560 * u * s, 1) : "") + g(x + (-20 + 300 * u) * s, y - 126 * s, s, `<circle r="146" fill="#c4b4b8"/><circle r="146" fill="none" stroke="#8d7f92" stroke-width="12"/><circle cx="-60" cy="-40" r="22" fill="#ae9ea6"/><circle cx="50" cy="60" r="30" fill="#ae9ea6"/>`, 200 * u);
const calvario = (x, y, s, cor = "#4a2f38") => { const k = (q) => `<path d="M-12 0 V-330 H12 V0Z M-86 -262 H86 V-238 H-86Z" fill="${cor}"/>`.replace("Z M", `Z M`) ; return g(x, y, s, `<path d="M-620 60 Q-260 -60 0 -80 Q260 -60 620 60Z" fill="${cor}"/>` + g(-150, -46, 0.62, k()) + g(150, -46, 0.62, k()) + g(0, -74, 0.95, k())); };
const mundo = (s, r) => g(0, 0, s, `<circle r="150" fill="url(#terra)"/><path d="M-112 -66 q34 -54 80 -34 q16 32 -16 50 q-40 16 -64 -16Z M24 -112 q54 -6 78 30 q-16 34 -54 24 q-34 -16 -24 -54Z M-40 40 q50 -20 70 24 q-10 50 -50 46 q-30 -30 -20 -70Z" fill="#6cbf5a"/>`, r);
const planos = [];
