// partes: ../lc/5-telhado ../lc/5-odres ../../roteiros/mt-9-14-15 ../mc/5-jairo ../lc/8-jairo 9-respiros 9-paralitico 9-mateus 9-esposo 9-menina 9-cegos 9-messe
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["9-paralitico", "9-esposo", "9-menina"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["9-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 9.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 9, R[0].d) },
  ...trecho("9-paralitico", 1, 8),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("9-mateus", 9, 13),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("9-esposo", 14, 17),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("9-menina", 18, 26),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...trecho("9-cegos", 27, 34),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "passaros"]] }),
  ...trecho("9-messe", 35, 38),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 10"),
];
const MUSICA = {
  "Jesus entrou num barco,": "caminho",
  "Logo alguns escribas disseram dentro de si:": "tenso",
  "Pois, para que saibais que o Filho do Homem": "gloria",
  "Estando Jesus à mesa numa casa,": "sereno",
  "“Senhor, minha filha acaba de morrer.": "noite",
  "Jesus se voltou, viu-a e disse:": "sereno",
  "Depois que a multidão saiu,": "gloria",
  "os cegos se aproximaram dele.": "sereno",
  "Quando o demônio foi expulso,": "gloria",
  "Jesus percorria todas as cidades e aldeias,": "caminho",
  "“A colheita é de fato grande,": "gloria",
};
for (const p of planos) if (p.f) { delete p.musica; if (MUSICA[p.t]) p.musica = MUSICA[p.t]; }
