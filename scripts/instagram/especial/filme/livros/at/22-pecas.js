// inclui: 21-pecas.js
// peças do capítulo 22: o discurso na escada, a estrada de Damasco e a cidadania romana
const mantos22 = (t, x, y, s = 1) => g(x, y, s, `<ellipse cy="14" rx="230" ry="22" fill="#000" opacity=".15"/><path d="M-210 10 Q-200 -58 -90 -60 Q0 -78 60 -40 L70 14Z" fill="#8a6a9a"/><path d="M-60 14 Q-40 -92 70 -84 Q190 -80 214 12Z" fill="#c9a062"/><path d="M-120 -36 Q-20 -112 90 -70 L60 -20 Q-40 -40 -110 0Z" fill="#6f8a5a"/><path d="M-150 -10 q60 -30 110 -4 M70 -50 q60 6 90 40" stroke="#000" stroke-opacity=".16" stroke-width="8" fill="none"/>`);
const muros22 = (c, t, n = "tarde") => cam(c, ceu(n), 0.08) + cam(c, nuvens15(t, n === "tarde" ? "#f3c0a0" : "#fff", 0.8, 330), 0.2) + cam(c, monte(980, 46, 1.2, n === "tarde" ? "#b57a68" : "#c9b48c"), 0.4)
  + cam(c, `<path d="M-1200 1130 V690 H330 V1130Z" fill="#d3a878"/>${vezes(13, (i) => `<rect x="${-1190 + i * 118}" y="640" width="72" height="60" fill="#d3a878"/>`)}${vezes(28, (i) => `<rect x="${-1180 + (i % 7) * 214 + (Math.floor(i / 7) % 2) * 90}" y="${724 + Math.floor(i / 7) * 100}" width="170" height="64" rx="8" fill="#000" opacity=".05"/>`)}<path d="M-20 1130 V900 Q90 770 200 900 V1130Z" fill="#5a3f3a"/><path d="M-20 1130 V900 Q90 770 200 900 V1130" fill="none" stroke="#b58a5c" stroke-width="18"/>`, 0.85)
  + cam(c, `<path d="M-1200 1125 Q400 1085 2300 1125 V2600 H-1200Z" fill="${n === "tarde" ? "#c98f66" : "#d9b884"}"/>${vezes(9, (i) => g(-520 + i * 250, 1150 + (i % 3) * 50, 0.24 + (i % 3) * 0.05, pedra()))}` + g(1290, 1130, 1.1, oliveira15(t, 2)) + g(930, 1105, 0.75, oliveira15(t, 5)));
