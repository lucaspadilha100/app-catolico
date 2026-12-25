const TIPOS = {
  jesus: { tunica: "#f4efe6", manto: "#b0302d", pele: COR.pele, cabelo: "#5a3a1e", longo: true, barba: "#5a3a1e", aureola: true },
  menino: { tunica: "#f4efe6", manto: "#d9a94a", pele: COR.pele, cabelo: "#8a5a2b", crianca: true, aureola: true },
  maria: { tunica: "#efe6d6", manto: "#3f6fb5", pele: COR.pele, veu: "#3f6fb5", aureola: true },
  jose: { tunica: "#8a5a33", manto: "#c0874d", pele: COR.pele, cabelo: "#5a3a1e", barba: "#5a3a1e", cajado: true },
  discipulo: { tunica: "#6d8fb3", manto: "#c9a46a", pele: COR.pele2, cabelo: "#2e1d10", barba: "#2e1d10" },
  pedro: { tunica: "#4f6f8f", manto: "#d8b35a", pele: COR.pele2, cabelo: "#d9d4cc", barba: "#d9d4cc", calvo: true },
  joao: { tunica: "#a0703f", manto: "#8a5c30", pele: COR.pele2, cabelo: "#3b2412", longo: true, barba: "#3b2412", cajado: true },
  homem: { tunica: "#7a9a6a", manto: "#b5653f", pele: COR.pele2, cabelo: "#2e1d10", barba: "#2e1d10" },
  idoso: { tunica: "#cfc6b8", manto: "#7a6a9a", pele: COR.pele, cabelo: "#f2f0ea", barba: "#f2f0ea", calvo: true, curvado: true },
  idosa: { tunica: "#b9a58c", manto: "#6b5a7a", pele: COR.pele, veu: "#e9e4dc", curvado: true },
  mulher: { tunica: "#e8b4a0", manto: "#9b6fb0", pele: COR.pele, veu: "#d98b6a" },
  fariseu: { tunica: "#d9cfa8", manto: "#4b5d8a", pele: COR.pele, barba: "#2a1a0c", turbante: "#efe7d2", listras: true },
  soldado: { tunica: "#b23a2e", manto: "#7a1f18", pele: COR.pele2, elmo: true, lanca: true },
  rei: { tunica: "#6b3a8a", manto: "#4a2466", pele: COR.pele, cabelo: "#2a1a0c", barba: "#2a1a0c", coroa: true },
  mago: { tunica: "#2f6f6a", manto: "#d9a94a", pele: COR.pele2, barba: "#3b2412", coroa: true },
  pastor: { tunica: "#b59a6a", manto: "#7a5a3a", pele: COR.pele2, cabelo: "#3b2412", barba: "#3b2412", cajado: true },
  anjo: { tunica: "#ffffff", manto: "#fff3c4", pele: COR.pele, cabelo: "#e8c46a", longo: true, asas: true },
  crianca: { tunica: "#e07a5f", manto: "#f2cc8f", pele: COR.pele, cabelo: "#4a2c17", crianca: true },
  doente: { tunica: "#a9a49a", manto: "#8a857c", pele: "#d9c3a8", cabelo: "#5a4a3a", barba: "#5a4a3a", manchas: true },
};

function tipoDe(a) { return { ...(TIPOS[a.quem] ?? TIPOS.homem), ...(a.cor ? { tunica: a.cor } : {}), ...(a.manto ? { manto: a.manto } : {}) }; }

function bracoAng(acao, t, k, lado) {
  const osc = Math.sin(t * 5 + k);
  const tab = {
    parado: [80, 100], anda: [80 + osc * 18, 100 - osc * 18], corre: [70 + osc * 35, 110 - osc * 35],
    fala: [lado > 0 ? -10 + osc * 22 : 95, 100], ensina: [-25 + osc * 18, 100], chama: [-40 + Math.sin(t * 7) * 20, 100], abencoa: [-70, 100], aponta: [-5, 100],
    cura: [5 + Math.sin(t * 2) * 4, 100], ora: [130, 50], ajoelha: [130, 50], bracos: [-60 + osc * 10, 240 - osc * 10],
    chora: [-120, 300], carrega: [150, 30], acena: [-80 + Math.sin(t * 9) * 25, 100], dorme: [80, 100], deitado: [80, 100], senta: [110, 70], rema: [20 + osc * 25, 160 - osc * 25], oferece: [10, 170],
  };
  const [d, e] = tab[acao] ?? tab.parado;
  return lado > 0 ? d : e;
}

