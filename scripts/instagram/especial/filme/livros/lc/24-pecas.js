// inclui: ../jo/20-pecas.js
// peças do capítulo 24 de Lucas. d pode ser um desenho ou [parte, frase, quantos planos depois] já aprovado
const L24 = (f, v, t, d, o = {}) => ({ f: `l${f}`, ref: `Lc 24,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const DE24 = (n) => (frase, mais = 0) => [n, frase, mais];
const MAN = DE24("pascoa-manha"), COR = DE24("pascoa-corrida"), EMA = DE24("pascoa-emaus"), CEN = DE24("pascoa-cenaculo"), VIV = DE24("16-vivo"), CEN20 = DE24("20-cenaculo");
// Jesus como nos dias da Galileia, de manto vermelho
const mestre = (x, y, s, t, o = {}) => J(x, y, s, t, { cara: "feliz", ...o });
const moises24 = (x, y, s, t, o = {}) => P("moises", x, y, s, t, { k: 3, cara: "sereno", ...o, roupa: { tunica: "#e3cfa0", manto: "#4f7f74" } });
const tabuas24 = (s = 1) => g(0, 0, s, `<path d="M-84 60 V-50 Q-84 -92 -44 -92 Q-4 -92 -4 -50 V60Z M4 60 V-50 Q4 -92 44 -92 Q84 -92 84 -50 V60Z" fill="#d9d4cc" stroke="#a39c92" stroke-width="7"/>${[-1, 1].map((l) => vezes(5, (i) => `<path d="M${l * 44 - 24} ${-52 + i * 22} h48" stroke="#8f887e" stroke-width="7" stroke-linecap="round"/>`)).join("")}`);
const favo = (s = 1) => g(0, 0, s, `<ellipse cy="26" rx="150" ry="30" fill="#e9dcc0"/><ellipse cy="20" rx="132" ry="22" fill="#cdb98f"/><path d="M-104 14 Q-120 -56 -40 -70 Q50 -92 96 -44 Q122 4 84 22 Q0 40 -104 14Z" fill="#e8a63a"/>${[[-62, -28], [-22, -44], [20, -46], [58, -28], [-42, -4], [-2, -16], [38, -8], [74, -2], [-80, 0]].map(([x, y]) => g(x, y, 0.92, `<path d="M0 -20 L18 -10 V10 L0 20 L-18 10 V-10Z" fill="#ffcf5e" stroke="#c07c1e" stroke-width="5"/>`)).join("")}<path d="M-96 12 q4 30 -8 38 M60 24 q10 22 0 34" stroke="#f0b440" stroke-width="13" fill="none" stroke-linecap="round"/>`);
const peixeAssado = (s = 1) => g(0, 0, s, `<ellipse cy="26" rx="170" ry="32" fill="#e9dcc0"/><ellipse cy="20" rx="150" ry="23" fill="#cdb98f"/>` + g(6, -8, 1.75, peixe(1, "#c98f52") + `<path d="M-22 -16 l-8 28 M-2 -20 l-8 36 M16 -14 l-6 24" stroke="#8a5528" stroke-width="5" stroke-linecap="round"/>`) + `<path d="M-128 8 q-20 -20 -4 -36 q22 8 4 36Z M118 8 q24 -14 14 -34 q-24 4 -14 34Z" fill="#6f9f4f"/>`);
const fumacinha = (t, x, y, s = 1) => vezes(3, (i) => { const v = (t * 0.5 + i / 3) % 1; return `<path d="M${n1(x + (i - 1) * 44 * s)} ${n1(y - v * 120 * s)} q${n1(16 * S(t * 2 + i))} -22 0 -44 t0 -44" stroke="#fff" stroke-width="${n1(9 * s)}" fill="none" stroke-linecap="round" opacity="${(0.55 * S(v * PI)).toFixed(2)}"/>`; });
// um quadro de lembrança, com a borda clareando
const lembra24 = (c, f = 0.75) => moldura(c, f, "lem24");
// a colina de Betânia, com Jerusalém ao longe
const betania24 = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, clarao(540, 420, 900, 0.8), 0.15) + cam(c, nuvens15(t, "#fff", 0.95, 300), 0.2) + cam(c, monte(1000, 60, 1.3, "#d9c48f") + g(1180, 985, 0.5, cidade15("#f0d9a6", "#dcbf8a")), 0.4) + cam(c, `<path d="M-1200 1190 Q540 1080 2300 1190 V2400 H-1200Z" fill="#8fbf66"/>` + g(-330, 1165, 1.7, oliveira15(t, 1, ["#7f9460", "#93a86f", "#a9bb84"])) + g(1420, 1165, 1.8, oliveira15(t, 3, ["#7f9460", "#93a86f", "#a9bb84"])) + florido(t, 1370, 12, 1.4));
// o pátio do templo na manhã clara
const templo24 = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, clarao(540, 480, 900, 0.85) + nuvens15(t, "#fff", 0.95, 260), 0.15) + cam(c, `<rect x="-1200" y="640" width="3500" height="460" fill="#ecd6a8"/><path d="M-1200 616 H2300 V656 H-1200Z" fill="#fbeccb"/>${vezes(13, (i) => `<path d="M${-1130 + i * 250} 1090 V800 Q${-1055 + i * 250} 712 ${-980 + i * 250} 800 V1090Z" fill="#cfae78"/>`)}`, 0.5) + cam(c, `<rect x="230" y="400" width="620" height="720" fill="#fff4dc"/><path d="M200 372 H880 V420 H200Z" fill="${OURO}"/><rect x="230" y="420" width="620" height="22" fill="#000" opacity=".06"/>${[280, 400, 640, 760].map((x) => `<rect x="${x}" y="470" width="42" height="630" fill="#f0dcb4"/><rect x="${x - 10}" y="456" width="62" height="24" fill="${OURO}"/>`).join("")}<path d="M456 1110 V640 Q540 530 624 640 V1110Z" fill="#b98a3e"/><path d="M540 590 V1110" stroke="#8a6228" stroke-width="8"/>`, 0.72) + cam(c, `<path d="M-1200 1100 H2300 V2400 H-1200Z" fill="#e6cf9f"/><path d="M-1200 1100 H2300 V1126 H-1200Z" fill="#f6e6c0"/>${vezes(12, (i) => `<path d="M${-1100 + i * 290} 1126 L${-1700 + i * 400} 2400" stroke="#cdb07a" stroke-width="7" opacity=".6"/>`)}<path d="M-1200 1290 H2300 M-1200 1560 H2300" stroke="#cdb07a" stroke-width="7" opacity=".6"/>`);
const OS_ONZE = ["andre", "tiago", "joao", "pedro", "filipe", "natanael", "mateus", "tome", "menor", "tadeu", "simao"];
POSES.toca24 = (t) => ({ d: [110, -152 + S(t * 2) * 2], e: [-16, -100], frente: 1 });
POSES.come24 = (t) => ({ d: [14, -168 + S(t * 7) * 5], e: [-40, -104], frente: 1 });
POSES.dedos24 = (t) => ({ d: [66, -176 + S(t * 3) * 2], e: [22, -128 + S(t * 6) * 6], frente: 1 });
POSES.acolhe1b = (t) => ({ d: [70, -112 + S(t * 2) * 3], e: [-70, -112 + S(t * 2 + 1) * 3], frente: 1 });
// as chagas em luz quando as mãos estão erguidas na bênção
const chagasNoAlto = (x, y, s, t) => [-96, 96].map((q) => clarao(x + q * s, y - 262 * s, 32 * s * (1 + 0.12 * S(t * 3)), 1)).join("");
const papiro24 = (x, y, s, t, u = 1) => clarao(x, y, 420 * s, 0.8) + g(x, y, s, rolo(t, 1.25, u, 6));
const sombra24 = (o) => multiplica("#6a5a8a", o);
const planos = [];
