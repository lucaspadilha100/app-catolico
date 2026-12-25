// partes: quarta-moedas quarta-profecias quarta-preparo quarta-ceia quarta-respiros
const R = PARTES["quarta-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
const planos = [
  { f: 0, t: "Semana Santa. Quarta-feira Santa. As trinta moedas.", limpo: 1, musica: "noite", pausa: 0.9, som: [[0.2, "vento"], [1.4, "batida"]], d: cartaz("SEMANA SANTA", "QUARTA", "As trinta moedas", CENA) },
  ...trecho("quarta-moedas", 1, 5, { tr: "luz", musica: "tenso" }),
  ...trecho("quarta-moedas", 14, 16, { tr: "funde", musica: "noite" }),
  ...trecho("quarta-profecias", 12, 12, { tr: "luz", musica: "sereno" }),
  ...trecho("quarta-profecias", 13, 15, { tr: "funde" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passos"], [1.2, "vento"]] }),
  ...trecho("quarta-preparo", 17, 19, { tr: "luz", musica: "caminho" }),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("quarta-profecias", 4, 7, { tr: "funde", musica: "sereno" }),
  ...trecho("quarta-ceia", 20, 22, { tr: "funde", musica: "noite" }),
  ...trecho("quarta-ceia", 23, 25, { tr: "funde", musica: "tenso" }),
  respiro(3, R[3].d, { k: 3, musica: "noite", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Amanhã: a última ceia"),
];