function figura(a, t, k) {
  const T = tipoDe(a);
  const acao = a._acao;
  const andando = acao === "anda" || acao === "corre";
  const passo = Math.sin(t * (acao === "corre" ? 14 : 9) + k);
  const bob = andando ? -Math.abs(passo) * (acao === "corre" ? 20 : 12) : 0;
  const esc = T.crianca ? 0.62 : 1;
  const ajo = acao === "ajoelha" ? 0.72 : acao === "senta" ? 0.8 : 1;
  const curva = T.curvado ? 6 : 0;
  const falando = acao === "fala" || acao === "ensina" || acao === "chama";
  const boca = falando ? `<ellipse cx="0" cy="13" rx="8" ry="${(3 + 6 * Math.abs(Math.sin(t * 11 + k))).toFixed(1)}" fill="#5a1f12"/>` : acao === "chora" ? `<path d="M-9 17 q9 -7 18 0" stroke="${COR.tinta}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : sorriso(acao === "bracos");
  const olhar = acao === "dorme" || acao === "deitado" || acao === "ora" ? `<path d="M-17 -4 q6 5 12 0 M5 -4 q6 5 12 0" stroke="${COR.tinta}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : olhos(t, k);
  const lagrima = acao === "chora" ? `<ellipse cx="-14" cy="${(8 + (t * 40 % 30)).toFixed(0)}" rx="4" ry="6" fill="#8fd0f0"/>` : "";
  const braco = (lado) => {
    const ang = bracoAng(acao, t, k, lado);
    const x = lado > 0 ? 44 : -44;
    const luzMao = acao === "cura" && lado > 0 ? `<circle cx="96" cy="0" r="${(34 + 6 * Math.sin(t * 6)).toFixed(0)}" fill="url(#brilho)"/>` : "";
    return `<g transform="translate(${x} -170) rotate(${ang.toFixed(1)})"><rect x="0" y="-13" width="92" height="26" rx="13" fill="${T.manto}"/><circle cx="94" cy="0" r="14" fill="${T.pele}"/>${luzMao}</g>`;
  };
  const pes = acao === "ajoelha" || acao === "senta" ? `<ellipse cx="-30" cy="-2" rx="40" ry="14" fill="${T.tunica}"/><ellipse cx="30" cy="-2" rx="40" ry="14" fill="${T.tunica}"/>` :
    `<ellipse cx="${(-20 + (andando ? passo * 16 : 0)).toFixed(1)}" cy="-4" rx="22" ry="11" fill="#4a2e17"/><ellipse cx="${(20 - (andando ? passo * 16 : 0)).toFixed(1)}" cy="-4" rx="22" ry="11" fill="#4a2e17"/>`;
  const asas = T.asas ? `<g opacity=".95"><path d="M-30 -170 Q-170 ${(-260 + Math.sin(t * 4) * 30).toFixed(0)} -150 -90 Q-90 -120 -30 -120Z" fill="#fff"/><path d="M30 -170 Q170 ${(-260 + Math.sin(t * 4) * 30).toFixed(0)} 150 -90 Q90 -120 30 -120Z" fill="#fff"/></g>` : "";
  const cajado = T.cajado && !["ora", "ajoelha", "carrega", "rema"].includes(acao) ? `<path d="M-100 0 L-100 -300 q0 -40 30 -40" stroke="#6b4423" stroke-width="12" fill="none" stroke-linecap="round"/>` : "";
  const lanca = T.lanca ? `<path d="M-95 0 L-95 -380" stroke="#6b4423" stroke-width="10"/><path d="M-95 -420 L-80 -380 L-110 -380Z" fill="#c9c5cc"/>` : "";
  const corpo = `<path d="M-58 -8 Q-60 -150 -36 -190 Q0 -205 36 -190 Q60 -150 58 -8 Z" fill="${T.tunica}"/>
    ${T.listras ? `<path d="M-50 -60 H50 M-54 -40 H54" stroke="${T.manto}" stroke-width="7"/>` : ""}
    ${T.manchas ? `<circle cx="-20" cy="-110" r="8" fill="#c9a5a5"/><circle cx="18" cy="-70" r="10" fill="#c9a5a5"/><circle cx="-8" cy="-40" r="7" fill="#c9a5a5"/>` : ""}
    <path d="M-40 -192 Q10 -150 52 -20 L58 -8 Q30 -120 -10 -196Z" fill="${T.manto}"/>`;
  const cab = `<g transform="translate(0 -240) rotate(${(Math.sin(t * 1.3 + k) * 3 + (a.olha ? a.olha * 6 : 0)).toFixed(1)})">
    ${T.aureola ? `<circle cx="0" cy="-8" r="${(58 + 2 * Math.sin(t * 2)).toFixed(1)}" fill="${COR.ouro}" opacity=".35"/><circle cx="0" cy="-8" r="56" fill="none" stroke="${COR.ouro}" stroke-width="6"/>` : ""}
    ${T.longo && T.cabelo ? `<path d="M-44 -6 Q-50 50 -34 62 L34 62 Q50 50 44 -6Z" fill="${T.cabelo}"/>` : ""}
    ${T.veu ? `<path d="M-54 70 Q-60 -54 0 -56 Q60 -54 54 70 Q44 -26 0 -30 Q-44 -26 -54 70Z" fill="${T.veu}"/>` : ""}
    <circle cx="0" cy="0" r="40" fill="${T.pele}"/>
    ${T.cabelo && !T.veu && !T.turbante && !T.elmo ? (T.calvo ? `<path d="M-41 0 Q-44 -26 -26 -30 M41 0 Q44 -26 26 -30" stroke="${T.cabelo}" stroke-width="12" fill="none" stroke-linecap="round"/>` : `<path d="M-42 -2 Q-40 -48 0 -45 Q40 -48 42 -2 Q32 -28 0 -28 Q-32 -28 -42 -2Z" fill="${T.cabelo}"/>`) : ""}
    ${T.veu ? `<path d="M-30 -30 Q0 -40 30 -30" stroke="#6b3b1b" stroke-width="8" fill="none" stroke-linecap="round"/>` : ""}
    ${T.turbante ? `<path d="M-44 -6 Q-48 -62 0 -62 Q48 -62 44 -6 Q30 -24 0 -24 Q-30 -24 -44 -6Z" fill="${T.turbante}"/><path d="M-40 -20 Q0 -40 40 -20" stroke="#c9b98f" stroke-width="5" fill="none"/>` : ""}
    ${T.elmo ? `<path d="M-44 -4 Q-46 -58 0 -58 Q46 -58 44 -4 L30 -10 Q0 -28 -30 -10Z" fill="#b9b4ad"/><path d="M-14 -58 Q0 -96 40 -84 Q20 -66 14 -56Z" fill="#b23a2e"/>` : ""}
    ${T.coroa ? `<path d="M-34 -30 L-34 -66 L-17 -48 L0 -72 L17 -48 L34 -66 L34 -30Z" fill="${COR.ouro}" stroke="#a9792a" stroke-width="3"/>` : ""}
    ${olhar}${bochechas}${T.barba ? `<path d="M-36 8 Q-34 52 0 56 Q34 52 36 8 Q26 30 0 30 Q-26 30 -36 8Z" fill="${T.barba}"/>` : ""}${boca}${lagrima}</g>`;
  const bebeColo = acao === "carrega" ? `<g transform="translate(0 -150)"><ellipse cx="0" cy="0" rx="46" ry="22" fill="#fffaf0"/><circle cx="-26" cy="-8" r="19" fill="${COR.pele}"/>${a.bebeAureola ? `<circle cx="-26" cy="-12" r="28" fill="none" stroke="${COR.ouro}" stroke-width="4"/>` : ""}<path d="M-34 -9 q4 3 8 0 M-24 -9 q4 3 8 0" stroke="${COR.tinta}" stroke-width="2.5" fill="none"/></g>` : "";
  let fig = `${asas}${lanca}${cajado}${braco(-1)}${pes}<g transform="scale(1 ${respira(t, k).toFixed(3)})">${corpo}</g>${cab}${braco(1)}${bebeColo}`;
  if (curva) fig = `<g transform="rotate(${curva})">${fig}</g>`;
  if (acao === "deitado" || acao === "dorme") fig = `<g transform="translate(0 -40) rotate(-90)">${fig}</g>` + (acao === "dorme" ? `<text x="${(60 + Math.sin(t) * 10).toFixed(0)}" y="${(-150 - (t * 30) % 60).toFixed(0)}" font-family="Inter" font-weight="700" font-size="44" fill="#fff" opacity=".8">z</text>` : "");
  return `<g transform="translate(0 ${bob.toFixed(1)}) scale(${(a.dir ?? 1) * esc} ${esc * ajo})">${fig}</g>`;
}

