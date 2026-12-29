// partes: ramos-profecia ramos-jumentinho ramos-festa ramos-templo ramos-elo ramos-respiros
const P0 = PARTES["ramos-profecia"], FESTA = PARTES["ramos-festa"], TEMPLO = PARTES["ramos-templo"], MC = PARTES["ramos-jumentinho"], R = PARTES["ramos-respiros"];
const REI = FESTA.at(-1);
PARTES.ramos1 = P0.slice(0, 6);
PARTES.ramos2 = [...MC.slice(0, 15), { ...MC[15], t: "do lado de fora de uma porta," }, { ...FESTA[0], f: MC[15].f }, ...MC.slice(16, 27)];
PARTES.ramos3 = [...FESTA.slice(1, 6), { ...MC[30], ref: "Jo 12,13", f: "jo13b" }, REI, { ...MC[31], ref: "Jo 12,13", f: "jo13b", t: "que vem em nome do Senhor, o Rei de Israel!”" }];
PARTES.ramos4 = FESTA.slice(6, 17);
PARTES.ramos5 = [...FESTA.slice(17, 23), ...TEMPLO.slice(0, 10), ...P0.slice(6)];
PARTES.ramos6 = TEMPLO.slice(10);
const CLIMA = { "Zc 9,9": "gloria", "Mc 11,1": "caminho", "Mc 11,8": "gloria", "Lc 19,41": "sereno", "Mt 21,10": "caminho", "Jo 12,20": "sereno", "Jo 12,23": "tenso" };
const planos = [
  { f: 0, t: "Semana Santa. Domingo de Ramos. A entrada em Jerusalém.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: cartaz("SEMANA SANTA", "RAMOS", "A entrada em Jerusalém", R[0].d) },
  ...trecho("ramos1", 1, 999, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.4, "vento"], [1.3, "passos"]] }),
  ...trecho("ramos2", 1, 999, { tr: "luz" }),
  ...trecho("ramos3", 1, 999, { tr: "luz" }),
  ...trecho("ramos4"),
  respiro(3, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("ramos5", 1, 999, { tr: "luz" }),
  respiro(2.8, R[4].d, { k: 3, som: [[0.3, "passos"], [0.9, "passaros"]] }),
  ...trecho("ramos6", 1, 999, { tr: "luz" }),
  respiro(2.8, R[3].d, { k: 4, som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Amanhã: a ceia em Betânia"),
].map((p, i, todos) => ({ ...p, musica: i ? (CLIMA[p.ref] && todos.findIndex((q) => q.ref === p.ref) === i ? CLIMA[p.ref] : i === todos.length - 3 ? "gloria" : undefined) : p.musica }));
