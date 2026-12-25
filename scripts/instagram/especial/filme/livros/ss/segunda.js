// partes: segunda-lazaro segunda-ceia segunda-servo segunda-hora segunda-respiros
const R = PARTES["segunda-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const CLIMA = { "Jo 12,1": "sereno", "Jo 11,43": "gloria", "Jo 12,2": "sereno", "Jo 12,4": "tenso", "Jo 12,7": "sereno", "Is 42,1": "gloria", "Jo 12,9": "caminho", "Jo 12,10": "tenso", "Jo 12,28": "gloria", "Jo 12,33": "noite" };
const planos = [
  { f: 0, t: "Semana Santa. Segunda-feira Santa. O perfume de Betânia.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: cartaz("SEMANA SANTA", "SEGUNDA", "O perfume de Betânia", CENA) },
  ...trecho("segunda-lazaro", 1, 999, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.4, "coro"]] }),
  ...trecho("segunda-ceia", 1, 3, { tr: "luz" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("segunda-ceia", 4, 8),
  ...trecho("segunda-servo", 1, 999, { tr: "luz" }),
  respiro(2.6, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("segunda-hora", 9, 10, { tr: "luz" }),
  respiro(2.6, R[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("segunda-hora", 27, 33),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540, 0), "Amanhã: a mesa da ceia"),
].map((p, i, todos) => ({ ...p, musica: i ? (CLIMA[p.ref] && todos.findIndex((q) => q.ref === p.ref) === i ? CLIMA[p.ref] : undefined) : p.musica }));
