// partes: ../lc/10-setenta ../lc/12-medo ../lc/12-fogo ../lc/9-cruz 10-respiros 10-doze 10-envio 10-lobos 10-medo 10-cruz
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["10-envio", "10-medo", "10-cruz"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["10-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 10.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 10, R[0].d) },
  ...trecho("10-doze", 1, 4),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("10-envio", 5, 15),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("10-lobos", 16, 23),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("10-medo", 24, 33),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...trecho("10-cruz", 34, 39),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "agua"]] }),
  ...trecho("10-cruz", 40, 42),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 11"),
];
const MUSICA = {
  "Então Jesus chamou os seus doze discípulos": "caminho",
  "Pelo caminho, pregai, dizendo:": "gloria",
  "Não possuais ouro, nem prata,": "sereno",
  "Eis que eu vos envio como ovelhas": "tenso",
  "porque naquela hora vos será inspirado": "gloria",
  "O irmão entregará à morte o irmão,": "noite",
  "Mas aquele que perseverar até o fim,": "sereno",
  "Todo aquele, pois, que se declarar por mim": "gloria",
  "Não penseis que vim trazer paz à terra.": "tenso",
  "Quem ama o pai ou a mãe mais do que a mim": "sereno",
  "a achará.": "gloria",
};
for (const p of planos) if (p.f) { delete p.musica; if (MUSICA[p.t]) p.musica = MUSICA[p.t]; }
