// node inteiro.cjs [parte do caminho ...]: desenha, sem navegador, todas as cenas de todos os roteiros em quatro momentos e diz qual quebra
const fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const filtro = process.argv.slice(2);
const js = (d, ok = () => true) => fs.readdirSync(path.join(__dirname, d)).filter((n) => n.endsWith(".js") && ok(n)).map((n) => `${d}/${n}`);
const lista = [...js("roteiros"), ...["mc", "mt", "lc", "jo", "at", "gn", "ex"].flatMap((l) => js(`livros/${l}`, (n) => /^\d+\.js$/.test(n))), ...js("livros/ss", (n) => /^[a-z]+\.js$/.test(n)), ...js("curtas", (n) => !n.startsWith("pecas-"))].filter((n) => !filtro.length || filtro.some((f) => n.includes(f)));
const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "inteiro-"));
const erros = [];
const CORES = new Set("none white black transparent currentColor red gold inherit".split(" "));
const corRuim = (s) => { for (const [, c] of s.matchAll(/(?:fill|stroke|stop-color)="([^"]*)"/g)) if (!/^(#[0-9a-f]{3,8}|url\(#[^)]+\)|rgba?\([^)]+\)|hsla?\([^)]+\))$/i.test(c) && !CORES.has(c)) return `cor que não existe: "${c}"`; return ""; };
for (const n of lista) {
  const codigo = path.join(pasta, "c.js");
  try {
    execFileSync("node", [path.join(__dirname, "quadros.cjs"), "codigo", path.join(__dirname, n), codigo]);
    const planos = new Function("window", fs.readFileSync(codigo, "utf8") + "\nreturn planos;")({});
    planos.forEach((p, i) => {
      const dur = p.mudo ?? Math.max(1.2, p.t.length / 15), vistos = new Set();
      for (const u of [0.02, 0.3, 0.6, 0.98]) {
        let ruim = "";
        try { const s = p.d(dur * u, dur); ruim = /NaN|undefined/.test(s) ? "tem NaN ou undefined no desenho" : corRuim(s); } catch (e) { ruim = e.message; }
        if (ruim && !vistos.has(ruim)) { vistos.add(ruim); erros.push(`${n} cena ${i} (${p.ref ?? ""} ${p.t.slice(0, 40)}): ${ruim}`); }
      }
    });
  } catch (e) { erros.push(`${n}: ${e.message.slice(0, 200)}`); }
}
fs.rmSync(pasta, { recursive: true, force: true });
console.log(`${lista.length} roteiros, ${erros.length} erros`);
erros.forEach((e) => console.log(e));
process.exit(erros.length ? 1 : 0);
