// inclui: 4-pecas.js
// peças do capítulo 5: Ananias e Safira, os Doze juntos, a sombra de Pedro, o anjo do cárcere
const A5 = deAtos(5);
Object.assign(ELENCO, {
  ananias: ["homem", { tunica: "#efe0c2", manto: "#6f7f4f", faixa: "#4a5532", turbante: "#cfa86a", pele: 0, cabelo: "#3a2413", barba: 1 }, 3.6],
  safira: ["mulher", { tunica: "#f5e6c8", manto: "#8a4a5f", veu: "#d9a04a", faixa: "#5f2f40", pele: 0, cabelo: "#3a2413" }, 5.4],
  mo1: ["homem2", { tunica: "#a8c4a0", manto: "#5a7a6a", faixa: "#3f564a", pele: 1, cabelo: "#2e1d10", barba: 0 }, 1.6],
  mo2: ["homem", { tunica: "#e0c49a", manto: "#7a5a8a", faixa: "#54396a", pele: 3, cabelo: "#17100a", barba: 0 }, 4.7],
  teudas: ["homem", { tunica: "#c9a062", manto: "#5a3a4a", faixa: OURO, turbante: "#b5863a", pele: 2, cabelo: "#17100a", barba: 1 }, 2.4],
  judasG: ["homem2", { tunica: "#9aa86a", manto: "#6a4a2a", faixa: "#3f2c18", pele: 1, cabelo: "#54361d", barba: 1 }, 6.9],
});
const casaDosIrmaos5 = (c, t, esc = 0) => cenaculo(c, t, { escuro: 0 }) + cam(c, clarao(540, 700, 900, 0.4 * (1 - esc))) + (esc ? multiplica("#5f5a8f", 0.85 * esc) : "");
// a lamparina que se apaga quando a luz some da cena
const luzQueBaixa5 = (x, y, s, t, u) => clarao(x + 36 * s, y - 20, 300 * (1 - u), 0.8) + g(x, y, s, lamparina(t, Math.max(0, 1 - u)));
const mantoNoChao5 = (x, y, s, a, b) => g(x, y, s, `<ellipse cy="30" rx="220" ry="24" fill="#000" opacity=".16"/><path d="M-200 30 Q-210 -10 -130 -26 Q-90 -76 -10 -56 Q60 -84 110 -34 Q190 -30 204 30Z" fill="${a}"/><path d="M-130 -26 Q-60 -20 -30 28 M-10 -56 Q20 -10 70 28 M110 -34 Q110 0 140 28" stroke="#000" stroke-opacity=".18" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-200 30 Q-120 6 -40 16 Q60 30 204 30Z" fill="${b}"/>`);
const jarra5 = (s = 1, cheia = 1) => g(0, 0, s, `${cheia ? `<ellipse cx="-16" cy="-104" rx="18" ry="11" fill="${OURO}" stroke="#b5822a" stroke-width="4"/><ellipse cx="14" cy="-108" rx="18" ry="11" fill="#ffe08a" stroke="#b5822a" stroke-width="4"/>` : ""}<path d="M-40 -100 H40 V-78 Q92 -44 76 14 Q60 44 0 44 Q-60 44 -76 14 Q-92 -44 -40 -78Z" fill="#b5653f"/><path d="M-78 -16 Q0 6 78 -16" stroke="#7a4022" stroke-width="9" fill="none"/>`);
// os Doze: nove atrás, três na frente
const ATRAS5 = [["tome", -330], ["bartolomeu", -112], ["andre", 104], ["mateus", 322], ["filipeApostolo", 540], ["tiagoAlfeu", 758], ["simaoZelote", 976], ["judasTadeu", 1192], ["matias", 1410]];
const doze5 = (t, f = () => ({}), o = {}) => { const y = o.y ?? 1235, s = o.s ?? 1.85, z = o.z ?? 1; return ATRAS5.map(([q, x], i) => at(q, 540 + (x - 540) * z, y - (o.sobe ?? 120) - (i % 2) * 14, s * 0.92, t, { dir: x < 540 ? 1 : -1, olhar: 0.4, cara: "feliz", pose: ["maos", "peito", "maos"][i % 3], ...f(i + 3, q, x) })).join("") + [["tiago", 270, 1], ["joao", 810, 1], ["pedro", 540, 1.08]].map(([q, x, k], i) => at(q, 540 + (x - 540) * z, y, s * k, t, { dir: x < 540 ? 1 : -1, olhar: q === "pedro" ? 0 : 0.4, cara: "feliz", pose: "maos", ...f(i, q, x) })).join(""); };
const anjo5 = (x, y, s, t, o = {}) => clarao(x, y - 150 * s, 360 * s, 0.95) + raios(x, y - 170 * s, 430 * s, t, 24, 0.4) + P("anjo", x, y, s, t, { k: 2.1, cara: "feliz", ...o });
// a sombra que cai para a frente, sobre as esteiras
const sombra5 = (x, y, s, u = 1) => `<g transform="matrix(${n1(s)},0,${n1(-1.25 * s)},${n1(-0.5 * s)},${n1(x)},${n1(y)})" opacity="${(0.34 * u).toFixed(2)}"><path d="M-78 0 Q-92 -110 -56 -158 A62 60 0 1 1 56 -158 Q92 -110 78 0Z" fill="#33244a"/></g>`;
const doente5 = (tipo, x, y, s, t, u, o = {}) => (u < 0.5 ? leito4(tipo, x, y, s, t, { cara: "triste", ...o }) : "");
const mureta5 = (c, y = 1080) => cam(c, `<rect x="-900" y="${y}" width="2900" height="90" fill="#cbb486"/><rect x="-900" y="${y - 20}" width="2900" height="26" fill="#efe0b8"/>`);
const planos = [];
