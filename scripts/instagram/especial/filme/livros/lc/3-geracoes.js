// inclui: ../mc/10-pecas.js
const zum = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
const vira3 = (c) => `<g transform="scale(-1 1)">${c}</g>`;
POSES.noPeito = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
POSES.carga = (t) => ({ d: [70, -196 + S(t * 3) * 2], e: [-70, -196 + S(t * 3) * 2], frente: 1 });
POSES.toca = (t) => ({ d: [66, -118 + S(t * 9) * 16], e: [28, -96], frente: 1 });
POSES.plaina = (t) => ({ d: [88 + S(t * 7) * 26, -88], e: [40 + S(t * 7) * 26, -90], frente: 1 });

// cada plano da lista: v = versículo, a = lugar do primeiro nome na fila, nomes = os nomes do plano.
// o nome i acende em d * (i + 0.12) / n; "foco" anda de nome em nome para a câmera
const lista = (v, a, nomes, cena, o = {}) => ({ f: v, ref: `Lc 3,${v}`, t: nomes.map((n) => `filho de ${n},`).join(" "), d: (t, d) => {
  const n = nomes.length, ini = (i) => d * (i + 0.12) / n;
  let foco = a - 1; nomes.forEach((_, i) => { foco += ease((t - ini(i) + 0.12) / 0.42); });
  return cena(t, d, { foco: Math.max(foco, -0.45), a, ini: (k) => (k < a ? -9 : k >= a + n ? 99 : ini(k - a)), n });
}, ...o });
const so = (v, nome, d, o = {}) => ({ f: v, ref: `Lc 3,${v}`, t: `filho de ${nome},`, d, pausa: 0.55, ...o });
const nome = (n, x, y, tam, t, ini, agora) => letreiro(n, x, y, tam, t, ini, agora ? OURO : "#fff", 0.03);
const titulo = (n, t, y = 330) => letreiro(n, 540, y, 150, t, 0.12, OURO, 0.04);
const linha = (pts, x, o = 1) => `<path d="${pts}" stroke="${OURO}" stroke-width="18" stroke-opacity="${0.28 * o}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pts}" stroke="#fff3c4" stroke-width="7" stroke-opacity="${o}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

// 1. o rolo que se abre: os nomes a tinta
const N1 = ["Heli", "Matat", "Levi", "Melqui", "Jane", "José"];
const cenaRolo = (t, d, { foco, ini }) => {
  const E = 560, cx = 540 + foco * E, c = [cx, 780, 1], ponta = cx + 640;
  return ret("#7a4f30") + cam(c, vezes(14, (i) => `<path d="M-2000 ${190 + i * 150} H7000" stroke="#694124" stroke-width="7"/>`) + `<rect x="-1500" y="470" width="${n1(ponta + 1500)}" height="560" fill="#000" opacity=".18"/><rect x="-1500" y="440" width="${n1(ponta + 1500)}" height="560" fill="#f7e8bf"/><path d="M-1500 476 H${n1(ponta)} M-1500 964 H${n1(ponta)}" stroke="#d9bd7c" stroke-width="8"/>`
    + linha(`M-1500 860 H${n1(Math.min(ponta - 40, cx + 150))}`) + N1.map((n, k) => { const u = cl((t - ini(k)) / 0.45), x = 540 + k * E; return u <= 0 ? "" : `<clipPath id="tinta${k}"><rect x="${x - 270}" y="560" width="${n1(540 * u)}" height="260"/></clipPath><text clip-path="url(#tinta${k})" x="${x}" y="765" text-anchor="middle" font-family="Literata" font-weight="700" font-size="170" fill="#4a2a14">${n}</text>` + clarao(x, 860, 70 * u, 0.9) + estrelinha(x, 860, 0.8 * u, t * 60) + (u < 1 ? g(x - 250 + 500 * u, 740 + S(t * 26) * 26, 2, `<path d="M0 0 Q16 -80 84 -140 Q78 -60 14 8Z" fill="#fff"/><path d="M0 0 L62 -104" stroke="#c9c2b4" stroke-width="4"/>`) : ""); }).join("")
    + `<rect x="${n1(ponta - 40)}" y="410" width="110" height="620" rx="40" fill="#e4c98f"/><rect x="${n1(ponta + 14)}" y="410" width="56" height="620" rx="28" fill="#a87b3c" opacity=".5"/><rect x="${n1(ponta)}" y="350" width="32" height="70" rx="12" fill="#6b3f1c"/><rect x="${n1(ponta)}" y="1020" width="32" height="70" rx="12" fill="#6b3f1c"/>` + g(cx - 300, 1200, 1.4, `<ellipse cy="6" rx="86" ry="14" fill="#000" opacity=".2"/><path d="M-60 0 Q-84 -80 -40 -110 H40 Q84 -80 60 0Z" fill="#3f6f8f"/><ellipse cy="-110" rx="42" ry="13" fill="#141a2a"/>`)) + clarao(540, 700, 900, 0.18);
};

// 2. a ovelha que pula de pedra em pedra
const N2 = ["Matatias", "Amós", "Naum", "Hesli", "Nage", "Maat", "Matatias", "Semei", "José", "Judá"];
const cenaPedras = (t, d, { foco, ini, a }) => {
  const E = 450, px = (k) => 540 + k * E, py = (k) => 1040 + (k % 2 ? 46 : 0), i0 = Math.floor(foco), q = foco - i0, x = px(foco), y = lerp(py(i0), py(i0 + 1), q) - 190 * 4 * q * (1 - q) * 0.9, c = [x, 780, 1];
  return cam(c, ceu("dia"), 0.05) + cam(c, vezes(7, (i) => nuvem(-300 + i * 520 + t * 12, 250 + (i % 2) * 90, 1)), 0.12) + cam(c, `<path d="M-1200 900 ${vezes(26, (i) => `Q${-1050 + i * 300} ${i % 2 ? 840 : 930} ${-900 + i * 300} 890`)} V1300 H-1200Z" fill="#a9d79a"/>` + vezes(16, (i) => g(-700 + i * 330, 905, 1 + (i % 3) * 0.2, arvore(t, i))), 0.5) + cam(c, `<rect x="-1500" y="940" width="9000" height="1500" fill="#4aa9d8"/><path d="M-1500 940 H7500" stroke="#dff3fd" stroke-width="10"/>${vezes(44, (i) => `<path d="M${n1(-1300 + i * 190 + S(t * 1.6 + i) * 26)} ${985 + (i * 67) % 330} q26 -14 52 0 t52 0" stroke="#bfe6f7" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`)}`
    + N2.map((n, k) => { const Y = py(k), l = t > ini(k) + 0.2; return `<ellipse cx="${px(k)}" cy="${Y + 30}" rx="150" ry="34" fill="#2d84b5"/><path d="M${px(k) - 140} ${Y + 26} Q${px(k) - 130} ${Y - 26} ${px(k)} ${Y - 28} Q${px(k) + 130} ${Y - 26} ${px(k) + 140} ${Y + 26}Z" fill="${l ? "#e9cf8f" : "#a59d98"}"/>` + (l ? clarao(px(k), Y - 30, 200, 0.5) + nome(n, px(k), 610 + (k % 2) * 76, n.length > 6 ? 96 : 116, t, ini(k) + 0.1, k === Math.round(foco)) : ""); }).join("")
    + (foco > 0 ? linha(`M${px(0)} ${py(0) - 34} ${vezes(9, (k) => (k + 1 <= foco ? `L${px(k + 1)} ${py(k + 1) - 34}` : ""))} L${n1(x)} ${n1(lerp(py(i0), py(i0 + 1), q) - 34)}`) : "") + g(x, y - 40, 1.75, ovelha(t * 1.4), q > 0.05 && q < 0.95 ? -14 + 28 * q : 0) + g(x + 330, 1210, 1.2, peixe(1), -30 + S(t * 5) * 30));
};

