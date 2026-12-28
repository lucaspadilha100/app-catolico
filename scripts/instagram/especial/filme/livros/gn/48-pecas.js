// inclui: 47-pecas.js
// Gênesis 48: Jacó adoece, adota os filhos de José e os abençoa com as mãos cruzadas
const V48 = planosG(48);
const f48 = (v, t, d, o = {}) => V48(v, "", t, d, o);
const JG = "joseGovernador";
Object.assign(POSES, {
  ergueMaoG48: (t) => ({ d: [118, -166 + S(t * 2) * 2], e: [-52, -84], frente: 1 }),
  tiraMaoG48: (t) => { const u = ease((t - 0.3) / 0.9); return { d: [118 - u * 6, -166 - u * 34 + S(t * 2) * 2], e: [92 - u * 6, -156 - u * 34 + S(t * 2) * 2], frente: 1 }; },
  semBracoG48: () => ({ d: [58, -118], e: [-58, -118] }),
  abracaG48: (t) => ({ d: [92, -96 + S(t * 2) * 2], e: [-92, -96 + S(t * 2) * 2], frente: 1 }),
  tocaRostoG48: (t) => ({ d: [112, -118 + S(t * 2) * 5], e: [84, -106 + S(t * 2 + 1) * 5], frente: 1 }),
});
// a beira do leito, vista de frente: Jacó se senta e os pés ficam no chão
const beiraG48 = (quem, o = {}) => `<ellipse cy="150" rx="350" ry="24" fill="#000" opacity=".2"/><path d="M-290 60 V-270 Q-290 -322 0 -336 Q290 -322 290 -270 V60Z" fill="#9a6538"/><path d="M-254 60 V-252 Q-254 -290 0 -301 Q254 -290 254 -252 V60Z" fill="#b97f4a"/><path d="M-254 -204 H254" stroke="#e9b93f" stroke-width="9"/><path d="M-214 -20 Q-240 -150 -160 -160 Q0 -178 160 -160 Q240 -150 214 -20Z" fill="#f3ead4"/><path d="M-306 -30 Q0 -58 306 -30 L312 112 H-312Z" fill="${o.manta ?? "#a5606c"}"/><path d="M-306 -30 Q0 -58 306 -30 V-4 Q0 -32 -306 -4Z" fill="#f3dcae"/><path d="M-310 84 H310" stroke="#e9b93f" stroke-width="8"/><path d="M-322 112 H322 V144 H-322Z" fill="#8a5a34"/>${quem}`;
// os braços de Jacó, de frente: d é a mão direita dele (sai da esquerda da tela), e a esquerda
const bracoG48 = (x0, [x, y], cor, sombra) => { const mx = (x0 + x) / 2, my = Math.max(-142, y) + 26 + Math.abs(x - x0) * 0.3; return `<path d="M${x0} -134 Q${n1(mx)} ${n1(my)} ${n1(x)} ${n1(y + 6)}" stroke="${sombra}" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M${x0} -134 Q${n1(mx)} ${n1(my)} ${n1(x)} ${n1(y + 6)}" stroke="${cor}" stroke-width="37" fill="none" stroke-linecap="round"/><circle cx="${n1(x + (x > x0 ? 8 : -8))}" cy="${n1(y)}" r="19" fill="${PELE[1]}"/><path d="M${n1(x - 12)} ${n1(y - 8)} q12 -12 28 -2" stroke="${mixG(PELE[1], "#ffe0c0", 0.4)}" stroke-width="7" fill="none" stroke-linecap="round"/>`; };
const bracosG48 = (t, d, e) => { const w = S(t * 2) * 1.5; return bracoG48(55, [e[0], e[1] + w], "#b3a6bf", "#8d8199") + bracoG48(-55, [d[0], d[1] - w], "#8f8c99", "#65636e"); };
const maoAbracoG48 = (x, y) => `<ellipse cx="${n1(x)}" cy="${y}" rx="21" ry="25" fill="${PELE[1]}"/><path d="M${n1(x - 10)} ${y - 8} h20 M${n1(x - 10)} ${y + 4} h20" stroke="#a86f47" stroke-width="4" stroke-linecap="round"/>`;
// a bênção: Jacó à beira do leito, Manassés à esquerda da tela e Efraim à direita; u de 0 (mãos retas) a 1 (cruzadas)
const CRUZ_D = [114, -146], CRUZ_E = [-114, -156];
const bencaoG48 = (t, o = {}) => { const u = o.u ?? 1, d = o.maoD ?? [lerp(CRUZ_E[0], CRUZ_D[0], u), lerp(-156, CRUZ_D[1], u) + S(PI * u) * 66], e = o.maoE ?? [lerp(114, CRUZ_E[0], u), lerp(-146, CRUZ_E[1], u) + S(PI * u) * 44]; return g(o.x ?? 540, o.y ?? 1130, o.s ?? vG(1.45, 1.5), beiraG48("") + (o.luz === 0 ? "" : clarao(0, -120, 340, o.luz ?? 0.55)) + kG("jaco", 0, 96, 1.4, t, { pose: "semBracoG48", cara: "feliz", olhar: 0, cima: -0.5, ...(o.jaco ?? {}) }) + (o.abraca ? g(0, 96, 1.4, bracosG48(t, [-104, -62], [104, -56])) : "") + kG("manassesG", -168 - (o.dm ?? 0), 138, 1.12, t, { pose: "maos", cara: "sereno", olhar: 0.4, cima: 0.5, ...(o.man ?? {}) }) + kG("efraimG", 168 + (o.de ?? 0), 138, 1.02, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.4, cima: 0.5, ...(o.efr ?? {}) }) + (o.meio ?? "") + (o.abraca ? "" : g(0, 96, 1.4, bracosG48(t, d, e))) + (o.abraca ? maoAbracoG48(-168 - (o.dm ?? 0) - 54, 40) + maoAbracoG48(168 + (o.de ?? 0) + 50, 48) : "") + (o.frente ?? "")); };
// só Jacó à beira do leito
const jacoBeiraG = (t, o = {}, x = vG(400, 420), y = 1130, s = vG(1.4, 1.5), extra = "") => g(x, y, s, beiraG48(clarao(0, -120, 340, 0.45) + kG("jaco", 0, 96, 1.4, t, { pose: "maos", cara: "feliz", olhar: 0.6, ...o }) + extra));
const leitoG48 = (t, o = {}, x = vG(400, 420), y = 1120, s = vG(1.35, 1.5)) => g(x, y, s, camaFrenteG(kG("jaco", 0, 10, 1.4, t, { pose: "seguraG", cara: "sereno", olhar: 0.5, ...o })));
// Belém no alto do monte, com as casinhas claras
const belemG48 = (x, y, s, lz = 0) => g(x, y, s, `<path d="M-520 200 Q-300 20 0 0 Q320 20 560 200Z" fill="#9db77f"/><path d="M0 0 Q320 20 560 200 H300 Q240 70 0 0Z" fill="#000" opacity=".07"/>` + [[-190, 62, 0.62, 0], [180, 58, 0.62, 2], [-100, 30, 0.7, 1], [96, 28, 0.72, 3], [0, 14, 0.84, 4]].map(([a, b, e, i]) => g(a, b, e, casa(150, 150 + (i % 3) * 26, ["#f0dcb0", "#e6c98e", "#f3e4c0", "#e2be84", "#f6e8c8"][i], { luz: lz }))).join("") + g(-280, 110, 0.6, carvalhoG(0, 0, 0, 1)));
// a amendoeira em flor
const amendoeiraG = (t, x, y, s, k = 0) => g(x, y, s, `<path d="M-26 8 Q-8 -90 -22 -160 L-92 -232 L-76 -246 L-10 -186 L10 -270 H34 L26 -176 L96 -232 L108 -218 L36 -140 Q22 -60 32 8Z" fill="#7d5a42"/>` + vezes(11, (i) => { const a = (i / 11) * 2 * PI; return `<circle cx="${n1(C(a) * 100)}" cy="${n1(-276 + S(a) * 62)}" r="52" fill="${i % 2 ? "#f6cfd8" : "#fbe3e6"}"/>`; }) + `<ellipse cy="-280" rx="104" ry="64" fill="#fdeef0"/>` + vezes(12, (i) => `<circle cx="${n1(-120 + sem(i + k) * 240)}" cy="${n1(-340 + sem(i + k + 5) * 130)}" r="8" fill="#e894a8"/>`)) + vezes(6, (i) => { const u = (t * 0.22 + i / 6 + k * 0.1) % 1; return `<ellipse cx="${n1(x + (-120 + sem(i + k) * 260 + S(u * 7 + i) * 30) * s)}" cy="${n1(y - (240 - u * 240) * s)}" rx="9" ry="6" fill="#f3b6c4" opacity="${n1((1 - u * 0.7) * 10) / 10}"/>`; });
const PRIM = comG((c, t, o) => canaaG(c, t, { h: 0.4, seco: 0, tendas: [], ...o }) + cam(c, (o.belem === 0 ? "" : belemG48(vG(...(o.bx ?? [760, 960])), 900, vG(0.8, 1), o.luz)) + (o.arv ?? [[vG(110, -280), 1130, 1.1]]).map(([x, y, s], i) => amendoeiraG(t, x, y, s, i * 3)).join("")));
const noite48 = { h: 0.95, estr: 1, nuv: 0, tendas: [] };
// a vista cansada de Jacó: tudo dobrado e enevoado
const turvaG48 = (svg) => op(0.42, g(-20, 0, 1, svg)) + op(0.42, g(20, 6, 1, svg)) + op(0.3, g(0, -10, 1, svg));
const nevoaG48 = (o = 0.5) => `<rect x="-1300" y="-600" width="3700" height="3200" fill="#f3e2c4" opacity="${o}"/>`;
const espadaBainhaG = `<path d="M-9 -150 H9 V20 Q0 40 -9 20Z" fill="#7a4f2e"/><path d="M-9 -150 H9 V-128 H-9Z M-9 -4 H9 V14 H-9Z" fill="#e2b04a"/><path d="M-34 -156 H34 V-142 H-34Z" fill="#c99636"/><path d="M-7 -206 H7 V-156 H-7Z" fill="#5a3a22"/><circle cy="-212" r="13" fill="#e2b04a"/>`;
const arcoSoltoG = `<path d="M-6 -200 Q74 -90 -6 20" stroke="#8a5a34" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-6 -200 V20" stroke="#efe4c8" stroke-width="3.5"/>`;
// Jacó espera à beira do leito, antes da bênção
const bencaoAntesG = (t, x, o = {}) => jacoBeiraG(t, { pose: "maos", cara: "feliz", olhar: S(t * 1.6) * 0.5, ...o }, x, 1130, vG(1.4, 1.5));
const planos = [];
