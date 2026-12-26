// node scripts/instagram/frases/gerar.mjs [data-ordem ...]
// PASTA_DAS_PINTURAS: onde estão os arquivos citados em pinturas.json (ficam fora do repositório)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const raiz = join(import.meta.dirname, "../../..");
const pasta = join(raiz, "docs/marca/instagram/frases-semana-santa");
const pinturas = process.env.PASTA_DAS_PINTURAS ?? join(pasta, "pinturas");
const ler = (nome) => JSON.parse(readFileSync(join(pasta, nome), "utf8"));
const frases = ler("frases.json"), artes = ler("pinturas.json");
const so = process.argv.slice(2);

const entreAspas = (f) => (f.includes("“") ? f : `“${f}”`);
const contagem = {};
const itens = frases.map((f) => {
  const ordem = (contagem[f.data] = (contagem[f.data] ?? 0) + 1);
  const arte = artes.find((a) => a.data === f.data && a.ordem === ordem);
  if (!arte) throw new Error(`Falta em pinturas.json: ${f.data} ${ordem}`);
  return { ...f, ordem, arte };
});

const legenda = ({ frase, autor, obra, traducao, arte }) =>
  [
    entreAspas(frase),
    `${autor}\n${obra}${traducao === "nossa" ? " (tradução nossa)" : ""}`,
    arte.convite,
    arte.tipo === "pintura" ? `Pintura: ${arte.obra}, ${arte.autor}, ${arte.ano}. ${arte.acervo}. ${arte.licenca}, ${arte.origem}.` : null,
    arte.hashtags.map((h) => `#${h}`).join(" "),
  ].filter(Boolean).join("\n\n") + "\n";

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
await pagina.goto(pathToFileURL(join(import.meta.dirname, "modelo.html")).href);
for (const item of itens) {
  const { data, ordem, arte } = item;
  if (so.length && !so.includes(`${data}-${ordem}`)) continue;
  const destino = join(pasta, data);
  mkdirSync(destino, { recursive: true });
  for (const formato of ["feed", "stories"]) {
    const arquivo = arte.arquivo && join(pinturas, arte.arquivo);
    if (arquivo && !existsSync(arquivo)) throw new Error(`Falta a pintura ${arquivo}`);
    const medidas = await pagina.evaluate((p) => window.montar(p), {
      formato, tipo: arte.tipo, cor: arte.cor, fundo: arte.fundo, enquadre: arte[formato], luz: arte.luz, contorno: arte.contorno,
      pintura: arquivo && pathToFileURL(arquivo).href,
      frase: entreAspas(item.frase), autor: item.autor,
      obra: item.obra + (item.traducao === "nossa" ? " · tradução nossa" : ""),
    });
    await pagina.locator("#arte").screenshot({ path: join(destino, `${ordem}-${formato}.jpg`), type: "jpeg", quality: 88 });
    console.log(data, ordem, formato, JSON.stringify(medidas));
  }
  writeFileSync(join(destino, `${ordem}.txt`), legenda(item));
}
await navegador.close();
