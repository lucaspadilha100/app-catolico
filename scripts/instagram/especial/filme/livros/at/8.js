// partes: 8-respiros 8-dispersos 8-simao 8-apostolos 8-etiope
const R8 = PARTES["8-respiros"];
// uma trilha por parte do capítulo
const TRILHA8 = { "1a1": "tenso", "4a1": "caminho", "9b1": "tenso", "12a1": "sereno", "17a1": "gloria", "18a1": "tenso", "22a1": "sereno", "25a1": "caminho", "32a1": "sereno", "36a1": "caminho", "38a3": "gloria" };
PARTES["8-tudo"] = ["8-dispersos", "8-simao", "8-apostolos", "8-etiope"].flatMap((p) => PARTES[p]).map((p) => ({ ...p, musica: TRILHA8[p.n] }));
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 8.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "agua"]], d: capaDeAtos(8, (t, d, x) => R8[0].d(t, d, x)) },
  ...trecho("8-tudo", 1, 3, { tr: "luz" }),
  respiro(2.8, R8[1].d, { k: 1, som: [[0.2, "passos"], [1.2, "risada"]] }),
  ...trecho("8-tudo", 4, 13),
  respiro(2.8, R8[2].d, { k: 2, som: [[0.5, "risada"]] }),
  ...trecho("8-tudo", 14, 25),
  respiro(2.8, R8[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("8-tudo", 26, 31),
  respiro(2.8, R8[4].d, { k: 4, som: [[0.4, "passaros"], [1.4, "risada"]] }),
  ...trecho("8-tudo", 32, 39),
  respiro(2.8, R8[5].d, { k: 5, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("8-tudo", 40, 40),
  fimDoCapitulo((t, d) => R8[6].d(t, d), "Continua no capítulo 9"),
];
