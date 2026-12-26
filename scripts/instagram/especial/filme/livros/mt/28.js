// partes: 28-respiros 28-sepulcro ../ss/pascoa-terremoto 28-caminho 28-guardas 28-monte ../ss/pascoa-vitoria
const R = PARTES["28-respiros"];
// a frase continua a do versículo 19, sem aspas novas
const FIM = PARTES["pascoa-vitoria"].findIndex((p) => p.t.startsWith("“E estai certos"));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 28.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capa("MATEUS", 28, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("28-sepulcro", 1, 1, { musica: "sereno", tr: "luz" }),
  ...trecho("pascoa-terremoto", 2, 4, { musica: "tenso" }),
  respiro(2.8, R[1].d, { k: 1, musica: "sereno", som: [[0.2, "passaros"]] }),
  ...trecho("28-sepulcro", 5, 7),
  ...trecho("28-caminho", 8, 10, { musica: "caminho" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.1, "passos"], [0.8, "risada"]] }),
  ...trecho("28-guardas", 11, 15),
  respiro(2.8, R[3].d, { k: 3, musica: "sereno", som: [[0.2, "vento"]] }),
  ...trecho("28-monte", 16, 16),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "agua"], [1.2, "passaros"]] }),
  ...trecho("28-monte", 17, 20),
  ...trecho("pascoa-vitoria", 20, 20, { ajustes: { [FIM]: { t: "E estai certos de que eu estou convosco" } } }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Fim do Evangelho de Mateus"),
];
