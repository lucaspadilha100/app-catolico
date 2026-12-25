const W = 1080, H = 1920;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => { x = cl(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
const lerp = (a, b, x) => a + (b - a) * x;
const pop = (t, ini, dur = 0.6) => {
  const x = cl((t - ini) / dur);
  if (x <= 0) return 0;
  const c = 1.7;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const sem = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const g = (x, y, s, conteudo, rot = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(3)})">${conteudo}</g>`;
const pisca = (t, k) => ((t + sem(k) * 3) % (2.6 + sem(k + 1) * 1.4)) < 0.13;
const respira = (t, k) => 1 + 0.018 * Math.sin(t * 2.4 + k * 1.7);
const pulo = (t, ini, alt = 50, dur = 0.55) => { const x = (t - ini) / dur; return x > 0 && x < 1 ? -alt * Math.sin(Math.PI * x) : 0; };

const COR = { ouro: "#f4c95d", ouro2: "#ffe7a3", creme: "#fbf0dd", pele: "#f1c9a0", pele2: "#c98f63", marrom: "#7a4b2a", azul: "#3f6fb5", verde: "#5a9a5b", verde2: "#3f7a45", tinta: "#3a2414" };

const defs = `<defs>
<radialGradient id="brilho"><stop offset="0" stop-color="#fff8dc" stop-opacity="1"/><stop offset=".35" stop-color="${COR.ouro}" stop-opacity=".85"/><stop offset="1" stop-color="${COR.ouro}" stop-opacity="0"/></radialGradient>
<radialGradient id="quente"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="sombra"><stop offset="0" stop-color="#03040a" stop-opacity=".95"/><stop offset="1" stop-color="#03040a" stop-opacity="0"/></radialGradient>
<linearGradient id="ceuNoite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1530"/><stop offset="1" stop-color="#2a3b6b"/></linearGradient>
<linearGradient id="ceuTarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a46a"/><stop offset="1" stop-color="#fde3b0"/></linearGradient>
<linearGradient id="ceuDia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f0"/><stop offset="1" stop-color="#fde3b0"/></linearGradient>
<linearGradient id="rodape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f1c" stop-opacity="0"/><stop offset=".25" stop-color="#0b0f1c" stop-opacity=".82"/><stop offset="1" stop-color="#0b0f1c" stop-opacity=".95"/></linearGradient>
</defs>`;

function estrelas(t, n = 60, alt = 1150) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = sem(i) * W, y = sem(i + 99) * alt, r = 2 + sem(i + 7) * 4;
    const o = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + sem(i + 3) * 1.6) + i));
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * (0.8 + 0.3 * o)).toFixed(1)}" fill="#fff6d8" opacity="${o.toFixed(2)}"/>`;
  }
  return s;
}

function cadente(t, ini, x0, y0) {
  const x = (t - ini) / 1.1;
  if (x <= 0 || x >= 1) return "";
  const cx = x0 + 520 * x, cy = y0 + 260 * x;
  return `<path d="M${cx} ${cy} L${cx - 180} ${cy - 90}" stroke="#fff6d8" stroke-width="5" stroke-linecap="round" opacity="${(1 - x).toFixed(2)}"/><circle cx="${cx}" cy="${cy}" r="7" fill="#fff"/>`;
}

