// node scripts/instagram/especial/filme/evangelhos.mjs <AAAA-MM-DD> <dias>: o Evangelho de cada dia, versículo a versículo, no texto da nossa Bíblia
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const [, , ini, n] = process.argv;
const porta = 5301;
const servidor = spawn("npx", ["vite", "--port", String(porta), "--strictPort"], { stdio: "ignore", detached: true });
for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://localhost:${porta}/`)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 1000)); }
const b = await chromium.launch(); const p = await b.newPage();
await p.addInitScript(() => localStorage.setItem("santinho-preferencias", JSON.stringify({ boasVindas: true })));
await p.goto(`http://localhost:${porta}/`, { waitUntil: "networkidle", timeout: 90000 });
const r = await p.evaluate(async ([ini, n]) => {
  const datas = await import("/src/liturgia/datas.ts");
  const { diaLiturgico } = await import("/src/liturgia/calendario.ts");
  const { carregarLecionario, leiturasDoDia } = await import("/src/liturgia/lecionario.ts");
  const { evangelhoDaMissa } = await import("/src/components/Reflexao.tsx");
  const { textoDaReferencia } = await import("/src/biblia/texto.ts");
  const lec = await carregarLecionario();
  const out = [];
  let d = datas.deIso(ini);
  for (let i = 0; i < n; i++) {
    const l = diaLiturgico(d);
    const m = leiturasDoDia(l, lec);
    const can = evangelhoDaMissa(m[0]);
    const ev = m[0]?.leituras.find((x) => x.tipo === "evangelho" && !x.ou && x.forma !== "breve");
    const vs = can ? (await textoDaReferencia(can)).flatMap((t) => t.versiculos.map((v) => ({ c: v.capitulo, v: v.versiculo, t: v.texto }))) : [];
    out.push({ data: datas.paraIso ? datas.paraIso(d) : String(d), nome: l.celebracao?.nome ?? l.nome ?? "", ref: ev?.referencia, can, vs });
    d = new Date(d.getTime() + 86400000);
  }
  return out;
}, [ini, Number(n)]);
console.log(JSON.stringify(r, null, 1));
await b.close(); try { process.kill(-servidor.pid); } catch {}
