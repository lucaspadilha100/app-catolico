// node scripts/instagram/festas/festas.mjs <festas.json> <pasta das pinturas> [data ...]: o bom dia da festa (feed e story) e o story da oração em docs/marca/instagram/especiais/<data>/
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const [lista, pinturas, ...so] = process.argv.slice(2);
const raiz = join(import.meta.dirname, "../../..");
const url = (p) => pathToFileURL(resolve(p)).href;
const fonte = (n) => url(join(raiz, `src/assets/fontes/${n}-latin-wght-normal.woff2`));
const simbolo = url(join(raiz, "public/simbolo.png"));

const { obras, festas } = JSON.parse(readFileSync(lista, "utf8"));
const creditoDe = (id) => {
  const o = obras[id];
  if (!o) throw new Error(`Obra sem crédito: ${id}`);
  return `${o.autor}, ${o.obra}${o.data ? ` (${o.data})` : ""}. ${o.licenca ?? "Domínio público"}`;
};
const tipoDe = (id) => obras[id].tipo ?? "Pintura";
const html = join(resolve(pinturas), ".festa.html");
writeFileSync(html, readFileSync(join(import.meta.dirname, "festa.html"), "utf8").replace("LITERATA", fonte("literata")).replace("INTER", fonte("inter")));
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
await pagina.goto(url(html));

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const porExtenso = (d) => `${+d.slice(8) === 1 ? "1º" : +d.slice(8)} de ${MESES[+d.slice(5, 7) - 1]}`;

for (const f of festas) {
  if (so.length && !so.includes(f.data)) continue;
  const pasta = join(raiz, "docs/marca/instagram/especiais", f.data);
  mkdirSync(pasta, { recursive: true });
  const fotografar = async (nome, p) => {
    const medidas = await pagina.evaluate((x) => window.montar(x), { simbolo, ...p, foto: url(join(pinturas, `${p.obra}.jpg`)), credito: creditoDe(p.obra) });
    await pagina.locator("#arte").screenshot({ path: join(pasta, nome), type: "jpeg", quality: 88 });
    console.log(f.data, nome, JSON.stringify(medidas));
  };
  const itens = [], sufixo = f.sufixo ?? "";
  if (f.dia) {
    const { feed, story, ...d } = f.dia;
    const base = { rotulo: porExtenso(f.data), obra: f.obra, ...d };
    await fotografar(`post-dia${sufixo}.jpg`, { ...base, formato: "feed", enquadre: feed });
    await fotografar(`story-dia${sufixo}.jpg`, { ...base, formato: "story", enquadre: story ?? feed });
    itens.push({ slot: f.slot ?? "data", ...(f.substitui ? { substitui: true } : {}), nome: f.nome, feed: [`post-dia${sufixo}.jpg`], stories: [`story-dia${sufixo}.jpg`], legenda: [...f.legenda, `${tipoDe(f.obra)}: ${creditoDe(f.obra)}.`, f.hashtags].join("\n\n") });
  }
  if (f.oracao) {
    const { enquadre, ...o } = f.oracao;
    await fotografar(`story-oracao${sufixo}.jpg`, { rotulo: "Oração", obra: f.obra, ...o, formato: "oracao", enquadre });
    itens.push({ slot: "reflexao", nome: `Story: ${f.oracao.nome ?? f.oracao.titulo}`, feed: [], stories: [`story-oracao${sufixo}.jpg`], legenda: "" });
  }
  const arquivo = join(pasta, "especial.json");
  const atuais = existsSync(arquivo) ? JSON.parse(readFileSync(arquivo, "utf8")) : [];
  for (const i of itens) {
    const n = atuais.findIndex((a) => a.stories?.[0] === i.stories[0]);
    if (n >= 0) atuais[n] = i;
    else atuais.push(i);
  }
  writeFileSync(arquivo, JSON.stringify(atuais, null, 1));
  if (f.fontes) {
    const md = join(pasta, "fontes.md"), INICIO = `## Bom dia da festa e oração${sufixo && `: ${f.nome}`}`;
    const antes = existsSync(md) ? readFileSync(md, "utf8").split(/\n(?=#{1,2} )/).filter((b) => b.trimEnd() !== INICIO && !b.startsWith(`${INICIO}\n`)).join("\n").trimEnd() : "";
    const usadas = [...new Set([f.dia && f.obra, f.oracao && (f.oracao.obra ?? f.obra)].filter(Boolean))];
    writeFileSync(md, `${antes || `# Fontes: ${f.nome} (${f.data.split("-").reverse().join("/")})`}\n\n${INICIO}\n\n${[...f.fontes, ...usadas.map((o) => `${tipoDe(o)}: ${creditoDe(o)}. ${obras[o].url}`)].map((x) => `- ${x}`).join("\n")}\n`);
  }
}
await navegador.close();