function chaoDe(cor, y = 1180) { return `<path d="M0 ${y} Q270 ${y - 30} 540 ${y} T1080 ${y - 10} L1080 ${H} L0 ${H}Z" fill="${cor}"/>`; }
function ceu(hora, t) {
  if (hora === "noite") return `<rect width="${W}" height="${H}" fill="url(#ceuNoite)"/>${estrelas(t)}`;
  if (hora === "tarde") return `<rect width="${W}" height="${H}" fill="url(#ceuTarde)"/>`;
  return `<rect width="${W}" height="${H}" fill="url(#ceuDia)"/>` + g(((t * 30) % 1500) - 300, 260, 1, nuvem(1)) + g(((t * 18 + 800) % 1500) - 300, 420, 1, nuvem(0.7));
}

function casaFundo(x, y, w, h, cor) {
  return `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${cor}"/><rect x="${x - w / 2 - 6}" y="${y - h - 14}" width="${w + 12}" height="16" fill="#b59a7a"/>` +
    `<rect x="${x - 16}" y="${y - 56}" width="32" height="56" rx="14" fill="#6b4423"/><rect x="${x - w / 4 - 12}" y="${y - h + 26}" width="24" height="24" rx="4" fill="#5a4a3a"/>`;
}

const PALCOS = {
  estrada(t, h) { return ceu(h, t) + morro("#9cc08a", 1060, 60, 0.6) + chaoDe("#d9c08a") + `<path d="M380 ${H} Q520 1300 560 1180 Q600 1300 760 ${H}Z" fill="#c9a86a"/>`; },
  campo(t, h) {
    let s = ceu(h, t) + morro("#9cc08a", 1040, 50, 1.2) + chaoDe("#d9b25a");
    for (let i = 0; i < 26; i++) { const x = 20 + i * 42, v = Math.sin(t * 2 + i * 0.6) * 6; s += `<path d="M${x} 1260 q${v} -40 ${v * 1.6} -80" stroke="#b98a2a" stroke-width="5" fill="none"/><ellipse cx="${x + v * 1.6}" cy="1180" rx="7" ry="14" fill="#e0b24a"/>`; }
    return s;
  },
  mar(t, h, c) {
    const forte = c.tempestade ? 2.6 : 1;
    let s = ceu(h, t);
    if (c.tempestade) s += `<rect width="${W}" height="${H}" fill="#2a3346" opacity=".55"/>`;
    s += morro("#7a9a7a", 1000, 40, 2);
    s += `<rect x="0" y="1010" width="${W}" height="${H - 1010}" fill="${h === "noite" ? "#1f3a5f" : "#3f86b8"}"/>`;
    for (let r = 0; r < 4; r++) {
      let d = `M0 ${1040 + r * 70}`;
      for (let x = 0; x <= W; x += 40) d += ` L${x} ${(1040 + r * 70 + Math.sin(x / 70 + t * 2 * forte + r) * 10 * forte).toFixed(1)}`;
      s += `<path d="${d}" stroke="#ffffff" stroke-opacity="${0.35 - r * 0.06}" stroke-width="5" fill="none"/>`;
    }
    return s;
  },
  monte(t, h) { return ceu(h, t) + `<path d="M-100 1200 L380 600 L520 700 L700 560 L1180 1200Z" fill="#8a9a6a"/><path d="M380 600 L440 660 L520 700 L460 720Z M700 560 L760 640 L660 640Z" fill="#a9b98a"/>` + chaoDe("#7a8a5a", 1200); },
  deserto(t, h) { return ceu(h, t) + morro("#e8c88a", 1080, 60, 0.3) + morro("#d9b06a", 1180, 40, 2.4); },
  rio(t, h) {
    let s = ceu(h, t) + morro("#9cc08a", 1040, 50, 0.9) + chaoDe("#8fb07a", 1120);
    s += `<path d="M0 1200 Q540 1150 1080 1200 L1080 1330 Q540 1280 0 1330Z" fill="#4f9ac9"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${(i * 200 + t * 60) % 1200 - 100} 1260 q30 -10 60 0" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none"/>`;
    return s;
  },
  cidade(t, h) {
    let s = ceu(h, t);
    [[90, 1080, 160, 180, "#e2c9a0"], [260, 1060, 150, 240, "#d9b88a"], [430, 1080, 180, 200, "#e8d2ad"], [640, 1060, 170, 260, "#d4b183"], [840, 1080, 170, 190, "#e2c9a0"], [1010, 1070, 150, 220, "#d9b88a"]].forEach(([x, y, w, hh, c]) => { s += casaFundo(x, y, w, hh, c); });
    return s + chaoDe("#cbb08a", 1140);
  },
  templo(t, h) {
    let s = ceu(h, t) + `<path d="M140 520 L540 360 L940 520Z" fill="#e8dcc0"/><rect x="160" y="520" width="760" height="40" fill="#d9cba8"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="${190 + i * 132}" y="560" width="54" height="480" fill="#efe5cc"/><rect x="${182 + i * 132}" y="560" width="70" height="20" fill="#d9cba8"/>`;
    s += `<rect x="120" y="1040" width="840" height="40" fill="#d9cba8"/><rect x="80" y="1080" width="920" height="40" fill="#cfc0a0"/>`;
    return s + `<path d="M440 1040 L440 760 Q540 690 640 760 L640 1040Z" fill="#a9792a" opacity=".35"/>` + chaoDe("#e0d3b4", 1150);
  },
  casa(t, h) {
    let s = `<rect width="${W}" height="${H}" fill="#e6cfa8"/><rect x="0" y="0" width="${W}" height="120" fill="#b5895a"/>`;
    s += `<rect x="760" y="380" width="200" height="200" rx="10" fill="${h === "noite" ? "#24345e" : "#9fd4f0"}"/><path d="M860 380 V580 M760 480 H960" stroke="#8a5c30" stroke-width="10"/>`;
    s += `<circle cx="200" cy="420" r="${(60 + 6 * Math.sin(t * 5)).toFixed(0)}" fill="url(#quente)"/><path d="M190 470 L210 470 L215 500 L185 500Z" fill="#8a5c30"/><path d="M200 470 q-10 -20 0 -40 q10 20 0 40" fill="#ffb347"/>`;
    return s + `<rect x="0" y="1150" width="${W}" height="${H - 1150}" fill="#a9794a"/>`;
  },
  palacio(t, h) {
    let s = `<rect width="${W}" height="${H}" fill="#5a3a6a"/><rect x="0" y="1150" width="${W}" height="${H - 1150}" fill="#3a2440"/>`;
    for (let i = 0; i < 4; i++) s += `<rect x="${60 + i * 300}" y="200" width="60" height="950" fill="#7a5a8a"/>`;
    return s + `<path d="M380 1150 L380 700 Q540 620 700 700 L700 1150Z" fill="#a9792a" opacity=".5"/>`;
  },
  ceu(t, h) { return `<rect width="${W}" height="${H}" fill="url(#ceuDia)"/>` + g(100 + Math.sin(t) * 20, 700, 1.6, nuvem(1)) + g(620 + Math.cos(t) * 20, 900, 1.4, nuvem(1)) + g(300, 1200, 1.8, nuvem(1)); },
  noite(t, h) { return ceu("noite", t) + chaoDe("#2c3a2e"); },
  praia(t, h) {
    let s = ceu(h, t) + morro("#7a9a7a", 960, 30, 1.2) + `<rect x="0" y="970" width="${W}" height="200" fill="${h === "noite" ? "#1f3a5f" : "#3f86b8"}"/>`;
    for (let r = 0; r < 2; r++) { let d = `M0 ${1000 + r * 60}`; for (let x = 0; x <= W; x += 40) d += ` L${x} ${(1000 + r * 60 + Math.sin(x / 70 + t * 2 + r) * 8).toFixed(1)}`; s += `<path d="${d}" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none"/>`; }
    return s + `<path d="M0 1150 Q300 1110 540 1135 T1080 1120 L1080 ${H} L0 ${H}Z" fill="#ead2a0"/><path d="M0 1150 Q300 1110 540 1135 T1080 1120" stroke="#fff" stroke-width="6" opacity=".6" fill="none"/>`;
  },
  egito(t, h) {
    let s = ceu(h, t) + `<path d="M520 1080 L700 820 L880 1080Z" fill="#d9b06a"/><path d="M700 820 L880 1080 L760 1080Z" fill="#c09050"/><path d="M820 1080 L940 900 L1060 1080Z" fill="#d9b06a"/><path d="M940 900 L1060 1080 L980 1080Z" fill="#c09050"/>`;
    s += morro("#e8c88a", 1100, 40, 0.3) + g(160, 1120, 1, OBJETOS.palmeira({}, t));
    return s;
  },
};