// 3. o muro que sobe
const N3 = ["Joanã", "Resa", "Zorobabel", "Salatiel", "Neri", "Melqui", "Adi", "Cosan", "Elmadã", "Her"];
const cenaMuro = (t, d, { foco, ini, a }) => {
  const c = [540, 780, lerp(1.03, 1, cl(foco / 9))], H = 172;
  return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 400, 800, 0.7) + nuvem(-80 + t * 12, 300, 1) + nuvem(800 + t * 9, 220, 0.8), 0.2) + cam(c, monte(980, 50, 1.6, "#c9b86a") + g(-330, 990, 1.4, palmeira(t)) + g(1400, 990, 1.4, palmeira(t + 1)), 0.6) + cam(c, `<path d="M-1200 1090 H2300 V2400 H-1200Z" fill="#dcb878"/>`
    + N3.map((n, k) => { const v = t - ini(k); if (v < 0) return ""; const r = Math.floor(k / 2), e = r % 2 ? 1 : -1, x = 540 + (k % 2 ? 1 : -1) * 252 + e * 14, y = 1104 - r * H - H / 2, q = cl(v / 0.26), yy = lerp(-200, y, q * q) - Math.max(0, S((v - 0.26) * 16)) * 16 * Math.exp(-(v - 0.26) * 9) * (v > 0.26 ? 1 : 0); return g(x, yy, 1, `<rect x="-246" y="${-H / 2 + 4}" width="492" height="${H - 8}" rx="16" fill="${["#e6c792", "#dcb57e", "#efd6a6"][k % 3]}"/><rect x="-246" y="${H / 2 - 30}" width="492" height="26" rx="12" fill="#000" opacity=".1"/>` + `<text y="34" text-anchor="middle" font-family="Literata" font-weight="700" font-size="${n.length > 7 ? 92 : 108}" fill="${k === Math.round(foco) ? "#a8431f" : "#6b4426"}">${n}</text>`) + (v > 0.24 && v < 0.8 ? vezes(6, (i) => `<circle cx="${n1(x + (i - 2.5) * 90)}" cy="${n1(y + H / 2 - 40 * (v - 0.24) - sem(i) * 20)}" r="${n1(26 * (1 - (v - 0.24) / 0.56))}" fill="#fff1cf" opacity=".7"/>`) : ""); }).join("")
    + P("homem", -260, 1200, 2, t, { pose: "bate", cara: "feliz", olhar: 0.7, cima: 0.3 }) + P("mulher2", 1270, 1200, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.4 }) + g(180, 1210, 1.2, ovelha(t)));
};

// 4. a caravana
const N4 = ["Jesus", "Eliezer", "Jorim", "Matat", "Levi", "Simeão", "Judá", "José", "Jona", "Eliacim"];
const cenaCaravana = (t, d, { foco, ini, a }) => {
  const E = 540, anda = a * 160 + t * 90, c = [540 - foco * E, 790, 1], ch = [540 + anda, 790, 1];
  return cam(ch, ceu("tarde"), 0.05) + cam([540, 780, 1], clarao(820, 520, 560, 0.9), 0.1) + cam(ch, vezes(16, (i) => g(-900 + i * 640, 990, 1 + (i % 3) * 0.3, `<path d="M-300 20 L0 -300 L300 20Z" fill="${i % 2 ? "#c9855a" : "#d9966a"}"/>`)), 0.2) + cam(ch, `<path d="M-2000 1090 ${vezes(44, (i) => `Q${-1850 + i * 300} ${i % 2 ? 1062 : 1104} ${-1700 + i * 300} 1086`)} V2400 H-2000Z" fill="#e0b06a"/>${vezes(40, (i) => `<ellipse cx="${-1600 + i * 260}" cy="${1190 + (i * 53) % 130}" rx="40" ry="9" fill="#000" opacity=".08"/>`)}`, 1)
    + cam(c, N4.map((n, k) => { const x = 540 - k * E, u = ini(k), ani = k % 3 === 1 ? g(0, 0, 1.75, jumento(t + k, 1)) : camelo(t, 1, k * 1.7, ["#b5332f", "#3f7f8a", "#8a5aa6", "#c98a2e"][k % 4], {}); return g(x, 1170, 1, (k % 3 === 1 ? ani : g(0, 0, 1.35, ani)) + `<path d="M-20 -260 V-640" stroke="#6b4426" stroke-width="13" stroke-linecap="round"/>` + (t < u ? "" : `<path d="M-250 -640 Q-120 ${n1(-656 + S(t * 4 + k) * 8)} 0 -640 T250 -640 L250 ${n1(-494 + S(t * 5 + k) * 6)} Q120 ${n1(-480 + S(t * 4 + k) * 8)} 0 -494 T-250 -494Z" fill="${["#b5332f", "#3f7f8a", "#8a5aa6", "#c98a2e"][k % 4]}" transform="translate(-20 0) scale(${n1(pop(t, u, 0.35) * 100) / 100} 1)"/>` + nome(n, -20, -568, 96, t, u + 0.05, k === Math.round(foco)))); }).join("") + linha(`M${540 - Math.max(0, foco) * E} 940 H1900`, 0, 0.9));
};

