// partes: 8-perdao 8-luz 8-alto 8-livres 8-eusou 8-respiros
const R = PARTES["8-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 8.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 8, R[0].d) },
  ...trecho("8-perdao", 1, 11, { tr: "luz", musica: "noite" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.9, "passaros"]] }),
  respiro(2.6, R[2].d, { k: 2, musica: "caminho", som: [[0.4, "passos"], [1, "risada"]] }),
  ...trecho("8-luz", 12, 20),
  respiro(2.8, R[3].d, { k: 3, musica: "caminho", som: [[0.2, "passos"], [1.3, "passaros"]] }),
  ...trecho("8-alto", 21, 30, { ajustes: { 0: { musica: undefined } } }),
  ...trecho("8-livres", 31, 47),
  respiro(2.8, R[4].d, { k: 4, musica: "caminho", som: [[0.3, "passaros"]] }),
  ...trecho("8-eusou", 48, 59),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 9"),
];
