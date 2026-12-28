// partes: ../../roteiros/mt-20-17-28 ../mc/10-subida 20-respiros 20-trabalhadores 20-reino 20-jerico
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["20-trabalhadores", "20-reino", "20-jerico"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["20-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 20.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 20, R[0].d) },
  ...trecho("20-trabalhadores", 1, 5),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("20-trabalhadores", 6, 7),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("20-trabalhadores", 8, 12),
  ...trecho("20-trabalhadores", 13, 16),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("20-reino", 17, 19),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "passaros"]] }),
  ...trecho("20-reino", 20, 23),
  ...trecho("20-reino", 24, 28),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "agua"]] }),
  ...trecho("20-jerico", 29, 34),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 21"),
];
const MUSICA = {
  "“O Reino dos Céus é como": "sereno",
  "Saiu de novo pelas nove horas da manhã": "caminho",
  "Por volta da décima primeira hora,": "sereno",
  "Quando receberam o pagamento, reclamavam do dono da vinha,": "tenso",
  "Mas ele respondeu a um deles:": "sereno",
  "Quando Jesus subia para Jerusalém,": "noite",
  "Mas ao terceiro dia ele ressuscitará.”": "gloria",
  "Então a mãe de Tiago e João, os filhos de Zebedeu,": "caminho",
  "Jesus respondeu: “Não sabeis o que pedis.": "sereno",
  "Ouvindo isso, os outros dez discípulos": "tenso",
  "Jesus os chamou e lhes disse:": "sereno",
  "Quando saíam de Jericó,": "caminho",
  "Jesus parou, chamou-os e disse:": "gloria",
};
for (const p of planos) if (p.f) { delete p.musica; if (MUSICA[p.t]) p.musica = MUSICA[p.t]; }
