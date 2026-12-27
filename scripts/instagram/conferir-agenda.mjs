// node scripts/instagram/conferir-agenda.mjs [de] [até]: aponta horário sem post e festa sem o que ela pede
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "../..");
const IG = join(RAIZ, "docs/marca/instagram");
const ler = (c) => JSON.parse(readFileSync(c, "utf8"));
const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
const de = process.argv[2] ?? hoje;
const ate = process.argv[3] ?? "2027-12-31";
const mais = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);

const fila = ler(join(RAIZ, "docs/marca/filmes/fila.json"));
const curtos = new Set(
  readdirSync(join(IG, "curiosidades"))
    .filter((p) => existsSync(join(IG, "curiosidades", p, "legenda.txt")) && (existsSync(join(IG, "curiosidades", p, "reel.mp4")) || existsSync(join("scripts/instagram/especial/filme/curtas", `${p.slice(11)}.js`)) || readdirSync(join(IG, "curiosidades", p)).some((f) => /^\d+\.jpg$/.test(f))))
    .map((p) => p.slice(0, 10)),
);
const especial = (d) => {
  const pasta = join(IG, "especiais", d);
  const arq = join(pasta, "especial.json");
  if (!existsSync(arq)) return [];
  const itens = ler(arq);
  for (const i of itens)
    for (const f of [...(i.feed ?? []), ...(i.stories ?? []), ...(i.video ? [i.video] : [])])
      if (!existsSync(join(pasta, f))) faltas.push([d, `arquivo ${f} não existe (${i.nome})`]);
  return itens;
};
const faltas = [];
const conta = {};
const trecho = (nome, d) => {
  const t = (conta[nome] ??= []);
  const u = t.at(-1);
  if (u && mais(u[1], 1) === d) u[1] = d;
  else t.push([d, d]);
};

const itensDe = {};
for (let d = de; d <= ate; d = mais(d, 1)) {
  itensDe[d] = especial(d);
  if (!curtos.has(d)) trecho("17:40 sem Reels", d);
  if (!fila.some((c) => c.aprovado && (c.data === d || c.data === mais(d, 1) || c.data === mais(d, -1)))) trecho("18:40 sem capítulo (três dias seguidos)", d);
}
for (let d = de; mais(d, 6) <= ate; d = mais(d, 7)) {
  const frases = [0, 1, 2, 3, 4, 5, 6].filter((n) => itensDe[mais(d, n)].some((i) => /frase/i.test(i.nome)));
  if (!frases.length) for (let n = 0; n < 7; n++) trecho("13:40 semana sem frase", mais(d, n));
}

const PEDE = { 1: 4, 2: 2, 3: 0 };
const festas = [];
for (const g of ler(join(IG, "grandes-dias-2027.json"))) {
  if (g.data < de || g.data > ate || g.peso === 3) continue;
  const itens = itensDe[g.data] ?? [];
  const capitulo = fila.some((c) => c.data === g.data && c.aprovado && c.capitulo.startsWith("ss/")) ? 1 : 0;
  const tem = itens.length + capitulo;
  if (tem < PEDE[g.peso]) festas.push(`${g.data}  peso ${g.peso}  tem ${tem} de ${PEDE[g.peso]}  ${g.nome}${g.lugar ? ` (${g.lugar})` : ""}`);
}

console.log(`De ${de} a ${ate}`);
for (const [nome, t] of Object.entries(conta)) console.log(`${nome}: ${t.map(([a, b]) => (a === b ? a : `${a} a ${b}`)).join(", ")}`);
for (const [d, m] of faltas) console.log(`${d}: ${m}`);
console.log(`\nFestas que ainda pedem posts: ${festas.length}`);
console.log(festas.join("\n"));
