// PASTA_DAS_FOTOS=... [SAIDA=...] node scripts/instagram/frases/gerar-2027.mjs [data ...]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const pasta = join(import.meta.dirname, "../../../docs/marca/instagram/frases-2027");
const ler = (nome) => JSON.parse(readFileSync(join(pasta, nome), "utf8"));
const frases = ler("frases.json"), fotos = ler("fotos.json"), so = process.argv.slice(2);
const saida = process.env.SAIDA ?? pasta;
const FUNDO = "#14110e", ALVO = { feed: 395, stories: 575 };
const vezes = {};

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
await pagina.goto(pathToFileURL(join(import.meta.dirname, "modelo.html")).href);
for (const f of frases) {
  const { guardada, rosto, luz } = fotos[f.foto.arquivo];
  const n = (vezes[guardada] = (vezes[guardada] ?? 0) + 1);
  if (so.length && !so.includes(f.data)) continue;
  const foto = pathToFileURL(join(process.env.PASTA_DAS_FOTOS, guardada)).href;
  const razao = await pagina.evaluate(async (s) => { const i = new Image(); i.src = s; await i.decode(); return i.naturalHeight / i.naturalWidth; }, foto);
  const destino = join(saida, f.data);
  mkdirSync(destino, { recursive: true });
  for (const formato of ["feed", "stories"]) {
    const [x, y, l] = rosto;
    const largura = Math.min(1, l * (n % 2 ? 1 : 0.86));
    const de = Math.max(0, Math.min(1 - largura, x - largura / 2));
    const altura = (1080 / largura) * razao;
    const topo = Math.min(formato === "stories" ? 250 : 0, Math.round(ALVO[formato] - y * altura));
    const medidas = await pagina.evaluate((p) => window.montar(p), {
      formato, tipo: "pintura", fundo: FUNDO, cor: FUNDO, luz, pintura: foto, enquadre: { de, ate: de + largura, topo },
      frase: f.frase.includes("«") || f.frase.includes("“") ? f.frase : `“${f.frase}”`, autor: f.autor, obra: f.obraNaArte ?? f.obra,
    });
    await pagina.locator("#arte").screenshot({ path: join(destino, `${formato}.jpg`), type: "jpeg", quality: 88 });
    console.log(f.data, formato, topo, JSON.stringify(medidas));
  }
  writeFileSync(join(destino, "legenda.txt"), f.legenda + "\n");
}
await navegador.close();
