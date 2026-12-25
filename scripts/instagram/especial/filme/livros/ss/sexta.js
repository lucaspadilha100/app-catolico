// partes: sexta1-respiros sexta1-profecias sexta1-casa sexta1-pedro sexta1-judas sexta1-pilatos sexta1-herodes sexta1-povo sexta1-homem sexta2-respiros sexta2-caminho sexta2-cruz sexta2-morte
const R1 = PARTES["sexta1-respiros"], R2 = PARTES["sexta2-respiros"], CAPA = R1[0].d;
const METADE = ["profecias", "casa", "pedro", "judas", "pilatos", "herodes", "povo", "homem"].flatMap((nome) => PARTES[`sexta1-${nome}`]).sort((a, b) => a.n - b.n);
const ate = (de, fim) => METADE.filter((p) => p.n > de && p.n <= fim).map(curta);
const r1 = (i) => respiro(R1[i].mudo, R1[i].d, R1[i].o), r2 = (i) => respiro(R2[i].mudo, R2[i].d, R2[i].o);
const curta = (p) => (p.pausa && !["Lc 22,61", "Lc 23,46", "Jo 19,30"].includes(p.ref) ? { ...p, pausa: +(p.pausa * 0.85).toFixed(2) } : p);
const planos = [
  { f: 0, t: "Semana Santa. Sexta-feira Santa. A Paixão do Senhor.", limpo: 1, musica: "noite", pausa: 0.9, som: [[0.3, "vento"]], d: cartaz("SEMANA SANTA", "SEXTA", "A Paixão do Senhor", (t, d, x) => (DEITADO ? CAPA(t, d, x, 1290, 2.95) : CAPA(t, d, x))) },
  ...ate(0, 2),
  r1(1),
  ...ate(2, 179),
  r2(0),
  ...PARTES["sexta2-caminho"].map(curta),
  r2(1),
  ...PARTES["sexta2-cruz"].map(curta),
  r2(2),
  ...PARTES["sexta2-morte"].map(curta),
  fimDoCapitulo(R2[3].d, "Amanhã: o silêncio do sepulcro"),
];
