import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { curtosQueFaltam } from "../youtube/curtos.mjs";
import { canalDoTikTok, comoFoi, criarPost, guardarVideo, temChave } from "./buffer.mjs";

const CONFIG = "docs/marca/filmes/tiktok.json";
const PEDIDO = "docs/marca/filmes/tiktok-pedido.json";
const DIAS_NO_REGISTRO = 30;
const LEGENDA_MAXIMA = 2200;
const NA_FILA = 8;
const MINUTOS_ENTRE_POSTS = 40;
const MINUTO = 60000;

export function legendaDoTikTok(legenda) {
  const texto = legenda.replace(/ ?#crian[cç]as\b/giu, "").replaceAll("O link está no perfil.", "App Minha Igrejinha, grátis: minhaigrejinha.vercel.app").trim();
  if (texto.length <= LEGENDA_MAXIMA) return texto;
  const hashtags = (texto.match(/#[\p{L}\d_]+/gu) ?? []).slice(0, 5).join(" ");
  const corpo = texto.slice(0, LEGENDA_MAXIMA - hashtags.length - 4);
  return `${corpo.slice(0, Math.max(corpo.lastIndexOf("\n"), corpo.lastIndexOf(". ") + 1))}\n\n${hashtags}`.trim();
}

export function horarios(quantos, ultimo, agora) {
  const primeiro = Math.max(agora + 5 * MINUTO, ultimo + MINUTOS_ENTRE_POSTS * MINUTO);
  return Array.from({ length: quantos }, (_, i) => new Date(primeiro + i * MINUTOS_ENTRE_POSTS * MINUTO).toISOString());
}

export const pedido = (canal, video, legenda, quando) => ({
  channelId: canal,
  text: legendaDoTikTok(legenda),
  schedulingType: "automatic",
  assets: [{ video: { id: video, metadata: { thumbnailOffset: 1500 } } }],
  ...(quando ? { mode: "customScheduled", dueAt: quando } : { mode: "addToQueue", saveToDraft: true }),
});

async function conferirPublicados(registro, registroEm) {
  let recusados = 0;
  for (const [chave, e] of Object.entries(registro.enviados)) {
    if (e.link || e.erro || Date.parse(e.sai) > Date.now() - 10 * MINUTO) continue;
    try {
      const { situacao, link, erro } = await comoFoi(e.id);
      if (link) e.link = link;
      if (erro) {
        e.erro = erro;
        recusados++;
      }
      console.log(`${erro ? "::error::" : ""}TikTok: ${chave}, ${situacao} ${link ?? erro ?? ""}`.trim());
    } catch (falha) {
      console.log(`::warning::TikTok: não deu para conferir ${chave}: ${falha.message}`);
      break;
    }
  }
  writeFileSync(registroEm, JSON.stringify(registro, null, 1));
  return recusados;
}

async function principal(pasta, registroEm, teste) {
  if (!temChave()) return console.log("TikTok: falta a chave do Buffer.");
  if (!teste && JSON.parse(readFileSync(CONFIG, "utf8")).ligado !== true) return console.log("TikTok: o envio automático espera o sim do dono.");
  const registro = existsSync(registroEm) ? JSON.parse(readFileSync(registroEm, "utf8")) : {};
  const limite = new Date(Date.now() - DIAS_NO_REGISTRO * 86400000).toISOString().slice(0, 10);
  registro.enviados = Object.fromEntries(Object.entries(registro.enviados ?? {}).filter(([k]) => k >= limite));
  let falhas = teste ? 0 : await conferirPublicados(registro, registroEm);
  const dias = readdirSync(pasta)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => ({ data: f.slice(0, 10), publicados: JSON.parse(readFileSync(join(pasta, f), "utf8")) }));
  const marcados = Object.values(registro.enviados).map((e) => Date.parse(e.sai)).filter((t) => t > Date.now());
  const faltam = teste ? [JSON.parse(readFileSync(PEDIDO, "utf8"))] : curtosQueFaltam(dias, registro.enviados).slice(0, Math.max(0, NA_FILA - marcados.length));
  if (!faltam.length) {
    console.log("TikTok: nada novo para enviar.");
    if (falhas) process.exitCode = 1;
    return;
  }
  const canal = await canalDoTikTok();
  const quando = horarios(faltam.length, Math.max(0, ...marcados), Date.now());
  for (const [i, { data, chave, item }] of faltam.entries()) {
    try {
      const video = await guardarVideo(item.video, canal.organizacao, `${data}-${chave.replace(/\W/g, "-")}.mp4`);
      const id = await criarPost(pedido(canal.id, video, item.legenda, teste ? null : quando[i]));
      console.log(`TikTok: ${data}/${chave}, ${teste ? "rascunho no Buffer" : `sai ${quando[i]}`} (${id})`);
      if (teste) continue;
      registro.enviados[`${data}/${chave}`] = { id, sai: quando[i] };
      writeFileSync(registroEm, JSON.stringify(registro, null, 1));
    } catch (e) {
      falhas++;
      console.log(`::error::${data}/${chave}: ${e.message}`);
    }
  }
  if (falhas) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await principal(process.argv[2], process.argv[3], process.env.TESTE === "true");
