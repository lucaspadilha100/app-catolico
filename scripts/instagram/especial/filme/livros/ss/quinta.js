// partes: quinta-respiros quinta-egito quinta-ceia quinta-lavapes quinta-amor quinta-horto quinta-prisao
const R = PARTES["quinta-respiros"];
const cenas = (nome, o = {}) => PARTES[nome].map(comLados).map((p, i, todos) => p.mudo
  ? { f: `silencio:${nome}:${i}`, t: "", limpo: 1, tr: "funde", ...p }
  : { ...p, f: `${nome}:${p.f}`, ...(i ? {} : { tr: o.tr ?? "funde", musica: o.musica }), ...(todos[i + 1]?.f !== p.f ? { pausa: p.silencio ?? (todos[i + 1] ? 0.45 : 0.8) } : {}) });
const planos = [
  { f: 0, t: "Semana Santa. Quinta-feira Santa. A Ceia do Senhor.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[1, "coro"]], d: cartaz("SEMANA SANTA", "QUINTA", "A Ceia do Senhor", (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...cenas("quinta-egito", { tr: "luz", musica: "noite" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passaros"]] }),
  ...cenas("quinta-ceia", { musica: "sereno" }),
  ...cenas("quinta-lavapes", { musica: "sereno" }),
  ...cenas("quinta-amor", { tr: "luz", musica: "gloria" }),
  ...cenas("quinta-horto", { musica: "noite" }),
  respiro(3, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...cenas("quinta-prisao", { musica: "tenso" }),
  fimDoCapitulo((t, d) => R[3].d(t, 3), "Amanhã: a Paixão do Senhor"),
];
