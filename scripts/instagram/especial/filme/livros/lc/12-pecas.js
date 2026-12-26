// inclui: 11-pecas.js
// peças do capítulo 12 de Lucas: o rico e os celeiros, os pássaros, os servos que vigiam, o administrador, o caminho do juiz
const L12 = (f, v, t, d, o) => ({ ...L1(f, v, t, d, o), ref: `Lc 12,${v}` });
POSES.ouvido11 = (t) => ({ d: [76, -222 + S(t * 4) * 3], e: [-62, -80], frente: 1 });
POSES.cinge12 = (t) => ({ d: [30, -88 + S(t * 6) * 3], e: [-30, -88 - S(t * 6) * 3], frente: 1 });
POSES.tapa12 = (t) => ({ d: [62, -206 + S(t * 3) * 2], e: [-62, -206 + S(t * 3) * 2], frente: 1 });
POSES.tocha12 = (t) => ({ d: [98, -170 + S(t * 3) * 3], e: [-58, -78], frente: 1 });

const rico12 = veste11("homem", { tunica: "#f0d9a0", manto: "#6a3f7a", faixa: "#e0b84a", turbante: "#e8b84a", pele: 1, cabelo: "#2a1a10", barba: 1 });
const senhor12 = veste11("homem", { tunica: "#f4e6c4", manto: "#2f6f6a", faixa: "#e0b84a", turbante: "#f1d58a", pele: 3, cabelo: "#8a8278", barba: 2 });
const fiel12 = veste11("homem", { tunica: "#dfe6c8", manto: "#8a6a34", faixa: "#4a5a3a", pele: 2, cabelo: "#2a1a10", barba: 1 });
const mau12 = veste11("homem", { tunica: "#d6cdd8", manto: "#5a4a6a", faixa: "#3a3048", pele: 0, cabelo: "#3b2a1c", barba: 0 });
const ladrao12 = veste11("homem", { tunica: "#5f6480", manto: "#3a3f5a", faixa: "#2a2d44", turbante: "#4a4f6c", pele: 1, cabelo: "#1d120a", barba: 0 });
const juiz12 = veste11("idoso", { tunica: "#efe6d4", manto: "#4f6478", faixa: "#c9973a", turbante: "#dfe6ec", calvo: 0, pele: 0, cabelo: "#a59c90" });
const oficial12 = veste11("homem", { tunica: "#a9946a", manto: "#5f5a48", faixa: "#3a3424", turbante: "#8f8a72", pele: 1, cabelo: "#2a1a10", barba: 1 });
const irmaoA12 = veste11("homem", { tunica: "#cfe0ea", manto: "#4a7a5a", faixa: "#2f4f3a", pele: 1, cabelo: "#3b2412", barba: 1 });
const irmaoB12 = veste11("homem", { tunica: "#ecd9b8", manto: "#4a7a5a", faixa: "#8a5a2e", pele: 1, cabelo: "#3b2412", barba: 0, turbante: "#cfe0c4" });
const filho12 = veste11("homem", { tunica: "#c9d8e6", manto: "#4f7f8a", faixa: "#35565e", pele: 1, cabelo: "#3b2412", barba: 0 });
const filha12 = veste11("mulher", { tunica: "#f3d3da", manto: "#c26a86", veu: "#d98aa2", faixa: "#8f3a63", pele: 1, cabelo: "#2a1a10" });