function luz(cx, cy, r, t, raios = true) {
  const pulsa = 1 + 0.06 * Math.sin(t * 3);
  let s = `<circle cx="${cx}" cy="${cy}" r="${r * 2.7 * pulsa}" fill="url(#brilho)" opacity=".55"/>`;
  if (raios) {
    let p = "";
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + t * 0.3;
      const R = r * (2.1 + 0.5 * Math.sin(t * 2 + i * 1.3));
      p += `M${cx} ${cy} L${(cx + Math.cos(a - 0.06) * R).toFixed(1)} ${(cy + Math.sin(a - 0.06) * R).toFixed(1)} L${(cx + Math.cos(a + 0.06) * R).toFixed(1)} ${(cy + Math.sin(a + 0.06) * R).toFixed(1)}Z`;
    }
    s += `<path d="${p}" fill="${COR.ouro2}" opacity=".38"/>`;
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${r * pulsa}" fill="url(#brilho)"/><circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="#fffbea"/>`;
}

function olhos(t, k, dx = 11) {
  if (pisca(t, k)) return `<path d="M${-dx - 6} -4 h12 M${dx - 6} -4 h12" stroke="${COR.tinta}" stroke-width="4" stroke-linecap="round"/>`;
  return `<ellipse cx="${-dx}" cy="-4" rx="4.5" ry="5.5" fill="${COR.tinta}"/><ellipse cx="${dx}" cy="-4" rx="4.5" ry="5.5" fill="${COR.tinta}"/><circle cx="${-dx + 1.5}" cy="-6" r="1.6" fill="#fff"/><circle cx="${dx + 1.5}" cy="-6" r="1.6" fill="#fff"/>`;
}
const bochechas = `<circle cx="-21" cy="10" r="7" fill="#f08f8f" opacity=".45"/><circle cx="21" cy="10" r="7" fill="#f08f8f" opacity=".45"/>`;
const sorriso = (aberto = false) => aberto ? `<path d="M-10 13 q10 14 20 0 z" fill="#7a2a1a"/>` : `<path d="M-9 13 q9 8 18 0" stroke="${COR.tinta}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

function pessoa(t, k, cor, pele, cabelo, o = {}) {
  const alegria = o.alegria ?? 0;
  const braco = lerp(30, -60, alegria) + Math.sin(t * 6 + k) * 8 * alegria;
  const b = respira(t, k);
  return `<g transform="scale(1 ${b.toFixed(3)})">
  <g transform="translate(-40 58) rotate(${180 - braco})"><rect x="0" y="-10" width="56" height="20" rx="10" fill="${cor}"/><circle cx="58" cy="0" r="11" fill="${pele}"/></g>
  <g transform="translate(40 58) rotate(${braco})"><rect x="0" y="-10" width="56" height="20" rx="10" fill="${cor}"/><circle cx="58" cy="0" r="11" fill="${pele}"/></g>
  <path d="M-48 125 Q-46 40 0 32 Q46 40 48 125 Z" fill="${cor}"/>
  <ellipse cx="-18" cy="128" rx="16" ry="9" fill="#3b2a20"/><ellipse cx="18" cy="128" rx="16" ry="9" fill="#3b2a20"/></g>
  <g transform="translate(0 ${(Math.sin(t * 2.4 + k) * 2).toFixed(1)}) rotate(${(Math.sin(t * 1.3 + k) * 4).toFixed(1)})">
  <circle cx="0" cy="0" r="38" fill="${pele}"/>
  <path d="M-39 -4 Q-37 -46 0 -43 Q37 -46 39 -4 Q30 -26 0 -26 Q-30 -26 -39 -4Z" fill="${cabelo}"/>
  ${olhos(t, k)}${bochechas}${sorriso(alegria > 0.5)}</g>
  ${o.coracao > 0 ? `<g transform="translate(0 80) scale(${o.coracao.toFixed(3)})"><circle r="${36 + 4 * Math.sin(t * 5)}" fill="url(#brilho)"/><path d="M0 12 C-22 -4 -14 -20 0 -10 C14 -20 22 -4 0 12Z" fill="#ff7a7a"/></g>` : ""}`;
}

function joao(t, o = {}) {
  const anda = o.andando ? 1 : 0;
  const passo = Math.sin(t * 9);
  const bob = -Math.abs(passo) * 14 * anda;
  const ang = lerp(40, -60, o.braco ?? 0) + (o.braco ? Math.sin(t * 5) * 10 : 0);
  return `<g transform="translate(0 ${bob.toFixed(1)})">
  <ellipse cx="${-22 + passo * 18 * anda}" cy="254" rx="24" ry="12" fill="#4a2e17"/><ellipse cx="${22 - passo * 18 * anda}" cy="254" rx="24" ry="12" fill="#4a2e17"/>
  <g transform="rotate(${(passo * 5 * anda).toFixed(1)} -89 250)"><rect x="-95" y="-10" width="12" height="265" rx="6" fill="#6b4423"/></g>
  <g transform="scale(1 ${respira(t, 9).toFixed(3)})"><path d="M-70 250 Q-64 70 0 60 Q64 70 70 250 Z" fill="#a0703f"/>
  <path d="M-62 250 L-40 130 L-18 250Z M18 250 L40 130 L62 250Z" fill="#8a5c30" opacity=".55"/>
  <rect x="-66" y="150" width="132" height="16" rx="8" fill="#5a3a1e"/></g>
  <g transform="translate(40 95) rotate(${ang.toFixed(1)})"><rect x="0" y="-12" width="100" height="24" rx="12" fill="#a0703f"/><circle cx="104" cy="0" r="15" fill="${COR.pele2}"/></g>
  <circle cx="-88" cy="120" r="15" fill="${COR.pele2}"/>
  <g transform="rotate(${(Math.sin(t * 1.6) * 3).toFixed(1)})">
  <circle cx="0" cy="0" r="48" fill="${COR.pele2}"/>
  <path d="M-50 -2 Q-52 -58 0 -56 Q52 -58 50 -2 Q44 -36 0 -34 Q-44 -36 -50 -2Z" fill="#3b2412"/>
  <path d="M-42 8 Q-40 64 0 68 Q40 64 42 8 Q30 30 0 32 Q-30 30 -42 8Z" fill="#3b2412"/>
  ${olhos(t, 9, 15)}
  ${o.boca ? `<ellipse cx="0" cy="22" rx="10" ry="${(8 + 5 * Math.abs(Math.sin(t * 11))).toFixed(1)}" fill="#5a1f12"/>` : `<path d="M-10 20 q10 7 20 0" stroke="#2a170a" stroke-width="4" fill="none" stroke-linecap="round"/>`}</g></g>`;
}

function casa(w, h, porta) {
  const luzJanela = 1 - porta;
  const pw = 44 * (1 - porta);
  return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="10" fill="#e6c79a"/>
  <path d="M${-w / 2 - 18} ${-h + 6} L0 ${-h - w * 0.45} L${w / 2 + 18} ${-h + 6}Z" fill="#b5653f"/>
  <rect x="${w / 4 - 8}" y="${-h - w * 0.32}" width="22" height="50" fill="#9c5434"/>
  ${luzJanela > 0.05 ? `<circle cx="0" cy="-40" r="${90 * luzJanela}" fill="url(#quente)" opacity="${luzJanela.toFixed(2)}"/>` : ""}
  <rect x="-22" y="-80" width="44" height="80" rx="20" fill="${porta > 0.98 ? "#6b4423" : "#ffcf70"}"/>
  ${porta < 0.98 ? `<rect x="-22" y="-80" width="${(44 - pw).toFixed(1)}" height="80" rx="6" fill="#6b4423"/>` : `<circle cx="12" cy="-38" r="4" fill="#d9a94a"/>`}
  ${[w / 4, -w / 4].map((x) => `<rect x="${x - 18}" y="${-h + 34}" width="36" height="36" rx="6" fill="${luzJanela > 0.5 ? COR.ouro : "#2b3150"}"/><path d="M${x} ${-h + 34} v36 M${x - 18} ${-h + 52} h36" stroke="#8a5c30" stroke-width="3"/>`).join("")}`;
}

