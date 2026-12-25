// partes: pascoa-terremoto pascoa-manha pascoa-corrida pascoa-madalena pascoa-emaus pascoa-cenaculo pascoa-vitoria pascoa-respiros
const R = PARTES["pascoa-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
const planos = [
  { f: 0, t: "Semana Santa. Domingo de Páscoa. Ele ressuscitou!", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.4, "coro"]], d: cartaz("SEMANA SANTA", "PÁSCOA", "Ele ressuscitou!", CENA) },
  ...trecho("pascoa-terremoto", 2, 4, { tr: "funde", musica: "noite" }),
  respiro(3.2, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("pascoa-manha", 1, 11, { tr: "funde" }),
  ...trecho("pascoa-corrida", 3, 8, { tr: "desliza", musica: "caminho" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "passaros"]] }),
  ...trecho("pascoa-madalena", 9, 24, { tr: "luz" }),
  ...trecho("pascoa-emaus", 13, 31, { tr: "funde" }),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "coro"]] }),
  ...trecho("pascoa-emaus", 32, 34, { tr: "funde" }),
  ...trecho("pascoa-cenaculo", 20, 39, { tr: "funde" }),
  ...trecho("pascoa-vitoria", 3, 57, { tr: "luz" }),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Feliz Páscoa!"),
];
