// inclui: 39-pecas.js
// Gênesis 40: os sonhos do copeiro e do padeiro na prisão; as interpretações pertencem a Deus
const V40 = planosG(40);
const f40 = (v, t, d, o = {}) => V40(v, "", t, d, o);
// um número para o quadro em pé, outro para o deitado
const vG = (a, b) => (LARGO_G ? b : a);
const deitaG = (s) => (LARGO_G ? s : "");
const PRISAO_40 = (o = {}) => (c, t, p) => prisaoG(c, t, { ...p, ...o });

// ---- taça, uva, videira ----
const tacaG = (s = 1, vinho = 1) => g(0, 0, s, `<path d="M-34 10 H34 L20 -4 H-20Z" fill="#c8942a"/><path d="M-9 0 V-42 H9 V0Z" fill="#e9bd4a"/><path d="M-50 -108 Q-48 -42 0 -36 Q48 -42 50 -108Z" fill="#e9bd4a"/><path d="M12 -37 Q46 -48 50 -108 H24 Q24 -62 12 -37Z" fill="#c8942a"/><path d="M-46 -84 Q0 -70 46 -84" stroke="#2f8f8a" stroke-width="9" fill="none"/><ellipse cy="-108" rx="50" ry="13" fill="#ffdf7e"/><ellipse cy="-107" rx="40" ry="9" fill="${vinho ? "#7a2348" : "#a8741f"}"/>`);
const cachoUvaG = (t, k = 0, s = 1, cor = "#7a3f96") => g(0, 0, s, `<path d="M0 -12 V10" stroke="#6b8a3a" stroke-width="7" stroke-linecap="round"/>` + [4, 5, 4, 3, 2, 1].map((n, r) => vezes(n, (i) => { const x = (i - (n - 1) / 2) * 25, y = 18 + r * 21; return `<circle cx="${n1(x)}" cy="${y}" r="15.500" fill="${mixG(cor, "#3f1f5a", ((i + r) % 3) * 0.22)}"/><circle cx="${n1(x - 5)}" cy="${y - 5}" r="4" fill="#fff" opacity=".55"/>`; })).join(""), S(t * 1.8 + k) * 4);
const folhaUvaG = (x, y, s, r = 0, cor = "#6fae4a") => g(x, y, s, `<path d="M0 4 Q-16 -4 -34 6 Q-30 -12 -46 -26 Q-26 -28 -22 -52 Q-8 -40 0 -62 Q8 -40 22 -52 Q26 -28 46 -26 Q30 -12 34 6 Q16 -4 0 4Z" fill="${cor}"/><path d="M0 2 V-48 M0 -10 L-26 -24 M0 -10 L26 -24" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/>`, r);
const florUvaG = (x, y, s, t, k = 0) => g(x, y, s, vezes(12, (i) => `<circle cx="${n1((sem(i + k) - 0.5) * 44)}" cy="${n1(8 + (i % 6) * 11)}" r="${n1(6 + sem(i) * 4)}" fill="${i % 3 ? "#f6f3c0" : "#fffbe6"}"/>`), S(t * 2 + k) * 5);
const RAMOS_40 = [[[0, -190], [-90, -330], [-280, -400]], [[0, -190], [30, -380], [0, -560]], [[0, -190], [90, -330], [280, -400]]];
const pontoG = ([a, b, e], u) => [0, 1].map((j) => (1 - u) * (1 - u) * a[j] + 2 * u * (1 - u) * b[j] + u * u * e[j]);
// u: 0 a 1 os três ramos crescem, 1 a 2 os brotos, 2 a 3 as flores, 3 a 4 os cachos maduros
const videiraG = (t, u = 4) => `<ellipse cy="6" rx="150" ry="16" fill="#000" opacity=".16"/><path d="M-26 8 Q-6 -60 -24 -110 Q-30 -160 -8 -200 H10 Q24 -150 12 -110 Q4 -50 28 8Z" fill="#7d5534"/><path d="M-8 -10 Q6 -70 -6 -120" stroke="#5f3d22" stroke-width="6" fill="none"/>` + RAMOS_40.map((q, i) => { const e = cl(u * 1.5 - i * 0.25); return e <= 0 ? "" : `<path d="M${q[0]} Q${q[1]} ${q[2]}" pathLength="1" stroke-dasharray="${e.toFixed(3)} 2" stroke="#8a6038" stroke-width="17" fill="none" stroke-linecap="round"/>`; }).join("")
  + RAMOS_40.map((q, i) => [0.35, 0.6, 0.85, 1].map((p, j) => { const [x, y] = pontoG(q, p), b = pop(u - 1, i * 0.12 + j * 0.1, 0.5), l = j % 2 ? 1 : -1; return b <= 0 ? "" : folhaUvaG(x + l * 14, y - 4, 1.05 * b, l * 42 + S(t * 2 + i + j) * 6, ["#6fae4a", "#86c25a", "#5a9a48"][(i + j) % 3]) + folhaUvaG(x - l * 16, y + 2, 0.75 * b, -l * 74 + S(t * 2 + j) * 6, "#7cb84f"); }).join("")).join("")
  + (u > 2 ? RAMOS_40.map((q, i) => [0.5, 0.78, 1].map((p, j) => { const [x, y] = pontoG(q, p), f = pop(u - 2, i * 0.1 + j * 0.12, 0.45), a = pop(u - 3, i * 0.1 + j * 0.12, 0.5); return a > 0 ? g(x, y + 6, a, cachoUvaG(t, i + j, 0.72)) : f > 0 ? florUvaG(x, y, f, t, i + j) : ""; }).join("")).join("") : "");

