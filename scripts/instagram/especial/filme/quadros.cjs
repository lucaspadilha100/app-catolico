// PEDIDO=serie|canal|dia acrescenta no fim o pedido para seguir (pedido.js)
// node quadros.cjs planos <roteiro.js> <planos.json> | codigo <roteiro.js> <codigo.js> | quadros <roteiro.js> <tempos.json> <pasta> <parte> <partes> [segundos...]
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const DEITADO = process.env.FORMATO === "deitado", TELA = DEITADO ? [1920, 1080] : [1080, 1920];
const RAIZ = path.resolve(__dirname, "../../../..");
const [modo, roteiro, ...resto] = process.argv.slice(2);
const ler = (arq) => {
  const c = fs.readFileSync(arq, "utf8"), m = c.match(/^\/\/ inclui: (\S+)/);
  return (m ? ler(path.join(path.dirname(arq), m[1])).replace(/^const (planos|TITULO)(Base\d*)? =/gm, (_, n, b) => `const ${n}Base${b ? +(b.slice(4) || 1) + 1 : ""} =`) + "\n" : "") + c;
};
const capitulo = (arq) => {
  const c = ler(arq), m = c.match(/^\/\/ partes: (.+)$/m);
  if (!m) return c;
  const partes = m[1].trim().split(/\s+/).map((n) => `PARTES[${JSON.stringify(path.basename(n))}] = (() => {\n${ler(path.join(path.dirname(arq), n + ".js"))}\nreturn doTrecho(planos);\n})();`);
  return ["const PARTES = {}, POSES_BASE = { ...POSES };\nconst doTrecho = (planos) => { const minhas = { ...POSES }; for (const k of Object.keys(POSES)) delete POSES[k]; Object.assign(POSES, POSES_BASE); return planos.map((p) => ({ ...p, d: (...a) => { const antes = { ...POSES }; Object.assign(POSES, minhas); try { return p.d(...a); } finally { for (const k of Object.keys(POSES)) delete POSES[k]; Object.assign(POSES, antes); } } })); };", ...partes, fs.readFileSync(path.join(__dirname, "livros/capitulo.js"), "utf8"), c].join("\n");
};
const pedido = process.env.PEDIDO ? `\nconst PEDIDO = ${JSON.stringify(process.env.PEDIDO)};\n${fs.readFileSync(path.join(__dirname, "pedido.js"), "utf8")}` : "";
const codigo = fs.readFileSync(path.join(__dirname, "filme.js"), "utf8") + "\n" + capitulo(path.resolve(roteiro)) + pedido;
if (modo === "planos") {
  const planos = new Function("window", codigo + "\nreturn planos;")({ FORMATO: process.env.FORMATO });
  fs.writeFileSync(resto[0], JSON.stringify(planos.map(({ d, ...p }) => p), null, 1));
  process.exit();
}
if (modo === "codigo") {
  fs.writeFileSync(resto[0], codigo);
  process.exit();
}
const [tempos, pasta, parte, partes, ...amostra] = resto;
const saida = path.resolve(pasta);
fs.mkdirSync(saida, { recursive: true });
const fonte = (n) => "data:font/woff2;base64," + fs.readFileSync(path.join(RAIZ, "src/assets/fontes", n)).toString("base64");
const simbolo = "data:image/png;base64," + fs.readFileSync(path.join(RAIZ, "public/simbolo.png")).toString("base64");
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url("${fonte("inter-latin-wght-normal.woff2")}") format("woff2-variations"); font-weight: 100 900; }
@font-face { font-family: Literata; src: url("${fonte("literata-latin-wght-normal.woff2")}") format("woff2-variations"); font-weight: 200 900; }
* { margin: 0; } html, body { width: ${TELA[0]}px; height: ${TELA[1]}px; overflow: hidden; background: #000; } svg { position: absolute; inset: 0; }
#legenda { position: absolute; left: 120px; width: 790px; top: 1262px; height: 300px; display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: 0 20px; font: 700 66px/1.24 Literata; color: #fff; text-align: center; -webkit-text-stroke: 12px #140c06; paint-order: stroke fill; }
#legenda span { display: inline-block; } #legenda .a { color: #ffd15c; transform: translateY(-5px); }
#ref { position: absolute; left: 120px; width: 790px; top: 1576px; text-align: center; font: 700 34px Inter; color: #ffe2a0; -webkit-text-stroke: 7px #140c06; paint-order: stroke fill; }
${DEITADO ? "#legenda { left: 80px; width: 1760px; top: 868px; height: 150px; font-size: 56px; -webkit-text-stroke-width: 10px; } #ref { left: 200px; width: 1520px; top: 1022px; font-size: 26px; -webkit-text-stroke-width: 6px; }" : ""}
</style></head><body><svg id="tela" xmlns="http://www.w3.org/2000/svg" width="${TELA[0]}" height="${TELA[1]}" viewBox="${DEITADO ? "-484 168 2048 1152" : "0 0 1080 1920"}"></svg><div id="legenda"></div><div id="ref"></div>
<script>window.FORMATO = "${DEITADO ? "deitado" : ""}";
${codigo.replaceAll("SIMBOLO", simbolo)}\nwindow.iniciar = (dados) => window.montar(dados, planos);</script></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: TELA[0], height: TELA[1] } });
  p.on("pageerror", (e) => { console.error(e.message); process.exitCode = 1; });
  await p.setContent(html, { waitUntil: "load" });
  await p.evaluate(async () => { await document.fonts.load("700 60px Literata"); await document.fonts.load("700 34px Inter"); });
  await p.evaluate((d) => window.iniciar(d), JSON.parse(fs.readFileSync(tempos, "utf8")));
  const total = await p.evaluate(() => window.total), FPS = 30;
  const lista = amostra.length ? amostra.map(Number) : Array.from({ length: Math.ceil(total * FPS) }, (_, i) => i);
  for (const i of lista) {
    if (!amostra.length && i % Number(partes) !== Number(parte)) continue;
    await p.evaluate((t) => window.quadro(t), amostra.length ? i : i / FPS);
    await p.screenshot({ path: path.join(saida, amostra.length ? `a${String(Math.round(i * 100)).padStart(6, "0")}.jpg` : `q${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
  }
  await b.close();
})();
