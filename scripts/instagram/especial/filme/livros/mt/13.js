// partes: ../../roteiros/mc-4-1-20 ../../roteiros/mc-4-26-34 ../../roteiros/mc-6-1-6 ../lc/13-reino 13-respiros 13-semeador 13-porque 13-explica 13-cizania 13-mostarda 13-fim 13-tesouro 13-nazare
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["13-semeador", "13-porque", "13-explica", "13-cizania", "13-mostarda", "13-fim", "13-tesouro", "13-nazare"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["13-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 13.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 13, R[0].d) },
  ...trecho("13-semeador", 1, 9),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("13-porque", 10, 17),
  ...trecho("13-explica", 18, 23),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("13-cizania", 24, 30),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...trecho("13-mostarda", 31, 35),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("13-fim", 36, 43),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("13-tesouro", 44, 46),
  respiro(2.8, R[6].d, { k: 6, som: [[0.3, "agua"]] }),
  ...trecho("13-tesouro", 47, 52),
  respiro(2.8, R[7].d, { k: 7, som: [[0.3, "passaros"]] }),
  ...trecho("13-nazare", 53, 58),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 14"),
];
const MUSICA = {
  "Naquele dia, Jesus saiu de casa": "caminho",
  "Os discípulos se aproximaram": "sereno",
  "Escutai, então, o que quer dizer": "caminho",
  "Jesus lhes contou outra parábola:": "sereno",
  "Jesus lhes contou ainda outra parábola:": "caminho",
  "Então, depois de despedir a multidão,": "noite",
  "o Filho do Homem enviará os seus anjos,": "tenso",
  "Então os justos resplandecerão como o sol": "gloria",
  "O Reino dos Céus é como": "sereno",
  "Assim será no fim do mundo:": "noite",
  "Ele lhes disse: “Por isso, todo escriba que aprendeu as coisas": "caminho",
};
for (const p of planos) if (p.f) { delete p.musica; if (MUSICA[p.t]) p.musica = MUSICA[p.t]; }
