// ARTES=<pasta com data/feed.jpg> node scripts/instagram/frases/programar-2027.mjs [--ver] [junho-a-setembro setembro-a-dezembro]: guarda as artes aprovadas e põe cada frase às 13:40 do seu dia
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const instagram = join(import.meta.dirname, "../../../docs/marca/instagram");
const listas = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const frases = (listas.length ? listas : ["frases"]).flatMap((l) => JSON.parse(readFileSync(join(instagram, `frases-2027/${l}.json`), "utf8")));
const artes = process.env.ARTES, ver = process.argv.includes("--ver");
const faltam = frases.filter((f) => ["feed.jpg", "stories.jpg"].some((n) => !existsSync(join(artes, f.data, n))));
if (faltam.length) throw new Error(`Falta a arte de: ${faltam.map((f) => f.data).join(", ")}`);
let novas = 0;
for (const f of frases) {
  const pasta = join(instagram, "especiais", f.data), arquivo = join(pasta, "especial.json"), nome = `Frase: ${f.autor}`;
  const itens = existsSync(arquivo) ? JSON.parse(readFileSync(arquivo, "utf8")) : [];
  const outro = itens.find((i) => i.slot === "extra2");
  if (outro && outro.nome !== nome) throw new Error(`${f.data}: 13:40 já tem "${outro.nome}"`);
  const de = `../../frases-2027/${f.data}`;
  const item = { slot: "extra2", nome, feed: [`${de}/feed.jpg`], stories: [`${de}/stories.jpg`], legenda: f.legenda };
  if (!outro) novas++;
  if (ver) continue;
  const destino = join(instagram, "frases-2027", f.data);
  mkdirSync(destino, { recursive: true });
  mkdirSync(pasta, { recursive: true });
  for (const n of ["feed.jpg", "stories.jpg"]) copyFileSync(join(artes, f.data, n), join(destino, n));
  writeFileSync(arquivo, JSON.stringify([...itens.filter((i) => i !== outro), item].sort((a, b) => a.slot.localeCompare(b.slot)), null, 1) + "\n");
}
console.log(`${frases.length} frases, ${novas} novas na agenda${ver ? " (só conferência)" : ""}`);