function bebe(t, brilho = 1) {
  const mao = Math.sin(t * 4) * 8;
  const dorme = Math.sin(t * 0.7) > 0.3;
  return `<circle cx="0" cy="-12" r="${70 + 8 * Math.sin(t * 2)}" fill="url(#brilho)" opacity="${(0.85 * brilho).toFixed(2)}"/>
  <circle cx="-30" cy="-26" r="${42 + 2 * Math.sin(t * 3)}" fill="none" stroke="${COR.ouro}" stroke-width="6" opacity="${brilho.toFixed(2)}"/>
  <ellipse cx="6" cy="18" rx="64" ry="27" fill="#fffaf0"/>
  <path d="M-20 10 Q20 0 60 14" stroke="#efe3cc" stroke-width="5" fill="none"/>
  <circle cx="${8 + mao}" cy="${2 - Math.abs(mao) * 0.6}" r="9" fill="${COR.pele}"/>
  <circle cx="-30" cy="0" r="25" fill="${COR.pele}"/>
  <path d="M-48 -12 Q-30 -28 -12 -12" stroke="#c48a3f" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${dorme || pisca(t, 40) ? `<path d="M-41 -1 q5 4 10 0 M-28 -1 q5 4 10 0" stroke="${COR.tinta}" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<circle cx="-36" cy="-1" r="3.2" fill="${COR.tinta}"/><circle cx="-23" cy="-1" r="3.2" fill="${COR.tinta}"/>`}
  <circle cx="-44" cy="8" r="5" fill="#f08f8f" opacity=".5"/><circle cx="-16" cy="8" r="5" fill="#f08f8f" opacity=".5"/>
  <path d="M-35 11 q5 4 10 0" stroke="${COR.tinta}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}

function manjedoura(t, brilho) {
  return `${bebe(t, brilho)}<path d="M-110 30 L110 30 L80 100 L-80 100Z" fill="#9a6435"/>
  <path d="M-80 52 L80 52 M-86 74 L86 74" stroke="#7a4b2a" stroke-width="5"/>
  <path d="M-104 30 Q-80 6 -60 30 Q-40 10 -20 30 Q4 6 24 30 Q50 8 70 30 Q92 10 110 30" fill="#f2d27a"/>
  <path d="M-90 95 L-60 150 M90 95 L60 150 M-90 150 L-50 95 M90 150 L50 95" stroke="#7a4b2a" stroke-width="12" stroke-linecap="round"/>`;
}

function maria(t) {
  const inclina = 6 + Math.sin(t * 1.2) * 3;
  return `<g transform="scale(1 ${respira(t, 21).toFixed(3)})"><path d="M-80 230 Q-80 40 0 20 Q80 40 80 230Z" fill="${COR.azul}"/>
  <path d="M-46 230 Q-40 90 0 80 Q40 90 46 230Z" fill="#f4efe6"/>
  <g transform="translate(36 110) rotate(${(-20 + Math.sin(t * 1.5) * 6).toFixed(1)})"><rect x="0" y="-11" width="70" height="22" rx="11" fill="${COR.azul}"/><circle cx="72" cy="0" r="12" fill="${COR.pele}"/></g></g>
  <g transform="rotate(${inclina.toFixed(1)})">
  <circle cx="0" cy="0" r="42" fill="${COR.pele}"/>
  <path d="M-58 44 Q-62 -50 0 -58 Q62 -50 58 44 Q48 -30 0 -34 Q-48 -30 -58 44Z" fill="${COR.azul}"/>
  <path d="M-30 -32 Q0 -40 30 -32" stroke="#6b3b1b" stroke-width="10" fill="none" stroke-linecap="round"/>
  ${olhos(t, 21)}${bochechas}${sorriso()}</g>`;
}

function jose(t) {
  const inclina = -6 + Math.sin(t * 1.1 + 1) * 3;
  return `<g transform="scale(1 ${respira(t, 33).toFixed(3)})"><path d="M-80 240 Q-80 50 0 34 Q80 50 80 240Z" fill="#8a5a33"/>
  <path d="M-80 240 Q-60 120 -20 90 L-10 240Z" fill="#c0874d"/>
  <rect x="88" y="-20" width="12" height="270" rx="6" fill="#6b4423"/>
  <circle cx="94" cy="120" r="14" fill="${COR.pele}"/></g>
  <g transform="rotate(${inclina.toFixed(1)})">
  <circle cx="0" cy="0" r="44" fill="${COR.pele}"/>
  <path d="M-46 -2 Q-48 -54 0 -52 Q48 -54 46 -2 Q40 -32 0 -30 Q-40 -32 -46 -2Z" fill="#5a3a1e"/>
  <path d="M-38 10 Q-36 58 0 60 Q36 58 38 10 Q28 30 0 32 Q-28 30 -38 10Z" fill="#5a3a1e"/>
  ${olhos(t, 33)}${sorriso()}</g>`;
}

function boi(t) {
  const cab = Math.sin(t * 1.4) * 5;
  const rabo = Math.sin(t * 3) * 18;
  return `<path d="M100 20 q30 ${(30 + rabo).toFixed(1)} 20 70" stroke="#a9845f" stroke-width="10" fill="none" stroke-linecap="round"/>
  <ellipse cx="0" cy="40" rx="110" ry="62" fill="#c9a27a"/><ellipse cx="20" cy="30" rx="40" ry="26" fill="#e3c7a7"/>
  <g transform="translate(-100 10) rotate(${cab.toFixed(1)})"><ellipse cx="-10" cy="-10" rx="48" ry="40" fill="#c9a27a"/>
  <path d="M-40 -40 q-20 -20 -10 -36 M20 -40 q20 -20 10 -36" stroke="#f3ead8" stroke-width="10" fill="none" stroke-linecap="round"/>
  <ellipse cx="-28" cy="8" rx="24" ry="16" fill="#e8c7a6"/><circle cx="-34" cy="8" r="3" fill="#8a5c40"/><circle cx="-22" cy="8" r="3" fill="#8a5c40"/>
  ${pisca(t, 50) ? `<path d="M-30 -18 h12 M0 -18 h12" stroke="${COR.tinta}" stroke-width="3"/>` : `<circle cx="-24" cy="-18" r="5" fill="${COR.tinta}"/><circle cx="6" cy="-18" r="5" fill="${COR.tinta}"/>`}</g>`;
}

function burro(t) {
  const orelha = Math.sin(t * 2.2) * 10;
  const cab = Math.sin(t * 1.2 + 2) * 5;
  return `<path d="M-95 20 q-26 30 -18 70" stroke="#7d7a83" stroke-width="9" fill="none" stroke-linecap="round"/>
  <ellipse cx="0" cy="40" rx="100" ry="56" fill="#9d9aa3"/>
  <g transform="translate(96 -4) rotate(${cab.toFixed(1)})"><ellipse cx="0" cy="0" rx="42" ry="36" fill="#9d9aa3"/>
  <ellipse cx="-14" cy="-56" rx="12" ry="34" fill="#9d9aa3" transform="rotate(${(-14 - orelha).toFixed(1)} -14 -30)"/>
  <ellipse cx="16" cy="-56" rx="12" ry="34" fill="#9d9aa3" transform="rotate(${(14 + orelha * 0.6).toFixed(1)} 16 -30)"/>
  <ellipse cx="20" cy="18" rx="22" ry="15" fill="#c9c5cc"/>
  ${pisca(t, 60) ? `<path d="M-14 -8 h12 M10 -8 h10" stroke="${COR.tinta}" stroke-width="3"/>` : `<circle cx="-8" cy="-8" r="5" fill="${COR.tinta}"/><circle cx="14" cy="-8" r="5" fill="${COR.tinta}"/>`}</g>`;
}

function estabulo() {
  return `<path d="M-330 0 L-330 -360 L0 -560 L330 -360 L330 0Z" fill="#6b4423"/>
  <path d="M-290 0 L-290 -340 L0 -510 L290 -340 L290 0Z" fill="#3a2a2a"/>
  <path d="M-250 -60 L250 -60 M-250 -160 L250 -160" stroke="#4a3434" stroke-width="6"/>
  <path d="M-370 -350 L0 -585 L370 -350" stroke="#9a6435" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function morro(cor, y, amp, fase) {
  let d = `M0 ${H} L0 ${y.toFixed(1)}`;
  for (let x = 0; x <= W; x += 60) d += ` L${x} ${(y - amp * Math.sin((x / W) * Math.PI * 1.4 + fase)).toFixed(1)}`;
  return `<path d="${d} L${W} ${H}Z" fill="${cor}"/>`;
}

function arvore(t, k) {
  const v = Math.sin(t * 1.5 + k) * 3;
  return `<rect x="-14" y="-10" width="28" height="90" rx="8" fill="${COR.marrom}"/><g transform="rotate(${v.toFixed(1)} 0 -10)"><circle cx="0" cy="-60" r="70" fill="${COR.verde2}"/><circle cx="-40" cy="-30" r="44" fill="${COR.verde}"/><circle cx="40" cy="-34" r="46" fill="${COR.verde}"/><circle cx="-20" cy="-80" r="12" fill="#e2585b"/><circle cx="30" cy="-50" r="12" fill="#e2585b"/></g>`;
}

function nuvem(s) {
  return `<g opacity=".92"><circle cx="0" cy="0" r="${50 * s}" fill="#fff"/><circle cx="${55 * s}" cy="${-20 * s}" r="${60 * s}" fill="#fff"/><circle cx="${115 * s}" cy="0" r="${48 * s}" fill="#fff"/><rect x="0" y="${-10 * s}" width="${115 * s}" height="${58 * s}" fill="#fff"/></g>`;
}

function passaro(t) {
  const a = Math.sin(t * 9) * 16;
  return `<path d="M-30 ${a.toFixed(1)} Q-15 -12 0 0 Q15 -12 30 ${a.toFixed(1)}" stroke="#2b2b3a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
}

function flor(t, k, cor) {
  let p = "";
  for (let i = 0; i < 5; i++) p += `<circle cx="${(Math.cos((i / 5) * 6.283) * 14).toFixed(1)}" cy="${(Math.sin((i / 5) * 6.283) * 14).toFixed(1)}" r="11" fill="${cor}"/>`;
  return `<rect x="-3" y="0" width="6" height="40" fill="${COR.verde2}"/><g transform="rotate(${(Math.sin(t * 2 + k) * 12).toFixed(1)})">${p}<circle r="9" fill="${COR.ouro}"/></g>`;
}

function tabuas() {
  const tb = (x) => `<path d="M${x - 70} 160 L${x - 70} -60 Q${x - 70} -130 ${x} -130 Q${x + 70} -130 ${x + 70} -60 L${x + 70} 160Z" fill="#cfc6b8" stroke="#9e9384" stroke-width="8"/>` +
    [-60, -20, 20, 60, 100].map((y) => `<rect x="${x - 45}" y="${y}" width="90" height="10" rx="5" fill="#9e9384"/>`).join("");
  return tb(-76) + tb(76);
}

function brilhinho(x, y, s, rot, o) {
  return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${rot.toFixed(0)}) scale(${s.toFixed(2)})" opacity="${o.toFixed(2)}"><path d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5Z" fill="${COR.ouro2}"/></g>`;
}

function vagalumes(t, n = 14) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = sem(i + 500) * W + Math.sin(t * 0.6 + i) * 40, y = 700 + sem(i + 600) * 500 + Math.cos(t * 0.8 + i) * 30;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5" fill="${COR.ouro2}" opacity="${(0.3 + 0.6 * Math.abs(Math.sin(t * 2 + i))).toFixed(2)}"/>`;
  }
  return s;
}

