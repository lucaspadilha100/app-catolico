// partes: ../../roteiros/mt-21-33-43-45-46 ../mc/11-templo ../mc/11-figueira ../mc/11-autoridade ../lc/20-autoridade ../lc/20-vinha ../ss/ramos-templo ../ss/ramos-profecia 21-respiros 21-entrada 21-mercado 21-figo 21-resposta 21-filhos 21-herdeiro
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["21-entrada", "21-mercado", "21-figo", "21-resposta", "21-filhos", "21-herdeiro"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["21-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 21.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 21, R[0].d) },
  ...trecho("21-entrada", 1, 5),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("21-entrada", 6, 11),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("21-mercado", 12, 17),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("21-figo", 18, 22),
  respiro(2.6, R[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...trecho("21-resposta", 23, 27),
  respiro(2.6, R[5].d, { k: 5, som: [[0.3, "passaros"]] }),
  ...trecho("21-filhos", 28, 32),
  respiro(2.8, R[6].d, { k: 6, som: [[0.3, "passaros"]] }),
  ...trecho("21-herdeiro", 33, 46),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 22"),
];
const MUSICA = {
  "Quando se aproximaram de Jerusalém": "caminho",
  "Trouxeram a jumenta e o jumentinho,": "gloria",
  "Jesus entrou no templo de Deus": "tenso",
  "Cegos e mancos aproximaram-se dele no templo,": "gloria",
  "E, deixando-os, Jesus saiu da cidade,": "noite",
  "De manhã, quando voltava para a cidade,": "caminho",
  "Jesus lhes respondeu: “Em verdade vos digo:": "sereno",
  "os chefes dos sacerdotes e os anciãos do povo": "tenso",
  "Mas que vos parece?": "sereno",
  "Escutai outra parábola:": "caminho",
  "Mas os lavradores agarraram os servos dele,": "tenso",
  "Pois bem: quando vier o senhor da vinha,": "sereno",
  "tornou-se a pedra angular;": "gloria",
  "Os chefes dos sacerdotes e os fariseus,": "tenso",
};
for (const p of planos) if (p.f) { delete p.musica; if (MUSICA[p.t]) p.musica = MUSICA[p.t]; }
