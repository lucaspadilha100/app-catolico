// partes: ../ss/pascoa-manha ../ss/pascoa-corrida ../ss/pascoa-emaus ../ss/pascoa-cenaculo ../mc/16-vivo ../jo/20-cenaculo 24-respiros 24-sepulcro 24-caminho 24-pao 24-vivo 24-ascensao
const cena = (parte, frase, mais = 0) => { const i = PARTES[parte].findIndex((q) => q.t === frase); if (i < 0) throw new Error(`sem a cena "${frase}" em ${parte}`); return PARTES[parte][i + mais]; };
for (const n of ["24-sepulcro", "24-caminho", "24-pao", "24-vivo", "24-ascensao"]) PARTES[n] = PARTES[n].map(({ usa, desde, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d: desde ? (t, dd, ...r) => d(t + desde, dd + desde, ...r) : d }; });
const R = PARTES["24-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 24.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capa("LUCAS", 24, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1)) },
  ...trecho("24-sepulcro", 1, 12),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passaros"]] }),
  ...trecho("24-caminho", 13, 27),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("24-pao", 28, 35),
  ...trecho("24-vivo", 36, 43),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("24-vivo", 44, 45),
  ...trecho("24-ascensao", 46, 49),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "passaros"]] }),
  ...trecho("24-ascensao", 50, 53),
  fimDoCapitulo((t, d, x) => R[0].d(t + 2, d + 2, 540), "Fim do Evangelho de Lucas"),
];
