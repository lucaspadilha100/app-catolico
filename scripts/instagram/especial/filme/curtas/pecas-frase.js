// inclui: pecas-junho-1.js
// peças da série "frase em desenho": gente de hoje, papa, plaquinha de quem fala e o santinho do fim

POSES.encolhe = (t) => ({ d: [-26, -118 + S(t * 5) * 2], e: [28, -104 + S(t * 5) * 2], frente: 1 });
POSES.selfie = (t) => ({ d: [96, -214 + S(t * 3) * 3], e: [-58, -84], frente: 0 });
POSES.noColo = (t) => ({ d: [22, -96 + S(t * 3) * 2], e: [-22, -96 + S(t * 3) * 2], frente: 1 });

// roupa de hoje no boneco de túnica: troca o corpo por blusa e calça, com as pernas no passo dele
const CORPO = /<path d="M-40 -160 Q-70 -90[\s\S]*?<path d="M-54 -84 Q0 -70 55 -84"[^>]*\/>/, PES = /<ellipse cx="[-\d.]+" cy="[-\d.]+" rx="24" ry="12" fill="#4b2f1a"\/>/g;
const deHoje = (tipo, x, y, s, t, o = {}) => {
  const { blusa = "#5d86b5", calca = "#3b4a6b", tenis = "#f4efe6", capuz, estampa = "", ...q } = o;
  const k = q.k ?? 1, vel = q.anda === "corre" ? 15 : 8.5, f = t * vel + k, passo = q.anda === "corre" ? 40 : 25;
  const perna = (a) => {
    const l = a ? 1 : -1;
    if (q.senta) return `<path d="M${17 * l} -66 L${30 * l} -40 L${29 * l} 22" stroke="${calca}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="${32 * l}" cy="40" rx="23" ry="13" fill="${tenis}"/>`;
    if (q.ajoelha) return a ? `<path d="M6 -72 L34 -78 L-84 -76" stroke="${calca}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="-112" cy="-74" rx="15" ry="20" fill="${tenis}"/>` : "";
    const px = q.anda ? S(f + a) * passo : 21 * l, sobe = q.anda ? Math.max(0, C(f + a)) * 17 : 0;
    return `<path d="M${17 * l} -66 Q${n1((17 * l + px) / 2 + (q.anda ? 9 : 0))} -40 ${n1(px)} ${n1(-20 - sobe)}" stroke="${calca}" stroke-width="33" stroke-linecap="round" fill="none"/><ellipse cx="${n1(px + 6)}" cy="${n1(-7 - sobe)}" rx="25" ry="12" fill="${tenis}"/><path d="M${n1(px - 17)} ${n1(-1 - sobe)} H${n1(px + 28)}" stroke="#000" stroke-opacity=".18" stroke-width="4"/>`;
  };
  const corpo = perna(0) + perna(PI) + `<path d="M-41 -160 Q-63 -108 -56 -56 Q0 -45 56 -56 Q63 -108 41 -160 Q0 -178 -41 -160Z" fill="${blusa}"/><path d="M16 -168 Q44 -110 34 -50 Q48 -52 56 -56 Q63 -108 41 -160Z" fill="#000" opacity=".1"/><path d="M-55 -66 Q0 -54 55 -66" stroke="#000" stroke-opacity=".13" stroke-width="5" fill="none"/>` + (capuz ? `<path d="M-46 -150 Q0 -118 46 -150 Q40 -178 0 -180 Q-40 -178 -46 -150Z" fill="${capuz}"/><path d="M-10 -134 V-108 M10 -134 V-112" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` : `<path d="M-20 -164 Q0 -148 20 -164" stroke="#fff" stroke-opacity=".7" stroke-width="7" fill="none"/>`) + estampa;
  const svg = boneco({ tipo, ...q, roupa: { ...(q.roupa ?? {}), tunica: blusa, manto: blusa } }, t).replace(PES, "").replace(CORPO, corpo);
  return g(x, y, s, q.senta || q.semSombra ? svg.replace(/<ellipse cx="0" cy="0" rx="78" ry="13"[^>]*\/>/, "") : svg);
};
const ANINHA = { roupa: { veu: undefined, coque: 0, longo: 1, cabelo: "#4a2a18", pele: 1 }, blusa: "#8f7fc0", calca: "#4a4a78", tenis: "#efe6d8", k: 2.2 };
const aninha = (x, y, s, t, o = {}) => deHoje("mulher", x, y, s, t, { ...ANINHA, ...o });
const DAVI = { roupa: { pele: 2, cabelo: "#1d120a", barba: 0 }, blusa: "#4f8f8a", calca: "#3b4460", k: 1.4 };
const davi = (x, y, s, t, o = {}) => deHoje("homem", x, y, s, t, { ...DAVI, ...o });
const BIA = { roupa: { veu: undefined, coque: 0, longo: 1, cabelo: "#2b1a10", pele: 3 }, blusa: "#e0a63e", calca: "#4a5f8a", capuz: "#c98a2a", k: 3.1 };
const bia = (x, y, s, t, o = {}) => deHoje("mulher", x, y, s, t, { ...BIA, ...o });

