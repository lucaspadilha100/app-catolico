// partes: ../mc/12-cesar ../mc/12-vivos ../mc/12-mandamento ../mc/12-escribas ../lc/20-moeda ../lc/20-vivos 22-respiros 22-bodas 22-tributo 22-ressurreicao 22-amor 22-davi
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["22-bodas", "22-tributo", "22-ressurreicao", "22-amor", "22-davi"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["22-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 22.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "risada"], [1.1, "coro"]], d: capa("MATEUS", 22, R[0].d) },
  ...trecho("22-bodas", 1, 10),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "coro"]] }),
  ...trecho("22-bodas", 11, 14),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("22-tributo", 15, 22),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "passaros"]] }),
  ...trecho("22-ressurreicao", 23, 33),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "passaros"], [0.8, "coro"]] }),
  ...trecho("22-amor", 34, 40),
  respiro(2.6, R[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("22-davi", 41, 46),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 23"),
];
const MUSICA = {
  "Jesus tomou de novo a palavra": "sereno",
  "Mandou os seus servos chamar os convidados": "caminho",
  "Outros agarraram os servos que ele tinha enviado": "tenso",
  "Então disse aos seus servos:": "caminho",
  "e a sala do banquete das bodas": "gloria",
  "e viu ali um homem": "noite",
  "Porque muitos são os chamados,": "sereno",
  "Então os fariseus se retiraram": "tenso",
  "Então Jesus lhes disse:": "gloria",
  "Naquele dia vieram até ele os saduceus,": "caminho",
  "Jesus lhes respondeu: “Errais,": "sereno",
  "Os fariseus, quando souberam que Jesus": "tenso",
  "Jesus lhe disse:": "gloria",
  "Estando os fariseus reunidos,": "sereno",
};
for (const p of planos) if (p.f) { delete p.musica; if (MUSICA[p.t]) p.musica = MUSICA[p.t]; }
