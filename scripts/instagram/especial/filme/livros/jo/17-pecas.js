// inclui: 16-pecas.js
// peças do capítulo 17: a oração de Jesus e as imagens do que ele pede
const Q17 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 17,${v}`, t, d, ...o });
POSES.reza17 = (t) => ({ d: [96, -262 + S(t * 2) * 3], e: [-96, -262 - S(t * 2) * 3] });
POSES.cobre17 = (t) => ({ d: [150, -210 + S(t * 2) * 3], e: [-150, -210 + S(t * 2) * 3] });
POSES.mao17 = (t) => ({ d: [104, -106 + S(t * 2) * 2], e: [-104, -106 + S(t * 2) * 2] });
POSES.lume17 = (t) => ({ d: [74, -138 + S(t * 2) * 2], e: [-46, -96], frente: 1 });

const coluna = (t, x = 540, o = 0.8, r = 1) => feixe(x, -200, x, 1350, 110 * r, 470 * r, o) + clarao(x, 40, 900 * r, 0.95 * o) + raios(x, 40, 1300 * r, t, 30, 0.35 * o);
// Jesus de perto, rezando no terraço; o céu muda de cor
const oracao = (t, d, n, jo = {}, o = {}) => {
  const c = Z(t, d, o.z ?? 1.24, (o.z ?? 1.24) + 0.14, 540, 790), x = o.x ?? 540;
  return terraco16(c, t, { ceu: n, lua: n === "noite" || n === "madrugada" ? 860 : -9000, luz: 0.7 }) + coluna(t, x, o.luz ?? 0.7) + cam(c, clarao(x, 800, 520, 0.8) + J(x, 1285, o.s ?? 2.6, t, { fala: 1, pose: "reza17", cara: "serio", cima: 0.8, olhar: 0.2, ...jo })
    + (LARGO ? (o.lados ?? ["joao", "pedro"]).map((q, i) => ap(q, x + [-520, 520][i], 1275, 2.1, t, { dir: i ? -1 : 1, pose: i ? "peito" : "ora", cara: i ? "feliz" : "reza", olhar: 0.7, cima: 0.3 })).join("") : ""));
};
const cupula = (x, y, r, t, o = 1) => op(o, clarao(x, y - r * 0.4, r * 1.35, 0.9) + `<path d="M${x - r} ${y} A${r} ${r * 1.02} 0 0 1 ${x + r} ${y}Z" fill="#fff3c0" opacity="${(0.34 + S(t * 2) * 0.05).toFixed(3)}"/><path d="M${x - r} ${y} A${r} ${r * 1.02} 0 0 1 ${x + r} ${y}" fill="none" stroke="#fff6d0" stroke-width="${n1(12 + S(t * 3) * 3)}" opacity=".9"/>`);
const livro17 = (s = 1, luz = 1) => g(0, 0, s, `<path d="M-190 40 Q-90 -4 0 44 Q90 -4 190 40 V-150 Q90 -194 0 -146 Q-90 -194 -190 -150Z" fill="#a8334a"/><path d="M-176 22 Q-86 -20 0 28 V-138 Q-86 -184 -176 -142Z" fill="#fffaf0"/><path d="M176 22 Q86 -20 0 28 V-138 Q86 -184 176 -142Z" fill="#fff3da"/><path d="M0 -138 V28" stroke="#d9c39a" stroke-width="6"/>${vezes(4, (i) => `<path d="M-150 ${-112 + i * 32} Q-86 ${-136 + i * 32} -28 ${-108 + i * 32} M28 ${-108 + i * 32} Q86 ${-136 + i * 32} 150 ${-112 + i * 32}" stroke="#cdb489" stroke-width="6" fill="none" stroke-linecap="round"/>`)}`);
const vela17 = (t, k = 0) => `<rect x="-11" y="-74" width="22" height="78" rx="5" fill="#fffaf0"/>` + g(0, -76, 0.62, chama(t + k));
const comVela = (n, x, y, s, t, o = {}) => quem(n, x, y, s, t, { pose: "lume17", mao: g(0, 6, 0.95, vela17(t, x)), ...o });
// santos de todos os tempos, com auréola
const comHalo = (n, x, y, s, t, o = {}) => { const q = (n === "menina" || n === "menino" || n === "menina2" || n === "menino2") ? 0.76 : 1; return `<circle cx="${n1(x)}" cy="${n1(y - 226 * s * q)}" r="${n1(92 * s * q)}" fill="#fff3c0" opacity=".45"/><circle cx="${n1(x)}" cy="${n1(y - 226 * s * q)}" r="${n1(92 * s * q)}" fill="none" stroke="${OURO}" stroke-width="${n1(5 * s)}"/>` + quem(n, x, y, s, t, o); };
const lampada17 = (t) => g(0, 0, 1.05, lamparina(t));
const caldeira = (t, x, y, s = 1) => clarao(x, y - 40, 420 * s, 0.85) + g(x, y, s, `<path d="M-70 4 L70 -22 M-70 -22 L70 4" stroke="#5a3a1f" stroke-width="22" stroke-linecap="round"/>` + g(0, -14, 1.5, chama(t)) + g(-26, -8, 0.9, chama(t + 1)) + g(28, -8, 0.95, chama(t + 2)));
const chao17 = (y, cor) => `<path d="M-900 ${y} Q300 ${y - 60} 2100 ${y} V2400 H-900Z" fill="${cor}"/>`;
POSES.chama17 = (t) => ({ d: [116 + S(t * 3) * 10, -214 + S(t * 3) * 14], e: [-58, -84] });
POSES.abracaRolo17 = (t) => ({ d: [30, -108 + S(t * 2) * 2], e: [-28, -120], frente: 1 });
