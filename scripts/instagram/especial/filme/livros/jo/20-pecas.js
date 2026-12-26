// inclui: ../ss/pascoa-pecas.js
// peças que as partes dos capítulos 20 e 21 usam em comum
const N20 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `Jo 20,${v}`, t, d, ...o });
POSES.ombros = (t) => ({ d: [120, -150 + S(t * 3) * 4], e: [-120, -150 + S(t * 3) * 4], frente: 1 });
POSES.fala7 = (t) => ({ d: [78, -140 + S(t * 4) * 10], e: [-50, -88], frente: 1 });
POSES.toca = (t) => ({ d: [126, -160 + S(t * 2) * 2], e: [-40, -108], frente: 1 });
POSES.para = (t) => ({ d: [96, -172 + S(t * 2) * 3], e: [-20, -116], frente: 1 });
POSES.absolve = (t) => ({ d: [92, -214 + S(t * 2) * 4], e: [-24, -112], frente: 1 });
POSES.mostraMaos = (t) => ({ d: [74, -150 + S(t * 2) * 3], e: [-74, -150 + S(t * 2) * 3], frente: 1 });
POSES.noLado = (t) => ({ d: [66, -158 + S(t * 2) * 3], e: [30, -112 + S(t * 2) * 2], frente: 1 });
POSES.recebe = (t) => ({ d: [13, -158 + S(t * 2) * 2], e: [-13, -158 + S(t * 2) * 2], frente: 1 });
POSES.cruzados = (t) => ({ d: [-30, -112 + S(t * 2) * 2], e: [30, -122 + S(t * 2) * 2], frente: 1 });
POSES.cajadoP = (t) => ({ d: [92, -170 + S(t * 2) * 3], e: [-60, -84] });
POSES.fecha = (t) => ({ d: [112, -160 + S(t * 9) * 3], e: [64, -132 + S(t * 9) * 3], frente: 1 });

// os discípulos com o rosto e a roupa de todos os outros capítulos
const DISC = {
  pedro: ["pedro", {}], andre: ["andre", {}], tiago: ["tiago", {}], joao: ["evangelista", { aureola: 0 }],
  filipe: ["homem", { tunica: "#c9a23f", manto: "#3f8f86", pele: 2, cabelo: "#1d120a", faixa: "#7a5a1f" }],
  natanael: ["homem", { tunica: "#e8d9b8", manto: "#8f3f5a", pele: 3, cabelo: "#2f1d10", turbante: "#f1e3c0", faixa: "#8f3f5a" }],
  mateus: ["homem", { tunica: "#7a5aa0", manto: "#d9a94a", pele: 0, cabelo: "#2a1a0c", turbante: "#e9dcc0", faixa: "#4a3568" }],
  tome: ["homem", { tunica: "#5f8f9a", manto: "#b5793f", pele: 1, cabelo: "#8a5527", faixa: "#35565e" }],
  menor: ["homem2", { tunica: "#8fb05f", manto: "#6a5a8a", pele: 3, cabelo: "#3b2412", faixa: "#4f6a2f" }],
  tadeu: ["homem", { tunica: "#4f9a6a", manto: "#efe3c8", pele: 0, cabelo: "#6b4426", longo: 1, faixa: "#d9a94a" }],
  simao: ["homem", { tunica: "#c2543f", manto: "#3f4f7a", pele: 4, cabelo: "#17100a", faixa: "#2f3a5a" }],
};
const NDISC = Object.keys(DISC);
const D = (n, x, y, s, t, o = {}) => P(DISC[n][0], x, y, s, t, { k: NDISC.indexOf(n) * 1.3 + 1, cara: "feliz", ...o, roupa: { ...DISC[n][1], ...(o.roupa ?? {}) } });
const roda = (t, l, f = () => ({})) => l.map(([n, x, y, s, o], i) => D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, olhar: 0.7, ...f(n, i, x), ...(o ?? {}) })).join("");
const FUNDO20 = [["andre", 250, 1200, 1.9], ["tiago", 830, 1200, 1.9], ["filipe", 40, 1215, 1.95], ["mateus", 1040, 1215, 1.95], ["natanael", -170, 1225, 1.95], ["tadeu", 1250, 1225, 1.95], ["menor", -370, 1235, 1.95], ["simao", 1450, 1235, 1.95]];
const vai = (t, d, x0, x1, z = 1.05, y = 790) => [lerp(x0, x1, ease(t / d)), y, z];

