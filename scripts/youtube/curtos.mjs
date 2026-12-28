import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { capituloDoDia, gradeDoDia } from "../redes/grade.mjs";
import { enviarVideo, temChaves } from "./api.mjs";

const SITE = "https://minhaigrejinha.vercel.app";
const CONFIG = "docs/marca/filmes/youtube.json";
const DIAS_NO_REGISTRO = 30;
const TITULO_MAXIMO = 100;

const diaPorExtenso = (data) => new Date(`${data}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", timeZone: "UTC" });

function encurtar(texto, maximo) {
  if (texto.length <= maximo) return texto;
  const inicio = texto.slice(0, maximo + 1);
  const fim = Math.max(...[". ", "? ", "! ", ": ", "; ", ", "].map((p) => inicio.lastIndexOf(p)));
  if (fim >= 25) return inicio.slice(0, inicio[fim] === "?" || inicio[fim] === "!" ? fim + 1 : fim);
  return inicio.slice(0, inicio.lastIndexOf(" ")).replace(/[\s,.;:]+$/, "");
}

export function tituloDoCurto(chave, legenda, data) {
  const linhas = legenda.split("\n").map((l) => l.trim()).filter(Boolean);
  const passagem = linhas.find((l) => /^(Mt|Mc|Lc|Jo) \d+,/.test(l));
  const slot = chave.split("#")[0];
  const base = passagem && slot === "evangelho" ? `Evangelho do dia narrado: ${passagem}, ${diaPorExtenso(data)}` : linhas[0];
  return encurtar((base ?? "Minha Igrejinha").replace(/[<>]/g, "").replace(/\.$/, ""), TITULO_MAXIMO);
}

export function dadosDoCurto(chave, { legenda }, data, paraCriancas, sai = 0, agora = Date.now()) {
  if (typeof paraCriancas !== "boolean") throw new Error("falta decidir em docs/marca/filmes/youtube.json se é feito para crianças");
  const texto = legenda.replace(/ ?#crian[cç]as\b/giu, "");
  const hashtags = texto.match(/#[\p{L}\d_]+/gu) ?? [];
  return {
    snippet: {
      title: tituloDoCurto(chave, legenda, data),
      description: texto.replaceAll("O link está no perfil.", SITE).replace(/[<>]/g, "").slice(0, 4000),
      tags: [...new Set([...hashtags.map((h) => h.slice(1)), "Minha Igrejinha", "católico"])],
      categoryId: "27",
      defaultLanguage: "pt-BR",
      defaultAudioLanguage: "pt-BR",
    },
    status: { ...(sai > agora ? { privacyStatus: "private", publishAt: new Date(sai).toISOString() } : { privacyStatus: "public" }), selfDeclaredMadeForKids: paraCriancas, embeddable: true, license: "youtube" },
  };
}

export function curtosQueFaltam(dias, enviados, agora = Date.now()) {
  return dias.flatMap(({ data, publicados }) =>
    gradeDoDia(data, publicados, capituloDoDia(data), agora).filter(({ chave }) => !enviados[`${data}/${chave}`]),
  );
}

async function principal(pasta, registroEm) {
  if (!temChaves()) return console.log("YouTube: faltam as chaves do YouTube.");
  const registro = existsSync(registroEm) ? JSON.parse(readFileSync(registroEm, "utf8")) : {};
  const { paraCriancas, ligado } = JSON.parse(readFileSync(CONFIG, "utf8"));
  if (ligado !== true) return console.log("YouTube: o envio automático espera o sim do dono.");
  const dias = readdirSync(pasta)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => ({ data: f.slice(0, 10), publicados: JSON.parse(readFileSync(join(pasta, f), "utf8")) }));
  const limite = new Date(Date.now() - DIAS_NO_REGISTRO * 86400000).toISOString().slice(0, 10);
  registro.curtos = Object.fromEntries(Object.entries(registro.curtos ?? {}).filter(([k]) => k >= limite));
  const temporarios = "/tmp/curtos";
  mkdirSync(temporarios, { recursive: true });
  let falhas = 0;
  for (const { data, chave, item, sai } of curtosQueFaltam(dias, registro.curtos)) {
    const arquivo = join(temporarios, "video.mp4");
    try {
      const r = await fetch(item.video);
      if (!r.ok) throw new Error(`o vídeo não abriu (${r.status})`);
      writeFileSync(arquivo, Buffer.from(await r.arrayBuffer()));
      const dados = dadosDoCurto(chave, item, data, paraCriancas, sai);
      const { id } = await enviarVideo(arquivo, dados);
      registro.curtos[`${data}/${chave}`] = { id, em: new Date().toISOString() };
      writeFileSync(registroEm, JSON.stringify(registro, null, 1));
      console.log(`YouTube: ${dados.snippet.title}, ${dados.status.publishAt ? `marcado para ${dados.status.publishAt}` : "público"}. https://youtu.be/${id}`);
    } catch (e) {
      falhas++;
      console.log(`::error::${data}/${chave}: ${e.message}`);
    } finally {
      rmSync(arquivo, { force: true });
    }
  }
  if (falhas) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await principal(process.argv[2], process.argv[3]);
