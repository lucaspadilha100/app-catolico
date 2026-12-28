// inclui: 43-pecas.js
// Gênesis 44: a taça de prata, a estrada, a volta e o discurso de Judá
const V44 = planosG(44);
const f44 = (v, t, d, o = {}) => V44(v, "", t, d, o);
const tacaPrataG = (s = 1) => tacaG(s, 1).replace(/#e9bd4a/g, "#d3dae3").replace(/#c8942a/g, "#97a2b0").replace(/#ffdf7e/g, "#f4f7fb").replace(/#7a2348/g, "#7f8a99");
const sacoComTacaG = (u = 1, cor) => g(0, 0, 1, sacoTrigoG({ aberto: 1, cor })) + (u <= 0 ? "" : g(4, -104 - 40 * Math.min(1, u), 0.95, `<g transform="rotate(${n1(12 - 8 * u)})">${tacaPrataG()}</g>`) + `<path d="M-60 -150 Q0 -112 62 -150 Q58 -118 0 -112 Q-58 -118 -60 -150Z" fill="#f3c14a"/>`);
// as vestes rasgadas: só um rasgo em zigue-zague no peito
const RASGO = (cor) => `<path d="M-4 -120 L9 -98 L-7 -78 L8 -56 L-3 -36" stroke="${cor}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M9 -98 L22 -92 M-7 -78 L-19 -72" stroke="${cor}" stroke-width="5" stroke-linecap="round"/>`;
const ESCURO_44 = { ruben: "#17371f", simeao: "#241540", levi: "#123a48", judaVelho: "#4a1c0c", da: "#3a451a", neftali: "#4a2c14", gad: "#1c2733", aser: "#1f4a40", issacar: "#4a2030", zabulon: "#1a2f5f", benjamimRapaz: "#8a6d2a" };
const rasgadoG = (n, x, y, s, t, o = {}, ini = -1) => kG(n, x, y, s, t, o) + (t < ini ? "" : g(x, y + (o.ajoelha === 1 ? 62 * s : 0), s, `<g transform="scale(${o.dir ?? 1} 1) rotate(${n1(o.inclinaR ?? 0)})">${RASGO(ESCURO_44[n])}</g>`));
// castiçal de pé com a chama
const castG44 = (t, k = 0) => clarao(0, -330, 300, 0.55) + `<ellipse cy="4" rx="62" ry="10" fill="#000" opacity=".2"/><path d="M-50 2 Q0 -26 50 2Z" fill="#8a5a2a"/><path d="M0 -6 V-280" stroke="#a8743a" stroke-width="16"/><path d="M-46 -300 Q0 -262 46 -300 L38 -282 Q0 -256 -38 -282Z" fill="#c98a3a"/>` + g(0, -304, 0.62, chama(t + k));
// o armazém à noite e a sala ao cair da tarde
const ARM = comG((c, t, o) => salaEgG(c, t, { h: 0.93, parede: "#a9805a", chao: "#6f4f38", friso: 250, ...o, h: 0.93, estr: 1, janelas: [vG(850, 1130)], atras: vezes(vG(3, 6), (i) => g(vG(120, -260) + i * vG(400, 330), 1140, 1.15, pilhaSacosG(i % 3))) + (o.atras ?? "") }) + multiplica("#8f86b8", 0.35) + cam(c, clarao(o.lx ?? 540, 900, 620, 0.55)));
const SAJ = comG((c, t, o) => { const h = o.h ?? 0.6; return salaEgG(c, t, { h, parede: "#c98a68", chao: "#8f5c44", friso: 240, janelas: [vG(870, 1180)], ...o }) + (h > 0.75 ? multiplica("#b8a6b8", 0.1) + cam(c, clarao(540, 860, 900, 0.3)) : ""); });
const moitaG44 = (x, y, s = 1) => g(x, y, s, vezes(7, (i) => `<path d="M${i * 9 - 27} 4 Q${i * 13 - 40} -34 ${i * 20 - 62} -${46 + (i % 3) * 16}" stroke="${i % 2 ? "#7f9a4a" : "#a3b25c"}" stroke-width="7" fill="none" stroke-linecap="round"/>`));
const EST = comG((c, t, o) => dunasG(c, t, { h: 0.36, longe: piramideG(vG(200, 60), 1000, 170), ...o }) + (o.seco ? "" : cam(c, g(vG(70, -330), 1130, 1.15, palmeira(t, 1)) + g(vG(1010, 1400), 1120, 1.35, palmeira(t, 3)) + g(vG(890, 1230), 1106, 0.85, palmeira(t, 5)) + moitaG44(vG(300, 120), 1150, 0.9) + moitaG44(vG(800, 1040), 1160, 0.8))));
const RIO = comG((c, t, o) => egitoG(c, t, { h: 0.44, sol: 0, ...o }));
const JAT = comG((c, t, o) => patioEgG(c, t, { h: 0.78, ...o }));
const jumentosG = (t, l, o = {}) => l.map(([x, y, s, dir], i) => g(x, y, s, (dir < 0 ? viraJ42 : (q) => q)(jumentoTrigoG(t, { k: i, manta: ["#b5704a", "#5f7f9a", "#8a6a9a"][i % 3], ...o })))).join("");
// a mesma pose, o moço de antes e o homem de agora
const doisJudasG = (t, u, x, y, s) => op(1 - u, kG("juda", x, y, s, t, { pose: "oferece", mao: g(0, -4, 0.75, pratinhasG()), cara: "serio", olhar: 0.4 })) + op(u, kG("judaVelho", x, y, s, t, { pose: "abre", cara: "triste", olhar: 0.1, cima: 0.3 }));
const planos = [];
