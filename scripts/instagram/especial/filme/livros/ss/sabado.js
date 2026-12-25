// partes: sabado-sepultura sabado-guarda sabado-espera sabado-respiros
const R = PARTES["sabado-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
const planos = [
  { f: 0, t: "Semana Santa. Sábado Santo. O silêncio do sepulcro.", limpo: 1, musica: "noite", pausa: 1.1, som: [[0.3, "vento"]], d: cartaz("SEMANA SANTA", "SÁBADO", "O silêncio do sepulcro", CENA) },
  ...trecho("sabado-sepultura", 50, 52, { tr: "luz" }),
  ...trecho("sabado-sepultura", 39, 39, { tr: "funde" }),
  ...trecho("sabado-sepultura", 53, 53, { tr: "funde" }),
  ...trecho("sabado-sepultura", 60, 60, { tr: "funde" }),
  ...trecho("sabado-sepultura", 55, 56, { tr: "funde", musica: "sereno" }),
  respiro(3.4, R[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("sabado-guarda", 62, 66, { tr: "funde", musica: "tenso" }),
  respiro(3.2, R[2].d, { k: 2, musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("sabado-espera", 18, 19, { tr: "funde" }),
  ...trecho("sabado-espera", 9, 10, { tr: "luz", musica: "gloria" }),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Amanhã: o primeiro dia da semana"),
];
