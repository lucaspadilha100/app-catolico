// inclui: 23-monte-pecas.js
// o centro do capítulo: o bom ladrão. Todas as cenas são as já aprovadas da Sexta-feira Santa
const planos = [
  L23(60, 39, "Um dos ladrões que estavam pendurados na cruz", CRU("Um dos ladrões que estavam pendurados na cruz"), { tr: "funde", som: [[0.3, "vento"]] }),
  L23(60, 39, "blasfemava contra ele, dizendo:", CRU("blasfemava contra ele, dizendo:")),
  L23(60, 39, "“Se tu és o Cristo,", CRU("“Se tu és o Cristo,")),
  L23(60, 39, "salva-te a ti mesmo e a nós!”", CRU("salva-te a ti mesmo e a nós!”"), { pausa: 0.7 }),
  L23(61, 40, "Mas o outro o repreendia, dizendo:", CRU("Mas o outro o repreendia, dizendo:"), { tr: "funde", musica: "sereno" }),
  L23(61, 40, "“Nem tu temes a Deus, estando no mesmo suplício?", CRU("“Nem tu temes a Deus, estando no mesmo suplício?"), { pausa: 0.5 }),
  L23(62, 41, "Para nós, é com justiça,", CRU("Para nós, é com justiça,"), { tr: "funde" }),
  L23(62, 41, "porque recebemos o castigo", CRU("porque recebemos o castigo"), { tr: "funde", som: [[0.2, "sombra"]] }),
  L23(62, 41, "que as nossas obras merecem;", CRU("que as nossas obras merecem;"), { tr: "funde" }),
  L23(62, 41, "mas este não fez mal nenhum.”", CRU("mas este não fez mal nenhum.”"), { tr: "luz", pausa: 0.8, som: [[0.2, "passaros"]] }),
  L23(63, 42, "E dizia a Jesus: “Senhor, lembra-te de mim", CRU("E dizia a Jesus: “Senhor, lembra-te de mim"), { tr: "funde" }),
  L23(63, 42, "quando entrares no teu reino.”", CRU("quando entrares no teu reino.”"), { tr: "luz", pausa: 0.9, som: [[0.2, "coro"]] }),
  L23(64, 43, "Jesus lhe respondeu: “Em verdade te digo:", CRU("Jesus lhe respondeu: “Em verdade te digo:"), { tr: "funde", musica: "gloria" }),
  L23(64, 43, "hoje estarás comigo no paraíso.”", CRU("hoje estarás comigo no paraíso.”"), { tr: "funde", pausa: 0.4 }),
  { ref: "Lc 23,43", f: "calado 43", t: "", mudo: 4.2, limpo: 1, tr: "luz", usa: CRU("hoje estarás comigo no paraíso.”", 1), d: 0, som: [[0.3, "coro"]] },
];