const ceuNoite = (t) => `<rect width="${W}" height="${H}" fill="url(#ceuNoite)"/>${estrelas(t)}`;
const chao = (cor = "#2c3a2e") => `<path d="M0 1150 Q270 1120 540 1150 T1080 1140 L1080 ${H} L0 ${H}Z" fill="${cor}"/>`;
const POVO = [["#e07a5f", COR.pele, "#4a2c17"], ["#81b29a", COR.pele2, "#1f1309"], ["#3d5a80", COR.pele, "#c48a3f"], ["#f2cc8f", "#8d5a3b", "#1f1309"], ["#9b6fb0", COR.pele, "#6b3b1b"]];

const CENAS = {
  titulo(t, d, c = {}) {
    return ceuNoite(t) + cadente(t, 1.2, 100, 200) + cadente(t, 3.4, 420, 120) + luz(540, 620, 90 * pop(t, 0.2, 1.2), t) +
      `<g opacity="${ease((t - 0.4) / 0.8).toFixed(2)}" transform="translate(0 ${(30 * (1 - ease((t - 0.4) / 0.8))).toFixed(1)})"><text x="540" y="980" text-anchor="middle" font-family="Inter" font-weight="700" font-size="40" letter-spacing="10" fill="${COR.ouro}">${c.rotulo ?? "EVANGELHO DE NATAL"}</text>
      <text x="540" y="1100" text-anchor="middle" font-family="Literata" font-weight="600" fill="#fff" font-size="${c.tamanho ?? ((c.titulo ?? "").length > 20 ? 70 : 92)}">${c.titulo ?? "O Verbo se fez carne"}</text>
      <text x="540" y="1190" text-anchor="middle" font-family="Inter" font-weight="500" font-size="44" fill="rgba(255,255,255,.8)">${c.referencia ?? "Jo 1,1-18"}</text></g>`;
  },
  principio(t, d) {
    const r = lerp(20, 130, ease(t / (d * 0.7)));
    let s = `<rect width="${W}" height="${H}" fill="#070b18"/><g opacity="${(0.7 * ease(t / 2)).toFixed(2)}">${estrelas(t, 40, 1300)}</g>`;
    for (let i = 0; i < 3; i++) {
      const rr = (t * 160 + i * 220) % 660;
      s += `<circle cx="540" cy="640" r="${rr.toFixed(0)}" fill="none" stroke="${COR.ouro}" stroke-width="3" opacity="${(0.35 * (1 - rr / 660)).toFixed(2)}"/>`;
    }
    return s + luz(540, 640, r, t);
  },
  criacao(t) {
    const k = ease(t / 1.4);
    const sol = lerp(1100, 380, ease(t / 2.2));
    let s = `<rect width="${W}" height="${H}" fill="url(#ceuDia)" opacity="${k.toFixed(2)}"/><rect width="${W}" height="${H}" fill="#070b18" opacity="${(1 - k).toFixed(2)}"/>`;
    s += luz(780, sol, 80, t, true);
    s += g(((t * 40) % 1400) - 300, 300, 1, nuvem(1)) + g(((t * 25 + 700) % 1400) - 300, 470, 1, nuvem(0.7));
    s += morro("#8cc084", 1150 + 400 * (1 - ease((t - 0.5) / 1)), 70, 0.4) + morro(COR.verde, 1250 + 400 * (1 - ease((t - 0.8) / 1)), 50, 2.1);
    [[200, 1130, 1.6], [880, 1180, 1.9], [600, 1230, 2.2]].forEach(([x, y, i], j) => { s += g(x, y, pop(t, i), arvore(t, j)); });
    [[120, 1215, "#ff9fb2", 2.6], [400, 1235, "#fff1a6", 2.8], [770, 1240, "#b4a7ff", 3.0], [980, 1220, "#ffb37a", 3.2]].forEach(([x, y, c, i], j) => { s += g(x, y, pop(t, i), flor(t, j, c)); });
    for (let i = 0; i < 4; i++) {
      const ini = 2.2 + i * 0.3;
      if (t > ini) s += g(-100 + (t - ini) * 300, 560 + i * 55 + Math.sin(t * 2 + i) * 25, 1 - i * 0.12, passaro(t + i));
    }
    if (t > 3.4) s += g(300 + Math.sin(t * 2) * 40, 1180 - Math.abs(Math.sin(t * 4)) * 40, 0.8 * pop(t, 3.4), `<ellipse rx="34" ry="26" fill="#fff"/><circle cx="26" cy="-20" r="18" fill="#fff"/><circle cx="32" cy="-22" r="3" fill="${COR.tinta}"/><ellipse cx="18" cy="-42" rx="6" ry="16" fill="#fff"/><ellipse cx="30" cy="-42" rx="6" ry="16" fill="#fff"/>`);
    return s;
  },
  trevas(t, d) {
    const k = ease(t / 1.2);
    let s = CENAS.criacao(8) + `<rect width="${W}" height="${H}" fill="#060914" opacity="${(0.9 * k).toFixed(2)}"/>`;
    const r = lerp(30, 150, ease((t - 0.8) / (d * 0.6)));
    s += `<circle cx="540" cy="760" r="${(r * 3.2).toFixed(0)}" fill="url(#brilho)" opacity=".25"/>`;
    s += luz(540, 760, r, t);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 6.283 + t * 0.5, R = r * 2.2 + 120 + Math.sin(t * 2 + i) * 30;
      s += `<circle cx="${(540 + Math.cos(a) * R).toFixed(0)}" cy="${(760 + Math.sin(a) * R).toFixed(0)}" r="110" fill="url(#sombra)" opacity="${(0.8 * k).toFixed(2)}"/>`;
    }
    return s;
  },
  joao(t) {
    const x = lerp(-200, 330, ease(t / 2.4));
    return ceuNoite(t) + chao() + vagalumes(t) + luz(820, 640, 90, t) + g(x, 860, 1.15, joao(t, { andando: t < 2.3, braco: ease((t - 2.5) / 0.8) }));
  },
  vila(t, d) {
    const lx = lerp(-100, 1180, cl(t / (d * 0.92)));
    let s = ceuNoite(t) + chao("#33402f");
    [[150, 1170, 200, 220], [400, 1190, 230, 260], [660, 1170, 200, 230], [920, 1190, 220, 250]].forEach(([x, y, w, h]) => {
      const porta = ease((lx - x - 40) / 70);
      const tremor = porta > 0 && porta < 1 ? Math.sin(t * 40) * 3 : 0;
      s += g(x + tremor, y, 1, casa(w, h, porta));
    });
    s += luz(lx, 820 + Math.sin(t * 4) * 20, 60, t);
    return s;
  },
  filhos(t) {
    let s = ceuNoite(t) + chao() + luz(540, 560, 85, t);
    POVO.forEach(([c, p, h], i) => {
      const ini = 0.8 + i * 0.7;
      const x = 140 + i * 200, y = 1040 + (i % 2) * 70;
      const alegria = ease((t - ini) / 0.4);
      const salto = pulo(t, ini, 60) + (alegria > 0.99 ? pulo((t - ini) % 2.2, 1.2, 25, 0.45) : 0);
      s += g(x, y + salto, 1.25, pessoa(t, i, c, p, h, { coracao: pop(t, ini), alegria }));
    });
    return s;
  },
  verbo(t) {
    const estrela = lerp(-200, 360, ease(t / 1.6));
    let s = ceuNoite(t) + chao("#2e3a2b");
    s += `<path d="M540 ${estrela.toFixed(0)} L380 1200 L700 1200Z" fill="${COR.ouro2}" opacity="${(0.18 * ease((t - 1.4) / 1)).toFixed(2)}"/>`;
    s += luz(540, estrela, 46, t);
    s += g(540, 1290, 1, estabulo());
    s += g(300, 1250, 0.9 * pop(t, 1.2), boi(t)) + g(790, 1250, 0.9 * pop(t, 1.4), burro(t));
    s += g(330, 960, 0.95 * pop(t, 0.6), maria(t)) + g(760, 950, 0.95 * pop(t, 0.8), jose(t));
    s += g(540, 1160, 1.1 * pop(t, 1.8), manjedoura(t, ease((t - 2) / 1)));
    for (let i = 0; i < 8; i++) {
      const a = t * 0.8 + i * 0.785, R = 150 + 20 * Math.sin(t * 2 + i);
      if (t > 2.6) s += brilhinho(540 + Math.cos(a) * R * 1.3, 1130 + Math.sin(a) * R * 0.5, 0.7, t * 90 + i * 40, 0.8 * ease((t - 2.6) / 0.6));
    }
    return s;
  },
  testemunho(t, d) {
    return CENAS.verbo(8 + t) + `<rect width="${W}" height="${H}" fill="#060914" opacity=".25"/>` +
      g(lerp(-160, 120, ease(t / 1.4)), 990, 0.95, joao(t, { andando: t < 1.3, braco: ease((t - 1.4) / 0.6), boca: t > 1.4 && t < d - 1.5 }));
  },
  graca(t) {
    let s = ceuNoite(t) + chao() + luz(720, 600, 80, t);
    s += g(250, 900, pop(t, 0.3) * 0.9, tabuas(), Math.sin(t * 1.5) * 2);
    s += `<text x="250" y="1110" text-anchor="middle" font-family="Inter" font-weight="700" font-size="36" fill="rgba(255,255,255,.8)" opacity="${ease((t - 0.8) / 0.6).toFixed(2)}">Moisés</text>`;
    for (let i = 0; i < 36; i++) {
      const x = 470 + sem(i + 300) * 560 + Math.sin(t * 2 + i) * 20, vel = 160 + sem(i + 40) * 160;
      const y = ((t * vel + sem(i + 9) * 1400) % 1300) - 120;
      if (t > 1.8) s += brilhinho(x, y, 0.6 + sem(i) * 0.6, t * 120 + i * 30, 0.9);
    }
    POVO.slice(0, 3).forEach(([c, p, h], i) => {
      const alegria = ease((t - 2.6 - i * 0.2) / 0.5);
      s += g(570 + i * 175, 1090 + pulo((t + i * 0.5) % 1.6, 0.6, 30 * alegria, 0.5), 1.1 * pop(t, 1.6 + i * 0.3), pessoa(t, i + 10, c, p, h, { alegria, coracao: alegria }));
    });
    return s;
  },
  filho(t, d) {
    let s = ceuNoite(t) + chao("#2e3a2b") + cadente(t, 2, 150, 150) + luz(540, 380, 46, t);
    s += `<circle cx="540" cy="1100" r="${lerp(0, 760, ease(t / d)).toFixed(0)}" fill="url(#brilho)" opacity=".35"/>`;
    s += g(540, 1160, 1.5, manjedoura(t, 1));
    for (let i = 0; i < 12; i++) {
      const a = t * 0.5 + i * 0.524, R = 260 + 30 * Math.sin(t * 1.5 + i);
      s += brilhinho(540 + Math.cos(a) * R, 1080 + Math.sin(a) * R * 0.6, 0.6, t * 80 + i * 30, 0.75);
    }
    return s;
  },
  fim(t, d, c = {}) {
    return `<rect width="${W}" height="${H}" fill="${COR.creme}"/>
      ${g(540, 670, pop(t, 0.1, 0.7), `<image href="SIMBOLO" x="-110" y="-110" width="220" height="220"/>`)}
      <g opacity="${ease((t - 0.4) / 0.6).toFixed(2)}"><text x="540" y="960" text-anchor="middle" font-family="Literata" font-weight="600" font-size="84" fill="#341E0D">Minha Igrejinha</text>
      <text x="540" y="1090" text-anchor="middle" font-family="Inter" font-weight="500" font-size="48" fill="rgba(52,30,13,.8)">${c.linha1 ?? "Feliz e santo Natal."}</text>
      <text x="540" y="1160" text-anchor="middle" font-family="Inter" font-weight="500" font-size="48" fill="rgba(52,30,13,.8)">${c.linha2 ?? "O Evangelho de cada dia no app."}</text>
      <text x="540" y="1320" text-anchor="middle" font-family="Inter" font-weight="600" font-size="46" fill="#A9792A">Link no perfil: @minhaigrejinhaapp</text></g>`;
  },
};

