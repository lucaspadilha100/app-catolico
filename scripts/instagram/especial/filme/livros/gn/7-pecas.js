// inclui: 6-pecas.js
// Gênesis 7: o céu que escurece, as águas que sobem, a arca que flutua e a vida lá dentro
const V7 = planosG(7);
const gen = genteG;
const e7 = (deitado, empe) => LARGO_G ? deitado : empe;
// teto de nuvens de chuva; teto é até onde ele desce, raio a hora do clarão
const ceuTempG7 = (c, t, o = {}) => { const h = o.h ?? 0.86, y = (o.teto ?? 330) + e7(150, 0), [a, b, k] = o.nuvens ?? ["#3b4464", "#2d3553", "#4a5478"], cla = o.raio === undefined ? 0 : Math.max(0, 1 - Math.abs(t - o.raio) * 4) * 0.5; return cam(c, ceuG(h, 1000), 0.05) + (o.ceu ? cam(c, o.ceu, 0.1) : "") + (cla ? op(cla, ret("#dfe6ff")) : "") + cam(c, g(10 * t, 0, 1, tetoG(y + 90, 150, k, 3, t * 0.6)), 0.12) + cam(c, g(-8 * t, 0, 1, tetoG(y, 140, a, 8, t * 0.7)), 0.2) + cam(c, g(14 * t - 60, 0, 1, tetoG(y - 110, 170, b, 14, t * 0.5)), 0.28); };
// a arca na água: sobe, desce e inclina com a onda
const flutuaG7 = (t, x, y, s, o = {}) => g(x, y + S(t * 1.25) * 26 * s, s, arcaG(t, { betume: 1, janela: 1, ...o }), S(t * 1.05 + 0.6) * (o.giro ?? 2.2)) + (o.luz === 0 ? "" : clarao(x, y - 430 * s, 300 * s, 0.6));
// o mar do dilúvio; arca: [x, escala, opções]; y é o horizonte
const aguasG7 = (c, t, o = {}) => { const y = o.y ?? 830, i = o.camada ?? 3, q = (i + 1) / 6, h = o.h ?? 0.86; return (o.limpo ? cam(c, ceuG(h, 1000), 0.05) + (o.ceu ? cam(c, o.ceu, 0.12) : "") : ceuTempG7(c, t, o)) + (o.longe ? cam(c, o.longe, 0.33) : "") + marG(c, t, { h, y, forca: o.forca ?? 1.5, luzX: o.luzX, luzCor: o.luzCor, cor: o.cor, espuma: o.espuma, entre: { ...(o.entre ?? {}), ...(o.arca ? { [i]: (o.entre?.[i] ?? "") + flutuaG7(t, o.arca[0], y + 6 + 420 * Math.pow(q, 1.5) + 62 * o.arca[1] + (o.arca[2]?.sobe ?? 0), o.arca[1], o.arca[2]) } : {}) } }) + (o.chuva === 0 ? "" : `<g opacity=".7">${chuvaG(t, o.chuva ?? 60, 0.5)}</g>`); };
// a água que sobe por cima de um cenário
const aguaSobeG7 = (t, y, o = {}) => { const cor = o.cor ?? "#4a78a8", cor2 = o.cor2 ?? "#345f90", f = o.f ?? 14; return ondaG(y, f, 150, 1.3, t, 0, cor, 0.45).replace("<path ", `<path opacity="${o.o ?? 0.9}" `) + ondaG(y + 70, f, 170, 1, t, 2, mixG(cor, cor2, 0.5), 0.2).replace("<path ", `<path opacity=".8" `) + ondaG(y + 160, f, 190, 0.8, t, 4, cor2, 0.14); };
// o cenário todo que balança com a arca
const balancoG7 = (t, svg, a = 1.3) => `<g transform="rotate(${(S(t * 1.1) * a).toFixed(2)} 540 900)">${svg}</g>`;
// riscos na madeira: um por dia, de cinco em cinco
const riscosG7 = (n, x, y, s = 1, o = {}) => g(x, y, s, vezes(Math.floor(n), (i) => { const q = Math.floor(i / 5), r = i % 5, cx = (q % (o.col ?? 4)) * 150, cy = Math.floor(q / (o.col ?? 4)) * 120; return r < 4 ? `<path d="M${cx + r * 24} ${cy} l${(r % 2) * 4 - 2} 78" stroke="${o.cor ?? "#f3d9a4"}" stroke-width="11" stroke-linecap="round"/>` : `<path d="M${cx - 16} ${cy + 62} L${cx + 90} ${cy + 14}" stroke="${o.cor ?? "#f3d9a4"}" stroke-width="11" stroke-linecap="round"/>`; }));
// a janela da arca vista de dentro; ve é o que aparece lá fora
const janelaG7 = (x, y, w, h, ve) => `<clipPath id="jn7${Math.round(x)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></clipPath><g clip-path="url(#jn7${Math.round(x)})">${ve}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="#c08a52" stroke-width="34"/><path d="M${x - 40} ${y + h + 22} H${x + w + 40}" stroke="#a56d3f" stroke-width="30" stroke-linecap="round"/>`;
const chuvaNaJanelaG7 = (t, x, y, w, h, cor = "#4d5a86") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cor}"/>` + vezes(18, (i) => { const v = (t * (1.3 + sem(i) * 0.6) + sem(i + 4)) % 1; return `<path d="M${n1(x + sem(i + 2) * w)} ${n1(y - 40 + v * (h + 60))} l-7 42" stroke="#cfe0f2" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>`; });
// a gente e os bichos nas baias: [svg, x, escala]; y é o chão da baia
const baiaCheiaG7 = (x, y, w, dentro, h = 150) => dentro + g(x, y, 1, baiaG(w, h));
// saco, trouxa e feixe para carregar
const sacoG7 = (cor = "#d9b98a") => `<path d="M-52 0 Q-70 -60 -26 -96 H26 Q70 -60 52 0 Q0 14 -52 0Z" fill="${cor}"/><path d="M-26 -96 Q-36 -120 -20 -128 H20 Q36 -120 26 -96Z" fill="${mixG(cor, "#6b4426", 0.25)}"/><path d="M-30 -96 H30" stroke="#8a5a33" stroke-width="9" stroke-linecap="round"/>`;
const fenoG7 = `<rect x="-70" y="-90" width="140" height="90" rx="16" fill="#e2b85a"/><path d="M-50 -90 V0 M50 -90 V0" stroke="#a5743a" stroke-width="9"/><path d="M-20 -70 l20 18 M10 -40 l22 14 M-30 -30 l18 12" stroke="#c99a3a" stroke-width="7" stroke-linecap="round"/>`;
// a água que jorra do chão
const fonteG7 = (t, x, y, h, l, ini = 0) => { const u = sai((t - ini) / 0.7), a = h * u * (1 + 0.05 * S(t * 7 + x)); return u <= 0 ? "" : `<g transform="translate(0 ${y}) scale(1 -1)"><path d="M${x - l * 1.3} 0 L${n1(x - l * 0.7)} ${n1(a)} Q${x} ${n1(a + l * 1.6)} ${n1(x + l * 0.7)} ${n1(a)} L${x + l * 1.3} 0Z" fill="#9fd8ee"/>${vezes(6, (i) => { const q = x - l * 0.6 + i * l * 0.24; return `<path d="M${n1(q)} 0 V${n1(a)}" stroke="#fff" stroke-width="${n1(l * 0.12)}" stroke-dasharray="${40 + i * 9} ${28 + i * 5}" stroke-dashoffset="${n1(-t * 520 - i * 30)}" opacity=".85"/>`; })}</g>` + vezes(12, (i) => { const v = (t * 1.1 + i / 12) % 1, d = (i % 2 ? 1 : -1) * (0.4 + sem(i)) * l * 3.4; return `<circle cx="${n1(x + d * v)}" cy="${n1(y - a - l * 0.9 - 150 * S(PI * v * 0.75) * u + 330 * v * v * u)}" r="${n1(l * (0.42 - 0.2 * v))}" fill="#d9f1fa" opacity="${(0.9 * (1 - v)).toFixed(2)}"/>`; }) + espumaG(x, y, t, l / 34, 10); };
const pegadaG7 = (x, y, s = 1, r = 0, o = 1) => o <= 0 ? "" : g(x, y, s, `<ellipse rx="17" ry="30" fill="#6b4a34"/><ellipse cy="38" rx="12" ry="12" fill="#6b4a34"/>`, r, `opacity="${o.toFixed(2)}"`);
const gotaG7 = (x, y, s = 1) => `<path transform="translate(${n1(x)} ${n1(y)}) scale(${n1(s * 10) / 10})" d="M0 -34 Q22 0 16 14 Q8 28 0 28 Q-8 28 -16 14 Q-22 0 0 -34Z" fill="#bfe4f7"/>`;
const luzinhasG7 = (t, x, y, l) => l.map(([a, b, r]) => clarao(x + a, y + b, r * (1 + 0.05 * S(t * 7 + a)), 0.8)).join("");
Object.assign(POSES, {
  riscaG7: (t) => ({ d: [112 + S(t * 9) * 3, -196 + S(t * 5) * 26], e: [-58, -84] }),
  aparaG7: (t) => ({ d: [104, -168 + S(t * 2) * 3], e: [66, -152 + S(t * 2) * 3], frente: 1 }),
  abracaG7: (t) => ({ d: [104, -150 + S(t * 2) * 2], e: [-104, -150 + S(t * 2) * 2] }),
  ergueMaosG7: (t) => ({ d: [104, -250 + S(t * 2) * 5], e: [-104, -250 + S(t * 2) * 5] }),
});
