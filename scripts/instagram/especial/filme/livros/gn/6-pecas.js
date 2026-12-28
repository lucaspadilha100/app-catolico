// inclui: elenco-noe.js
// Gênesis 6: a terra cheia de violência, a graça de Noé, a arca
const V6 = planosG(6);
const NO = genteG.noe, kDe6 = (n) => 1 + (n.length * 1.7 + n.charCodeAt(1)) % 7;
const POVO_G6 = [["#c98a5a", "#8f5f3a"], ["#7f9a8a", "#5f7a6a"], ["#b56a5a", "#8a4a40"], ["#a58ab0", "#7a6288"], ["#c9a85a", "#9a7a3a"], ["#8a8f9a", "#666b78"], ["#b58a6a", "#8f6a4a"]];
const homemG6 = (i, x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: i * 1.7 + 1, ...o, roupa: { pele: 1, cabelo: ["#17100b", "#241710", "#3d2416"][i % 3], barba: [1, 2, 0, 1][i % 4], longo: i % 3 === 1 ? 1 : 0, turbante: i % 5 === 2 ? "#d9c49a" : 0, tunica: POVO_G6[i % 7][0], manto: POVO_G6[i % 7][1], faixa: "#4a2e18", ...o.r } });
const mulherG6 = (i, x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: i * 1.5 + 2, ...o, roupa: { pele: 1, cabelo: ["#17100b", "#241710", "#3d2416"][i % 3], veu: i % 3 === 0 ? ["#f0dfb8", "#e9b98a", "#cfe0b0"][i % 3 + (i % 2)] : 0, longo: i % 3 === 1 ? 1 : 0, coque: i % 3 === 2 ? 1 : 0, tunica: ["#e08a7a", "#d9a84a", "#7fae7a", "#b58ac0", "#e0a070"][i % 5], manto: ["#e08a7a", "#d9a84a", "#7fae7a", "#b58ac0", "#e0a070"][i % 5], faixa: "#fff1cf" } });
const costaPovoG6 = (i, x, y, s, t, o = {}) => costasG({ m: i % 2, veu: i % 4 === 1 ? "#e9d3a4" : 0, longo: i % 4 === 3 ? 1 : 0, turbante: i % 6 === 2 ? "#d9c49a" : 0, cabelo: ["#17100b", "#241710", "#3d2416"][i % 3], tunica: POVO_G6[i % 7][0], manto: POVO_G6[i % 7][1] }, x, y, s, t, { k: i * 1.3, ...o });
const aldeiasG6 = (t, l) => l.map(([x, y, s, i]) => g(x, y, s, i % 3 === 0 ? tendaCorG(0, 0, 1, t, TENDAS_G[i % 6]) : casa(240, 200 + (i % 3) * 40, CASAS_G[i % 5]))).join("");
// o canteiro da arca: obra 0..1; a arca inteira cabe na tela em pé e deitada
const ARCA_S6 = LARGO_G ? 1.22 : 0.74;
const obraG6 = (c, t, o = {}) => pradoG(c, t, { h: o.h ?? 0.42, k: 70 + (o.k ?? 0), flor: o.flor ?? 0, nuv: o.nuv, estr: o.estr, arv: o.arv ?? (LARGO_G ? [[-440, 1000, 1.1, "pinho"], [1540, 1000, 1.1, "copa"]] : []), cs: o.cs, longe: o.longe, meio: g(o.x ?? 540, o.y ?? 1130, o.s ?? ARCA_S6, arcaG(t, { betume: 0, andaime: (o.obra ?? 1) < 1, ...o })) + (o.meio ?? "") });
const cavacosG6 = (t, x, y, n = 8) => vezes(n, (i) => { const u = (t * 1.6 + i / n) % 1, a = -PI * (0.15 + 0.7 * sem(i)); return `<path d="M0 0 q14 -14 26 0" stroke="#e8c48a" stroke-width="8" fill="none" transform="translate(${n1(x + C(a) * 170 * u)} ${n1(y + S(a) * 150 * u + 190 * u * u)}) rotate(${n1(t * 200 + i * 60)})" opacity="${n1((1 - u) * 10) / 10}"/>`; });
// a visão: o plano de Deus aparece dentro da luz
const visaoG6 = (c, t, meio, o = {}) => ret("#1b2450") + cam(c, `<rect x="-1200" y="-700" width="3500" height="3300" fill="${o.cor ?? "#22306a"}"/>` + estrelasG(t, 0.7, 60), 0.2) + cam(c, clarao(540, 760, 900, 0.75) + raios(540, 760, 820, t, 26, 0.14), 0.5) + cam(c, meio) + poG(t, 34);