const casaJ22 = (o = {}) => quarto9({ parede: "#cdb79a", tapete: "#6f6f93", ...o });
const casaA22 = (o = {}) => quarto9({ noite: 1, luz: [170, 1000], parede: "#dcc39a", tapete: "#4f7a78", j: 860, ...o });
const visao22 = (t, u = 1, x = 620) => clarao(x, 380, 900 * u, 0.95) + raios(x, 380, 1500 * u, t, 30, 0.5 * u) + vozDeLuz9(x, 380, t, 3);
const sauloReza22 = (x, y, s, t, o = {}) => paulo(x, y, s, t, { ajoelha: 1, pose: "ora", cara: "surpresa", olhar: 0, ...o }) + semVista9(x, y, s, { aj: 1 });
const cena22 = cenas21(22);
const ESC22 = { ouro: escadaria21("ouro", { aberta: 1 }), tarde: escadaria21("tarde", { aberta: 1 }) };
// Paulo fala de perto, nos degraus
const fala22 = (pose, cara, o = {}) => (t, d) => ESC22.ouro([o.cx ?? 540, 740, o.z ?? 1.6], t) + paulo(o.x ?? 540, 1440, lerp(2.75, 2.95, t / d), t, { dir: 1, pose, cara, fala: 1, olhar: 0.4, ...(o.p ?? {}) });
// Paulo de pé na escada, com o povo de costas embaixo
const povo22 = (pose, cara, o = {}) => (t, d) => { const c = [540, lerp(790, 770, t / d), lerp(o.a ?? 1.05, o.b ?? 1.14, t / d)]; return ESC22.ouro(c, t) + clarao(540, 740, 620, 0.35) + cam(c, paulo(540, 1060, 2.05, t, { dir: 1, pose, cara, fala: 1, olhar: [[0, -0.4], [1.2, 0.4]], ...(o.p ?? {}) }) + (o.mais ? o.mais(t, d) : "") + plateia21(t, 1370, 1.6)); };
const lem22 = (c, f = 0.6) => moldura(c, f, "lem22");
const DAM22 = { cidade: [1000, 0.95] };
const estr22 = estrada9("dia", DAM22);
// a estrada mergulhada na luz: a luz é sempre a mesma, a voz são os círculos, e nenhum rosto aparece
const naLuz22 = (camera, f, o = {}) => (t, d) => { const c = camera(t, d); return (o.fundo ?? estr22)(c, t) + multiplica("#8a88c0", 0.3) + luzDoCeu9(t, o.u ?? 1, o.x ?? 540) + (o.voz ? vozDeLuz9(o.x ?? 540, 300, t) : "") + cam(c, [f(t, d)].flat().join("")); };
const saulo22 = (x, y, s, t, o = {}) => paulo(x, y, s, t, o);
const COMPANHEIROS22 = TURMA9;
const presos22 = (t, x, y = 1240, s = 1.95) => gente9(t, [DISC9[1], x, y, s, "amarrado", "triste", { mao: CORDA, dir: 1, anda: "anda" }], [DISC9[3], x - 190, y, s * 0.96, "amarrado", "reza", { mao: CORDA, dir: 1, anda: "anda" }], [DISC9[4], x - 370, y, s, "amarrado", "triste", { mao: CORDA, dir: 1, anda: "anda" }]);
// a sala de pedra da fortaleza com a coluna; só as correias, nenhum açoite
const coluna22 = (x, u = 1) => `<rect x="${x - 74}" y="300" width="148" height="890" fill="#d9c7a4"/><rect x="${x + 16}" y="300" width="58" height="890" fill="#000" opacity=".09"/><rect x="${x - 104}" y="250" width="208" height="58" rx="8" fill="#a98f66"/><path d="M${x - 118} 1206 V1168 Q${x - 118} 1150 ${x - 96} 1150 H${x + 96} Q${x + 118} 1150 ${x + 118} 1168 V1206Z" fill="#a98f66"/><circle cx="${x}" cy="846" r="30" fill="none" stroke="#6f7686" stroke-width="13"/>`;
const correia22 = `<rect x="-46" y="-20" width="70" height="14" rx="6" fill="#7a4a2a"/><rect x="-46" y="-3" width="70" height="14" rx="6" fill="#8f5a34"/><rect x="-20" y="-22" width="18" height="34" rx="4" fill="#5f3820"/>`;
const tira22 = (x1, y1, x2, y2, cor = "#7a4a2a") => `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 26} ${x2} ${y2}" stroke="${cor}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
const amarra22 = (t, o = {}) => coluna22(300) + tira22(300, 874, 470, 1010) + tira22(300, 874, 500, 1024, "#8f5a34") + paulo(560, 1255, 2.15, t, { dir: -1, pose: "amarrado", mao: correia22, cara: "sereno", olhar: 0.4, ...o });
// a tabuinha de cidadão: duas folhas de bronze com o selo
const tabuinha22 = (s = 1) => g(0, 0, s, `<rect x="-86" y="-60" width="84" height="120" rx="8" fill="#b9853f"/><rect x="2" y="-60" width="84" height="120" rx="8" fill="#cf9b52"/><rect x="-74" y="-48" width="60" height="96" rx="4" fill="#e6bd74"/><rect x="14" y="-48" width="60" height="96" rx="4" fill="#e6bd74"/>${vezes(5, (i) => `<path d="M-66 ${-32 + i * 16} h44 M22 ${-32 + i * 16} h44" stroke="#8a5f28" stroke-width="5" stroke-linecap="round"/>`)}<circle cx="0" cy="52" r="20" fill="#a8323a"/><circle cx="0" cy="52" r="11" fill="none" stroke="#7f222a" stroke-width="4"/>`);
const poeiraNoAr22 = (t, x, y, k = 0) => vezes(9, (i) => { const u = (t * 0.8 + i / 9 + k * 0.37) % 1; return `<circle cx="${n1(x + (sem(i + k * 5) - 0.5) * 260 * u)}" cy="${n1(y - 300 * u + 160 * u * u)}" r="${n1(10 + 34 * u)}" fill="#e8c79a" opacity="${(0.75 * (1 - u)).toFixed(2)}"/>`; });
// o manto que pende da mão e balança
const manto22 = (t, k = 0) => { const b = S(t * 10 + k) * 34; return `<path d="M-18 -8 Q0 -22 20 -8 Q${n1(64 + b)} 70 ${n1(78 + b * 1.6)} 150 Q${n1(40 + b)} 134 ${n1(20 + b * 1.3)} 164 Q${n1(-10 + b)} 140 ${n1(-52 + b * 1.4)} 156 Q-40 60 -18 -8Z" fill="#8a6a9a"/>`; };
// o manto sacudido no alto
const sacode22 = (t, k = 0, cor = "#8a6a9a") => { const b = S(t * 9 + k) * 22; return `<path d="M-110 0 Q-60 ${n1(-40 + b)} 0 -10 Q60 ${n1(20 - b)} 112 -6 L${n1(126 + b)} 86 Q60 ${n1(120 + b)} 0 92 Q-60 ${n1(64 - b)} -${n1(120 - b)} 98Z" fill="${cor}"/><path d="M-50 -14 Q-44 40 -56 84 M46 6 Q40 50 54 96" stroke="#000" stroke-opacity=".16" stroke-width="7" fill="none"/>`; };
const planos = [];
