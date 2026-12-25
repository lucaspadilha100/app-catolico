// node quadros.cjs <tempos.json> <pasta-dos-quadros> [segundos...]: desenha cada quadro (25 por segundo) do desenho animado
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const RAIZ = path.resolve(__dirname, "../../../..");
const FONTES = path.join(RAIZ, "src/assets/fontes");
const [tempos, saidaRel, ...amostra] = process.argv.slice(2);
const saida = path.resolve(saidaRel);
const roteiro = JSON.parse(fs.readFileSync(tempos, "utf8"));
fs.mkdirSync(saida, { recursive: true });
const url = (f) => "file://" + f;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url("${url(FONTES + "/inter-latin-wght-normal.woff2")}") format("woff2-variations"); font-weight: 100 900; }
@font-face { font-family: Literata; src: url("${url(FONTES + "/literata-latin-wght-normal.woff2")}") format("woff2-variations"); font-weight: 200 900; }
* { margin: 0; } html, body { width: 1080px; height: 1920px; overflow: hidden; background: #0b0f1c; }
.leg { color: #fff; text-align: center; font-family: Literata; font-weight: 500; line-height: 1.32; }
.leg p { font-size: 50px; } .leg b { display: block; margin-top: 18px; font: 600 36px Inter; color: #f4c95d; }
</style></head><body><svg id="tela" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>
<script>${fs.readFileSync(path.join(__dirname, "cena.js"), "utf8")}\n${fs.readFileSync(path.join(__dirname, "historia.js"), "utf8")}</script></body></html>`;
const arq = path.join(saida, "_cena.html");
fs.writeFileSync(arq, html);
const simbolo = "data:image/png;base64," + fs.readFileSync(path.join(RAIZ, "public/simbolo.png")).toString("base64");

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(url(arq), { waitUntil: "load" });
  await p.evaluate(async () => { await document.fonts.load('50px Literata'); await document.fonts.load('600 36px Inter'); });
  await p.evaluate(([r, s]) => window.montar(r, s), [roteiro, simbolo]);
  const total = await p.evaluate(() => window.total);
  const FPS = 25;
  const lista = amostra.length ? amostra.map(Number) : Array.from({ length: Math.ceil(total * FPS) }, (_, i) => i / FPS);
  for (const [i, T] of lista.entries()) {
    await p.evaluate((t) => window.quadro(t), T);
    const nome = amostra.length ? `amostra-${String(T).replace(".", "_")}.jpg` : `q${String(i).padStart(5, "0")}.jpg`;
    await p.screenshot({ path: path.join(saida, nome), type: "jpeg", quality: 88 });
    if (i % 250 === 0) console.log(`${i}/${lista.length}`);
  }
  console.log(`total ${total.toFixed(1)} s, ${lista.length} quadros`);
  await b.close();
})();