const POVO_HOJE = {
  aninha: ["mulher", ANINHA], davi: ["homem", DAVI], bia: ["mulher", BIA],
  vovo: ["idoso", { roupa: { barba: 0, pele: 0 }, blusa: "#7f9a6a", calca: "#6b5a4a", tenis: "#5a3f2c", k: 0.8 }],
  vovoh: ["idosa", { roupa: { veu: undefined, coque: 1, cabelo: "#ece8df", pele: 3 }, blusa: "#b5668a", calca: "#6a5a80", k: 5.2 }],
  mae: ["mulher2", { roupa: { pele: 4 }, blusa: "#d9763a", calca: "#4a5f8a", k: 2.9 }],
  pai: ["homem2", { roupa: { pele: 2, barba: 1 }, blusa: "#4f7fb5", calca: "#4a4038", k: 4.1 }],
  menino: ["menino", { blusa: "#e5744f", calca: "#3f5f8a", k: 1.9 }],
  menina: ["menina", { blusa: "#4fa89c", calca: "#6a5a9a", k: 3.7 }],
  neta: ["menina2", { blusa: "#d46a9a", calca: "#4a5f8a", k: 6.1 }],
};
const pessoa = (n, x, y, s, t, o = {}) => { const [tipo, base] = POVO_HOJE[n]; return deHoje(tipo, x, y, s, t, { ...base, ...o, roupa: { ...base.roupa, ...(o.roupa ?? {}) } }); };

