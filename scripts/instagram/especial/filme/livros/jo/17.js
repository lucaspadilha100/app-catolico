// partes: 17-gloria 17-nome 17-guarda 17-envio 17-um 17-respiros ../ss/quinta-amor
const R = PARTES["17-respiros"];
// a parte da oração que já estava desenhada na Quinta-feira Santa
const daQuinta = (v, trocas, o = {}) => PARTES["quinta-amor"].filter((p) => p.ref === `Jo 17,${v}`).map((p, i, l) => ({ ...comLados(p), f: `quinta:${p.f}`, t: trocas[i] ?? p.t, tr: i === 0 ? o.tr ?? "luz" : p.tr, musica: i === 0 ? o.musica : undefined, pausa: i === l.length - 1 ? 0.6 : p.pausa }));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 17.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 17, R[0].d) },
  ...trecho("17-gloria", 1, 1, { tr: "luz", musica: "sereno" }),
  ...daQuinta(1, { 0: "Jesus levantou os olhos para o céu e disse:", 2: "Glorifica o teu Filho, para que o teu Filho te glorifique," }),
  ...trecho("17-gloria", 2, 5, { tr: "luz" }),
  ...trecho("17-nome", 6, 10, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.6, "passaros"]] }),
  ...trecho("17-guarda", 11, 16, { tr: "luz" }),
  ...trecho("17-envio", 17, 19, { tr: "luz" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...daQuinta(20, { 0: "Eu não rogo só por eles," }, { musica: "sereno" }),
  ...daQuinta(21, { 1: "Como tu, Pai, estás em mim, e eu em ti," }, { tr: "funde" }),
  ...trecho("17-um", 21, 26, { tr: "luz", musica: "gloria" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 18"),
];