const passaro12 = (t, k = 0, o = {}) => { const c = o.cor ?? "#a8764a", b = o.barriga ?? "#ecd6b4", bic = S(t * 5 + k) > 0.6 ? 14 : 0; return `<path d="M-6 -6 v14 M10 -6 v14" stroke="#8a5a2e" stroke-width="5" stroke-linecap="round"/><path d="M-84 -34 L-36 -36 L-40 -18Z" fill="${o.asa ?? "#7d5230"}"/><ellipse cy="-32" rx="50" ry="33" fill="${c}"/><ellipse cx="12" cy="-24" rx="32" ry="21" fill="${b}"/><path d="M-34 -40 Q0 -58 18 -34 Q-6 -14 -34 -40Z" fill="${o.asa ?? "#7d5230"}"/><g transform="rotate(${bic} 40 -40)"><circle cx="42" cy="-62" r="27" fill="${c}"/><circle cx="50" cy="-66" r="6" fill="#1b120a"/><circle cx="52" cy="-68" r="2" fill="#fff"/><path d="M66 -66 l26 8 l-26 8Z" fill="${o.bico ?? "#e0983a"}"/></g>`; };
const corvo12 = (t, k = 0) => passaro12(t, k, { cor: "#3a3f5c", asa: "#2a2d44", barriga: "#4d5376", bico: "#5f5a50" });
const celeiro12 = (s = 1, o = {}) => g(0, 0, s, `<path d="M-130 0 V-240 Q-130 -300 0 -384 Q130 -300 130 -240 V0Z" fill="${o.cor ?? "#e2c08a"}"/><path d="M60 -346 Q130 -300 130 -240 V0 H60Z" fill="#000" opacity=".09"/><path d="M-150 -238 Q0 -300 150 -238 L0 -408Z" fill="${o.teto ?? "#b5683f"}"/><path d="M-46 0 V-120 Q0 -166 46 -120 V0Z" fill="#6b4426"/>${o.cheio ? `<path d="M-60 6 Q-40 -96 0 -104 Q40 -96 60 6Z" fill="#e2ae42"/>` : ""}<rect x="-24" y="-218" width="48" height="44" rx="8" fill="${o.cheio ? "#e2ae42" : "#6b4426"}"/>`);
const monte12 = (l = 200, h = 150) => `<path d="M${-l} 0 Q${-l * 0.5} ${-h * 0.8} 0 ${-h} Q${l * 0.5} ${-h * 0.8} ${l} 0Z" fill="#e2ae42"/>${vezes(24, (i) => `<ellipse cx="${n1((sem(i) - 0.5) * l * 1.3)}" cy="${n1(-10 - sem(i + 5) * h * 0.55)}" rx="10" ry="6" fill="${i % 2 ? "#f0c964" : "#c98f2e"}" transform="rotate(${i * 37} ${n1((sem(i) - 0.5) * l * 1.3)} ${n1(-10 - sem(i + 5) * h * 0.55)})"/>`)}`;
const bolsa12 = (s = 1, o = {}) => g(0, 0, s, `<path d="M-74 20 Q-104 -70 -30 -98 H30 Q104 -70 74 20 Q0 44 -74 20Z" fill="${o.cor ?? "#b5753f"}"/><path d="M-34 -98 Q0 -82 34 -98 L48 -134 Q0 -114 -48 -134Z" fill="#8a5a2e"/><path d="M-36 -98 H36" stroke="${OURO}" stroke-width="11" stroke-linecap="round"/>${o.furo ? `<path d="M22 12 l26 -30 l14 34Z" fill="#3a2a20"/>` : ""}`);
const tocha12 = (t, s = 1) => g(0, 0, s, `<path d="M0 60 V-70" stroke="#7d5230" stroke-width="20" stroke-linecap="round"/><path d="M-20 -62 H20 L15 -96 H-15Z" fill="#5a3a22"/>${g(0, -92, 1.25, chama(t))}`);
const pao12 = (n) => vezes(n, (i) => g(-60 + (i % 3) * 60, -34 - Math.floor(i / 3) * 36, 0.9, pao(1)));
const sol12 = (x, y, r, t) => clarao(x, y, r * 5, 0.95) + raios(x, y, r * 5, t, 22, 0.4) + `<circle cx="${x}" cy="${y}" r="${n1(r + S(t * 4) * 3)}" fill="#fff1c0"/>`;
const lua12 = (x, y) => g(x, y, 1, `<circle r="60" fill="#fff6d8"/><circle r="160" fill="url(#clarao)" opacity=".6"/>`);
// a casa do senhor, de noite, com a porta que se abre
const solar12 = (t, u = 0, luz = 1) => `<path d="M-420 0 V-560 H420 V0Z" fill="#7f7aa6"/><path d="M200 0 V-560 H420 V0Z" fill="#000" opacity=".1"/><rect x="-450" y="-596" width="900" height="50" rx="14" fill="#5a5078"/>${[-290, 290].map((x) => `<path d="M${x - 60} -250 V-390 Q${x} -450 ${x + 60} -390 V-250Z" fill="${luz ? "#ffd27a" : "#2a2c52"}"/>${luz ? clarao(x, -340, 190, 0.7) : ""}`).join("")}<path d="M-140 0 V-340 Q0 -450 140 -340 V0Z" fill="${luz ? "#ffdf94" : "#241c30"}"/>${luz && u > 0 ? clarao(0, -190, 420 * u, 0.9) : ""}${[-1, 1].map((l) => `<g transform="translate(${l * 140} 0) scale(${n1((1 - 0.85 * u) * 100) / 100} 1)"><path d="M0 0 V-336 Q${-l * 70} -390 ${-l * 140} -394 V0Z" fill="#7a5236"/><path d="M${-l * 48} 0 V-364 M${-l * 94} 0 V-380" stroke="#5e3d27" stroke-width="7"/><circle cx="${-l * 118}" cy="-190" r="12" fill="${OURO}"/></g>`).join("")}`;
const noSolar12 = (u = 0, luz = 1) => (c, t, d) => ruaNoite11(c, t, g(540, 1180, 1.35, solar12(t, typeof u === "function" ? u(t, d) : u, luz)));
// a casa do pai de família, com a porta boa de se vigiar
const casaPobre12 = (t, luz = 0) => `<path d="M-250 0 V-400 H250 V0Z" fill="#7f7aa6"/><path d="M110 0 V-400 H250 V0Z" fill="#000" opacity=".1"/><rect x="-276" y="-432" width="552" height="44" rx="14" fill="#5a5078"/><path d="M-80 0 V-210 Q0 -290 80 -210 V0Z" fill="#7a5236"/><path d="M-28 0 V-248 M28 0 V-248" stroke="#5e3d27" stroke-width="7"/><path d="M130 -300 h80 v90 h-80Z" fill="${luz ? "#ffd27a" : "#2a2c52"}"/>${luz ? clarao(170, -255, 170, 0.7) : ""}`;
// lírio do campo, sem vaso
const lirio12 = (t, s = 1) => g(0, 0, s, `<path d="M-4 0 Q-60 -40 -78 -104 Q-20 -76 4 0Z M2 0 Q56 -30 82 -84 Q24 -70 -4 0Z" fill="#6fa655"/>${[[-6, -212, -6], [38, -168, 20], [-44, -150, -26]].map(([x, y, r], i) => `<path d="M0 0 Q${x * 0.2} ${y * 0.6} ${x} ${y}" stroke="#5f9a4a" stroke-width="9" fill="none"/>${g(x, y, 0.95, `<path d="M0 6 Q-34 -20 -40 -62 Q-14 -50 0 -20 Q14 -50 40 -62 Q34 -20 0 6Z" fill="#fff"/><path d="M0 6 Q-16 -30 0 -74 Q16 -30 0 6Z" fill="#f6eede"/><circle cy="-52" r="6" fill="${OURO}"/>`, r + S(t * 1.6 + i) * 4)}`).join("")}`);
const portaFechada12 = (t) => `<path d="M330 1160 V560 Q540 380 750 560 V1160Z" fill="#fff3c4"/>` + clarao(540, 800, 380 + S(t * 2) * 20, 0.8) + `<path d="M346 1146 V568 Q540 404 734 568 V1146Z" fill="#7a5236"/><path d="M440 1146 V500 M540 1146 V478 M640 1146 V500" stroke="#5e3d27" stroke-width="9"/><path d="M346 760 H734 M346 1000 H734" stroke="#4a4258" stroke-width="18"/><rect x="310" y="850" width="460" height="46" rx="14" fill="#a56d3f"/>`;
const banco12 = (l = 200) => `<rect x="${-l}" y="-30" width="${l * 2}" height="38" rx="12" fill="#a56d3f"/><path d="M${-l + 30} 4 V70 M${l - 30} 4 V70" stroke="#7d5230" stroke-width="24"/>`;
const anjos12 = (t, y = 780, cara = "feliz", o = {}) => (o.x ?? [170, 910, -200, 1280]).map((x, i) => P("anjo", x, y + (i > 1 ? 50 : 0) + S(t * 1.6 + i) * 10, i > 1 ? 1.5 : 1.55, t, { voa: 1, pose: "ora", cara, dir: x > 540 ? -1 : 1, olhar: 0.5, k: i * 2 + 1, ...(o.p ?? {}) })).join("");
const povo12 = (t, l, y = 1260, s = 2) => gente11(t, ...l.map(([n, x, p = "peito", c = "feliz", o = {}]) => [n, x, y, (TIPOS[n]?.crianca || n === "rapaz") ? s * 1.02 : s, p, c, o]));

const planos = [];