// 5. as lâmpadas na escada do palácio
const N5 = ["Meleia", "Mena", "Matatá", "Natã"];
const cenaLampadas = (t, d, { foco, ini }) => {
  const px = (k) => 540 + k * 430, py = (k) => 1080 - k * 120, c = [px(foco) - 40, lerp(800, 470, cl(foco / 3)) + 20, 1];
  return ret("#1b1b48") + cam(c, estrelas(t, 120, 1200), 0.1) + cam(c, vezes(8, (i) => coluna5(-500 + i * 480, 1300 - i * 134, 1400)), 0.9) + cam(c, vezes(9, (k) => `<rect x="${px(k - 2) - 215}" y="${py(k - 2)}" width="4000" height="2200" fill="${["#8a7ab0", "#7d6ea3"][k % 2]}"/><rect x="${px(k - 2) - 215}" y="${py(k - 2)}" width="4000" height="22" fill="#b3a5d6"/>`)
    + N5.map((n, k) => { const l = t > ini(k), x = px(k), y = py(k); return (l ? clarao(x, y - 150, 380 + 20 * S(t * 9 + k), 0.95) : "") + g(x, y, 1, `<path d="M-60 0 H60 L22 -34 V-96 H-22 V-34Z" fill="${OURO}"/><path d="M-70 -96 H70 L46 -140 H-46Z" fill="#e0a83a"/>${l ? g(0, -140, 1.5 * pop(t, ini(k), 0.3), chama(t + k)) : ""}`) + (l ? nome(n, x, y - 330, 118, t, ini(k) + 0.08, k === Math.round(foco)) : ""); }).join("") + linha(`M${px(-2)} ${py(-2) - 118} L${n1(px(Math.max(0, foco)))} ${n1(py(Math.max(0, foco)) - 118)}`));
};
function coluna5(x, y, h) { return `<rect x="${x - 60}" y="${y - h}" width="120" height="${h + 900}" fill="#5f5590"/><rect x="${x + 12}" y="${y - h}" width="48" height="${h + 900}" fill="#000" opacity=".12"/>`; }

