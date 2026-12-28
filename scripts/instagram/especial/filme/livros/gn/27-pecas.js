// inclui: elenco-jaco.js
// Gênesis 27: a tenda de Isaac, a cozinha de Rebeca, as roupas de Esaú, a bênção e o choro
const V27 = planosG(27), f27 = (v, t, d, o = {}) => V27(v, "", t, d, o);
// dentro da tenda: Isaac no leito (à esquerda) e quem estiver com ele
const LX27 = xG(350, 330), QX27 = xG(770, 830);
const dentro27 = (t, d, meio, o = {}) => tendaIsaacJ(o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.12, o.x ?? 540, o.y ?? xG(860, 890)), t, { h: 0.45, porta: xG(880, 1240), lamp: xG(330, 60), ...o, meio });
const isa27 = (t, o = {}) => leitoJ(o.x ?? LX27, o.y ?? 1296, o.s ?? 2, t, { cara: "dorme", ...o });
// rosto de perto
const rosto27 = (t, d, n, p = {}, o = {}) => dentro27(t, d, (o.antes ?? "") + quemG(n, o.px ?? 540, o.py ?? 1580, o.ps ?? 3.3, t, p) + (o.depois ?? ""), { z0: 1, z1: 1.09, y: xG(840, 860), ...o });
// o terreiro: a tenda de um lado, a cozinha do outro
const fora27 = (t, d, meio, o = {}) => bersaG(o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.12, o.x ?? 540, o.y ?? xG(860, 900)), t, { h: 0.46, tm: 0, ...o, fundo: (o.tenda === 0 ? "" : tendaAbG(o.tx ?? xG(230, -150), 1130, o.ts ?? 1.05, t, o.tp ?? {})) + (o.t2 ? tendaAbG(o.t2[0], 1122, o.t2[1], t, { cor: 1 }) : "") + (o.fundo ?? ""), meio });
const fogao27 = (t, x, y, s = 1) => g(x, y, s, caldeiraoJ(t, 1));
// lembrança em moldura
const lembra27 = (t, x, y, w, h, c, cor = "#f0dcae", chao = "#c99a62", o = {}) => visaoG(x, y + S(t * 1.4) * 5, w, h, pop(t, o.ini ?? 0.12, 0.45), `<rect x="${-w}" y="${-h}" width="${2 * w}" height="${2 * h}" fill="${cor}"/><path d="M${-w} ${h * 0.42} Q0 ${h * 0.34} ${w} ${h * 0.44} V${h} H${-w}Z" fill="${chao}"/>` + c, o);
// a sombra que o engano faz no pano
const sombra27 = (n, x, y, s, t, o = {}) => op(o.o ?? 0.3, vulto21G(quemG(n, x, y, s, t, o), "#3a2440"));
// as mãos de perto: a de Isaac, velha, e a de Jacó coberta de pele
const maos27 = (t, u, o = {}) => maoJ(xG(330, 330) + (1 - u) * -260, 830 + S(t * 2.4) * 8, o.s ?? 1.45, 8 + S(t * 2.4) * 2, { velha: 1 });
const braco27 = (t, x, y, s, o = {}) => maoJ(x, y + S(t * 1.6) * 4, s, 180 + (o.rot ?? -4), { manga: "#cf8f3c", barra: "#e3b23e", ...o });
const alto27 = (h, t) => (h > 0.8 || h < 0.22 ? 1 : h > 0.7 ? 0.5 : 0);
// campo de trigo maduro
const trigal27 = (c, t, o = {}) => canaaG(c, t, { arv: 0, flor: 0, seco: 0.3, ...o, meio: vezes(5, (j) => vezes(20, (i) => g(-660 + i * 122 + (j % 2) * 61, 1130 + j * 62, 1.05 + j * 0.05, brotoG(t, i + j * 5, "trigo", 1, 150)))) + (o.meio ?? "") });
