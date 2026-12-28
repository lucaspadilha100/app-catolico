const PEDIR = {
  serie: { fala: "Todo dia tem um capítulo novo. Siga a Minha Igrejinha para não perder o próximo.", alto: "Um capítulo novo todo dia", botao: "Seguir", feito: "Seguindo", toque: 3.3 },
  canal: { fala: "Todo dia tem um capítulo novo. Inscreva-se no canal para não perder o próximo.", alto: "Um capítulo novo todo dia", botao: "Inscrever-se", feito: "Inscrito", toque: 3.3 },
  "canal-dia": { fala: "Inscreva-se no canal e reze com a gente todos os dias.", alto: "Reze com a gente todos os dias", botao: "Inscrever-se", feito: "Inscrito", toque: 1.35 },
  dia: { fala: "Siga a Minha Igrejinha e reze com a gente todos os dias.", alto: "Reze com a gente todos os dias", botao: "Seguir", feito: "Seguindo", toque: 1.35 },
}[PEDIDO];
const maoQueToca = `<path d="M-20 -6 Q-24 -30 0 -30 Q24 -30 22 -6 L26 78 Q58 66 66 88 Q92 80 96 106 Q120 104 120 132 L116 214 Q110 268 62 280 L-2 280 Q-44 270 -64 226 L-104 150 Q-112 120 -84 118 Q-66 118 -52 140 L-24 172Z" fill="#f0c6a0" stroke="#341E0D" stroke-width="9" stroke-linejoin="round"/><path d="M26 78 V128 M66 90 V134 M96 108 V142" stroke="#341E0D" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-12 -14 Q0 -24 12 -14 L12 4 Q0 10 -12 4Z" fill="#fbe3cd"/>`;
const sininho = `<path d="M-46 34 Q-34 20 -34 -14 Q-34 -54 0 -56 Q34 -54 34 -14 Q34 20 46 34Z" fill="#FBF0DD"/><path d="M-13 42 Q0 58 13 42Z" fill="#FBF0DD"/><circle cy="-60" r="8" fill="#FBF0DD"/>`;
const ultimoPlano = planos[planos.length - 1];
if (ultimoPlano.sobra) ultimoPlano.pausa = Math.max(ultimoPlano.pausa ?? 0, 1.7);
planos.push({
  f: "pedido", t: PEDIR.fala, limpo: 1, claro: 0.001, tr: "funde", sobra: 1.3, som: [[PEDIR.toque, "toque"]],
  d: (t) => {
    const k = PEDIR.toque, feito = t >= k, aperta = Math.max(0, 1 - Math.abs(t - k) / 0.16), u = cl((t - k) / 0.7), canal = PEDIDO.startsWith("canal");
    const largo = canal ? 580 : 530, entra = pop(t, 0.35, 0.5), vai = ease((t - k + 1.1) / 0.85), volta = ease((t - k - 0.45) / 0.6);
    const mx = lerp(1010, 640, vai) + 420 * volta, my = lerp(1350, 925, vai) + 420 * volta;
    const raios = vezes(9, (i) => { const a = -0.22 + (i / 8) * (PI + 0.44), r1 = 150 + 190 * sai(u), r2 = r1 + 46 * (1 - u); return `<path d="M${n1(540 + C(a) * r1 * 1.5)} ${n1(892 + S(a) * r1 * 0.75)} L${n1(540 + C(a) * r2 * 1.5)} ${n1(892 + S(a) * r2 * 0.75)}" stroke="#D9A441" stroke-width="11" stroke-linecap="round"/>`; });
    const dentro = feito
      ? canal
        ? g(-150, 4, 0.82 * pop(t, k, 0.4), sininho, 16 * S((t - k) * 15) * Math.exp(-(t - k) * 1.7)) + `<text x="42" y="22" text-anchor="middle" font-family="Inter" font-weight="700" font-size="62" fill="#FBF0DD">${PEDIR.feito}</text>`
        : `<path d="M-196 2 l22 24 l42 -50" stroke="#FBF0DD" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="120" stroke-dashoffset="${n1(120 * (1 - ease((t - k) / 0.4)))}"/><text x="38" y="22" text-anchor="middle" font-family="Inter" font-weight="700" font-size="62" fill="#FBF0DD">${PEDIR.feito}</text>`
      : `<text y="23" text-anchor="middle" font-family="Inter" font-weight="700" font-size="66" fill="#341E0D">${PEDIR.botao}</text>`;
    const desce = window.FORMATO === "deitado" ? 0 : 170 * ease((t - 0.15) / 0.7);
    return `<rect width="1080" height="1920" fill="#FBF0DD"/><g transform="translate(0 ${n1(desce)})">`
      + clarao(540, 470, 330 + 14 * S(t * 2), 0.42)
      + g(540, 470 + 5 * S(t * 2.1), 1 + 0.06 * salto(t, k + 0.05, -1, 0.5), `<image href="SIMBOLO" x="-125" y="-125" width="250" height="250"/>`)
      + `<text x="540" y="672" text-anchor="middle" font-family="Literata" font-weight="600" font-size="84" fill="#341E0D">Minha Igrejinha</text>`
      + op(ease((t - 0.2) / 0.5), `<text x="540" y="748" text-anchor="middle" font-family="Inter" font-weight="600" font-size="46" fill="#8a6120">${PEDIR.alto}</text>`)
      + (feito && u < 1 ? op(1 - u, raios) : "")
      + g(540, 892, entra * (1 - 0.09 * aperta) * (feito ? 1 : 1 + 0.018 * S(t * 6)), `<rect x="${-largo / 2}" y="-68" width="${largo}" height="136" rx="68" fill="${feito ? "#5A3A1C" : "#E9B84E"}" stroke="#341E0D" stroke-width="8"/>${dentro}`)
      + op(ease((t - k + 1.1) / 0.3) * (1 - ease((t - k - 0.7) / 0.35)), g(mx, my, 0.92 * (1 - 0.1 * aperta), maoQueToca, -14)) + "</g>";
  },
});