const DAVI = { tunica: "#4a6aa6", manto: "#8f2f3f", faixa: OURO, pele: 0, cabelo: "#7a4322", longo: 1, barba: 1, coroa: 1 };
const harpa3 = (s = 1) => g(0, 0, s, `<path d="M-46 70 Q-80 -60 -30 -110 Q10 -70 66 -96 Q74 10 10 70Z" fill="none" stroke="#a86f2e" stroke-width="17" stroke-linejoin="round"/>${vezes(6, (i) => `<path d="M${-36 + i * 15} ${-82 + (i > 2 ? (i - 2) * 6 - 10 : i * 4)} L${-34 + i * 9} 62" stroke="#fff3c4" stroke-width="3.500"/>`)}<circle cx="-30" cy="-112" r="12" fill="${OURO}"/>`);
const nota = (x, y, s) => g(x, y, s, `<ellipse rx="17" ry="13" fill="${OURO}" transform="rotate(-20)"/><path d="M15 -4 V-66 Q34 -56 40 -34" stroke="${OURO}" stroke-width="8" fill="none" stroke-linecap="round"/>`);
const cDavi = (t, d) => { const c = zum(t, d, 1.02, 1.12); return palacio(c, t) + cam(c, clarao(540, 760, 640, 0.8) + raios(540, 720, 700, t, 20, 0.3) + P("rei", 520, 1240, 2.6, t, { pose: "toca", cara: "feliz", olhar: 0.3, cima: 0.2, roupa: DAVI }) + g(740, 1010, 2.1, harpa3(1), 6) + vezes(6, (i) => { const v = (t * 0.45 + i / 6) % 1; return op(1 - v, nota(800 + i * 22 + S(v * 7 + i) * 40, 900 - v * 480, 1.2)); }) + g(170, 1260, 1.4, ovelha(t * 2))) + titulo("Davi", t, 285); };
const cJesse = (t, d) => { const c = zum(t, d, 1.02, 1.12), u = ease((t - 0.25) / 0.7); return colinas(c, t, "ouro") + cam(c, clarao(760, 940, 420 * u, 0.9) + P("idoso", 360, 1230, 2.4, t, { pose: [[0, "maos"], [0.4, "abre"]], cara: [[0, "surpresa"], [0.6, "riso"]], olhar: 0.7, cima: -0.2, k: 5, roupa: { tunica: "#e6d6b0", manto: "#8a5f3a", faixa: "#4f7358", calvo: 0, turbante: "#f1e6cc", cabelo: "#f0ece2", pele: 0 } }) + g(770, 1230, 2, `<path d="M-64 10 Q-46 -30 -48 -70 H48 Q46 -30 64 10Z" fill="#8a5a34"/><ellipse cy="-70" rx="49" ry="15" fill="#d9b07a"/><ellipse cy="-70" rx="28" ry="8" fill="none" stroke="#a8784a" stroke-width="5"/><path d="M6 -72 Q0 ${n1(-72 - 60 * u)} ${n1(8 + S(t * 2) * 5)} ${n1(-72 - 150 * u)}" stroke="#5f9a3e" stroke-width="11" fill="none" stroke-linecap="round"/>${[[-1, 0.35], [1, 0.55], [-1, 0.75], [1, 0.95]].map(([l, q]) => g(5, -72 - 150 * u * q, u, `<path d="M0 0 Q${l * 34} -36 ${l * 62} -10 Q${l * 34} 12 0 0Z" fill="${l > 0 ? "#7fbf5a" : "#6aab4a"}"/>`)).join("")}${g(8 + S(t * 2) * 5, -72 - 156 * u, u, flor(t, 0, "#fff", 1))}`) + g(130, 1280, 1.2, ovelha(t)) + g(1030, 1270, 1.2, vira3(ovelha(t, 2)))) + titulo("Jessé", t); };

// 6. a colheita: um feixe por nome
const N6 = ["Obed", "Booz", "Salmon", "Naasson"];
const espiga = (t, k) => `<path d="M0 0 Q${n1(6 + S(t * 2 + k) * 8)} -90 ${n1(S(t * 2 + k) * 16)} -170" stroke="#c9972f" stroke-width="8" fill="none"/>${g(S(t * 2 + k) * 16, -170, 1, vezes(4, (i) => `<ellipse cx="-11" cy="${-6 - i * 20}" rx="10" ry="15" fill="#e6b53f" transform="rotate(-24 -11 ${-6 - i * 20})"/><ellipse cx="11" cy="${-6 - i * 20}" rx="10" ry="15" fill="#f0c659" transform="rotate(24 11 ${-6 - i * 20})"/>`))}`;
const cenaFeixes = (t, d, { foco, ini }) => {
  const E = 480, c = [540 + foco * E, 780, 1.02];
  return cam(c, ceu("ouro"), 0.05) + cam(c, vezes(5, (i) => nuvem(-300 + i * 520 + t * 12, 240 + (i % 2) * 80, 1)), 0.15) + cam(c, `<rect x="-1500" y="900" width="6000" height="900" fill="#d9ae4a"/>${vezes(70, (i) => g(-900 + i * 62, 1000 + (i % 3) * 20, 0.95, espiga(t, i)))}`, 0.8) + cam(c, `<rect x="-1500" y="1080" width="6500" height="1500" fill="#cfa04a"/>` + N6.map((n, k) => { const s = pop(t, ini(k), 0.4), x = 540 + k * E; return s <= 0 ? "" : g(x, 1180, 1.75 * s, [-46, -28, -10, 10, 28, 46].map((q, i) => g(q * 0.4, 0, 0.95, espiga(t * 0.4, i), q * 0.55)).join("") + `<path d="M-34 -60 Q0 -44 34 -60" stroke="${OURO}" stroke-width="14" fill="none" stroke-linecap="round"/>`) + nome(n, x, 640, 116, t, ini(k) + 0.08, k === Math.round(foco)); }).join("") + linha(`M540 1090 H${n1(540 + Math.max(0, foco) * E)}`) + P("mulher", 540 - 330, 1240, 1.9, t, { pose: "maos", cara: "feliz", olhar: 0.6 }) + P("homem2", 540 + 3 * E + 330, 1240, 1.9, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }));
};

// 7. as tendas do deserto
const N7 = ["Aminadab", "Aram", "Hesron", "Farés"];
const tenda3 = (cor, u, t) => `<path d="M-230 0 L-150 -230 L0 -300 L150 -230 L230 0Z" fill="${cor}"/><path d="M-150 -230 L0 -300 L150 -230 L120 -200 L0 -262 L-120 -200Z" fill="#000" opacity=".15"/><path d="M${n1(-36 - 50 * u)} 0 L0 -210 L${n1(36 + 50 * u)} 0Z" fill="${u > 0.1 ? "#ffd98a" : "#3a2a3a"}"/><path d="M0 -300 V-350 M-230 0 L-290 20 M230 0 L290 20" stroke="#6b4426" stroke-width="9"/>`;
const cenaTendas = (t, d, { foco, ini }) => {
  const E = 560, c = [540 + foco * E, 780, 1];
  return cam(c, ceu("noite"), 0.05) + cam(c, estrelas(t, 130, 900), 0.08) + cam(c, vezes(8, (i) => `<path d="M${-900 + i * 420} 1050 L${-600 + i * 420} ${760 + (i % 3) * 60} L${-300 + i * 420} 1050Z" fill="#3a3a78"/>`), 0.4) + cam(c, `<rect x="-1500" y="1020" width="6500" height="1600" fill="#8a6f86"/>${vezes(20, (i) => `<ellipse cx="${-900 + i * 230}" cy="${1150 + (i * 37) % 120}" rx="60" ry="10" fill="#000" opacity=".1"/>`)}` + N7.map((n, k) => { const u = ease((t - ini(k)) / 0.35), x = 540 + k * E; return (u > 0 ? clarao(x, 1010, 420 * u, 0.9) : "") + g(x, 1130, 1.05, tenda3(["#b5653f", "#8a5a34", "#a8506a", "#6f7f5a"][k], u, t)) + (u > 0 ? nome(n, x, 650, n.length > 7 ? 104 : 116, t, ini(k) + 0.08, k === Math.round(foco)) : ""); }).join("") + linha(`M540 1150 H${n1(540 + Math.max(0, foco) * E)}`) + g(540 + E / 2, 1210, 1.2, ovelha(t)) + g(540 + E * 2.5, 1210, 1.2, vira3(ovelha(t, 1))));
};
const cJuda = (t, d) => { const c = zum(t, d, 1.02, 1.12); return colinas(c, t, "tarde") + cam(c, clarao(540, 820, 620, 0.6) + P("homem", 270, 1230, 2.4, t, { pose: "peito", cara: "feliz", olhar: 0.6, k: 2, roupa: { tunica: "#e8c98a", manto: "#a8431f", faixa: "#6b2f1a", barba: 1, cabelo: "#4a2a14", longo: 1, pele: 1 } }) + g(735, 1240, 2.2, leao(t))) + titulo("Judá", t); };

const JACO3 = { tunica: "#dfe3c4", manto: "#5f6fa8", faixa: "#8a5a2e", barba: 1, cabelo: "#5a3a1f", longo: 1, pele: 1, turbante: "#e9dcc0" };
const cJaco = (t, d) => { const c = zum(t, d, 1.08, 0.98, 540, 740), n = 11, x0 = 640, x1 = 760, y0 = 1050, y1 = 250; return ret("#141a48") + estrelas(t, 110, 1100) + clarao(720, 200, 900, 1) + raios(720, 180, 1200, t, 24, 0.4) + cam(c, `<path d="M${x0 - 190} ${y0} L${x1 - 46} ${y1} H${x1 + 46} L${x0 + 190} ${y0}Z" fill="#fff3c4" opacity=".28"/>` + vezes(n, (i) => { const u = i / (n - 1), y = lerp(y0, y1, u), l = lerp(170, 44, u), x = lerp(x0, x1, u); return `<rect x="${n1(x - l)}" y="${n1(y - 9)}" width="${n1(l * 2)}" height="${n1(lerp(20, 8, u))}" rx="8" fill="#fffbe6" opacity="${(0.75 + 0.25 * S(t * 4 - i)).toFixed(2)}"/>`; }) + `<path d="M${x0 - 174} ${y0} L${x1 - 45} ${y1} M${x0 + 174} ${y0} L${x1 + 45} ${y1}" stroke="#ffe9ae" stroke-width="13" stroke-linecap="round"/>` + [0, 1, 2].map((k) => { const v = (t * 0.3 + k / 3) % 1, s = k % 2 ? 1 - v : v; return op(Math.min(1, v * 6, (1 - v) * 6), P("anjo", lerp(x0, x1, s) + (k % 2 ? 90 : -90) * (1 - s * 0.6), lerp(y0 - 30, y1 + 40, s), lerp(1.2, 0.5, s), t, { voa: 1, k, dir: k % 2 ? -1 : 1, pose: "ora", cara: "feliz", olhar: 0.3 })); }).join("") + `<path d="M-1200 1040 Q540 1000 2300 1050 V2400 H-1200Z" fill="#4a4580"/>` + g(300, 1130, 1.25, g(170, 12, 1.1, pedra()) + g(0, 0, 1, `<g transform="scale(-1 1)">${deitado("homem", t, { cara: "dorme", manta: "#5f6fa8", roupa: JACO3 })}</g>`))) + titulo("Jacó", t, 330); };
const cIsaac = (t, d) => { const c = zum(t, d, 1.02, 1.12), x = lerp(400, 520, t / d), m = (q) => 1240 - (q - 200) * 0.16; return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 280, 1) + nuvem(800, 210, 0.8), 0.2) + cam(c, `<path d="M-900 1100 L300 640 L900 980 L1500 600 L2300 1100Z" fill="#b9c9a0"/>`, 0.4) + cam(c, `<path d="M-1200 1470 L2300 900 V2400 H-1200Z" fill="#c9a868"/>` + g(900, m(900) + 10, 1.5, `${vezes(9, (i) => `<circle cx="${-100 + i * 25}" cy="${-30 - (i % 3) * 34}" r="42" fill="${i % 2 ? "#5f9a4a" : "#4f8540"}"/>`)}`) + g(860, m(860) - 26, 1.9, vira3(`<path d="M-42 -14 V14 M40 -14 V14 M-18 -10 V14 M18 -10 V14" stroke="#6b5a4a" stroke-width="11" stroke-linecap="round"/><ellipse cy="-44" rx="66" ry="40" fill="#efe3c8"/>${g(70, -78, 1, `<ellipse rx="28" ry="24" fill="#d9c7a4"/><path d="M-14 -16 Q-60 -46 -56 -4 Q-46 24 -26 6 M10 -20 Q-2 -62 -40 -48" stroke="#8a6a44" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="8" cy="-4" r="5" fill="${TINTA}"/><path d="M22 8 q8 2 10 -4" stroke="${TINTA}" stroke-width="3" fill="none"/>`, S(t * 3) * 6)}`)) + g(x - 96, m(x) - 250, 1.5, `${vezes(5, (i) => `<rect x="-76" y="${-40 + i * 20}" width="152" height="20" rx="10" fill="${i % 2 ? "#8a5a34" : "#a56d3f"}"/>`)}<path d="M-30 -44 V62 M34 -44 V62" stroke="#e9dcc0" stroke-width="9"/>`, -24) + P("menino", x, m(x), 2.8, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.6, roupa: { tunica: "#e8d3b0", manto: "#b5653f", faixa: "#7d4f2a", cabelo: "#5a3a1f", pele: 1 } })) + titulo("Isaac", t); };
const cAbraao = (t, d) => { const c = zum(t, d, 1.02, 1.12); return ret("#101642") + estrelas(t, 190, 1100, 40) + vezes(22, (i) => estrelinha(-440 + sem(i + 3) * 1960, 240 + sem(i + 17) * 560, 0.9 * pop(t, 0.1 + i * 0.05, 0.3), t * 30 + i * 20)) + cam(c, clarao(540, 700, 760, 0.4) + `<path d="M-1200 1120 Q540 1080 2300 1130 V2400 H-1200Z" fill="#6f5f86"/>` + g(1010, 1140, 0.95, tenda3("#b5653f", 1, t)) + g(-190, 1140, 0.95, tenda3("#8a5a34", 1, t)) + P("idoso", 480, 1240, 2.6, t, { pose: "abre", cara: "riso", olhar: 0.2, cima: 0.9, k: 4, roupa: { tunica: "#f0dcb0", manto: "#3f8272", faixa: "#8a5a2e", calvo: 0, turbante: "#fff6e0", cabelo: "#f6f3ec", longo: 1, pele: 1 } })) + titulo("Abraão", t, 285); };

// 8. as constelações
const N8 = ["Taré", "Nacor", "Sarug", "Ragau", "Faleg", "Héber", "Sala", "Cainã", "Arfaxad", "Sem"];
const cenaCeu = (t, d, { foco, ini }) => {
  const E = 440, px = (k) => 540 + k * E, py = (k) => 700 + [0, 170, -60, 120, 210, 10, 150, -40, 160, 40][k] * 0.9, i0 = Math.max(0, Math.floor(foco)), q = Math.max(0, foco) - i0, c = [px(foco), 780, 1];
  const forma = (k) => [[-120, -190], [-20, -250], [90, -200], [130, -110]].map(([x, y], i) => [x + S(k * 2.3 + i) * 26, y + C(k * 1.7 + i * 2) * 26]);
  return ret("#0e1440") + g(540, 560, 1, `<ellipse rx="1700" ry="260" fill="#8a8ae0" opacity=".14" transform="rotate(-16)"/>`) + cam(c, estrelas(t, 150, 1500), 0.12) + cam(c, vezes(80, (i) => `<circle cx="${n1(-600 + sem(i) * 6400)}" cy="${n1(180 + sem(i + 90) * 900)}" r="${n1(2 + sem(i + 7) * 4)}" fill="#fff" opacity="${(0.4 + 0.5 * Math.abs(S(t * 1.4 + i))).toFixed(2)}"/>`) + linha(`M${px(0)} ${n1(py(0))} ${vezes(9, (k) => (k + 1 <= foco ? `L${px(k + 1)} ${n1(py(k + 1))}` : ""))} L${n1(lerp(px(i0), px(Math.min(9, i0 + 1)), q))} ${n1(lerp(py(i0), py(Math.min(9, i0 + 1)), q))}`) + N8.map((n, k) => { const u = cl((t - ini(k)) / 0.4); if (u <= 0) return ""; const f = forma(k), x = px(k), y = py(k); return `<path d="M${x} ${n1(y)} ${f.map(([a, b]) => `L${n1(x + a)} ${n1(y + b)}`).join(" ")}" stroke="#bcd0ff" stroke-width="5" stroke-dasharray="${n1(700 * u)} 900" fill="none" opacity=".85"/>` + f.map(([a, b], i) => estrelinha(x + a, y + b, 0.95 * pop(t, ini(k) + i * 0.06, 0.3), t * 40 + i * 30)).join("") + clarao(x, y, 180 * u, 0.9) + estrelinha(x, y, 1.9 * u, t * 50) + nome(n, x, y + 130, n.length > 6 ? 104 : 118, t, ini(k) + 0.06, k === Math.round(foco)); }).join(""), 1) + `<path d="M-600 1340 Q540 1230 1700 1340 V2400 H-600Z" fill="#1b1d49"/>`;
};
const arco3 = (o = 1) => op(o, ["#e2583e", "#f0a83a", "#f7e06a", "#7fbf5a", "#5fa8d9", "#7f6ac0"].map((cor, i) => `<path d="M${-260 + i * 34} 1100 A${800 - i * 34} ${800 - i * 34} 0 0 1 ${1340 - i * 34} 1100" stroke="${cor}" stroke-width="35" fill="none" opacity=".85"/>`).join(""));
const cNoe = (t, d) => { const c = zum(t, d, 1, 1.08, 540, 770), b = S(t * 2) * 1.6; return cam(c, ceu("dia"), 0.08) + cam(c, clarao(540, 400, 800, 0.7) + arco3(cl(t / 0.5)), 0.3) + cam(c, nuvem(-200, 420, 1.1) + nuvem(950, 380, 1), 0.3) + cam(c, `<rect x="-1500" y="1040" width="5000" height="300" fill="#3a97c8"/>` + g(540, 1130 + S(t * 2) * 8, 1, g(-330, -230, 1.15, girafa(t)) + g(330, -230, 1.05, vira3(elefante(t))) + P("idoso", 0, -210, 1.75, t, { pose: "abre", cara: "riso", olhar: 0.2, k: 6, roupa: { tunica: "#e9dcc0", manto: "#7a5a8a", faixa: "#8a5a2e", calvo: 0, cabelo: "#f3f0e8", longo: 1, pele: 1 } }) + `<path d="M-520 -240 Q-470 60 -330 70 H330 Q470 60 520 -240 Q300 -200 0 -200 T-520 -240Z" fill="#a56d3f"/><path d="M-505 -160 Q-280 -120 0 -120 T505 -160 M-470 -70 Q-260 -36 0 -36 T470 -70" stroke="#7d4f2a" stroke-width="9" fill="none"/>${[-250, 0, 250].map((x) => `<circle cx="${x}" cy="-84" r="34" fill="#5a3420"/>`).join("")}${g(-250, -72, 0.42, ovelha(t))}${g(250, -66, 0.4, leao(t))}`, b) + `<path d="M-1500 1160 ${vezes(26, (i) => `q50 ${n1(-22 * S(t * 2.4 + i))} 100 0`)} T3500 1160 V2400 H-1500Z" fill="#2d84b5"/>` + g(760 + t * 60, 560 + S(t * 4) * 14, 1.1, ave(t) + `<path d="M44 0 q26 4 40 -8" stroke="#5f9a3e" stroke-width="7" fill="none"/><ellipse cx="76" cy="-14" rx="14" ry="7" fill="#7fbf5a"/>`)) + titulo("Noé", t, 300); };

// 9. a árvore antiga: do alto do tronco até a raiz
const N9 = ["Lamec", "Matusalém", "Jared", "Malaleel", "Cainã", "Enós"];
const cenaTronco = (t, d, { foco, ini }) => {
  const E = 330, py = (k) => 700 + k * E, c = [540, 780 + foco * E * 1, 1];
  return cam(c, ceu("ouro"), 0.04) + cam([540, 780, 1], clarao(540, 420, 900, 0.8), 0.1) + cam(c, vezes(8, (i) => g(-420 + i * 280, 1900 + (i % 2) * 60, 2, arvore(t, i))), 0.5) + cam(c, vezes(26, (i) => `<circle cx="${n1(540 + (sem(i) - 0.5) * 1900)}" cy="${n1(-60 + sem(i + 30) * 420 + S(t * 1.4 + i) * 6)}" r="${n1(120 + sem(i + 5) * 90)}" fill="${["#4f8f4a", "#5fa052", "#74b061"][i % 3]}"/>`) + `<rect x="-1500" y="${py(5) + 230}" width="4200" height="1800" fill="#6fa04e"/><path d="M250 200 Q300 1300 200 ${py(5) + 100} Q120 ${py(5) + 260} -160 ${py(5) + 330} H1240 Q960 ${py(5) + 260} 880 ${py(5) + 100} Q780 1300 830 200Z" fill="#8a5f3c"/><path d="M360 260 Q400 1400 330 ${py(5) + 180} M720 260 Q690 1400 760 ${py(5) + 190}" stroke="#6f4a2c" stroke-width="16" fill="none" stroke-linecap="round" opacity=".6"/><path d="M280 330 Q80 420 -90 300 M800 520 Q1000 560 1160 430" stroke="#8a5f3c" stroke-width="60" stroke-linecap="round" fill="none"/>`
    + linha(`M540 ${py(0) - 260} V${n1(py(Math.max(0, foco)) + 40)}`, 0, 0.7) + N9.map((n, k) => { const u = pop(t, ini(k), 0.4); return u <= 0 ? "" : g(540, py(k), 1, `<ellipse rx="${n1(330 * u)}" ry="${n1(112 * u)}" fill="#e9c48a"/><ellipse rx="${n1(330 * u)}" ry="${n1(112 * u)}" fill="none" stroke="#5f3f22" stroke-width="12"/><ellipse rx="${n1(292 * u)}" ry="${n1(88 * u)}" fill="none" stroke="#b5874f" stroke-width="5"/><text y="34" text-anchor="middle" font-family="Literata" font-weight="700" font-size="${n1((n.length > 7 ? 104 : 118) * u)}" fill="${k === Math.round(foco) ? "#a8431f" : "#5f3f22"}">${n}</text>`); }).join("") + g(880, py(Math.max(0, foco)) - 120, 1.2, ave(t, "#e2583e")) + vezes(5, (i) => { const v = (t * 0.3 + i / 5) % 1; return folha(180 + i * 190 + S(v * 8 + i) * 40, py(Math.max(0, foco)) - 700 + v * 1200, v * 300, "#74b061", 0.9); }));
};
const cEnoc = (t, d) => { const u = ease(t / d), c = [540, 760, lerp(1.02, 1.1, u)]; return cam(c, ceu("madrugada"), 0.08) + clarao(540, 560, 1100, 0.7 + 0.3 * u) + raios(540, 540, 1500, t, 28, 0.55) + cam(c, monte(960, 50, 1, "#8f7fb0"), 0.4) + cam(c, `<path d="M-1200 1030 Q540 960 2300 1030 V2400 H-1200Z" fill="#a89a6a"/><path d="M490 1000 H590 L1000 1960 H80Z" fill="#fff1c4"/>` + vezes(8, (i) => g(540 + (i % 2 ? 1 : -1) * (170 + Math.floor(i / 2) * 90), 1040 + Math.floor(i / 2) * 70, 0.9 + Math.floor(i / 2) * 0.15, flor(t, i, ["#fff", "#ffd35c"][i % 2]))) + P("homem", 540 + S(t * 4) * 6, lerp(1250, 1120, u), lerp(2.5, 1.9, u), t, { anda: "anda", pose: "ora", cara: "feliz", cima: 0.8, olhar: 0, k: 8, roupa: { tunica: "#f4ead0", manto: "#c9a23a", faixa: "#8a5a2e", barba: 2, cabelo: "#d9d0bf", longo: 1, pele: 1 } }) + clarao(540, 700, 460 * u, 0.3)) + titulo("Enoc", t, 300); };
const PELES = { tunica: "#b98a5a", manto: "#8a5f3a", faixa: "#5f3f22", pele: 1 };
const cSet = (t, d) => { const c = zum(t, d, 1.04, 1.14); return colinas(c, t, "tarde") + cam(c, clarao(540, 900, 560, 0.8) + P("homem", 340, 1240, 2.35, t, { pose: "peito", cara: "riso", olhar: 0.7, cima: -0.3, k: 2.4, roupa: { ...PELES, cabelo: "#3a2413", longo: 1 } }) + P("mulher", 730, 1240, 2.25, t, { dir: -1, pose: "carrega", colo: { acordado: 1, cabelo: "#5a3520", manta: "#e9dcc0" }, cara: "riso", olhar: 0.5, cima: -0.5, k: 4.9, roupa: { ...PELES, cabelo: "#5a3520", veu: "#ecdcb8" } }) + g(120, 1270, 1.2, ovelha(t)) + g(990, 1270, 1.2, vira3(ovelha(t, 2)))) + titulo("Set", t); };
const cAdao = (t, d) => { const c = zum(t, d, 1, 1.1); return jardim(c, t, "dia") + cam(c, clarao(540, 820, 520, 0.6) + g(210, 1200, 1.35, girafa(t)) + g(930, 1200, 1.15, vira3(elefante(t))) + g(-190, 1210, 1.3, leao(t)) + g(1330, 1210, 1.2, vira3(vaca(t))) + adao(540, 1240, 2.4, t, { pose: [[0, "abre"], [1, "alegria"]], cara: "riso", olhar: S(t * 2.6) * 0.7 }) + g(330, 1280, 1.1, ovelha(t)) + g(780, 1270, 1, vira3(leao(t + 1)))) + bando(300 + t * 200, 480, t, 5, "#fff") + titulo("Adão", t, 320); };
const cDeus = (t, d) => { const u = ease((t - 0.2) / 1.2), c = chaves(t, [[0, 540, 900, 1.3], [d, 540, 760, 1]]); return ret("#1a1440") + op(0.25 + 0.75 * u, jardim(c, t)) + clarao(540, 170, 1100, 1) + raios(540, 150, 1700, t, 30, 0.6) + cam(c, feixe(540, -300, 540, 1260, 120, 420, 0.8) + vezes(26, (i) => { const v = (t * 0.55 + i / 26) % 1, a = v * 9 + i; return `<circle cx="${n1(540 + C(a) * 330 * (1 - v))}" cy="${n1(300 + v * 860)}" r="${n1(5 + sem(i) * 7)}" fill="${i % 2 ? "#ffe9ae" : "#fff"}" opacity="${(0.9 * (1 - v * 0.6)).toFixed(2)}"/>`; }) + adao(540, 1240, 2.3, t, { ajoelha: 1, pose: [[0, "peito"], [d * 0.55, "ora"]], cara: [[0, "dorme"], [d * 0.45, "surpresa"], [d * 0.62, "feliz"]], cima: [[d * 0.4, 0], [d * 0.6, 0.9]] })); };

const planos = [
  { f: 1, ref: "Lc 3,23", t: "Quando Jesus começou a sua missão,", d: (t, d) => {
    const c = zum(t, d, 1.02, 1.1), x = lerp(330, 540, ease(t / d));
    return jordao(c, t, "madrugada") + op(ease(t / d), jordao(c, t, "ouro")) + clarao(880, 470, 800, 0.9) + raios(880, 470, 1200, t, 24, 0.3) + cam(c, `<path d="M-1200 1130 Q540 1080 2300 1140 V2400 H-1200Z" fill="#e0c088"/>` + P("jesus", x, 1240, 2.5, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(140, 1270, 1.2, ovelha(t)));
  }, tr: "luz", som: [[0.1, "passos"], [0.8, "passaros"]] },
  { f: 1, ref: "Lc 3,23", t: "tinha cerca de trinta anos.", d: (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jordao(c, t, "ouro") + clarao(540, 700, 900, 0.8) + cam(c, P("jesus", 540, 1330, 2.7, t, { pose: "peito", cara: "sereno", olhar: 0 }) + vezes(30, (i) => { const a = PI + PI * (i + 0.5) / 30; return estrelinha(540 + C(a) * 420, 830 + S(a) * 480, 1.05 * pop(t, 0.12 + i * (d - 0.8) / 30, 0.25), t * 50 + i * 24); }));
  }, som: [[0.2, "coro"]] },
  { f: 1, ref: "Lc 3,23", t: "Era, como se pensava,", d: (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return mercado(c, t) + cam(c, P("idosa", 230, 1240, 2.2, t, { pose: "noPeito", fala: 1, cara: "feliz", olhar: 0.7, k: 2 }) + P("homem2", 560, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6, k: 4 }) + P("idoso", 860, 1240, 2.2, t, { dir: -1, pose: "peito", fala: Math.floor(t * 3) % 2, cara: "feliz", olhar: 0.6, k: 7 }));
  }, tr: "funde", som: [[0.2, "passos"]] },
  { f: 1, ref: "Lc 3,23", t: "filho de José,", d: (t, d) => {
    const c = zum(t, d, 1.02, 1.12), v = S(t * 7) * 26;
    return casaDentro(c, t) + cam(c, clarao(560, 760, 600, 0.8) + P("maria", 860, 1200, 2.1, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }) + P("jose", 260, 1220, 2.4, t, { pose: "plaina", cara: "feliz", olhar: 0.6, cima: -0.4 }) + P("jesusMenino", 570, 1200, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }) + `<path d="M130 1130 L110 1290 M760 1130 L780 1290" stroke="#6b4426" stroke-width="32" stroke-linecap="round"/><rect x="60" y="1100" width="770" height="46" rx="12" fill="#b07a45"/><rect x="330" y="1072" width="440" height="30" rx="6" fill="#e6c48e"/>` + g(470 + v, 1062, 1, `<path d="M-60 10 V-20 Q-50 -40 -20 -26 H30 Q60 -26 62 10Z" fill="#8a5a34"/>`) + vezes(4, (i) => { const q = (t * 1.2 + i / 4) % 1; return `<path transform="translate(${n1(420 - q * 120)} ${n1(1050 - 60 * S(q * PI) + q * 90)}) rotate(${n1(q * 300)})" d="M-14 0 q10 -18 24 -4 q-4 14 -14 8" stroke="#e6c48e" stroke-width="7" fill="none"/>`; }));
  }, tr: "funde", som: [[0.2, "batida"], [0.9, "batida"]], pausa: 0.4 },
  lista(23, 0, ["Heli", "Matat"], cenaRolo, { tr: "sobe", musica: "caminho", som: [[0.1, "vento"]] }),
  lista(24, 2, ["Levi", "Melqui"], cenaRolo),
  lista(24, 4, ["Jane", "José"], cenaRolo),
  lista(25, 0, ["Matatias", "Amós", "Naum"], cenaPedras, { tr: "desliza", som: [[0.2, "agua"], [1.2, "agua"]] }),
  lista(25, 3, ["Hesli", "Nage"], cenaPedras, { som: [[0.3, "agua"]] }),
  lista(26, 5, ["Maat", "Matatias", "Semei"], cenaPedras, { som: [[0.3, "agua"]] }),
  lista(26, 8, ["José", "Judá"], cenaPedras, { som: [[0.3, "agua"], [1, "risada"]] }),
  lista(27, 0, ["Joanã", "Resa", "Zorobabel"], cenaMuro, { tr: "sobe", som: [[0.35, "batida"], [1.2, "batida"], [2.1, "batida"]] }),
  lista(27, 3, ["Salatiel", "Neri"], cenaMuro, { som: [[0.35, "batida"], [1.2, "batida"]] }),
  lista(28, 5, ["Melqui", "Adi", "Cosan"], cenaMuro, { som: [[0.35, "batida"], [1.2, "batida"], [2, "batida"]] }),
  lista(28, 8, ["Elmadã", "Her"], cenaMuro, { som: [[0.35, "batida"], [1.2, "batida"]] }),
  lista(29, 0, ["Jesus", "Eliezer", "Jorim"], cenaCaravana, { tr: "desliza", som: [[0.1, "passos"], [1.2, "passos"]] }),
  lista(29, 3, ["Matat", "Levi"], cenaCaravana, { som: [[0.2, "passos"]] }),
  lista(30, 5, ["Simeão", "Judá", "José"], cenaCaravana, { som: [[0.2, "vento"]] }),
  lista(30, 8, ["Jona", "Eliacim"], cenaCaravana, { som: [[0.2, "passos"]] }),
  lista(31, 0, ["Meleia", "Mena"], cenaLampadas, { tr: "funde" }),
  lista(31, 2, ["Matatá", "Natã"], cenaLampadas),
  so(31, "Davi", cDavi, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]], pausa: 1 }),
  so(32, "Jessé", cJesse, { tr: "funde", som: [[0.3, "passaros"]] }),
  lista(32, 0, ["Obed", "Booz"], cenaFeixes, { tr: "desliza" }),
  lista(32, 2, ["Salmon", "Naasson"], cenaFeixes),
  lista(33, 0, ["Aminadab", "Aram"], cenaTendas, { tr: "funde", som: [[0.2, "vento"]] }),
  lista(33, 2, ["Hesron", "Farés"], cenaTendas),
  so(33, "Judá", cJuda, { tr: "luz" }),
  so(34, "Jacó", cJaco, { tr: "funde", som: [[0.2, "coro"]], pausa: 0.9 }),
  so(34, "Isaac", cIsaac, { tr: "luz", som: [[0.1, "passos"]] }),
  so(34, "Abraão", cAbraao, { tr: "funde", som: [[0.2, "vento"]], pausa: 1 }),
  lista(34, 0, ["Taré", "Nacor"], cenaCeu, { musica: "sereno" }),
  lista(35, 2, ["Sarug", "Ragau", "Faleg"], cenaCeu),
  lista(35, 5, ["Héber", "Sala"], cenaCeu),
  lista(36, 7, ["Cainã", "Arfaxad", "Sem"], cenaCeu),
  so(36, "Noé", cNoe, { tr: "luz", musica: "caminho", som: [[0.1, "agua"], [0.7, "passaros"]], pausa: 1.1 }),
  lista(36, 0, ["Lamec"], cenaTronco, { tr: "sobe" }),
  lista(37, 1, ["Matusalém"], cenaTronco),
  so(37, "Enoc", cEnoc, { tr: "luz", som: [[0.2, "vento"]], pausa: 0.8 }),
  lista(37, 2, ["Jared", "Malaleel"], cenaTronco, { tr: "sobe" }),
  lista(37, 4, ["Cainã"], cenaTronco),
  lista(38, 5, ["Enós"], cenaTronco),
  so(38, "Set", cSet, { tr: "funde", som: [[0.3, "risada"]], pausa: 0.7 }),
  so(38, "Adão", cAdao, { tr: "luz", musica: "gloria", som: [[0.2, "passaros"]], pausa: 0.9 }),
  { f: 38, ref: "Lc 3,38", t: "que foi criado por Deus.", d: cDeus, tr: "luz", som: [[0.1, "vento"], [0.7, "coro"]], pausa: 1.2 },
];
