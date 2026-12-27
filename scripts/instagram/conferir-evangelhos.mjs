// node scripts/instagram/conferir-evangelhos.mjs [de] [até] [porta]: aponta os dias em que o Evangelho em desenho não tem roteiro próprio ou em que o texto do roteiro difere do Evangelho do dia
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "../..");
const FILME = join(RAIZ, "scripts/instagram/especial/filme");
const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
const de = process.argv[2] ?? hoje;
const ate = process.argv[3] ?? "2027-12-31";
const porta = Number(process.argv[4] ?? 5260);
const dias = [];
for (let t = Date.parse(`${de}T00:00:00Z`); t <= Date.parse(`${ate}T00:00:00Z`); t += 864e5) dias.push(new Date(t).toISOString().slice(0, 10));

const servidor = spawn("npx", ["vite", "--port", String(porta), "--strictPort"], { cwd: RAIZ, stdio: "ignore", detached: true });
const semAcento = (t) => t.normalize("NFD").replace(/\p{Mn}/gu, "").toLowerCase();
const letras = (t) => semAcento(t).replace(/[^a-z0-9]/g, "");

try {
  for (let i = 0; i < 90; i++) {
    if (await fetch(`http://localhost:${porta}/`).then((r) => r.ok, () => false)) break;
    await new Promise((ok) => setTimeout(ok, 1000));
  }
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  await pagina.goto(`http://localhost:${porta}/`, { waitUntil: "domcontentloaded", timeout: 180000 });
  const lista = await pagina.evaluate(async (dias) => {
    const datas = await import("/src/liturgia/datas.ts");
    const { diaLiturgico } = await import("/src/liturgia/calendario.ts");
    const { carregarLecionario, leiturasDoDia } = await import("/src/liturgia/lecionario.ts");
    const { evangelhoDaMissa } = await import("/src/components/Reflexao.tsx");
    const { textoDaReferencia } = await import("/src/biblia/texto.ts");
    const lecionario = await carregarLecionario();
    const saida = [];
    for (const data of dias) {
      const missa = leiturasDoDia(diaLiturgico(datas.deIso(data)), lecionario)[0];
      const canonica = evangelhoDaMissa(missa);
      const ref = missa?.leituras.find((x) => x.tipo === "evangelho" && !x.ou && x.forma !== "breve")?.referencia ?? "";
      const texto = canonica ? (await textoDaReferencia(canonica)).flatMap((t) => t.versiculos.map((v) => v.texto)).join(" ") : "";
      saida.push({ data, ref, texto: (texto.replace(/\s+/g, " ").match(/[^.!?]+(?:[.!?]+["”’']*\s*|$)/g) ?? [texto]).join("") });
    }
    return saida;
  }, dias);
  await navegador.close();

  const pasta = mkdtempSync(join(tmpdir(), "evangelhos-"));
  const dito = {};
  const erros = [];
  const recortes = [];
  let certos = 0;
  for (const { data, ref, texto } of lista) {
    const especial = join(RAIZ, "docs/marca/instagram/especiais", data, "especial.json");
    if (existsSync(especial) && JSON.parse(readFileSync(especial, "utf8")).some((i) => (i.video ?? "").includes("desenho"))) {
      certos++;
      continue;
    }
    const nome = semAcento(ref).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const roteiro = join(FILME, "roteiros", `${nome}.js`);
    if (!existsSync(roteiro)) {
      try {
        const fala = join(pasta, `${data}.txt`);
        writeFileSync(fala, texto);
        execFileSync("python3", [join(FILME, "recorte.py"), ref, fala, join(pasta, data)], { stdio: "ignore" });
        recortes.push(data);
      } catch {
        erros.push(`${data}  ${ref || "sem Evangelho"}: sem roteiro próprio (${nome}.js) nem trecho de capítulo`);
      }
      continue;
    }
    if (dito[nome] === undefined) {
      const planos = join(pasta, `${nome}.json`);
      execFileSync("node", [join(FILME, "quadros.cjs"), "planos", roteiro, planos], { stdio: "ignore" });
      dito[nome] = letras(JSON.parse(readFileSync(planos, "utf8")).slice(1, -1).map((p) => p.t).join(" "));
    }
    if (dito[nome] === letras(texto)) certos++;
    else erros.push(`${data}  ${ref}: o texto de ${nome}.js não é o do Evangelho do dia`);
  }
  console.log(`De ${de} a ${ate}: ${certos} de ${lista.length} dias com roteiro próprio certo`);
  if (recortes.length) console.log(`Com trecho de capítulo já desenhado: ${recortes.join(", ")}`);
  for (const e of erros) console.log(e);
  process.exitCode = erros.length ? 1 : 0;
} finally {
  try {
    process.kill(-servidor.pid);
  } catch {
    servidor.kill();
  }
}
