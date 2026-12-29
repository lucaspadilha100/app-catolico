// partes: 4-tentacoes ../../roteiros/lc-4-14-22 4-nazare 4-cafarnaum 4-respiros ../../roteiros/mc-1-12-15 ../../roteiros/mc-6-1-6 ../../roteiros/mc-1-21-28 ../../roteiros/mc-1-29-39
const R = PARTES["4-respiros"];
// "usa": [parte, frase, quantos planos depois] traz a cena já aprovada de Marcos
const cena = (parte, frase, mais = 0) => { const i = PARTES[parte].findIndex((q) => q.t === frase); if (i < 0) throw new Error(`sem a cena "${frase}" em ${parte}`); return PARTES[parte][i + mais].d; };
for (const n of ["4-tentacoes", "4-nazare", "4-cafarnaum"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
// na versão deitada: a pálpebra cobre a tela inteira e os três pares de olhos ficam acima da legenda
if (DEITADO) PARTES["lc-4-14-22"] = PARTES["lc-4-14-22"].map((p) => {
  if (p.t === "e a vista aos cegos,") return { ...p, d: (t, d) => { const s = p.d(t, d), i = s.indexOf('<path d="M-100 -200'); return `${s.slice(0, i)}<g transform="translate(540 0) scale(1.62 1) translate(-540 0)">${s.slice(i)}</g>`; } };
  if (p.t === "tinham os olhos fixos nele.") return { ...p, d: (t, d) => ret("#3a2c26") + cam([540, 850, 0.8], p.d(t, d)) };
  return p;
});
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 4.", limpo: 1, musica: "caminho", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("LUCAS", 4, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("4-tentacoes", 1, 2, { tr: "luz" }),
  respiro(3, cena("mc-1-12-15", "Ali ficou quarenta dias,"), { k: 1, som: [[0.2, "vento"]] }),
  ...trecho("4-tentacoes", 3, 13),
  ...trecho("lc-4-14-22", 14, 22, { musica: "caminho" }),
  ...trecho("4-nazare", 23, 27),
  respiro(4, R[1].d, { k: 2, som: [[0.2, "agua"], [1.1, "agua"], [2, "agua"], [3.2, "coro"]] }),
  ...trecho("4-nazare", 28, 30),
  ...trecho("4-cafarnaum", 31, 37),
  ...trecho("4-cafarnaum", 38, 39),
  respiro(3, R[2].d, { k: 3, som: [[0.7, "passaros"], [1.2, "risada"], [1.4, "passos"]] }),
  ...trecho("4-cafarnaum", 40, 41),
  respiro(3, R[3].d, { k: 4, som: [[0.2, "passos"], [0.9, "risada"]] }),
  ...trecho("4-cafarnaum", 42, 44),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 5"),
];