const OBJETOS = {
  barco(o, t, c) { const r = Math.sin(t * (c.tempestade ? 3 : 1.4)) * (c.tempestade ? 9 : 3); return `<g transform="rotate(${r.toFixed(1)})"><path d="M-260 -40 L260 -40 L200 50 L-200 50Z" fill="#8a5a33"/><path d="M-250 -40 L250 -40" stroke="#5a3a1e" stroke-width="10"/><rect x="142" y="-400" width="16" height="360" fill="#6b4423"/>${o.vela === false ? "" : `<path d="M158 -390 Q${(270 + Math.sin(t * 2) * 15).toFixed(0)} -250 158 -110Z" fill="#f4efe6"/>`}</g>`; },
  rede() { let s = ""; for (let i = 0; i < 6; i++) s += `<path d="M${-120 + i * 48} -60 L${-100 + i * 40} 80 M-130 ${-50 + i * 26} L130 ${-50 + i * 26}" stroke="#c9b98f" stroke-width="3"/>`; return s; },
  cesto(o, t) { const n = o.n ?? 5; let s = `<path d="M-90 -40 L90 -40 L70 40 L-70 40Z" fill="#b5895a"/><path d="M-90 -40 L90 -40" stroke="#8a5c30" stroke-width="10"/>`; for (let i = 0; i < n; i++) s += `<ellipse cx="${-60 + i * (120 / Math.max(1, n - 1))}" cy="${-52 - (i % 2) * 14}" rx="${o.peixe ? 34 : 28}" ry="16" fill="${o.peixe ? "#9fb7c9" : "#e0a95a"}"/>`; return s; },
  estrela(o, t) { return luz(0, 0, o.r ?? 50, t); },
  manjedoura(o, t) { return manjedoura(t, 1); },
  presentes() { return `<rect x="-120" y="-60" width="70" height="60" rx="6" fill="${COR.ouro}"/><path d="M-110 -80 L-60 -80 L-70 -60 L-100 -60Z" fill="#a9792a"/><rect x="-30" y="-50" width="60" height="50" rx="6" fill="#9b6fb0"/><rect x="50" y="-70" width="60" height="70" rx="20" fill="#b5653f"/>`; },
  pomba(o, t) { const a = Math.sin(t * 8) * 20; return `<circle r="90" fill="url(#brilho)" opacity=".7"/><ellipse rx="40" ry="22" fill="#fff"/><circle cx="34" cy="-12" r="16" fill="#fff"/><path d="M40 -12 l14 4 l-14 4z" fill="${COR.ouro}"/><path d="M-10 -10 Q-40 ${-60 - a} -80 ${-30 - a} Q-40 -20 -10 0Z M-10 -10 Q20 ${-70 - a} 50 ${-40 - a} Q20 -20 -10 0Z" fill="#fff"/>`; },
  nuvemLuz(o, t) { let s = ""; for (let i = 0; i < 9; i++) s += `<path d="M0 0 L${(-260 + i * 65).toFixed(0)} 900 L${(-230 + i * 65).toFixed(0)} 900Z" fill="${COR.ouro2}" opacity="${(0.18 + 0.08 * Math.sin(t * 2 + i)).toFixed(2)}"/>`; return s + g(-120, 0, 1.4, nuvem(1)); },
  rolo() { return `<rect x="-90" y="-50" width="180" height="100" fill="#f3e6c4"/><rect x="-104" y="-60" width="20" height="120" rx="10" fill="#8a5a33"/><rect x="84" y="-60" width="20" height="120" rx="10" fill="#8a5a33"/><path d="M-60 -20 H60 M-60 0 H60 M-60 20 H40" stroke="#9e8a60" stroke-width="5"/>`; },
  trono() { return `<rect x="-90" y="-260" width="180" height="260" rx="20" fill="${COR.ouro}"/><rect x="-110" y="-110" width="220" height="40" rx="10" fill="#a9792a"/>`; },
  mesa() { return `<rect x="-260" y="-110" width="520" height="30" rx="10" fill="#8a5a33"/><rect x="-230" y="-80" width="20" height="80" fill="#6b4423"/><rect x="210" y="-80" width="20" height="80" fill="#6b4423"/>`; },
  ovelha(o, t) { const b = Math.sin(t * 2 + (o.x ?? 0)) * 3; return `<g transform="translate(0 ${b.toFixed(1)})"><ellipse cx="0" cy="-40" rx="60" ry="40" fill="#fbf7ee"/><circle cx="-20" cy="-70" r="22" fill="#fbf7ee"/><circle cx="20" cy="-72" r="24" fill="#fbf7ee"/><ellipse cx="62" cy="-52" rx="22" ry="18" fill="#3b2a20"/><rect x="-36" y="-10" width="10" height="16" fill="#3b2a20"/><rect x="26" y="-10" width="10" height="16" fill="#3b2a20"/></g>`; },
  multidao(o, t) { let s = ""; const cores = ["#e07a5f", "#81b29a", "#3d5a80", "#f2cc8f", "#9b6fb0", "#b5653f", "#6d8fb3"]; for (let i = 0; i < (o.n ?? 12); i++) { const x = -480 + i * (960 / Math.max(1, (o.n ?? 12) - 1)), y = (i % 2) * 30 + Math.sin(t * 3 + i) * 3; s += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path d="M-34 0 Q-32 -70 0 -76 Q32 -70 34 0Z" fill="${cores[i % cores.length]}"/><circle cy="-96" r="28" fill="${i % 3 ? COR.pele : COR.pele2}"/><path d="M-29 -100 Q-28 -128 0 -126 Q28 -128 29 -100" fill="#3b2412"/></g>`; } return s; },
  agua(o, t) { let s = ""; for (let i = 0; i < 10; i++) s += `<ellipse cx="${(Math.sin(i * 2.1) * 30).toFixed(0)}" cy="${((t * 300 + i * 40) % 200).toFixed(0)}" rx="5" ry="9" fill="#8fd0f0"/>`; return s; },
  fogo(o, t) { const v = Math.sin(t * 10) * 8; return `<circle r="80" cy="-40" fill="url(#quente)"/><path d="M-40 0 Q-50 -60 -10 ${-90 + v} Q0 -50 10 ${-110 - v} Q50 -60 40 0Z" fill="#ffb347"/><path d="M-20 0 Q-20 -40 0 ${-60 + v} Q20 -40 20 0Z" fill="#ffe7a3"/>`; },
  cruz() { return `<rect x="-12" y="-300" width="24" height="300" fill="#7a4b2a"/><rect x="-90" y="-240" width="180" height="22" fill="#7a4b2a"/>`; },
  coracao(o, t) { const s = 1 + 0.08 * Math.sin(t * 4); return `<g transform="scale(${s.toFixed(3)})"><circle r="70" fill="url(#brilho)"/><path d="M0 34 C-60 -10 -40 -56 0 -28 C40 -56 60 -10 0 34Z" fill="#ff7a7a"/></g>`; },
  palmeira(o, t) { const v = Math.sin(t * 1.4) * 4; return `<path d="M0 0 Q-10 -150 10 -300" stroke="#8a5a33" stroke-width="22" fill="none"/><g transform="translate(10 -300) rotate(${v.toFixed(1)})">${[0, 50, 110, 170, 230, 300].map((a) => `<path d="M0 0 Q${(Math.cos(a * Math.PI / 180) * 90).toFixed(0)} ${(Math.sin(a * Math.PI / 180) * 40 - 60).toFixed(0)} ${(Math.cos(a * Math.PI / 180) * 160).toFixed(0)} ${(Math.sin(a * Math.PI / 180) * 70 + 10).toFixed(0)}" stroke="#4f8a4a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join("")}</g>`; },
  burro(o, t) { return burro(t); },
  boi(o, t) { return boi(t); },
  rolas(o, t) { const b = (i) => `<g transform="translate(${i * 46} ${(Math.sin(t * 3 + i) * 3).toFixed(1)})"><ellipse rx="22" ry="14" fill="#f4efe6"/><circle cx="18" cy="-8" r="10" fill="#f4efe6"/><path d="M26 -8 l8 3 l-8 3z" fill="#d9a94a"/><circle cx="20" cy="-10" r="2" fill="${COR.tinta}"/></g>`; return `<path d="M-40 20 Q24 60 88 20" stroke="#b5895a" stroke-width="10" fill="none"/>` + b(0) + b(1); },
  lua(o, t) { return `<circle r="60" fill="#fff6d8"/><circle cx="24" cy="-14" r="54" fill="#1a2547" opacity=".0"/><circle r="130" fill="#fff6d8" opacity=".12"/>`; },
  texto(o) { return `<text text-anchor="middle" font-family="Literata" font-weight="600" font-size="${o.tam ?? 60}" fill="${o.cor ?? "#fff"}">${o.t}</text>`; },
};

function noTempo(lista, t, padrao) {
  if (!Array.isArray(lista)) return lista ?? padrao;
  let v = padrao;
  for (const [ti, x] of lista) if (t >= ti) v = x;
  return v;
}
function posicao(a, t) {
  if (a.mov) {
    const ks = a.mov;
    if (t <= ks[0][0]) return [ks[0][1], ks[0][2] ?? a.y ?? 1200, false];
    for (let i = 0; i < ks.length - 1; i++) {
      const [t0, x0, y0] = ks[i], [t1, x1, y1] = ks[i + 1];
      if (t >= t0 && t <= t1) { const u = ease((t - t0) / (t1 - t0)); return [lerp(x0, x1, u), lerp(y0 ?? a.y ?? 1200, y1 ?? a.y ?? 1200, u), Math.abs(x1 - x0) > 20]; }
    }
    const u = ks[ks.length - 1];
    return [u[1], u[2] ?? a.y ?? 1200, false];
  }
  if (a.de !== undefined) {
    const t0 = a.em ?? 0, dur = a.dur ?? 2.2;
    const u = ease((t - t0) / dur);
    return [lerp(a.de, a.x, u), a.y ?? 1200, t > t0 && t < t0 + dur];
  }
  return [a.x ?? 540, a.y ?? 1200, false];
}

function historiaCena(c, t, d) {
  const hora = c.hora ?? "dia";
  let s = (PALCOS[c.palco] ?? PALCOS.estrada)(t, hora, c);
  const camadas = [...(c.objetos ?? []).map((o) => ({ ...o, _obj: true })), ...(c.atores ?? [])].sort((a, b) => (a.y ?? 1200) - (b.y ?? 1200));
  camadas.forEach((a, k) => {
    const surge = a.surge !== undefined ? pop(t, a.surge) : 1;
    if (surge <= 0) return;
    if (a.ate !== undefined && t > a.ate) return;
    if (a._obj) {
      const [x, y] = posicao(a, t);
      s += g(x, y + (a.flutua ? Math.sin(t * 2) * 12 : 0), (a.esc ?? 1) * surge, (OBJETOS[a.o] ?? (() => ""))(a, t, c));
      return;
    }
    const [x, y, andando] = posicao(a, t);
    const acao = andando ? (a.corre ? "corre" : "anda") : noTempo(a.acao, t, "parado");
    const ator = { ...a, _acao: acao };
    s += g(x, y + (a.voa ? Math.sin(t * 2 + k) * 14 : 0), (a.esc ?? 1) * 1.35 * surge, figura(ator, t, k + 1));
  });
  if (c.efeito === "luz") s += luz(c.luzX ?? 540, c.luzY ?? 380, 70, t);
  if (c.efeito === "brilho") for (let i = 0; i < 16; i++) { const a = t * 0.6 + i * 0.39; s += brilhinho(540 + Math.cos(a) * 380, 900 + Math.sin(a) * 260, 0.7, t * 90 + i * 20, 0.8); }
  if (c.efeito === "chuva" || c.tempestade) for (let i = 0; i < 60; i++) { const x = (sem(i) * 1200 + t * 200) % 1200 - 60, y = (sem(i + 7) * 1400 + t * 1400) % 1400; s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-14 40" stroke="#cfe3f5" stroke-width="4" opacity=".6"/>`; }
  if (c.efeito === "noite") s += `<rect width="${W}" height="${H}" fill="#0b1230" opacity=".45"/>`;
  return s;
}
