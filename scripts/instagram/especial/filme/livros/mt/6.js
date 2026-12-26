// partes: 6-respiros 6-segredo 6-pai-nosso 6-tesouro 6-aves-lirios ../../roteiros/mt-6-1-6-16-18 ../../roteiros/mt-6-7-15
const R = PARTES["6-respiros"], S6 = PARTES["6-segredo"];
const ESMOLA = "mt-6-1-6-16-18", PERDAO = "mt-6-7-15";
// a fala abre no 6,1 e só fecha no 6,34: tira as aspas que cada roteiro abria e fechava
const ajuste = (n, troca, extra = {}) => Object.fromEntries(PARTES[n].map((p, i) => [i, { ...(p.ref ? { t: n === ESMOLA && i === 1 ? p.t : p.t.replace(/[“”]/g, "") } : {}), ...(troca[i] === undefined ? {} : { d: S6[troca[i]].d }), ...(extra[i] ?? {}) }]));
const A = ajuste(ESMOLA, { 2: 0, 3: 1, 4: 2, 6: 29, 7: 3, 8: 4, 9: 5, 10: 6, 12: 7, 14: 8, 15: 9, 20: 10, 21: 11, 22: 12, 23: 13, 25: 14, 27: 15, 32: 16, 33: 17, 34: 18, 35: 19, 37: 20, 38: 21, 41: 22 }, {
  1: { musica: "sereno" }, 7: { musica: "caminho", som: [[0.3, "coro"]] }, 8: { som: [[0.3, "batida"]] }, 9: { som: [[0.2, "passos"], [0.8, "passos"]] }, 10: { som: [[0.3, "risada"]] }, 12: { som: [[0.3, "vento"]] }, 13: { musica: "noite" }, 14: { som: [[0.3, "vento"]] }, 15: { som: [[0.3, "coro"]] },
  20: { som: [[0.4, "sombra"]] }, 21: { som: [[0.3, "vento"]] }, 22: { som: [[0.2, "passos"]] }, 23: { som: [[0.3, "vento"]] }, 25: { som: [[0.3, "vento"]] }, 26: { som: [[0.3, "vento"]] }, 27: { som: [[1.2, "porta"]] },
  31: { musica: "caminho" }, 32: { som: [[0.3, "vento"]] }, 33: { som: [[0.3, "sombra"]] }, 34: { som: [[0.3, "sombra"]] }, 35: { som: [[0.3, "passos"]] }, 37: { som: [[0.3, "vento"]] }, 38: { som: [[0.3, "passaros"]] }, 41: { som: [[0.3, "risada"]] },
});
const B = ajuste(PERDAO, { 1: 23, 3: 24, 6: 25, 22: 26, 26: 27, 27: 28 }, {
  1: { som: [[0.3, "vento"]] }, 3: { som: [[0.3, "vento"]] }, 6: { som: [[0.4, "passaros"]] }, 22: { som: [[0.3, "batida"]] }, 26: { som: [[0.3, "vento"]] }, 27: { som: [[0.5, "porta"], [0.9, "coro"]] },
});
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 6.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "coro"]], d: capa("MATEUS", 6, R[0].d) },
  ...trecho(ESMOLA, 1, 4, { ajustes: A }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho(ESMOLA, 5, 6, { ajustes: A }),
  ...trecho(PERDAO, 7, 8, { ajustes: B }),
  respiro(2.8, R[3].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho("6-pai-nosso", 9, 13),
  ...trecho(PERDAO, 14, 15, { ajustes: B }),
  respiro(2.8, R[2].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho(ESMOLA, 16, 18, { ajustes: A }),
  ...trecho("6-tesouro", 19, 24),
  respiro(2.8, R[4].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("6-aves-lirios", 25, 34),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 7"),
];