// ---- pão, cestos, forno ----
const massaG = (i, s = 1) => g(0, 0, s, [
  `<ellipse rx="42" ry="25" fill="#d99a4e"/><path d="M-20 -10 l10 16 M0 -14 l10 18 M20 -12 l8 14" stroke="#a86a2a" stroke-width="6" stroke-linecap="round"/>`,
  `<path d="M-24 22 L-10 -44 Q0 -58 10 -44 L24 22Z" fill="#e2ab5e"/><path d="M-14 0 H14 M-18 14 H18" stroke="#b5762f" stroke-width="5"/>`,
  `<circle r="29" fill="#e0a555"/><circle r="11" fill="#7a4a24"/><path d="M-22 -10 q8 -14 24 -14" stroke="#fff" stroke-opacity=".5" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  `${[-28, -10, 8, 26].map((x, j) => `<ellipse cx="${x}" cy="${j % 2 ? 3 : -3}" rx="17" ry="20" fill="${j % 2 ? "#cf8d42" : "#e3aa5c"}" transform="rotate(${j % 2 ? 24 : -24} ${x} 0)"/>`).join("")}`,
  `<path d="M-36 20 V-8 Q0 -28 36 -8 V20Z" fill="#c98444"/><path d="M-38 -6 Q0 -34 38 -6 Q30 6 20 -2 Q10 10 0 0 Q-10 10 -20 -2 Q-30 6 -38 -6Z" fill="#ffd98a"/><circle cx="-12" cy="-18" r="7" fill="#8f3f6a"/><circle cx="12" cy="-18" r="7" fill="#8f3f6a"/>`,
  `<circle r="26" fill="#dba052"/>${vezes(7, (j) => `<circle cx="${n1(C(j * 0.9) * 14)}" cy="${n1(S(j * 0.9) * 13)}" r="3" fill="#fff3d0"/>`)}`,
][i % 6]);
const cestinhoG = (dentro = "") => `${dentro}<path d="M-94 -56 H94 L76 10 H-76Z" fill="#c9954f"/><path d="M-90 -36 H90 M-84 -16 H84" stroke="#94632e" stroke-width="7"/>${vezes(9, (i) => `<path d="M${-72 + i * 18} -52 L${-62 + i * 15.5} 6" stroke="#94632e" stroke-opacity=".5" stroke-width="5"/>`)}<rect x="-104" y="-68" width="208" height="22" rx="11" fill="#dcae67"/>`;
const farinhaG = `<path d="M-84 -60 Q-60 -104 0 -110 Q60 -104 84 -60Z" fill="#fbf6e8"/><path d="M-30 -92 Q0 -104 34 -88" stroke="#e6dcc4" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const docesG = vezes(5, (i) => g(-62 + i * 31, -82 - (i % 2) * 12, 0.86, massaG(i + 1))) + vezes(4, (i) => g(-46 + i * 31, -112 - (i % 2) * 8, 0.82, massaG(i + 3))) + g(0, -142, 0.85, massaG(4));
// os três cestos, um sobre o outro; topo: o que vai no de cima
const tresCestosG = (t, o = {}) => { const w = (i) => S(t * 2.4 + i * 0.5) * 3 * (i + 1); return [0, 1, 2].map((i) => g(w(i), -i * 92, 1, cestinhoG(i < 2 ? farinhaG : o.topo ?? docesG))).join(""); };
const bicaG = (t, x, y, s, k = 0, cor = "#5f8fd0", dir = 1) => g(x, y, [s * dir, s], `<g transform="rotate(${n1(Math.max(0, S(t * 7 + k)) * 34)} 0 -6)">${passaroG(t, k, cor)}</g>`);
const fornoEgG = (t) => `<ellipse cy="8" rx="190" ry="18" fill="#000" opacity=".16"/><path d="M-170 8 Q-186 -250 0 -270 Q186 -250 170 8Z" fill="#c98a58"/><path d="M40 8 Q70 -200 0 -270 Q186 -250 170 8Z" fill="#000" opacity=".1"/><path d="M-90 8 V-60 Q0 -150 90 -60 V8Z" fill="#4a2a1c"/>${clarao(0, -30, 190, 0.8)}${g(-34, 2, 1, chama(t, 0.9))}${g(32, 2, 1, chama(t + 1, 1))}${g(0, 4, 1, chama(t + 2, 1.25))}<path d="M-150 -120 Q0 -150 150 -120" stroke="#e9b47e" stroke-width="10" fill="none"/>${vezes(4, (i) => { const u = (t * 0.4 + i / 4) % 1; return `<circle cx="${n1(S(t + i * 2) * 22)}" cy="${n1(-280 - 170 * u)}" r="${n1(16 + 26 * u)}" fill="#fff" opacity="${n1((1 - u) * 5) / 10}"/>`; })}`;

// ---- pensamento, sonho e dias ----
const pensa40G = (t, x, y, s, c, ini = 0.2, lado = 1, ate = 99) => { const u = pop(t, ini, 0.5) * (1 - ease((t - ate) / 0.7)); return u <= 0.01 ? "" : g(x, y + S(t * 1.6) * 6, s * u, `<g fill="#fff8ea"><circle cx="${-150 * lado}" cy="190" r="18"/><circle cx="${-112 * lado}" cy="150" r="30"/><path d="M-190 20 Q-230 -60 -160 -110 Q-140 -190 -40 -172 Q30 -220 110 -164 Q210 -160 200 -70 Q250 10 170 60 Q130 130 30 104 Q-60 140 -120 90 Q-190 90 -190 20Z"/></g>` + c); };
const sonho40G = (cs, z, gente, o = {}) => (t, d) => { const c = zumG(t, d, ...z); return sonhoG(c, t, { chao: 0, cs, estr: o.estr ?? 0.6 }) + cam(c, `<path d="M-1200 2500 V1190 Q0 1130 540 1150 T2280 1190 V2500Z" fill="${o.chao ?? "#7fae74"}"/><path d="M-1200 2500 V1290 Q0 1240 540 1256 T2280 1290 V2500Z" fill="${mixG(o.chao ?? "#7fae74", "#3a3050", 0.2)}"/>` + gente(t, d)) + veuDeSonhoG(t, o.veu ?? 0.85) + (o.fim ? o.fim(t, d, c) : ""); };
const CEU_VINHA = ["#4a5fae", "#b79ad0", "#ffe0a6"], CEU_PAO = ["#4a4478", "#a87a9c", "#f2b98a"];
const solDiaG = (x, y, r, t, cor = "#ffd75e") => clarao(x, y, r * 3.2, 0.8) + raios(x, y, r * 2.6, t, 16, 0.45) + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${cor}" stroke="#fff3c0" stroke-width="7"/>`;
// três coisas que viram três sóis: cada uma acende na sua vez
const viramDiasG = (t, y, coisa, ini = 0.5, passo = 0.42, cor) => [0, 1, 2].map((i) => { const x = 540 + (i - 1) * vG(300, 420), u = ease((t - ini - i * passo) / 0.5); return op(1 - u, g(x, y, 1, coisa(i))) + (u > 0.01 ? op(u, solDiaG(x, y, 88 * (0.7 + 0.3 * u), t, cor)) : ""); }).join("");
const guirlandaG = (y, n = 9, k = 0) => vezes(n, (i) => { const x0 = -660 + i * 270, cor = ["#f2596e", "#ffd15c", "#f2a8c0", "#8fc7ff"]; return `<path d="M${x0} ${y} Q${x0 + 135} ${y + 96} ${x0 + 270} ${y}" stroke="#5a9a48" stroke-width="15" fill="none"/>` + vezes(5, (j) => { const u = (j + 0.5) / 5; return `<circle cx="${n1(x0 + 270 * u)}" cy="${n1(y + 192 * u * (1 - u))}" r="19" fill="${cor[(i + j + k) % 4]}"/><circle cx="${n1(x0 + 270 * u)}" cy="${n1(y + 192 * u * (1 - u))}" r="7" fill="#fff6d8"/>`; }); });
const borboletinhaG = (x, y, t, cor) => g(x + S(t * 2) * 40, y + C(t * 3) * 30, 1.3, borboleta(t, cor));
const harpaEgG = (t) => `<path d="M-40 6 Q-120 -120 -70 -300 L-46 -296 Q-86 -130 -10 -14 Q40 10 70 -10 L76 10 Q20 40 -40 6Z" fill="#c98a3a"/>${vezes(7, (i) => `<path d="M${n1(-62 + i * 1)} ${-268 + i * 34} L${n1(-34 + i * 14)} ${-14 + i * 2} " stroke="#fff3c8" stroke-width="3" opacity="${n1(6 + 4 * S(t * 16 + i * 2)) / 10}"/>`)}<circle cx="-58" cy="-306" r="15" fill="#e9b93f"/>`;
// a porta da cela que se abre para a luz; u de 0 a 1
const portaPrisaoG = (x, y, u = 1, s = 1) => g(x, y, s, `<path d="M-134 6 V-380 Q0 -500 134 -380 V6Z" fill="#463d4a"/><path d="M-104 6 V-366 Q0 -466 104 -366 V6Z" fill="${mixG("#2b2530", "#ffe9b4", u)}"/>${clarao(0, -200, 420 * u, 0.8)}<g transform="translate(-104 0) scale(${(1 - 0.86 * u).toFixed(3)} 1)"><path d="M0 6 V-366 Q104 -466 208 -366 V6Z" fill="#6b4a32"/><path d="M0 -300 H208 M0 -90 H208" stroke="#3a343f" stroke-width="18"/></g>`) + `<path d="M${x - 90 * s} ${y + 4} H${x + 100 * s} L${x + 330 * s} ${y + 150} H${x + 20 * s}Z" fill="#ffe9b4" opacity="${(0.4 * u).toFixed(2)}"/>`;
const tristezaG = (o = 0.3) => multiplica("#9a94b4", o);
Object.assign(POSES, {
  seguraTacaG: (t) => ({ d: [84, -138 + S(t * 3) * 3], e: [-56, -84], frente: 1 }),
  espremeG: (t) => ({ d: [64, -178 + S(t * 9) * 5], e: [48, -92], frente: 1 }),
  cabecaCestoG: (t) => ({ d: [74, -292 + S(t * 3) * 3], e: [-74, -292 + S(t * 3) * 3] }),
  cabisbaixoG: (t) => ({ d: [40, -78 + S(t * 2) * 2], e: [-40, -78 + S(t * 2) * 2], frente: 1 }),
  grade40G: () => ({ d: [66, -190], e: [-66, -190], frente: 1 }),
  acolheG: (t) => ({ d: [112, -128 + S(t * 2) * 4], e: [-104, -120 + S(t * 2 + 1) * 4] }),
  ouve40G: (t) => ({ d: [62, -204 + S(t * 2) * 2], e: [-40, -92], frente: 1 }),
});
const planos = [];
