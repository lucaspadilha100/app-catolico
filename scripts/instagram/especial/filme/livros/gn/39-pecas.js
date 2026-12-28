// inclui: elenco-jose.js
// Gênesis 39: José na casa de Putifar e na prisão; "o Senhor estava com ele"
const V39 = planosG(39);
const f39 = (v, t, d, o = {}) => V39(v, "", t, d, o);
const kG = pessoaJG;
// a luz do Senhor sobre José: desce do alto, sem forma, e volta em todo o capítulo
const luzSobreG = (x, y, u = 1, t = 0) => feixe(x - 40, 60, x, y + 20, 90, 230, 0.75 * u) + clarao(x, y - 260, 460 * (1 + 0.03 * S(t * 2)), 0.7 * u) + vezes(9, (i) => { const v = (t * 0.22 + i / 9) % 1; return `<circle cx="${n1(x + S(i * 2.3 + t) * 130)}" cy="${n1(lerp(260, y, v))}" r="${n1(4 + sem(i) * 5)}" fill="#fff3c4" opacity="${n1(u * S(v * PI) * 9) / 10}"/>`; });
// o fundo escurece quando o mal ronda; nada além disso
const pesoG = (o = 0.4) => multiplica("#8f86a8", o);
const cenaKG = (fundo, z, gente, o = {}) => cenaJG((c, t, d, h) => fundo(c, t, { h: h ?? 0.45, ...(typeof o.f === "function" ? o.f(t, d) : o.f ?? {}) }), z, gente, { tom: 0.35, ...o });
// a casa de Putifar vista de fora
const casaPutifarG = (t, x, y, s, o = {}) => g(x, y, s, `<path d="M-420 10 L-396 -330 H396 L420 10Z" fill="#f0dab0"/><path d="M150 10 V-330 H396 L420 10Z" fill="#000" opacity=".07"/><rect x="-424" y="-366" width="848" height="42" rx="6" fill="#d9b272"/><path d="M-396 -300 H396" stroke="#2f8f8a" stroke-width="16"/><path d="M-396 -278 H396" stroke="#d9713f" stroke-width="8"/>${[-300, -170, 170, 300].map((q) => `<rect x="${q - 26}" y="-230" width="52" height="66" rx="5" fill="${o.luz ? "#ffd27a" : "#5a3f30"}"/>`).join("")}<path d="M-84 10 V-200 H84 V10Z" fill="#6b4530"/><path d="M-104 -200 H104" stroke="#2f8f8a" stroke-width="20"/><path d="M-104 -218 H104" stroke="#e9b93f" stroke-width="10"/>${o.aberta ? `<path d="M-66 10 V-184 H66 V10Z" fill="#ffe6ab"/>` : `<path d="M0 10 V-196" stroke="#4a2f20" stroke-width="6"/>`}` + colunaG(-130, 10, 300, { l: 20 }) + colunaG(130, 10, 300, { l: 20 }));
// a prisão do rei vista de fora: pedra, janelas gradeadas, uma porta; u: 0 aberta, 1 fechada
const carcereG = (t, x, y, s, o = {}) => g(x, y, s, `<path d="M-460 10 L-430 -470 H430 L460 10Z" fill="#a3937f"/><path d="M160 10 V-470 H430 L460 10Z" fill="#000" opacity=".1"/>${vezes(35, (i) => `<rect x="${-420 + (i % 7) * 122 + (Math.floor(i / 7) % 2) * 30 - 10}" y="${-450 + Math.floor(i / 7) * 92}" width="108" height="78" rx="9" fill="${(i * 5) % 7 > 3 ? "#ad9d89" : "#988874"}"/>`)}<rect x="-456" y="-504" width="912" height="42" rx="6" fill="#857562"/>${[-270, 270].map((q) => `<rect x="${q - 50}" y="-340" width="100" height="100" rx="8" fill="${o.luz ? "#ffcf7a" : "#3a3038"}"/>${vezes(3, (i) => `<rect x="${q - 30 + i * 26}" y="-340" width="9" height="100" fill="#241e26"/>`)}`).join("")}<path d="M-96 10 V-230 Q0 -300 96 -230 V10Z" fill="${o.dentro ?? "#2b2530"}"/><g transform="translate(96 0) scale(${n1(-(o.u ?? 1) * 100) / 100 || -0.02} 1)"><path d="M0 10 V-230 Q96 -300 192 -230 V10Z" fill="#6b4a32"/><path d="M0 -170 H192 M0 -60 H192" stroke="#3a343f" stroke-width="16"/>${vezes(3, (i) => `<path d="M${48 + i * 48} -262 V10" stroke="#54371f" stroke-width="5"/>`)}</g>`);
// o trigal
const trigalG = (t, y, s = 1, n = 16, x0 = -520, p = 140, k = 0) => vezes(n, (i) => g(x0 + i * p, y + sem(i + k) * 22, s, vezes(5, (j) => { const a = S(t * 1.7 + (i + k) * 0.7 + j * 0.4) * 7 + (j - 2) * 5; return `<g transform="translate(${(j - 2) * 24} 0) rotate(${n1(a)})"><path d="M0 0 V-120" stroke="#c99a3a" stroke-width="6"/><path d="M0 -112 q-15 -12 -9 -32 q15 8 9 32 q15 -12 9 -32 q-15 8 -9 32 M0 -134 q-15 -12 -9 -32 q15 8 9 32 q15 -12 9 -32 q-15 8 -9 32 M0 -156 q-8 -16 0 -32 q8 16 0 32Z" fill="#f0c24e"/></g>`; })));
const campoG39 = (c, t, o = {}) => egitoG(c, t, { barcos: 0, ...o, frente: trigalG(t, 1200, 1.1, 17, -540, 140, 3) + (o.frente ?? "") });
// a capa esticada: do ombro de José até a mão que segura, na beira da cena
const capaEsticadaG = (t, x0, y0, x1, y1, o = {}) => { const w = S(t * 10) * 6; return `<path d="M${x0} ${y0 - 74} Q${n1((x0 + x1) / 2)} ${n1(y0 - 40 + w)} ${x1} ${y1 - 26} L${x1} ${y1 + 26} Q${n1((x0 + x1) / 2 + 40)} ${n1(y1 + 150 + w)} ${x0 + 10} ${y0 + 190}Z" fill="#cf7a35"/><path d="M${x0} ${y0} Q${n1((x0 + x1) / 2)} ${n1(y0 + 30 + w)} ${x1} ${y1} M${x0} ${y0 + 90} Q${n1((x0 + x1) / 2)} ${n1(y0 + 90 + w)} ${x1} ${y1 + 14}" stroke="#000" stroke-opacity=".14" stroke-width="10" fill="none"/>` + (o.mao === 0 ? "" : `<path d="M${x1 - 900} ${y1 + 80} L${x1 - 26} ${y1 + 4}" stroke="#7f4f7a" stroke-width="84" stroke-linecap="round"/><path d="M${x1 - 60} ${y1 + 8} L${x1 - 24} ${y1 + 4}" stroke="#e9b93f" stroke-width="88"/><circle cx="${x1 + 14}" cy="${y1}" r="42" fill="${PELE[1]}"/><path d="M${x1 + 30} ${y1 - 24} v48" stroke="#000" stroke-opacity=".12" stroke-width="6"/>`); };
const leque39 = (t) => `<g transform="translate(0 0) rotate(${n1(24 + S(t * 3) * 9)})"><path d="M0 40 V-90" stroke="#8a5a34" stroke-width="10"/>${vezes(7, (i) => `<path d="M0 -90 Q-22 -150 0 -196 Q22 -150 0 -90Z" fill="${i % 2 ? "#f6e6bf" : "#2f8f8a"}" transform="rotate(${(i - 3) * 20} 0 -90)"/>`)}</g>`;
const luzClaraG = (c, x, y, r) => cam(c, clarao(x, y, r, 0.9));
const pombaG39 = (x, y, t, k = 0) => g(x, y, 1.1, passaroG(t, k, "#e9dcc6"));
// lembrança: a borda da cena se desfaz em luz
const lembraG39 = (t) => op(0.75, veuDeSonhoG(t, 0.8));
Object.assign(POSES, {
  seguraG: (t) => ({ d: [44, -112 + S(t * 3) * 2], e: [-40, -108 + S(t * 3) * 2], frente: 1 }),
  chamaG: (t) => ({ d: [104 + S(t * 6) * 10, -196 + S(t * 6) * 10], e: [-104 - S(t * 6) * 10, -196 + S(t * 6 + 1) * 10] }),
});
const planos = [];
