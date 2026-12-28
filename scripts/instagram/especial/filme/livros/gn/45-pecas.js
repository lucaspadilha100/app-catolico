// inclui: 44-pecas.js
// Gênesis 45: "Eu sou José", o abraço, os carros do faraó e Jacó que revive
const V45 = planosG(45);
const f45 = (v, t, d, o = {}) => V45(v, "", t, d, o);
// a sala na mesma noite; a luz da manhã entra quando José se dá a conhecer
const REV = (o = {}) => comG((c, t, q) => salaEgG(c, t, { friso: 240, parede: "#e0a57e", chao: "#ad7555", ...o, h: o.h ?? 0.84, estr: (o.h ?? 0.84) > 0.8 ? 0.5 : 0, janelas: o.janelas ?? [vG(850, 1160)] }) + ((o.h ?? 0.84) > 0.8 ? multiplica("#b8a6b8", 0.08) + cam(c, clarao(540, 860, 900, 0.3)) : cam(c, (o.janelas ?? [vG(850, 1160)]).slice(0, 1).map((x) => feixe(x, 600, x > 400 ? x - vG(290, 540) : x + vG(290, 480), 1290, 90, 340, 0.6)).join("") + clarao(vG(560, 620), 1040, 520, 0.35)) + poG(t, 16, { x: vG(640, 760), w: 560 })))();
const GES = comG((c, t, o) => canaaG(c, t, { seco: 0, tendas: [], ...o }) + cam(c, g(vG(80, -330), 1120, 1.1, palmeira(t, 1)) + g(vG(1010, 1400), 1110, 1.2, palmeira(t, 3))));
const PAL = comG((c, t, o) => salaFaraoG(c, t, { h: 0.46, ...o }));
const faixaNaMaoG = `<ellipse cx="6" cy="-6" rx="50" ry="17" fill="none" stroke="#c98f2e" stroke-width="13"/><path d="M-44 -6 A50 17 0 0 0 56 -6" stroke="${OURO}" stroke-width="13" fill="none"/><circle cx="6" cy="11" r="10" fill="#2f8f8a"/>`;

// carro de bois coberto, das provisões e da família
const rodaCarroG = (x, r, a) => `<g transform="translate(${x} ${-r}) rotate(${n1(a)})"><circle r="${r}" fill="none" stroke="#6b4426" stroke-width="16"/>${vezes(4, (i) => `<path d="M0 ${-r + 6} V${r - 6}" stroke="#8a5a34" stroke-width="10" transform="rotate(${i * 45})"/>`)}<circle r="15" fill="#e9b93f"/></g>`;
const carrocaG = (t, o = {}) => { const a = o.anda ? 1 : 0, b = a * S(t * 9) * 3; return `<ellipse cx="0" cy="4" rx="390" ry="16" fill="#000" opacity=".14"/>` + g(286, 0, 1.02, boiG(a ? t : t * 0.15, o.k ?? 0, o.boi ?? "#c69a6a")) + `<path d="M-20 -106 H330" stroke="#8a5a2a" stroke-width="16" stroke-linecap="round"/><path d="M262 -218 Q286 -238 310 -218 L300 -98 H272Z" fill="none" stroke="#8a5a2a" stroke-width="13"/>` + `<g transform="translate(0 ${n1(b)})">` + (o.atras ?? "") + `<path d="M-330 -190 H24 L6 -92 H-312Z" fill="#a8683a"/><path d="M-330 -190 H24" stroke="#e9b93f" stroke-width="13"/><path d="M-322 -150 H16" stroke="#2f8f8a" stroke-width="13"/>` + g(-150, -186, 1, o.gente ?? "") + (o.toldo === 0 ? "" : `<path d="M-312 -190 V-330 Q-306 -404 -150 -406 Q6 -404 10 -330 V-190 H-22 V-322 Q-26 -352 -150 -354 Q-276 -352 -280 -322 V-190Z" fill="${o.cor ?? "#f6ead0"}"/><path d="M-312 -330 Q-306 -404 -150 -406 Q6 -404 10 -330 H-22 Q-26 -352 -150 -354 Q-276 -352 -280 -322Z" fill="#000" opacity=".05"/><path d="M-308 -300 V-200 M4 -300 V-200" stroke="#d9702f" stroke-width="9"/>`) + `</g>` + rodaCarroG(-250, 66, t * 130 * a) + rodaCarroG(-66, 66, t * 130 * a); };
const cargaG = vezes(3, (i) => g(-90 + i * 90, 0, 0.78, sacoTrigoG({ cor: ["#d6b98a", "#c9a874", "#dfc79c"][i] })));
// roupas dobradas e uma veste aberta
const dobradaG = (cor, b = "#e9b93f") => `<path d="M-74 -38 H74 Q84 -18 74 0 H-74 Q-84 -18 -74 -38Z" fill="${cor}"/><path d="M-74 -14 H74" stroke="${b}" stroke-width="8"/><path d="M0 -38 V0" stroke="#000" stroke-opacity=".12" stroke-width="6"/>`;
const VESTES_45 = ["#e58a4a", "#4fa09a", "#8a6fb5", "#e3b23f", "#c95f6a"];
const vestesG = (n, u = 9) => vezes(n, (i) => { const q = pop(u, i * 0.28, 0.35); return q <= 0 ? "" : g(0, -i * 36 - (1 - Math.min(1, q)) * 60, Math.min(1.05, q), dobradaG(VESTES_45[i % 5], i % 2 ? "#fff3d0" : "#e9b93f")); });
const vesteAbertaG = (cor, b = "#e9b93f") => `<path d="M-44 -150 Q0 -128 44 -150 L122 -96 L96 -50 L62 -68 L74 60 H-74 L-62 -68 L-96 -50 L-122 -96Z" fill="${cor}"/><path d="M-20 -142 Q0 -112 20 -142 M-72 40 H72 M-106 -72 L-88 -44 M106 -72 L88 -44" stroke="${b}" stroke-width="9" fill="none"/>`;
const lingotesG = (n, u = 9) => vezes(n, (i) => { const l = i < 6 ? 0 : i < 11 ? 1 : i < 15 ? 2 : 3, k = i - [0, 6, 11, 15][l], q = ease((u - i * 0.07) / 0.2); return q <= 0 ? "" : `<g transform="translate(${n1((k - (5 - l) / 2) * 36)} ${n1(-16 - l * 26 - (1 - q) * 80)})">${prataG(19)}</g>`; });
// a trilha de luz que liga a cisterna ao Egito
const trilhaG = (t, u) => { const P = "M-40 1120 Q260 980 470 1090 T980 960"; return `<path d="${P}" stroke="#ffe6a8" stroke-width="46" fill="none" stroke-linecap="round" opacity=".35" pathLength="1" stroke-dasharray="${n1(cl(u) * 100) / 100} 2"/><path d="${P}" stroke="#fff6d8" stroke-width="15" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="${n1(cl(u) * 100) / 100} 2"/>`; };
const beijoG = (t, n, x, y, s, u = 1) => kG(n, x + 58 * s, y - 4, s, t, { dir: -1, pose: "abracoG", cara: "dorme", lagrima: 1, inclina: -4 }) + kG("joseSemFaixa", x - 52 * s, y, s, t, { pose: "abracoG", cara: "reza", lagrima: 1, inclina: lerp(2, 9, ease(u)) });
const noCarroG45 = (t, o = {}) => kG("joseGovernador", 0, 0, 1.12, t, { pose: "redeaG", cara: "sereno", olhar: 0.4, ...o });
const planos = [];