function legenda(texto, ref, t) {
  if (!texto) return "";
  return `<foreignObject x="60" y="1330" width="960" height="470"><div xmlns="http://www.w3.org/1999/xhtml" class="leg" style="opacity:${ease(t / 0.5).toFixed(2)}"><p>${texto}</p>${ref ? `<b>${ref}</b>` : ""}</div></foreignObject>`;
}

window.montar = function (roteiro, simbolo) {
  const svg = document.getElementById("tela");
  const inicio = [];
  let acc = 0;
  for (const c of roteiro) { inicio.push(acc); acc += c.dur; }
  const desenha = (i, t) => {
    const c = roteiro[i];
    const z = c.cena === "fim" ? 1 : 1 + 0.07 * ease(t / c.dur);
    const px = c.cena === "fim" ? 0 : Math.sin(i * 1.7) * 18 * ease(t / c.dur);
    const arte = c.palco ? historiaCena(c, t, c.dur) : CENAS[c.cena](t, c.dur, c);
    return `<g transform="translate(${(540 + px).toFixed(1)} 820) scale(${z.toFixed(4)}) translate(-540 -820)">${arte.replace("SIMBOLO", simbolo)}</g>`;
  };
  window.total = acc;
  window.quadro = function (T) {
    let i = 0;
    while (i < roteiro.length - 1 && T >= inicio[i + 1]) i++;
    const t = T - inicio[i];
    const c = roteiro[i];
    let s = defs;
    const FADE = 0.7;
    if (i > 0 && t < FADE) s += desenha(i - 1, roteiro[i - 1].dur + t) + `<g opacity="${ease(t / FADE).toFixed(3)}">${desenha(i, t)}</g>`;
    else s += desenha(i, t);
    if (c.cena !== "fim") {
      s += `<rect x="0" y="1290" width="${W}" height="${H - 1290}" fill="url(#rodape)"/>`;
      s += legenda(c.texto, c.ref, t);
      s += `<text x="540" y="1840" text-anchor="middle" font-family="Inter" font-weight="600" font-size="32" fill="rgba(255,255,255,.75)">Minha Igrejinha</text>`;
    }
    svg.innerHTML = s;
    const leg = svg.querySelector(".leg");
    if (leg) {
      let f = 50;
      const p = leg.querySelector("p");
      p.style.fontSize = f + "px";
      while (leg.scrollHeight > 460 && f > 32) { f -= 2; p.style.fontSize = f + "px"; }
    }
  };
};
