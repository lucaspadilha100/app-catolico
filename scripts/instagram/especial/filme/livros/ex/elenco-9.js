// inclui: elenco-7.js
// Êxodo 21 a 23: os juízes à porta da cidade e os moradores que voltam de cena em cena; as leis contadas em pequenas histórias. Nome de peça termina em Ex9
Object.assign(GENTE_JG, {
  juizBEx9: { tipo: "homem", k: 301.4, roupa: { tunica: "#e8dcb8", manto: "#3f6a62", faixa: "#d9ae52", pele: 4, cabelo: "#b9b4aa", barba: 2 }, cabeca: () => cachosJG("#b9b4aa", "#a09a90") },
  juizCEx9: { tipo: "homem", k: 303.9, roupa: { tunica: "#d8d2c0", manto: "#7a5a86", faixa: "#d9ae52", pele: 3, cabelo: "#3a2616", barba: 2, turbante: "#d9b25e" } },
  // quem serve e quem é dono da casa
  servoEx9: { tipo: "homem", k: 306.2, roupa: { tunica: "#b9c08a", manto: "#8f9a5e", faixa: "#4f5a30", pele: 3, cabelo: "#4a2f1a", barba: 1 } },
  servaEx9: { tipo: "mulher", k: 308.8, roupa: { tunica: "#e3b35a", manto: "#b8783a", faixa: "#6b3f1e", veu: "#f0e2bc", pele: 1, cabelo: "#2a1a0c" } },
  servoMeninoEx9: { tipo: "menino", k: 311.1, roupa: { tunica: "#7fae6a", manto: "#7fae6a", faixa: "#3f6a34", pele: 3, cabelo: "#4a2f1a" } },
  servaMeninaEx9: { tipo: "menina", k: 313.7, roupa: { tunica: "#e58a5a", manto: "#e58a5a", faixa: "#8a3f22", pele: 1, cabelo: "#2a1a0c" } },
  senhorEx9: { tipo: "homem", k: 316.3, roupa: { tunica: "#efdcae", manto: "#a8562f", faixa: "#5f2a16", pele: 1, cabelo: "#241509", barba: 2, turbante: "#e6b04a" } },
  senhoraEx9: { tipo: "mulher", k: 318.5, roupa: { tunica: "#d9a0a8", manto: "#9a5a6a", faixa: "#5a2f3a", veu: "#f3dcc4", pele: 0, cabelo: "#5c3a1f" } },
  herdeiroEx9: { tipo: "homem", k: 320.9, roupa: { tunica: "#f0e0b8", manto: "#5f8f8a", faixa: "#2f5550", pele: 1, cabelo: "#241509", barba: 0 }, cabeca: () => cacheadoEx("#241509", "#352012") },
  mocaEx9: { tipo: "mulher", k: 323.6, roupa: { tunica: "#f0c9a0", manto: "#6fa088", faixa: "#3a6a54", veu: "#d9e0b0", pele: 2, cabelo: "#17110b" } },
  paiMocaEx9: { tipo: "homem", k: 326.1, roupa: { tunica: "#cfc4a0", manto: "#6a7a8a", faixa: "#3a4652", pele: 2, cabelo: "#8f8a80", barba: 1 }, cabeca: () => cachosJG("#8f8a80", "#7a756c") },
  // os dois que brigam e fazem as pazes
  brigaAEx9: { tipo: "homem", k: 328.4, roupa: { tunica: "#f0b04a", manto: "#c9743a", faixa: "#6b3414", pele: 0, cabelo: "#8a4a20", barba: 1 } },
  brigaBEx9: { tipo: "homem", k: 331.8, roupa: { tunica: "#d6e0c0", manto: "#4f8a7a", faixa: "#24504a", pele: 4, cabelo: "#17100a", barba: 0 }, cabeca: () => cacheadoEx() },
  brigaBMulherEx9: { tipo: "mulher", k: 333.2, roupa: { tunica: "#f0d27a", manto: "#c98f3a", faixa: "#6f4414", veu: "#c9603a", pele: 4, cabelo: "#17100a" } },
  medicaEx9: { tipo: "idosa", k: 335.7, roupa: { tunica: "#dfe2c4", manto: "#7f9a72", faixa: "#4a6040", veu: "#f0ead4", pele: 1, cabelo: "#e8e4da" } },
  // o casal que espera um filho
  gravidaEx9: { tipo: "mulher", k: 338.3, roupa: { tunica: "#e8b8a0", manto: "#b0708a", faixa: "#e8b8a0", veu: "#f4e4c4", pele: 3, cabelo: "#3a2616" }, tronco: () => `<ellipse cx="14" cy="-92" rx="44" ry="40" fill="#f0c6b0"/><path d="M-24 -76 Q14 -40 52 -76" stroke="#000" stroke-opacity=".1" stroke-width="7" fill="none" stroke-linecap="round"/>` },
  maeEx9: { tipo: "mulher", k: 338.3, roupa: { tunica: "#e8b8a0", manto: "#b0708a", faixa: "#7a4058", veu: "#f4e4c4", pele: 3, cabelo: "#3a2616" } },
  gravidaMaridoEx9: { tipo: "homem", k: 340.6, roupa: { tunica: "#a9c4c0", manto: "#5a7a6a", faixa: "#2f463c", pele: 2, cabelo: "#17110b", barba: 1 } },
  // o dono do boi teimoso e o vizinho
  donoBoiEx9: { tipo: "homem", k: 343.9, roupa: { tunica: "#e9d8a4", manto: "#8a6aa8", faixa: "#4a3660", pele: 1, cabelo: "#1d120a", barba: 2, turbante: "#e58a4a" } },
  vizinhoEx9: { tipo: "homem", k: 346.5, roupa: { tunica: "#f0c65a", manto: "#4f8a5a", faixa: "#24502e", pele: 4, cabelo: "#17110b", barba: 1 }, cabeca: () => cacheadoEx() },
  vizinhaEx9: { tipo: "mulher", k: 348.1, roupa: { tunica: "#f3ddb4", manto: "#d9704a", faixa: "#8a3a1e", veu: "#f0b85a", pele: 2, cabelo: "#17110b" } },
  // a viúva, os órfãos, os estrangeiros, o pobre do manto e quem emprestou
  viuvaEx9: { tipo: "mulher", k: 351.3, roupa: { tunica: "#b5a294", manto: "#7d6a60", faixa: "#4a3a34", veu: "#5c4b46", pele: 1, cabelo: "#2a1a0c" } },
  orfaoEx9: { tipo: "menino", k: 353.8, roupa: { tunica: "#c9c08a", manto: "#c9c08a", faixa: "#6f6a3a", pele: 1, cabelo: "#2a1a0c" } },
  orfaEx9: { tipo: "menina", k: 356.2, roupa: { tunica: "#b58fc0", manto: "#b58fc0", faixa: "#6a4a78", pele: 1, cabelo: "#2a1a0c" } },
  estranhoEx9: { tipo: "homem", k: 358.7, roupa: { tunica: "#d9714a", manto: "#2f7f86", faixa: "#f0c24a", pele: 0, cabelo: "#7a4a22", barba: 1, turbante: "#f0c24a" } },
  estranhaEx9: { tipo: "mulher", k: 361.4, roupa: { tunica: "#4fa08a", manto: "#e0a23a", faixa: "#8a3f5a", veu: 0, longo: 1, pele: 3, cabelo: "#5a3418" }, cabeca: () => faixaTestaG("#d9713f", "#f6d27a") },
  estranhoFilhoEx9: { tipo: "menino", k: 363.9, roupa: { tunica: "#e8a23a", manto: "#e8a23a", faixa: "#2f7f86", pele: 0, cabelo: "#7a4a22" } },
  pobreEx9: { tipo: "homem", k: 366.3, roupa: { tunica: "#cfc6b0", manto: "#cfc6b0", faixa: "#7a6a4a", pele: 2, cabelo: "#17110b", barba: 1 } },
  pobreMantoEx9: { tipo: "homem", k: 366.3, roupa: { tunica: "#cfc6b0", manto: "#c98a3a", faixa: "#7a6a4a", pele: 2, cabelo: "#17110b", barba: 1 } },
  ladraoEx9: { tipo: "homem", k: 372.2, roupa: { tunica: "#a9adb0", manto: "#5f6a72", faixa: "#c9a04a", pele: 0, cabelo: "#2f2015", barba: 1 } },
  viajanteEx9: { tipo: "homem", k: 374.9, roupa: { tunica: "#f0e2bc", manto: "#3f7a8a", faixa: "#c9704a", pele: 1, cabelo: "#5a3a20", barba: 2, turbante: "#c9704a" } },
  pobreMulherEx9: { tipo: "mulher", k: 377.3, roupa: { tunica: "#e0c79a", manto: "#8a9a6a", faixa: "#4f5f3a", veu: "#a5647c", pele: 3, cabelo: "#2a1a0c" } },
  credorEx9: { tipo: "homem", k: 369.8, roupa: { tunica: "#e3e0c4", manto: "#6a8a4a", faixa: "#d9ae52", pele: 0, cabelo: "#54361d", barba: 2, turbante: "#a9c06a" } },
});
Object.assign(POSES, {
  joelhosEx9: (t) => ({ d: [34, -66 + S(t * 2) * 2], e: [-34, -66 + S(t * 2) * 2], frente: 1 }),
  puxaEx9: (t) => ({ d: [118 + S(t * 4) * 8, -128], e: [84 + S(t * 4) * 8, -118], frente: 1 }),
  levantaEx9: (t) => ({ d: [104, -84 + S(t * 6) * 7], e: [58, -66 + S(t * 6) * 7], frente: 1 }),
  bacoEx9: (t) => ({ d: [44, -116 + S(t * 2) * 2], e: [-20, -104 + S(t * 2) * 2], frente: 1 }),
  apoiaEx9: (t) => ({ d: [84, -112 + S(t * 2) * 2], e: [-66, -88] }),
});
// o rosto "sereno" tem um sorriso leve; nas cenas graves a boca fica reta
const graveEx9 = (p) => ({ ...p, d: (t, d) => p.d(t, d).replaceAll("M-10 22 Q0 29 10 22", "M-10 25 Q0 24 10 25") });
const V9 = { mao: CAJADO_EX, pose: "cajadoG" };
// sentado de frente numa pedra; ass: 0 tira a pedra (senta no banco ou no degrau que a cena já tem)
const sentaEx9 = (t, nome, x, y, s, o = {}) => { const e = GENTE_JG[nome], r = { ...TIPOS[e.tipo], ...e.roupa }, c = r.crianca ? 0.68 : 1, z = s * c, d = o.dir ?? 1, { ass = 1, dir, ...q } = o; return (ass ? g(x, y, z, `<ellipse cy="6" rx="140" ry="17" fill="#000" opacity=".17"/><path d="M-116 6 Q-130 -60 -92 -92 Q0 -112 96 -90 Q130 -56 114 6Z" fill="#b09a82"/><path d="M40 6 Q92 -40 70 -98 L96 -90 Q130 -56 114 6Z" fill="#000" opacity=".1"/>`) : "") + kG(nome, x, y + 16 * z, s, t, { k: e.k, voa: 0, dir: d, pose: "joelhosEx9", ...q }).replace(/<ellipse cx="0" cy="0" rx="78" ry="13"[^>]*>/, "").replace(/<ellipse cx="[^"]*" cy="[^"]*" rx="24" ry="12" fill="#4b2f1a"\/>/g, "") + g(x, y, [z * d, z], `<ellipse cx="-34" cy="-4" rx="28" ry="12" fill="#4b2f1a"/><ellipse cx="42" cy="-4" rx="28" ry="12" fill="#4b2f1a"/><path d="M-68 -112 Q-84 -70 -72 -12 H74 Q86 -70 68 -112 Q0 -88 -68 -112Z" fill="${r.tunica}"/><path d="M-68 -112 Q-84 -70 -72 -12 H-10 Q-14 -60 -8 -96 Q-42 -98 -68 -112Z" fill="${r.manto}"/><path d="M4 -90 Q12 -50 6 -12" stroke="#000" stroke-opacity=".12" stroke-width="8" fill="none"/>`); };
// o banco de pedra dos juízes, junto da porta: w a meia largura
const bancoEx9 = (w = 260) => `<ellipse cy="8" rx="${w + 24}" ry="16" fill="#000" opacity=".16"/><path d="M${-w} 6 V-84 H${w} V6Z" fill="#c9ae84"/><path d="M${-w - 14} -84 H${w + 14} V-110 H${-w - 14}Z" fill="#ecd9b0"/>${vezes(Math.round(w / 60), (i) => `<path d="M${-w + 40 + i * 118} -70 V0" stroke="#a98a5e" stroke-width="6" opacity=".55"/>`)}`;
// os juízes sentados no banco: [nome, x, opções]; (x, y) o meio do banco
const juizesEx9 = (t, x, y, s, l, w = 260) => g(x, y, s, bancoEx9(w)) + l.map(([n, dx, o]) => sentaEx9(t, n, x + dx * s, y - 4 * s, s * 1.16, { ass: 0, cara: "sereno", ...o })).join("");
const J3 = ["juizBEx9", "juizEx7", "juizCEx9"];
const toldoEx9 = (t, x, y, s, cor = "#b5703f") => g(x, y, s, `<path d="M-330 0 V-420 M330 0 V-420" stroke="#6b4426" stroke-width="17" stroke-linecap="round"/><path d="M-330 -436 Q0 ${n1(-404 + S(t * 1.6) * 6)} 330 -436 L430 -372 Q170 -330 0 -350 Q-170 -330 -430 -372Z" fill="${cor}"/><path d="M-330 -436 Q0 ${n1(-404 + S(t * 1.6) * 6)} 330 -436" stroke="${mixG(cor, "#fff0d0", 0.4)}" stroke-width="9" fill="none"/>${vezes(9, (i) => `<path d="M${-320 + i * 80} -366 q${n1(S(t * 2 + i) * 6)} 22 0 40" stroke="${mixG(cor, "#fff0d0", 0.3)}" stroke-width="8" stroke-linecap="round" fill="none"/>`)}`);
// quem se recupera, apoiado no ombro de um amigo
const amparaEx9 = (t, fraco, amigo, x, y, s, o = {}) => kG(amigo, x + 66 * s, y, s, t, { dir: -1, pose: "maoOmbroG", cara: "feliz", olhar: 0.4, ...o.b, ...(o.anda ? { anda: "anda" } : {}) }) + kG(fraco, x - 52 * s, y, s, t, { pose: "apoiaEx9", tomba: 5, cara: "sereno", olhar: 0.4, ...o.a, ...(o.anda ? { anda: "anda" } : {}) });
// tira de pano na testa ou no braço, já limpa e atada
const curativoEx9 = (x, y, s, t, o = {}) => noCorpoG(x, y, s, t, o, `<path d="M-60 -34 Q0 -62 60 -34 L58 -14 Q0 -42 -58 -14Z" fill="#fffaf0"/><path d="M-12 -52 l10 26 M14 -52 l8 26" stroke="#e3d8c0" stroke-width="5"/>`);
// o jumento e a carga: u de 0 (deitado, cansado) a 1 (de pé)
const cargaEx9 = (y = 0) => g(-34, y, 0.62, sacoTrigoG({ cor: "#dfc79c" })) + g(30, y + 4, 0.62, sacoTrigoG({ cor: "#c9a874" })) + `<path d="M-84 ${y - 44} Q0 ${y - 66} 84 ${y - 40}" stroke="#7d5230" stroke-width="9" fill="none"/>`;
const jumentoCaidoEx9 = (t, o = {}) => `<ellipse cy="4" rx="150" ry="16" fill="#000" opacity=".16"/><path d="M-92 -52 q-34 8 -40 48" stroke="#7a7580" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-60 -12 Q-20 8 26 -4 M40 -10 Q84 8 122 -2" stroke="#8d8894" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cy="-50" rx="104" ry="48" fill="#a29dab"/><path d="M58 -72 Q96 -92 112 -128 L142 -108 Q132 -60 86 -40Z" fill="#a29dab"/>${o.carga === 0 ? "" : cargaEx9(-74)}${g(132, -126 + S(t * 1.6) * 3, 1, `<path d="M-14 -18 Q-60 -50 -66 -20 Q-46 0 -16 -4Z M6 -22 Q-10 -70 10 -80 Q26 -56 20 -18Z" fill="#a29dab"/><ellipse cx="10" rx="38" ry="30" fill="#a29dab"/><ellipse cx="38" cy="12" rx="25" ry="20" fill="#dcd6de"/>${o.dorme ? `<path d="M2 -6 q8 6 16 0" stroke="${TINTA}" stroke-width="4" fill="none"/>` : `<circle cx="10" cy="-6" r="6.500" fill="${TINTA}"/><circle cx="12" cy="-8" r="2.200" fill="#fff"/>`}<path d="M32 24 q8 -6 16 0" stroke="${TINTA}" stroke-width="3" fill="none"/>`, 8 + S(t * 2) * 4)}`;
const jumentoCargaEx9 = (t, anda = 0) => `<ellipse rx="120" ry="13" fill="#000" opacity=".15"/>` + jumento(t, anda) + cargaEx9(-88);
// o boi teimoso: cabeça baixa, a pata que risca o chão, a corda no pescoço que ninguém puxa com força
const boiTeimosoEx9 = (t, o = {}) => `<g transform="rotate(${n1(3 + S(t * 3) * 1.5)})">${boiG(t * (o.v ?? 0.5), 2, o.cor ?? "#8a5638")}</g>` + (o.po === 0 ? "" : poeiraG(110, 0, t, 0.7));
// porteira de madeira: u de 0 (aberta) a 1 (fechada)
const porteiraEx9 = (u = 1, w = 300) => { const v = lerp(0.16, 1, u); return `<path d="M${-w / 2} 10 V-190 M${w / 2} 10 V-190" stroke="#7a4e2c" stroke-width="26" stroke-linecap="round"/><g transform="translate(${-w / 2} 0) scale(${n1(v * 100) / 100} 1)"><path d="M0 -150 H${w} M0 -92 H${w} M0 -34 H${w}" stroke="#a8744a" stroke-width="22"/><path d="M14 -34 L${w - 14} -150" stroke="#94643c" stroke-width="18"/></g>`; };
const curralEx9 = (x0, x1, y, abre) => cercaG(x0, x1, y).replaceAll('stroke-width="15"', 'stroke-width="17"') + (abre ?? "");
// a tampa da cisterna: u de 0 (encostada ao lado) a 1 (no lugar)
const tampaEx9 = (u = 1) => g(lerp(330, 0, u), lerp(-40, -106, u), 1, `<ellipse cy="10" rx="190" ry="44" fill="#6b4426"/><ellipse rx="190" ry="44" fill="#a8744a"/>${vezes(5, (i) => `<path d="M${-130 + i * 65} ${-S(PI * (i + 1) / 6) * 36} V${S(PI * (i + 1) / 6) * 36}" stroke="#7d5230" stroke-width="7"/>`)}<path d="M-34 -4 Q0 -34 34 -4" stroke="#6b4426" stroke-width="13" fill="none"/>`, lerp(-56, 0, u));
// moedas de prata em fileiras: 30 siclos
const trintaEx9 = (u = 1) => vezes(30, (i) => (i / 30 < u ? g(-225 + (i % 10) * 50, -44 + Math.floor(i / 10) * 46, 1, prataG(20)) : ""));
// de cama, de frente: camaEx9(t, quem, {cara, olhar, manta}, x, escala)
const camaEx9 = (t, quem, o = {}, x = 540, s = vG(1.25, 1.2)) => g(x, 1080, s, camaFrenteG(kG(quem, 0, 76, 1.12, t, { voa: 1, pose: "abracaSeEx", ...o }), { manta: o.manta ?? "#7f9a72" }));
// a balança com o mesmo peso dos dois lados: duas pedras iguais; u de 0 (balança) a 1 (parada)
const balancaEx9 = (t, u = 1, prato = `<path d="M-40 10 Q-46 -34 -6 -42 Q40 -40 42 8Z" fill="#a79a8a"/><path d="M-26 -18 Q-6 -32 14 -28" stroke="#c9bdac" stroke-width="7" fill="none" stroke-linecap="round"/>`) => { const r = S(t * 3) * 12 * (1 - u) + S(t * 1.4) * 1.2; return `<path d="M0 6 V-330 M-70 6 H70" stroke="#8a5a2a" stroke-width="18" stroke-linecap="round"/><g transform="translate(0 -320) rotate(${n1(r)})"><path d="M-190 0 H190" stroke="#c98a3a" stroke-width="15" stroke-linecap="round"/>${[-1, 1].map((l) => `<g transform="translate(${l * 180} 0) rotate(${n1(-r)})"><path d="M0 0 L-62 130 M0 0 L62 130" stroke="#8a5a2a" stroke-width="5"/>${g(0, 122, 1, prato)}<path d="M-76 126 H76 Q52 168 0 170 Q-52 168 -76 126Z" fill="#c98a3a"/></g>`).join("")}</g><circle cy="-322" r="15" fill="#e9b93f"/>`; };
// um montinho de moedas na mesa
const moedasEx9 = (n = 9) => vezes(n, (i) => g([-66, -22, 22, 66, -44, 0, 44, -22, 22][i], [-14, -14, -14, -14, -34, -34, -34, -54, -54][i], 1, prataG(20)));
// a sovela de sapateiro, parada na madeira com um retalho de couro
const sovelaEx9 = () => `<path d="M-250 40 Q-230 -40 -60 -34 Q60 -50 210 -20 Q250 40 160 74 Q-120 90 -250 40Z" fill="#a8683a"/><path d="M-220 40 Q-40 4 210 30" stroke="#d9a878" stroke-width="7" stroke-dasharray="16 12" fill="none"/><path d="M-26 -2 L96 -20" stroke="#cfd4da" stroke-width="6" stroke-linecap="round"/><path d="M-34 -16 Q-60 -40 -100 -24 Q-134 -4 -104 20 Q-66 30 -30 12 Q-16 0 -34 -16Z" fill="#7a4526"/><path d="M-98 -8 Q-76 -20 -52 -12" stroke="#b5764a" stroke-width="7" fill="none" stroke-linecap="round"/>${g(150, 26, 1, `<ellipse rx="34" ry="26" fill="#e6d2a6"/><path d="M-30 -8 Q0 -22 30 -8 M-33 4 Q0 -10 33 4 M-28 15 Q0 2 28 15" stroke="#b5966a" stroke-width="5" fill="none"/>`)}`;
// a casa vista de perto, com a porta larga e os batentes; u de 0 (fechada) a 1 (aberta); luz: a claridade de dentro
const portaCasaEx9 = (c, t, o = {}) => { const u = o.u ?? 1, h = o.h ?? 0.44, x = o.x ?? 540; return ret("#cfa273") + cam(c, `<rect x="-1300" y="-700" width="3700" height="1900" fill="#cfa273"/>${vezes(54, (i) => `<rect x="${-1000 + (i % 12) * 250 + (Math.floor(i / 12) % 2) * 120}" y="${250 + Math.floor(i / 12) * 180}" width="150" height="54" rx="12" fill="#8a5a34" opacity="${n1((0.07 + sem(i) * 0.08) * 100) / 100}"/>`)}<path d="M-1300 330 H2400" stroke="#8a5f3c" stroke-width="42"/>${vezes(13, (i) => `<circle cx="${-900 + i * 230}" cy="372" r="22" fill="#6b4426"/>`)}<path d="M${x - 210} 1180 V500 H${x + 210} V1180Z" fill="${o.luz ? "#ffd894" : "#5a3f2e"}"/>${o.luz ? clarao(x, 900, 420, 0.8) : ""}<g transform="translate(${x - 210} 0) scale(${n1(lerp(1, 0.16, u) * 100) / 100} 1)"><path d="M0 1180 V500 H420 V1180Z" fill="#8a5f3c"/>${vezes(5, (i) => `<path d="M${70 + i * 70} 505 V1176" stroke="#6b4426" stroke-width="8"/>`)}<circle cx="372" cy="850" r="17" fill="#d9ae52"/></g><path d="M${x - 236} 1190 V474 H${x + 236} V1190" stroke="#7a4e2c" stroke-width="54" fill="none"/><path d="M${x - 250} 474 H${x + 250}" stroke="#94643c" stroke-width="12"/>`, 0.9) + cam(c, `<path d="M-1300 1168 H2400 V2500 H-1300Z" fill="#c69c68"/><path d="M${x - 290} 1168 H${x + 290} L${x + 330} 1214 H${x - 330}Z" fill="#dcc090"/>${vezes(12, (i) => `<ellipse cx="${n1(-480 + i * 190)}" cy="${n1(1230 + (i % 3) * 60)}" rx="${n1(20 + sem(i) * 22)}" ry="8" fill="#a87c4a" opacity=".6"/>`)}` + (o.vaso === 0 ? "" : g(x + 370, 1196, 1.1, jarraBarroEx(1, "#b5764a")))) + luzG(h); };
const PORTAC = comG(portaCasaEx9);
// a cidade de refúgio no alto da colina, com as portas abertas e o caminho; u: a claridade
const refugioEx9 = (t, u = 1) => `<path d="M-620 260 Q-330 20 -150 -20 H150 Q330 20 620 260Z" fill="#a8b56a"/><path d="M-26 260 Q-90 160 -10 96 Q46 40 -6 -20 L34 -20 Q96 50 50 108 Q-6 168 90 260Z" fill="#ecd8a4"/>` + clarao(0, -120, 330, 0.9 * u) + `<path d="M-190 -14 V-150 H190 V-14Z" fill="#e6cb98"/>${vezes(8, (i) => `<rect x="${-190 + i * 50}" y="-170" width="30" height="24" fill="#e6cb98"/>`)}<path d="M-64 -14 V-214 H64 V-14Z" fill="#f0dbae"/><rect x="-64" y="-236" width="34" height="26" fill="#f0dbae"/><rect x="-17" y="-236" width="34" height="26" fill="#f0dbae"/><rect x="30" y="-236" width="34" height="26" fill="#f0dbae"/><path d="M-34 -14 V-110 Q0 -156 34 -110 V-14Z" fill="#fff0c0"/>` + clarao(0, -66, 90, 0.9);
// pés que caminham para longe, na estrada
const estradaEx9 = (cor = "#ecd6a0", x = 540) => `<path d="M${vG(x - 300, x - 520)} 2200 Q${x - 170} 1500 ${x - 100} 1250 Q${x - 60} 1120 ${x - 14} 1046 H${x + 18} Q${x + 70} 1120 ${x + 120} 1250 Q${x + 190} 1500 ${vG(x + 320, x + 560)} 2200Z" fill="${cor}"/>`;
// o manto do pobre: dobrado, ou estendido por cima de quem dorme
const mantoDobradoEx9 = (s = 1) => g(0, 0, s, `<path d="M-118 -30 L110 -40 Q128 -40 127 -22 L124 26 Q122 40 106 40 L-106 42 Q-124 42 -124 26 L-130 -14 Q-131 -30 -118 -30Z" fill="#c98a3a"/><path d="M-84 -32 L-78 42 M-58 -34 L-52 42 M70 -38 L66 41" stroke="#f3dca6" stroke-width="10"/><path d="M-34 -35 L-28 42" stroke="#8a5a1e" stroke-width="7"/><path d="M-129 -2 Q0 8 126 -6 M-126 20 Q0 28 125 16" stroke="#8a5a1e" stroke-width="6" fill="none" opacity=".75"/><path d="M20 -36 L110 -40 Q128 -40 127 -22 L126 -8Z" fill="#e9b968"/>${vezes(11, (i) => `<path d="M${-104 + i * 21} 40 v18" stroke="#e9b968" stroke-width="6" stroke-linecap="round"/>`)}`);
// a balança, o peso justo; o tribunal de noite, só com a lamparina
const lampadaEx9 = (t, s = 1) => g(0, 0, s, clarao(40, -60, 190, 0.8) + `<path d="M-70 0 Q-86 -40 -30 -50 Q30 -58 62 -34 L92 -44 Q88 -12 60 -4 Q0 14 -70 0Z" fill="#b5713f"/><path d="M-70 -30 q-34 -8 -28 18 q10 18 34 10" stroke="#b5713f" stroke-width="12" fill="none"/>` + g(78, -46, 0.5, chama(t)));
// um grupo parado ouvindo, de dentro da roda: nomes da esquerda para a direita
const rodaEx9 = (t, l, x0, x1, y, s, f = () => ({})) => l.map((n, i) => { const u = l.length > 1 ? i / (l.length - 1) : 0.5; return kG(n, lerp(x0, x1, u), y + (i % 2) * 8, s, t + i * 0.7, { dir: u > 0.5 ? -1 : 1, pose: ["peito", "maos"][i % 2], cara: "sereno", olhar: 0.5, ...f(i) }); }).join("");
const nublaEx9 = (o = 0.4) => ret("#1c2236", o);
// ---- lugares: a terra lavrada, o trigal, o pasto cercado, todos na terra prometida ----
const TERRA9 = comG((c, t, o = {}) => canaaG(c, t, { seco: 0.3, tendas: [], flor: 0, ...o }) + cam(c, lavradoG(t, { y: 1120, u: o.u ?? 0 }) + (o.sobre ?? "")));
const TRIGO9 = comG((c, t, o = {}) => canaaG(c, t, { seco: 0.5, tendas: [], flor: 0, ...o }) + cam(c, trigalG(t, 1120, 1.05, 16, -560, 140) + trigalG(t, 1176, 1.2, 16, -500, 140, 5), 0.92));
const PASTO9 = comG((c, t, o = {}) => ALDEIA7({ casas: LARGO_G ? [[-330, 1120, 1.0, 0], [1420, 1120, 1.0, 1]] : [[-20, 1110, 0.8, 0], [1060, 1112, 0.8, 1]], ...o })(c, t) + cam(c, cercaG(vG(60, -480), vG(1020, 1560), 1150), 0.92));
const bercoEx9 = (t, s = 1, o = {}) => g(0, 0, s, `<ellipse cy="8" rx="130" ry="13" fill="#000" opacity=".16"/><g transform="rotate(${n1(S(t * 1.4) * (o.v ?? 2))} 0 -20)"><path d="M-128 -96 H128 L96 -12 H-96Z" fill="#a8744a"/><path d="M-128 -96 H128 V-112 H-128Z" fill="#c08a58"/><path d="M-110 -104 Q0 -140 110 -104 L104 -80 Q0 -96 -104 -80Z" fill="${o.manta ?? "#f3ead4"}"/><path d="M-104 -84 Q0 -100 104 -84" stroke="#d9b98a" stroke-width="6" fill="none"/><path d="M-116 -10 Q0 26 116 -10" stroke="#7d5230" stroke-width="15" fill="none" stroke-linecap="round"/></g>`);
// a venda limpa sobre um olho
const vendaOlhoEx9 = (x, y, s, t, o = {}) => noCorpoG(x, y, s, t, o, `<path d="M-62 -40 L62 -2 L60 16 L-62 -20Z" fill="#fffaf0"/><ellipse cx="24" cy="2" rx="26" ry="20" fill="#fffaf0"/><path d="M8 -8 l30 18 M12 8 l24 -14" stroke="#e3d8c0" stroke-width="4"/>`);
// duas sombras na parede da casa: a briga se vê só assim
const sombrasEx9 = (t, a, b, x, y, s, o = 0.42) => naParedeG(kG(a, x - 130 * s, y, s, t, { pose: "prega", cara: "bravo", tomba: 4 }) + kG(b, x + 130 * s, y, s, t + 0.6, { dir: -1, pose: "prega", cara: "bravo", tomba: 4 }), o);
// o pano do varal que ficou no chifre do boi; medidas de boiG
const panoChifreEx9 = (t, cor = "#e8b0a0") => `<path d="M112 -276 Q104 ${n1(-220 + S(t * 4) * 6)} 88 ${n1(-190 + S(t * 4) * 9)} L136 ${n1(-178 + S(t * 4 + 1) * 9)} Q150 -230 142 -272 Q126 -292 112 -276Z" fill="${cor}"/><path d="M92 ${n1(-200 + S(t * 4) * 9)} L138 ${n1(-190 + S(t * 4 + 1) * 9)}" stroke="#fff3dc" stroke-width="7"/>`;
const cordaEx9 = (x0, y0, x1, y1, t = 0, cai = 40) => `<path d="M${n1(x0)} ${n1(y0)} Q${n1((x0 + x1) / 2)} ${n1((y0 + y1) / 2 + cai + S(t * 4) * 6)} ${n1(x1)} ${n1(y1)}" stroke="#c9a56a" stroke-width="11" fill="none" stroke-linecap="round"/>`;
// folhas secas que o vento leva
const folhasSecasEx9 = (t, n = 14) => vezes(n, (i) => { const u = (t * 0.22 + sem(i)) % 1; return `<path d="M-14 0 Q0 -14 14 0 Q0 12 -14 0Z" fill="${["#b5763a", "#c98a4a", "#8a5a34"][i % 3]}" transform="translate(${n1(vG(-80, -540) + u * vG(1240, 2160))} ${n1(1010 + sem(i + 3) * 240 - S(u * 9 + i) * 40)}) rotate(${n1(t * 160 + i * 50)})"/>`; });
// os três juízes sentados, virados para quem chega pela esquerda; a, b, c: opções de cada um
const tresEx9 = (t, x, s, o = {}) => juizesEx9(t, x, 1226, s, [["juizBEx9", -150, { dir: -1, olhar: 0.5, ...o.a }], ["juizEx7", 0, { dir: -1, olhar: 0.5, ...o.b }], ["juizCEx9", 150, { dir: -1, olhar: 0.5, ...o.c }]], 240);
// de costas, sem a barba aparecendo por baixo; o pano do turbante cobre a nuca
const costasEx9 = (n, x, y, s, t, o = {}) => { const e = GENTE_JG[n], c = n + "Costas", r = e.roupa; GENTE_JG[c] ??= { ...e, roupa: { ...r, barba: 0 } }; return costasEx(c, x, y, s, t, o) + (r.turbante ? noCorpoG(x, y, s, t, { k: e.k, ...o }, `<path d="M-63 -16 Q-66 48 -48 72 Q0 86 48 72 Q66 48 63 -16 Q0 12 -63 -16Z" fill="${mixG(r.turbante, "#8a5a33", 0.14)}"/><path d="M-24 2 Q-30 40 -22 76 M22 2 Q30 40 22 76" stroke="#000" stroke-opacity=".1" stroke-width="7" fill="none" stroke-linecap="round"/>`) : ""); };
// a tábua da mesa vista de cima, e a porta da cidade sob o céu carregado
const mesaEx9 = (l = 0.45, x = 540, y = 820) => ret("#7a5232") + vezes(9, (i) => `<path d="M-1200 ${330 + i * 150} H2300" stroke="#5f3c22" stroke-width="9" opacity=".6"/>`) + clarao(x, y, 540, l);
const NUBLA9 = comG((c, t, o) => PORTA7(o)(c, t) + ret("#1c2236", 0.36) + nuvensPretasEx3(t, c));
// o buraco na parede de barro e os tijolos caídos
const buracoEx9 = (s = 1) => g(0, 0, s, `<path d="M-120 10 Q-150 -60 -96 -110 Q-60 -176 14 -160 Q110 -156 118 -84 Q150 -30 120 10Z" fill="#2a1c22"/><path d="M-120 10 Q-150 -60 -96 -110 Q-60 -176 14 -160 Q110 -156 118 -84 Q150 -30 120 10" stroke="#8a5f3c" stroke-width="13" fill="none"/>${[[-190, 14, -12], [-250, 24, 9], [180, 16, 14], [236, 26, -6], [-214, -14, 4]].map(([x, y, a]) => `<rect x="${x - 38}" y="${y - 30}" width="76" height="36" rx="7" fill="#b98a5c" transform="rotate(${a} ${x} ${y})"/>`).join("")}`);
// fuligem no rosto de quem mexeu com fogo
const fuligemEx9 = (x, y, s, t, o = {}) => noCorpoG(x, y, s, t, o, `<g fill="#3a3230" opacity=".5"><ellipse cx="-34" cy="16" rx="17" ry="11"/><ellipse cx="30" cy="-26" rx="15" ry="9"/><ellipse cx="6" cy="8" rx="10" ry="7"/></g>`);
// uma prateleira na parede da casa: c o que está em cima
const prateleiraEx9 = (c = "", w = 170) => `${c}<path d="M${-w} 0 H${w}" stroke="#7d5230" stroke-width="22" stroke-linecap="round"/><path d="M${-w + 34} 10 v40 M${w - 34} 10 v40" stroke="#6b4426" stroke-width="13" stroke-linecap="round"/>`;
// tufo de lã preso no espinheiro
const laEx9 = () => `<path d="M-150 30 Q-60 -40 0 -10 Q70 -60 160 -30 M-70 -10 L-96 -60 M20 -20 L6 -70 M90 -34 L112 -80 M-30 -14 l22 34" stroke="#6b5a3a" stroke-width="11" fill="none" stroke-linecap="round"/><g fill="#fffaf0"><circle cx="-10" cy="-22" r="26"/><circle cx="22" cy="-12" r="22"/><circle cx="6" cy="6" r="20"/><circle cx="-26" cy="0" r="17"/></g>`;
// o véu dobrado e as flores: a moça nunca aparece
const veuFlorEx9 = (murcha = 0) => `<path d="M-190 40 Q-210 -30 -120 -46 Q0 -70 130 -42 Q206 -20 186 42 Q0 70 -190 40Z" fill="#f6ead2"/><path d="M-186 4 Q0 34 190 6 M-150 -30 Q0 -10 160 -28" stroke="#dcc9a2" stroke-width="7" fill="none"/>` + g(30, -52, 1, `<path d="M-90 ${murcha ? 20 : 0} Q-10 -20 70 ${murcha ? 34 : -20}" stroke="#7a9a5a" stroke-width="8" fill="none"/>` + [[-60, 6], [-10, -14], [44, murcha ? 14 : -20]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${vezes(5, (j) => `<ellipse cy="-15" rx="10" ry="15" fill="${murcha ? "#c9a89a" : ["#f6c2cc", "#fff3dc", "#f3b04a"][i]}" transform="rotate(${j * 72})"/>`)}<circle r="8" fill="#e9b93f"/></g>`).join(""));
// pegadas até o esconderijo; o cabresto sobre a mesa
const noCaminhoEx9 = () => pegadasG(10, vG(260, 160), 1290, vG(740, 800), 1262);
const cabrestoEx9 = () => `<path d="M-90 60 Q-120 -60 0 -80 Q120 -60 90 60 Q40 110 0 40 Q-40 110 -90 60Z M-100 0 Q0 40 100 0" stroke="#dcb77c" stroke-width="18" fill="none" stroke-linejoin="round"/><circle cx="-100" cy="0" r="13" fill="#d9ae52"/><circle cx="100" cy="0" r="13" fill="#d9ae52"/>`;
const tufoSecoEx9 = (i) => `<path d="M-26 4 Q-34 -40 -46 -66 M-8 4 Q-10 -52 -14 -92 M10 4 Q16 -48 24 -84 M26 4 Q38 -34 52 -58" stroke="${i % 2 ? "#c9a04a" : "#b58a3a"}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
// cesto com uvas à mostra; o pano claro sobre a mesa
const uvasEx9 = (t, s = 1) => g(0, 0, s, cestinhoG(vezes(17, (i) => `<circle cx="${-78 + (i % 9) * 19}" cy="${-66 - Math.floor(i / 9) * 20 - S(PI * (i % 9) / 8) * 16}" r="16" fill="${i % 2 ? "#7a3f96" : "#8f55ab"}"/>`)));
const panoMesaEx9 = (w = 330, h = 170) => `<path d="M${-w} ${-h} Q0 ${-h - 18} ${w} ${-h} Q${w + 16} 0 ${w} ${h} Q0 ${h + 18} ${-w} ${h} Q${-w - 16} 0 ${-w} ${-h}Z" fill="#efe0bd"/><path d="M${-w + 26} ${-h + 24} H${w - 26} V${h - 24} H${-w + 26}Z" stroke="#c9703f" stroke-width="7" stroke-dasharray="22 14" fill="none"/>`;
const planos = [];
