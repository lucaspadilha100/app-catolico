// node scripts/instagram/frases/cenas.mjs <cenas.json> <pasta das fotos> <saída> [nome ...]: a frase em duas ou três cenas empilhadas, como legenda de filme
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const [lista, fotos, saida, ...so] = process.argv.slice(2);
const raiz = join(import.meta.dirname, "../../..");
const url = (p) => pathToFileURL(p).href;
const FONTE = join(raiz, "src/assets/fontes/inter-latin-wght-normal.woff2");
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
const html = join(saida, ".cena.html");
mkdirSync(saida, { recursive: true });
writeFileSync(html, readFileSync(join(import.meta.dirname, "cena.html"), "utf8").replace("FONTE", url(FONTE)));
await pagina.goto(url(html));
for (const f of JSON.parse(readFileSync(lista, "utf8"))) {
  if (so.length && !so.includes(f.nome)) continue;
  const pasta = join(saida, f.nome);
  mkdirSync(pasta, { recursive: true });
  for (const formato of ["feed", "stories"]) {
    const medidas = await pagina.evaluate((p) => window.montar(p), { formato, simbolo: url(join(raiz, "public/simbolo.png")), cenas: f.cenas.map((c) => ({ ...c, foto: url(join(fotos, c.foto)) })) });
    await pagina.locator("#arte").screenshot({ path: join(pasta, `${formato}.jpg`), type: "jpeg", quality: 90 });
    if (formato === "feed") console.log(f.nome, JSON.stringify(medidas));
  }
}
await navegador.close();