// a porta grande do cenáculo, fechada; u = quanto a tranca já entrou
const porta20 = (t, u = 1, abre = 0) => `<path d="M372 1132 V430 Q540 190 708 430 V1132Z" fill="#6b4426"/>` + (abre ? `<path d="M398 1132 V440 Q540 236 682 440 V1132Z" fill="${abre === 2 ? "#ffe7ae" : "#1d2350"}"/>` : "") + [-1, 1].map((l) => `<g transform="translate(540 0) scale(${(l * (abre ? 0.3 : 1)).toFixed(2)} 1)${abre ? ` translate(330 0)` : ""}"><path d="M${abre ? 142 : 4} 1132 V${abre ? 440 : 338} Q${abre ? 70 : 78} ${abre ? 380 : 350} ${abre ? 4 : 142} ${abre ? 345 : 440} V1132Z" fill="#9a6538"/><path d="M50 1120 V372 M96 1120 V398" stroke="#7d4f2a" stroke-width="9"/><path d="M8 520 H138 M8 980 H138" stroke="#4a4a58" stroke-width="20" stroke-linecap="round"/><circle cx="30" cy="820" r="20" fill="none" stroke="${OURO}" stroke-width="9"/></g>`).join("") + (abre ? "" : `<rect x="386" y="${700 - 0}" width="30" height="76" rx="6" fill="#4a4a58"/><rect x="664" y="700" width="30" height="76" rx="6" fill="#4a4a58"/><rect x="${n1(350 - 460 * (1 - u))}" y="714" width="380" height="46" rx="12" fill="#c08a4a"/><path d="M${n1(366 - 460 * (1 - u))} 738 h340" stroke="#8a5a2e" stroke-width="6"/>`);
const sala20 = (c, t, o = {}) => cenaculo(c, t, { noite: o.dia ? 0 : 1 }) + cam(c, porta20(t, o.tranca ?? 1), 0.8) + (o.escuro ? multiplica("#5a5a98", 0.7 * o.escuro) : "") + (o.velas === 0 ? "" : cam(c, [-250, 1330].map((x, i) => clarao(x, 660, 240, 0.7) + g(x, 700, 1.4, lamparina(t + i))).join(""), 0.8));
// a chaga é um sinal de luz, sem sangue
const palmaLuz = (x, y, s, giro, lado, t) => clarao(x, y + 10 * s, 300 * s, 0.9) + palma(x, y, s, giro, lado, t).replaceAll("#b5525a", "#f0b24a") + clarao(x, y + 20 * s, 74 * s * (1 + 0.1 * S(t * 3)), 1);
const chagas = (x, y, s, t, o = {}) => (o.maos === 0 ? "" : [-74, 74].map((q) => clarao(x + q * s, y - 150 * s, 32 * s * (1 + 0.12 * S(t * 3)), 1)).join("")) + (o.lado ? clarao(x + (o.dir === -1 ? 1 : -1) * 34 * s, y - 116 * s, 40 * s * (1 + 0.12 * S(t * 3)), 1) : "");
const lenco20 = (s = 1) => g(0, 0, s, `<ellipse cy="6" rx="104" ry="13" fill="#000" opacity=".14"/><path d="M-88 -4 L-96 -40 H78 L92 -4Z" fill="#f3ead2"/><path d="M-96 -40 L-72 -66 H96 L78 -40Z" fill="#fffdf4"/><path d="M78 -40 L96 -66 L108 -28 L92 -4Z" fill="#dccfae"/><path d="M-90 -22 H84" stroke="#d9cba6" stroke-width="5"/><path d="M-20 -66 L-4 -40" stroke="#e6dcc0" stroke-width="5"/>`);
const panosNoChao = `<path d="M470 1196 Q500 1140 590 1156 Q660 1112 760 1150 Q860 1128 900 1190 Q800 1214 690 1206 Q560 1216 470 1196Z" fill="#fffdf4"/><path d="M520 1186 Q600 1158 680 1182 M700 1166 Q780 1156 850 1184" stroke="#dccfb0" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const noEscuro = (o = 0.35) => multiplica("#6a68a8", o);
// a igreja de hoje: vitral, altar e velas
const igreja20 = (c, t, o = {}) => ret("#cdb594") + cam(c, `<rect x="-1100" y="-500" width="3300" height="1650" fill="#e6d3b0"/>${[-560, -160, 1240, 1640].map((x) => `<path d="M${x - 110} 960 V500 Q${x} 330 ${x + 110} 500 V960Z" fill="#8fc3dc"/><path d="M${x - 110} 720 H${x + 110} M${x} 420 V960" stroke="#fff3d0" stroke-width="10"/><path d="M${x - 110} 960 V500 Q${x} 330 ${x + 110} 500 V960Z" fill="none" stroke="#b5966a" stroke-width="20"/>`).join("")}<path d="M250 1140 V480 Q540 120 830 480 V1140Z" fill="#f6e8c6"/><path d="M250 1140 V480 Q540 120 830 480 V1140" fill="none" stroke="#c9a062" stroke-width="22"/>`, 0.75) + (o.semCruz ? "" : cam(c, clarao(540, 560, 420, 0.8) + g(540, 700, 1, `<rect x="-13" y="-290" width="26" height="290" fill="#8a5a34"/><rect x="-92" y="-216" width="184" height="26" fill="#8a5a34"/>`), 0.75)) + cam(c, vezes(4, (i) => { const x = [-370, 110, 970, 1450][i]; return `<rect x="${x - 40}" y="-400" width="80" height="1540" fill="#efdfbd"/><rect x="${x + 8}" y="-400" width="32" height="1540" fill="#000" opacity=".06"/><rect x="${x - 58}" y="1090" width="116" height="50" fill="#d6bd90"/>`; }), 0.85) + cam(c, `<rect x="-1200" y="1130" width="3500" height="1300" fill="#b98f66"/><path d="M340 1130 H740 L960 1500 H120Z" fill="#a8434a"/><path d="M362 1130 L160 1500 M718 1130 L920 1500" stroke="${OURO}" stroke-width="8"/>`);
const livroAberto = (s, c1 = "", c2 = "", linhas = 1) => g(0, 0, s, `<path d="M-400 -240 H400 V262 H-400Z" fill="#7d3f2a"/><path d="M0 -226 Q-190 -270 -382 -232 V236 Q-190 202 0 246 Q190 202 382 236 V-232 Q190 -270 0 -226Z" fill="#fbf0d2"/><path d="M0 -226 Q60 -244 110 -250 V214 Q50 224 0 246Z" fill="#000" opacity=".06"/><path d="M0 -226 V246" stroke="#d9c190" stroke-width="7"/>${linhas ? [-1, 1].map((l) => vezes(9, (i) => `<path d="M${l < 0 ? -346 : 44} ${-184 + i * 42} q150 -14 ${[300, 280, 296, 250, 300, 270, 292, 300, 170][i]} 0" stroke="#a58a5c" stroke-width="9" stroke-linecap="round" fill="none"/>`)).join("") : ""}${c1}${c2}`);
const pena = `<path d="M-4 20 L30 -60 Q60 -150 130 -190 Q128 -110 70 -46 L40 -38Z" fill="#fff"/><path d="M-6 24 L92 -140" stroke="#c9b48c" stroke-width="6" stroke-linecap="round"/>`;
const VELHO = { ...DISC.joao[1], cabelo: "#ece8df", barba: 2 };
const joaoVelho = (x, y, s, t, o = {}) => D("joao", x, y, s, t, { ...o, roupa: VELHO });

const planos = [];
