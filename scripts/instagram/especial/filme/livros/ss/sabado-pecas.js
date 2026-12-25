// inclui: quarta-antigo.js
const conselho = (c, t, o = {}) => ret("#3a3454") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#5c5276"/>${vezes(8, (i) => g(-460 + i * 290, 1140, 1, `<path d="M-100 0 V-560 Q0 -720 100 -560 V0Z" fill="#4a4266"/>`))}${vezes(9, (i) => g(-605 + i * 290, 1140, 1, `<rect x="-30" y="-1100" width="60" height="1100" fill="#776a90"/><rect x="6" y="-1100" width="24" height="1100" fill="#000" opacity=".12"/><rect x="-44" y="-640" width="88" height="26" fill="#93849f"/>`))}`, 0.7) + cam(c, `<rect x="-900" y="1100" width="2900" height="1340" fill="#4a4260"/><path d="M-900 1106 H2000" stroke="#6a5f86" stroke-width="12"/><path d="M200 1180 H880 L1060 1420 H20Z" fill="#7a3a46" opacity=".6"/>` + (o.semLuz ? "" : [-130, 1210].map((x, i) => g(x, 1120, 1, `<path d="M0 0 V-330 M-46 6 L0 -30 L46 6" stroke="#a87f3e" stroke-width="16" fill="none" stroke-linecap="round"/>${g(-34, -338, 1.1, lamparina(t + i))}`)).join("")));
POSES.junto = (t) => ({ d: [112, -112 + S(t * 2) * 2], e: [70, -100 + S(t * 2) * 2], frente: 1 });
const horto = (c, t, n, o = {}) => jardim(c, t, n, { cruz: -200, ...o });
const crepusculo = (k = 0.35) => multiplica("#8a7ab8", k);
const noiteFunda = (k = 0.5) => multiplica("#4a4f96", k);
const nome = (txt, x, y, t, ini = 0.2, tam = 110) => letreiro(txt, x, y, tam, t, ini, "#fff");
const NICODEMOS = { tunica: "#efe6d2", manto: "#3f6f73", faixa: OURO, turbante: "#dfe8e4", cabelo: "#eee9de", barba: 2, calvo: 0, pele: 0 };
const nicodemos = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 6.6, cara: "triste", ...o, roupa: NICODEMOS });
const jose = (x, y, s, t, o = {}) => arimateia(x, y, s, t, o);

const vaso = (cor, s = 1) => g(0, 0, s, `<ellipse cy="4" rx="74" ry="11" fill="#000" opacity=".18"/><path d="M-34 -176 H34 V-150 Q92 -122 84 -56 Q74 4 0 4 Q-74 4 -84 -56 Q-92 -122 -34 -150Z" fill="${cor}"/><path d="M34 -150 Q92 -122 84 -56 Q74 4 0 4 Q56 -30 54 -80 Q52 -126 16 -150Z" fill="#000" opacity=".12"/><rect x="-42" y="-188" width="84" height="20" rx="9" fill="#f1e2c4"/><path d="M-82 -86 Q0 -66 82 -86" stroke="${OURO}" stroke-width="9" fill="none"/><path d="M-58 -120 q-16 30 -8 60" stroke="#fff" stroke-opacity=".4" stroke-width="9" fill="none" stroke-linecap="round"/>`);
const aroma = (x, y, t, n = 6, l = 220, alt = 220) => vezes(n, (i) => { const u = (t * 0.28 + i / n) % 1, q = x + (i / Math.max(1, n - 1) - 0.5) * l; return `<path d="M${n1(q)} ${n1(y - alt * u)} q26 -32 0 -64 t0 -64" stroke="${["#ffe9b0", "#d9c4ee", "#fff3d6"][i % 3]}" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(0.7 * S(u * PI)).toFixed(2)}"/>`; });
const lanterna = (t, s = 1) => g(0, 0, s, `<path d="M-22 -44 Q0 -70 22 -44" stroke="#5a4632" stroke-width="7" fill="none"/><path d="M-30 -40 H30 L24 34 H-24Z" fill="#ffdf94" stroke="#5a4632" stroke-width="8"/>${g(0, 26, 0.55, chama(t))}`);
const lembranca = (c, f = 0.8) => c + `<radialGradient id="lemb-s" cx=".5" cy=".42" r=".74"><stop offset=".45" stop-color="#ffe9b8" stop-opacity="0"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="${f}"/></radialGradient><rect ${QUADRO} fill="url(#lemb-s)"/>`;
// luz que escapa em volta da pedra fechada
const fresta = (x, y, s, u, t) => u <= 0 ? "" : `<g opacity="${cl(u).toFixed(2)}">` + clarao(x - 20 * s, y - 126 * s, 330 * s, 0.45) + `<circle cx="${n1(x - 20 * s)}" cy="${n1(y - 126 * s)}" r="${n1(151 * s)}" fill="none" stroke="#fff3c0" stroke-width="${n1((9 + 2 * S(t * 2)) * s)}"/></g>`;
const casinhaDentro = (c, t, o = {}) => casaDentro(c, t, { noite: 1, ...o });
const figura = (x, y, s, t, o = {}) => clarao(x, y - 170 * s, 420 * s, 1) + raios(x, y - 190 * s, 560 * s, t, 28, 0.35) + halo(x, y - 226 * s, 84 * s, 1) + vulto(P("jesus", x, y, s, t, { pose: "acolhe", ...o, roupa: { aureola: 0 } }), "#fff8e2");
const selo = (x, y, s) => g(x, y, s, `<circle r="34" fill="#a5303a"/><circle r="34" fill="none" stroke="#7d1f2a" stroke-width="7"/><circle r="17" fill="none" stroke="#e08a84" stroke-width="5"/><path d="M-24 22 l-14 26 l20 -8 M22 24 l14 26 l-20 -8" stroke="#a5303a" stroke-width="12" fill="none"/>`);
const lanca = `<path d="M0 -230 V150" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/><path d="M-14 -226 L0 -286 L14 -226Z" fill="#c2bcb4"/>`;
const vigia = (i, x, y, s, t, o = {}) => sold(i, x, y, s, t, { pose: "lampada", mao: g(0, 6, 1, lanca), ...o });

POSES.alto15 = (t) => ({ d: [98, -262 + S(t * 3) * 3], e: [-60, -80] });
POSES.amassa15 = (t) => ({ d: [46, -88 + S(t * 3) * 5], e: [-24, -88 - S(t * 3) * 5], frente: 1 });
