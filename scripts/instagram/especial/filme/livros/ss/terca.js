// partes: terca-profecia terca-ceia terca-pedro terca-respiros
const R = PARTES["terca-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, DEITADO ? 955 : 470, DEITADO ? 0 : 1);
const CLIMA = { "Is 49,1": "sereno", "Is 49,4": "noite", "Jo 13,18": "sereno", "Jo 13,21": "tenso", "Jo 13,23": "sereno", "Jo 13,26": "tenso", "Jo 13,31": "gloria", "Jo 13,33": "sereno", "Jo 13,38": "noite" };
const planos = [
  { f: 0, t: "Semana Santa. Terça-feira Santa. Um de vós me há de entregar.", limpo: 1, musica: "noite", pausa: 0.9, som: [[0.2, "vento"], [1.4, "sombra"]], d: cartaz("SEMANA SANTA", "TERÇA", "Um de vós me há de entregar", CENA) },
  ...trecho("terca-profecia", 1, 4, { tr: "luz" }),
  respiro(2.6, R[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("terca-ceia", 18, 30),
  respiro(3, R[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...trecho("terca-pedro", 31, 32),
  respiro(2.6, R[3].d, { k: 3, som: [[0.4, "agua"]] }),
  ...trecho("terca-profecia", 6, 6),
  ...trecho("terca-pedro", 33, 38),
  respiro(2.8, R[4].d, { k: 4, som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540, 0), "Amanhã: as trinta moedas"),
].map((p, i, todos) => ({ ...p, musica: i ? (p.musica ?? (CLIMA[p.ref] && todos.findIndex((q) => q.ref === p.ref) === i ? CLIMA[p.ref] : undefined)) : p.musica }));
