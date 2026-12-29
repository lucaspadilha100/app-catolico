// node scripts/instagram/falas-dos-dias.mjs <AAAA-MM-DD> <AAAA-MM-DD> <saida.json> [porta]: as falas narradas de cada dia (Evangelho e santo), as mesmas que o robô vai pedir no dia
import { spawn } from "node:child_process";
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const [, , de, ate, saida, porta = "5230"] = process.argv;
const dias = [];
for (let d = new Date(`${de}T00:00:00Z`); d <= new Date(`${ate}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + 1)) dias.push(d.toISOString().slice(0, 10));
const conheca = "docs/marca/instagram/conheca";
const comConheca = existsSync(conheca) ? readdirSync(conheca).map((p) => p.slice(0, 10)) : [];

const servidor = spawn("npx", ["vite", "--port", porta, "--strictPort"], { stdio: "ignore", detached: true });
try {
  for (let i = 0; i < 60; i++) {
    if (await fetch(`http://localhost:${porta}/`).then((r) => r.ok, () => false)) break;
    await new Promise((ok) => setTimeout(ok, 1000));
  }
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  await pagina.goto(`http://localhost:${porta}/`, { waitUntil: "networkidle", timeout: 90000 });
  const falas = await pagina.evaluate(
    async ([dias, comConheca]) => {
      const datas = await import("/src/liturgia/datas.ts");
      const { diaLiturgico } = await import("/src/liturgia/calendario.ts");
      const { carregarLecionario, leiturasDoDia } = await import("/src/liturgia/lecionario.ts");
      const { evangelhoDaMissa } = await import("/src/components/Reflexao.tsx");
      const { textoDaReferencia } = await import("/src/biblia/texto.ts");
      const { santosDaDataMMDD, lembradosDaDataMMDD } = await import("/src/santos/santos.ts");
      const { santosDoDia } = await import("/src/divulgacao/santosDoDia.ts");
      const { narracaoDoEvangelho, narracaoDoSanto } = await import("/src/divulgacao/narracao.ts");
      const lecionario = await carregarLecionario();
      const out = {};
      for (const iso of dias) {
        const d = datas.deIso(iso);
        const l = diaLiturgico(d);
        const canonica = evangelhoDaMissa(leiturasDoDia(l, lecionario)[0]);
        const texto = canonica ? (await textoDaReferencia(canonica)).flatMap((t) => t.versiculos.map((v) => v.texto)).join(" ") : "";
        const mmdd = iso.slice(5).replace("-", "");
        const [doDia, lembrados] = await Promise.all([santosDaDataMMDD(mmdd), lembradosDaDataMMDD(mmdd)]);
        const santo = comConheca.includes(iso) ? null : santosDoDia(doDia, lembrados, ["solenidade", "dia-santo"].includes(l.celebracao?.grau ?? "")).reel;
        out[iso] = [...(texto ? narracaoDoEvangelho(canonica, texto).falas : []), ...(santo ? narracaoDoSanto(santo, datas.diaEMes(d)).falas : [])];
      }
      return out;
    },
    [dias, comConheca],
  );
  await navegador.close();
  writeFileSync(saida, JSON.stringify(falas, null, 1));
  const todas = Object.values(falas).flat();
  console.log(`${dias.length} dias, ${todas.length} falas, ${new Set(todas).size} diferentes, ${todas.join("").length} letras`);
} finally {
  try {
    process.kill(-servidor.pid);
  } catch {}
}