// Carlo: cabelo escuro e cacheado, polo, jeans e mochila
const cachos = vezes(11, (i) => { const a = PI + (i / 10) * PI; return `<circle cx="${n1(C(a) * 56)}" cy="${n1(-14 + S(a) * 52)}" r="${i % 2 ? 19 : 16}" fill="#2e1c10"/>`; }) + [[-32, -46], [-8, -52], [16, -48], [38, -42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#2e1c10"/><path d="M${x - 8} ${y - 3} q7 -9 15 -1" stroke="#5a3a22" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("");
// o que vai na cabeça acompanha o passo, o joelho no chão e o balanço
const naCabeca = (x, y, s, t, q, c) => {
  const k = q.k ?? 1, e = q.dir ?? 1, corre = q.anda === "corre", f = t * (corre ? 15 : 8.5) + k, pulo = q.anda ? -Math.abs(S(f)) * (corre ? 20 : 9) : 0, lean = (q.tomba ?? 0) + (q.anda ? (corre ? 9 : 3.5) : S(t * 1.5 + k) * 1.1);
  return g(x, y, [s * e, s], g(0, pulo + (q.ajoelha ? 62 : 0), 1, g(0, -218 + (q.anda ? S(f * 2) * 2.5 : S(t * 2.6 + k)), 1, c, suave(q.inclina, t) + S(t * 1.9 + k) * 2 + suave(q.olhar, t) * 3), lean));
};
const carlo = (x, y, s, t, o = {}) => {
  const q = { k: 1.7, cara: "feliz", blusa: "#c8433c", calca: "#41588a", tenis: "#ece6da", ...o, roupa: { barba: 0, pele: 0, cabelo: "#2e1c10", aureola: 1 } }, e = q.dir ?? 1, baixo = q.ajoelha ? 62 : 0;
  const alcas = `<path d="M-31 -160 Q-40 -120 -36 -72 M31 -160 Q40 -120 36 -72" stroke="#31405f" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-16 -166 L0 -146 L16 -166" stroke="#fff" stroke-width="8" fill="none" stroke-linejoin="round"/>`;
  return (q.mochila === 0 ? "" : g(x - 34 * s * e, y + (baixo - 108) * s, [e * s, s], `<rect x="-34" y="-52" width="74" height="100" rx="24" fill="#31405f"/><rect x="-28" y="-6" width="40" height="40" rx="10" fill="#465a85"/>`)) + deHoje("homem", x, y, s, t, { ...q, estampa: q.mochila === 0 ? `<path d="M-16 -166 L0 -146 L16 -166" stroke="#fff" stroke-width="8" fill="none" stroke-linejoin="round"/>` : alcas }) + naCabeca(x, y, s, t, q, cachos);
};

// o Papa: batina, mozeta curta, faixa e solidéu brancos, cruz no peito; vivo, sem auréola
const papaHoje = (x, y, s, t, o = {}) => {
  const q = { k: 2.4, cara: "feliz", ...o, roupa: { tunica: "#fffdf7", manto: "#fffdf7", estola: undefined, faixa: "#fffdf7", pele: 0, cabelo: "#b9b2a8", barba: 0 } };
  const veste = `<path d="M0 -150 V-10" stroke="#e2d8c4" stroke-width="4"/>${vezes(6, (i) => `<circle cx="0" cy="${-66 + i * 11}" r="2.6" fill="#d3c7ae"/>`)}<path d="M-55 -92 Q0 -78 56 -92 L58 -74 Q0 -60 -58 -74Z" fill="#f3ecdc"/><path d="M-55 -92 Q0 -78 56 -92 M-58 -74 Q0 -60 58 -74" stroke="#ddd2bb" stroke-width="3" fill="none"/><path d="M-44 -162 Q-66 -132 -62 -104 Q0 -88 62 -104 Q66 -132 44 -162 Q0 -180 -44 -162Z" fill="#fffefb" stroke="#ddd2bb" stroke-width="3"/><path d="M-20 -166 Q-12 -128 0 -118 Q12 -128 20 -166" stroke="${OURO}" stroke-width="4" fill="none"/><path d="M0 -122 V-94 M-9 -112 H9" stroke="#d9a02e" stroke-width="7" stroke-linecap="round"/>`;
  const corpo = P("padre", x, y, s, t, q), i = corpo.indexOf('<path d="M-54 -84 Q0 -70 55 -84"'), f = corpo.indexOf("/>", i) + 2;
  return corpo.slice(0, f) + veste + corpo.slice(f) + junto("padre", x, y, s, t, q, g(0, -218 + S(t * 2.6 + q.k), 1, `<path d="M-34 -61 Q-28 -80 0 -81 Q28 -80 34 -61 Q0 -71 -34 -61Z" fill="#fffefb" stroke="#d8ccb4" stroke-width="2.500"/><path d="M0 -81 v-4" stroke="#d8ccb4" stroke-width="5" stroke-linecap="round"/>`, suave(q.inclina, t) + S(t * 1.9 + q.k) * 2 + suave(q.olhar, t) * 3));
};

const bafo = (x, y, r, o = 1) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(0, r))}" fill="url(#treva)" opacity="${cl(o).toFixed(2)}"/>`;
// nuvem escura que vem dos lados; u = quanto tomou da tela
const escuridao = (t, u) => u <= 0.01 ? "" : vezes(16, (i) => { const l = i % 2 ? 1 : -1, y = 180 + Math.floor(i / 2) * 150; return bafo(540 + l * (lerp(1080, 330, u) + S(t * 2.2 + i * 1.7) * 46), y + C(t * 1.8 + i) * 34, 330 + sem(i) * 130, 0.96); }).concat(vezes(6, (i) => bafo(60 + i * 195, lerp(-420, 40, u) + S(t * 2 + i) * 30, 330, 0.95)));

const gancho = (linhas, ys = [286, 404, 522], cores = []) => (t) => `<rect x="-100" y="-100" width="1280" height="860" fill="url(#topo)"/>` + linhas.map((l, i) => letreiro(l, 540, ys[i], Math.min(112, 1560 / l.length), t, 0.02 + i * 0.32, cores[i] ?? (i === linhas.length - 1 ? OURO : "#fff"), 0.02)).join("");
const placa = (t, nome, obra, y = 1150, ini = 0.35) => { const u = ease((t - ini) / 0.45), l = Math.max(nome.length * 27, obra.length * 16.6) + 96; return op(u, g(540, y + 40 * (1 - u), 1, `<rect x="${n1(-l / 2)}" y="-68" width="${n1(l)}" height="136" rx="26" fill="#2a1608" opacity=".22" transform="translate(5 8)"/><rect x="${n1(-l / 2)}" y="-68" width="${n1(l)}" height="136" rx="26" fill="#FBF0DD"/><rect x="${n1(-l / 2 + 9)}" y="-59" width="${n1(l - 18)}" height="118" rx="19" fill="none" stroke="#c9a05a" stroke-width="3"/>` + txt(0, -20, 48, nome, "#341E0D") + `<text x="0" y="40" text-anchor="middle" font-family="Inter" font-weight="600" font-size="30" fill="#7a5a35">${obra}</text>`)); };

// o santinho do fim: arco com a cena viva, a frase inteira, autor e obra
const ARCO = (m = 0) => `M${116 - m} ${930 + m} V${500} Q${116 - m} ${196 - m} 540 ${196 - m} Q${964 + m} ${196 - m} ${964 + m} 500 V${930 + m}Z`;
const santinho = (cena, linhas, autor, obra, tam = 62) => (t, d) => {
  const passo = tam * 1.27, y0 = 1158 - (linhas.length - 1) * passo * 0.5, fim = y0 + (linhas.length - 1) * passo;
  const ramo = (l) => g(540 + l * 92, 0, [l, 1], `<path d="M0 0 H150" stroke="#c9a05a" stroke-width="3"/>${vezes(4, (i) => `<path d="M${24 + i * 32} 0 q12 -18 26 -14 q-4 14 -26 14Z M${24 + i * 32} 0 q12 18 26 14 q-4 -14 -26 -14Z" fill="#c9a05a"/>`)}`);
  return `<rect x="-600" y="-400" width="2400" height="2800" fill="#FBF0DD"/><rect x="58" y="112" width="964" height="1590" rx="34" fill="none" stroke="#d9b877" stroke-width="4"/><rect x="74" y="128" width="932" height="1558" rx="24" fill="none" stroke="#e6cf9f" stroke-width="2"/>`
    + `<path d="${ARCO(18)}" fill="#c9a05a"/><path d="${ARCO(10)}" fill="#FBF0DD"/><clipPath id="arco"><path d="${ARCO()}"/></clipPath><g clip-path="url(#arco)">${cena(t, d)}</g>`
    + linhas.map((l, i) => op(ease((t - 0.25 - i * 0.12) / 0.4), txt(540, y0 + i * passo, tam, l, "#341E0D"))).join("")
    + op(ease((t - 0.7) / 0.4), g(0, fim + 96, 1, ramo(-1) + ramo(1) + `<path d="M540 -20 V20 M526 -7 H554" stroke="#a9792a" stroke-width="7" stroke-linecap="round"/>`) + txt(540, fim + 176, 50, autor, "#A9792A") + obra.map((o, i) => `<text x="540" y="${n1(fim + 238 + i * 42)}" text-anchor="middle" font-family="Inter" font-weight="500" font-size="30" fill="#6b523a">${o}</text>`).join("") + `<image href="SIMBOLO" x="404" y="1622" width="54" height="54"/><text x="470" y="1660" font-family="Literata" font-weight="600" font-size="32" fill="#6b523a">Minha Igrejinha</text>`);
};
const fimMudo = (f, seg, d) => ({ f, t: "", mudo: seg, sobra: 0.4, limpo: 1, claro: 0.01, tr: "luz", som: [[0.05, "coro"]], d });
const fimComRecado = (f, d) => ({ f, t: "Mande para quem precisa ouvir isso hoje.", sobra: 1.15, limpo: 1, claro: 0.01, tr: "luz", som: [[0.05, "coro"]], d });

// quarto de hoje: parede, janela com a cidade, cama e o crucifixo
const quartoHoje = (c, t, o = {}) => {
  const luz = o.luz ?? 0, dia = o.dia ?? 0;
  const janela = `<rect x="600" y="430" width="330" height="390" rx="14" fill="${dia ? "#a9def5" : "#101a40"}"/>${dia ? nuvem(640 + t * 8, 560, 0.6) : vezes(14, (i) => `<circle cx="${n1(620 + sem(i) * 290)}" cy="${n1(446 + sem(i + 9) * 200)}" r="${n1(2 + sem(i + 4) * 3)}" fill="#fff3cf" opacity="${n1(0.4 + 0.6 * Math.abs(S(t * 2 + i)))}"/>`)}${[[606, 150], [672, 210], [742, 130], [808, 190], [872, 140]].map(([x, h], i) => `<rect x="${x}" y="${820 - h}" width="58" height="${h}" fill="${dia ? "#8fb6cc" : "#1f2c5c"}"/>${vezes(4, (j) => `<rect x="${x + 10 + (j % 2) * 24}" y="${834 - h + Math.floor(j / 2) * 40}" width="14" height="18" fill="${sem(i * 4 + j) > 0.45 ? "#ffd98a" : "#33427a"}" opacity="${dia ? 0.4 : 0.9}"/>`)}`).join("")}${o.janela ?? ""}<path d="M765 430 V820 M600 625 H930" stroke="#e9e0d0" stroke-width="12"/><rect x="600" y="430" width="330" height="390" rx="14" fill="none" stroke="#e9e0d0" stroke-width="20"/><path d="M560 402 H972" stroke="#6b4a6a" stroke-width="16" stroke-linecap="round"/><path d="M566 404 Q${n1(620 + S(t * 1.3) * 8)} 620 578 868 H640 Q672 620 628 404Z M966 404 Q${n1(914 + S(t * 1.3) * 8)} 620 954 868 H892 Q864 620 906 404Z" fill="${o.cortina ?? "#7d6aa0"}"/>`;
  return ret(o.parede ?? "#5a5484") + cam(c, `<rect x="-900" y="-500" width="2900" height="1640" fill="${o.parede ?? "#5a5484"}"/>${vezes(16, (i) => `<rect x="${-860 + i * 190}" y="-500" width="84" height="1640" fill="#fff" opacity=".035"/>`)}${janela}${o.atras ?? ""}`, 0.85) + cam(c, `<rect x="-900" y="1120" width="2900" height="1500" fill="${o.chao ?? "#4a3f60"}"/><rect x="-900" y="1100" width="2900" height="26" fill="#e9e0d0" opacity=".5"/>`) + (luz ? "" : "");
};
const cruzDeParede = (x, y, s, t, luz = 0) => clarao(x, y - 280 * s, 760 * s * luz, 0.9 * luz) + g(x, y, s, cristoNaCruz(1, t, { halo: luz > 0.3 ? 1 : 0 }));
// ostensório com a hóstia consagrada
const ostensorio = (t, s = 1) => g(0, 0, s, clarao(0, -330, 420, 1) + raios(0, -330, 640, t, 28, 0.5) + `<path d="M-74 0 Q-60 -34 -18 -40 V-120 Q-34 -140 -14 -160 V-210 H14 V-160 Q34 -140 18 -120 V-40 Q60 -34 74 0Z" fill="#d9a02e"/><path d="M6 -210 H14 V-160 Q34 -140 18 -120 V-40 Q60 -34 74 0 H30 Q24 -36 6 -44Z" fill="#000" opacity=".12"/>${vezes(24, (i) => `<path d="M-9 -84 L0 ${i % 2 ? -168 : -138} L9 -84Z" fill="${i % 2 ? OURO : "#e8b84a"}" transform="translate(0 -330) rotate(${i * 15})"/>`)}<circle cy="-330" r="96" fill="${OURO}"/><circle cy="-330" r="80" fill="#fff6d8" stroke="#b5822a" stroke-width="5"/><circle cy="-330" r="62" fill="#fffef8" stroke="#ecdcae" stroke-width="3"/><path d="M0 -362 V-298 M-24 -334 H24" stroke="#e0cd98" stroke-width="6" stroke-linecap="round"/><path d="M0 -500 V-548 M-17 -530 H17" stroke="${OURO}" stroke-width="11" stroke-linecap="round"/>`);
