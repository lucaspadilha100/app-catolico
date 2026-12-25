// partes: 13-templo 13-dores 13-prova 13-gloria 13-porteiro 13-respiros
const R = PARTES["13-respiros"];
const MUSICA = { 0: "sereno", 19: "tenso", 38: "gloria", 47: "noite", 55: "tenso", 63: "sereno", 74: "caminho", 85: "noite", 90: "gloria", 97: "sereno", 114: "noite", 129: "gloria" };
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 13.", limpo: 1, pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 13, R[0].d) },
  ...trecho("13-templo", 1, 4, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"], [1.2, "passaros"]] }),
  ...trecho("13-dores", 5, 13, { tr: "funde" }),
  respiro(3, R[2].d, { k: 2, som: [[0.4, "coro"]] }),
  ...trecho("13-prova", 14, 23, { tr: "funde" }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("13-gloria", 24, 32, { tr: "funde" }),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "passos"], [1.2, "passos"]] }),
  ...trecho("13-porteiro", 33, 37, { tr: "funde" }),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "porta"], [1, "risada"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 14"),
].map((p, i) => ({ ...p, musica: MUSICA[i] }));
