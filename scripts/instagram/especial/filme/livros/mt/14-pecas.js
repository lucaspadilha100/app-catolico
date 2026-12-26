// inclui: 13-pecas.js
// peças do capítulo 14: a corte de Herodes (como em Marcos 6), o mar de noite, os cestos
const M14 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `Mt 14,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const elo14 = (i) => i % 2 ? `<ellipse rx="21" ry="12" fill="none" stroke="#8d97ab" stroke-width="8"/>` : `<path d="M-17 0 H17" stroke="#c3cad8" stroke-width="12" stroke-linecap="round"/>`;
const corrente14 = (x1, y1, x2, y2, sag = 0, s = 1) => { const n = Math.max(3, Math.round((Math.hypot(x2 - x1, y2 - y1) + Math.abs(sag) * 0.7) / (27 * s))), p = (u) => [lerp(x1, x2, u), lerp(y1, y2, u) + sag * 4 * u * (1 - u)]; return vezes(n, (i) => { const u = (i + 0.5) / n, [x, y] = p(u), [a, b] = p(u + 0.01); return g(x, y, s, elo14(i), (Math.atan2(b - y, a - x) * 180) / PI); }); };
const rei14 = (x, y, s, t, o = {}) => P("rei", x, y, s, t, { k: 3, ...o });
const herodiades14 = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 5, cara: "serio", ...o, roupa: { tunica: "#a83a6a", manto: "#3f2a5a", veu: "#2f7f78", cabelo: "#2a1710", longo: 0, coroa: 1, faixa: OURO, ...(o.roupa ?? {}) } });
const moca14 = (x, y, s, t, o = {}) => P("menina", x, y, s, t, { k: 7, ...o, roupa: { tunica: "#f0a3ba", manto: "#f0a3ba", faixa: "#d9608a", cabelo: "#4a2d1a", ...(o.roupa ?? {}) } });
const batista14 = (x, y, s, t, o = {}) => P("joao", x, y, s, t, { k: 4, ...o });
const NOBRES14 = [["idoso", { tunica: "#e0c98a", manto: "#8a3f5a", turbante: "#f1e8d2" }], ["homem", { tunica: "#7fb0b8", manto: "#d9a94a", pele: 1 }], ["soldado", {}], ["homem2", { tunica: "#c98a4a", manto: "#5a3f7a", turbante: "#e8b93f", barba: 1 }], ["fariseu", { manto: "#7a3f52", tunica: "#e6d6b0" }], ["tiago", { tunica: "#5a8f6a", manto: "#e0c074", pele: 2, cabelo: "#17100a" }]];
const nobre14 = (i, x, y, s, t, o = {}) => P(NOBRES14[i % 6][0], x, y, s, t, { k: i * 1.7 + 2, ...o, roupa: { ...NOBRES14[i % 6][1], ...(o.roupa ?? {}) } });
const prisao14 = (c, t, o = {}) => ret("#1c2140") + cam(c, `<rect x="-400" y="-400" width="1900" height="1580" fill="#454a70"/>${vezes(42, (i) => `<rect x="${-380 + (i % 6) * 320 + (Math.floor(i / 6) % 2) * 150}" y="${-60 + Math.floor(i / 6) * 180}" width="290" height="150" rx="18" fill="#fff" opacity=".045"/>`)}<rect x="-400" y="1150" width="1900" height="1300" fill="#30355a"/><path d="M640 520 V340 Q760 220 880 340 V520Z" fill="${o.ceu ?? "#7d93d9"}"/>${o.janela ?? ""}<path d="M700 250 V520 M760 230 V520 M820 250 V520" stroke="#20243f" stroke-width="13"/><path d="M640 520 V340 Q760 220 880 340 V520Z" fill="none" stroke="#2a2f52" stroke-width="18"/>${vezes(14, (i) => `<path d="M${120 + sem(i) * 800} ${1190 + sem(i + 4) * 40} l${n1(40 - sem(i + 2) * 80)} -16" stroke="#c9a85a" stroke-width="6" stroke-linecap="round"/>`)}`) + (o.feixe === 0 ? "" : cam(c, feixe(760, 440, 440, 1210, 90, 260, o.feixe ?? 0.35)));
const enfeite14 = (t, y, luz = 1, cai = 0) => `<path d="M-300 ${y} Q120 ${y + 170 + cai} 540 ${y} T1380 ${y}" stroke="${OURO}" stroke-width="8" fill="none"/>${vezes(15, (i) => { const x = -240 + i * 110, u = ((x + 300) % 840) / 840, k = x < 540 ? 1 : -1, yy = y + k * (170 + cai) * 2 * u * (1 - u), a = Array.isArray(luz) ? (i / 15 < luz[0] ? 0 : 1) : luz; return i % 2 ? g(x, yy, 1, `<rect x="-20" y="8" width="40" height="52" rx="16" fill="${a > 0.3 ? "#ffd97a" : "#5a4a6a"}"/>${a > 0 ? `<circle cy="34" r="${n1(92 * a)}" fill="url(#clarao)" opacity=".8"/>` : ""}`, S(t * 2 + i) * 8) : g(x, yy + 8, 1, vezes(5, (j) => `<circle cx="${n1(C(j * 1.257) * 17)}" cy="${n1(S(j * 1.257) * 17)}" r="13" fill="${["#ff8fa6", "#ffb06a", "#b9a2ff"][i % 3]}"/>`) + `<circle r="9" fill="${OURO}"/>`); })}`;
const festa14 = (c, t, o = {}) => palacio(c, t) + cam(c, enfeite14(t, 330, o.luz ?? 1, o.cai ?? 0));
const petalas14 = (t, n = 24) => vezes(n, (i) => { const y = (sem(i) * 1500 + t * (150 + sem(i + 4) * 160)) % 1400 - 60, x = sem(i + 8) * 1080 + S(t * 2 + i) * 44; return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="15" ry="9" fill="${["#ff9fb4", "#fff3da", "#ffd25c"][i % 3]}" transform="rotate(${n1(t * 90 + i * 40)} ${n1(x)} ${n1(y)})"/>`; });
const uvas14 = vezes(9, (i) => `<circle cx="${[-24, 0, 24, -36, -12, 12, 36, -12, 12][i]}" cy="${[-10, -10, -10, -30, -30, -30, -30, -50, -50][i]}" r="14" fill="${i % 2 ? "#7a3f96" : "#9a5fb8"}"/>`);
const bandeja14 = (c = "") => `<ellipse rx="110" ry="26" fill="#d9a03a"/><ellipse cy="-7" rx="94" ry="18" fill="${OURO}"/>${c}`;
const mesaFesta14 = (l) => mesa(l, `<path d="M${-l} -24 H${l} V40 ${vezes(Math.floor(l / 40), (i) => `Q${l - i * 80 - 40} 84 ${l - i * 80 - 80} 40`)} Z" fill="#fff3da"/>` + vezes(Math.floor(l / 150), (i) => g(-l + 170 + i * 300, -30, 1, i % 2 ? bandeja14(g(0, -6, 1, uvas14)) : bandeja14(g(-34, -24, 0.9, pao()) + g(34, -26, 0.9, pao()) + g(0, -48, 0.9, pao())))));
const corredor14 = (c, t) => ret("#2b2148") + cam(c, `<rect x="-900" y="-400" width="3400" height="1560" fill="#4a3a70"/>${vezes(9, (i) => g(-600 + i * 360, 1150, 1, `<path d="M-120 0 V-620 Q0 -800 120 -620 V0Z" fill="#372a58"/><rect x="150" y="-900" width="62" height="900" fill="#5f4d8a"/><g transform="translate(181 -470)">${chama(t + i, 0.9)}<path d="M-20 6 H20 L8 40 H-8Z" fill="#c9973a"/></g>`))}<rect x="-900" y="1140" width="3400" height="1300" fill="#33284f"/><path d="M-900 1180 H2500 V1330 H-900Z" fill="#8a3048"/>`);
// o mar e o barco (os mesmos de João 6)
const remos14 = (t, xs, v = 5) => xs.map((x, i) => { const hx = x + 60 + S(t * v) * 34, hy = -150 + C(t * v) * 18; return `<path d="M${n1(hx - 26)} ${n1(hy - 34)} L${n1(hx + 74 - S(t * v) * 80)} 116" stroke="#c9a062" stroke-width="13" stroke-linecap="round"/><ellipse cx="${n1(hx + 78 - S(t * v) * 84)}" cy="126" rx="15" ry="36" fill="#a8783f" transform="rotate(${n1(-16 + S(t * v) * 14)} ${n1(hx + 78 - S(t * v) * 84)} 126)"/>`; }).join("");
const bote14 = (t, x, y, s, gente, o = {}) => g(x, y + S(t * (o.vel ?? 1.6)) * 12 * (o.f ?? 1), s, barco(t, gente, { semVela: 1, ...o }) + (o.extra ?? ""), (o.giro ?? 0) + S(t * (o.vel ?? 1.6) + 1) * 2.2 * (o.f ?? 1));
const aneis14 = (x, y, t, s = 1, o = 0.8) => vezes(3, (i) => { const v = (t * 0.9 + i / 3) % 1; return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1((50 + 190 * v) * s)}" ry="${n1((12 + 40 * v) * s)}" fill="none" stroke="#fff3c4" stroke-width="${n1(9 * (1 - v) * s + 1)}" opacity="${(o * (1 - v)).toFixed(2)}"/>`; });
const espuma14 = (t, y, n = 26) => vezes(n, (i) => `<path d="M${n1(((sem(i) * 2500 - t * (260 + sem(i + 3) * 200)) % 2500 + 2500) % 2500 - 700)} ${n1(y + sem(i + 6) * 150)} q30 -18 60 0 q26 -14 50 0" stroke="#e6f3ff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`);
const bravo14 = (c, t, dentro, o = {}) => mar(c, t, { tempestade: 1, frente: dentro, ...o }) + multiplica("#5a68b0", o.escuro ?? 0.42);
const ondao14 = (t, y, cor, alt = 46, vel = 2.4) => `<path d="M-900 ${y} ${vezes(12, (i) => `q75 ${n1(-alt + S(t * vel + i) * 14)} 150 0 t150 0`)} V2400 H-900Z" fill="${cor}"/>`;
// onde estamos
const corte14 = (o = {}) => (c, t) => festa14(c, t, o);
const salao14 = (o = 0) => (c, t) => palacio(c, t) + (o ? multiplica("#4a4488", o) : "");
const cela14 = (f = 0.6) => (c, t) => prisao14(c, t, { feixe: f });
const campo14 = (n = "tarde") => (c, t) => relva(c, t, n);
const grama14 = (n = "dia") => (c, t, d) => F5.colinas(n)(c, t, d);
const aguas14 = (n = "noite", o = {}) => (c, t) => mar(c, t, { ceu: n, ...o });
// a barca com parte dos Doze, em coordenadas do barco
const LUG14 = [["andre", -196], ["tiago", -66], ["pedro", 66], ["joao", 196]];
const aBordo14 = (t, f, l = LUG14) => l.map(([n, x], i) => ap(n, x, -30, 1.02, t, { k: i * 2 + 1, ...f(i, n) })).join("");
const semPedro14 = [["andre", -190], ["tiago", 0], ["joao", 180]];
// a noite de mar bravo: a água de trás, o que vai no meio e a água da frente
const tormenta14 = (c, t, dentro, o = {}) => cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(-60 + t * 40, 300, 1.2, 0.95, "#4a5368") + nuvem(600 + t * 30, 230, 1.4, 0.95, "#566078") + nuvem(1250 + t * 20, 330, 1.1, 0.95, "#4a5368"), 0.2) + cam(c, ondao14(t, 1010, "#34495f", 54, 2.2) + (o.fundo ?? "") + ondao14(t + 1, 1080, "#2b3d50", 50, 2.6) + dentro) + multiplica("#5a68b0", o.escuro ?? 0.25);
// alguém dentro da água, só dos ombros para cima
const naAgua14 = (quemE, x, y, r, t, cor = "#2b3d50") => quemE + ondao14(t + 1, y + S(t * 3) * 6, cor, 24, 2.2) + vezes(3, (i) => { const v = (t * 0.8 + i / 3) % 1; return `<ellipse cx="${x}" cy="${n1(y + 4)}" rx="${n1(r * (0.7 + 0.7 * v))}" ry="${n1(16 + 20 * v)}" fill="none" stroke="#dfeeff" stroke-width="${n1(8 * (1 - v) + 1)}" opacity="${(0.8 * (1 - v)).toFixed(2)}"/>`; });
POSES.maoDada14 = (t) => ({ d: [128, -96 + S(t * 4) * 3], e: [-58, -84], frente: 1 });
POSES.socorro14 = (t) => ({ d: [96 + S(t * 9) * 8, -238 + C(t * 9) * 8], e: [-96 - S(t * 9) * 8, -230], frente: 1 });
POSES.agarra14 = (t) => ({ d: [104, -226 + S(t * 4) * 4], e: [-70, -120], frente: 1 });
POSES.equilibra14 = (t) => ({ d: [118, -150 + S(t * 4) * 14], e: [-118, -150 - S(t * 4) * 14] });
const cincoPaes14 = vezes(5, (i) => g(-70 + (i % 3) * 70 + (i > 2 ? 35 : 0), -20 - (i > 2 ? 34 : 0), 0.86, pao(1)));
const cestoDePaes14 = (s = 1, peixes = 0) => g(0, 0, s, cesto(vezes(7, (i) => g(-72 + i * 24, -24 - (i % 2) * 16, 0.66, pao(1))) + (peixes ? g(-20, -50, 0.7, peixe(), -14) + g(36, -52, 0.7, peixe(1, "#8fb0c4"), 12) : ""), 1));
const lencol14 = (c = "") => `<path d="M-250 0 Q0 -26 250 0 L280 44 Q0 74 -280 44Z" fill="#fdf3dc"/><path d="M-262 24 Q0 50 262 24" stroke="#d97a5a" stroke-width="7" fill="none"/>${c}`;
// a orla da veste, de perto
const orla14 = (t) => `<path d="M-1300 -300 H700 L640 900 Q560 980 470 910 Q380 850 290 920 Q180 990 80 915 Q-40 850 -160 930 L-1300 1000Z" fill="#fbf6ea"/><path d="M-1300 -300 H170 L60 780 Q0 850 -90 800 Q-200 740 -330 830 L-1300 960Z" fill="#b8282d"/><path d="M640 890 Q560 970 470 900 Q380 840 290 910 Q180 980 80 905 Q-40 840 -160 920" stroke="#e2b45a" stroke-width="16" fill="none"/>`;
