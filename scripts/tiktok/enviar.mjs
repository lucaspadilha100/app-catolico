import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { capituloDoDia, gradeDoDia } from "../redes/grade.mjs";
import { canalDoTikTok, comoFoi, criarPost, guardarVideo, temChave } from "./buffer.mjs";

const CONFIG = "docs/marca/filmes/tiktok.json";
const PEDIDO = "docs/marca/filmes/tiktok-pedido.json";
const DIAS_NO_REGISTRO = 30;
const LEGENDA_MAXIMA = 2200;
const SEGUNDOS_MAXIMOS = 595;
const MINUTO = 60000;

export function legendaDoTikTok(legenda) {
  const texto = legenda.replace(/ ?#crian[cç]as\b/giu, "").replaceAll("O link está no perfil.", "App Minha Igrejinha, grátis: minhaigrejinha.vercel.app").trim();
  if (texto.length <= LEGENDA_MAXIMA) return texto;
  const hashtags = (texto.match(/#[\p{L}\d_]+/gu) ?? []).slice(0, 5).join(" ");
  const corpo = texto.slice(0, LEGENDA_MAXIMA - hashtags.length - 4);
  return `${corpo.slice(0, Math.max(corpo.lastIndexOf("\n"), corpo.lastIndexOf(". ") + 1))}\n\n${hashtags}`.trim();
}

export function videosQueFaltam(dias, enviados, agora = Date.now()) {
  return dias.flatMap(({ data, publicados }) => {
    const marcado = capituloDoDia(data);
    const cabe = marcado?.tiktok === false ? null : marcado;
    const feito = publicados.capitulo;
    const capitulo = cabe && feito?.video && feito.duracao <= SEGUNDOS_MAXIMOS && gradeDoDia(data, { novena: feito }, null, agora).length ? [{ data, chave: "capitulo", item: feito, sai: 0 }] : [];
    return [...capitulo, ...gradeDoDia(data, publicados, cabe, agora)].filter(({ chave }) => !enviados[`${data}/${chave}`]);
  });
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
  const faltam = teste ? [JSON.parse(readFileSync(PEDIDO, "utf8"))] : videosQueFaltam(dias, registro.enviados);
  if (!faltam.length) {
    console.log("TikTok: nada novo para enviar.");
    if (falhas) process.exitCode = 1;
    return;
  }
  const canal = await canalDoTikTok();
  for (const { data, chave, item, sai } of faltam) {
    try {
      const video = await guardarVideo(item.video, canal.organizacao, `${data}-${chave.replace(/\W/g, "-")}.mp4`);
      const quando = teste ? null : new Date(Math.max(sai, Date.now() + 5 * MINUTO)).toISOString();
      const id = await criarPost(pedido(canal.id, video, item.legenda, quando));
      console.log(`TikTok: ${data}/${chave}, ${teste ? "rascunho no Buffer" : `sai ${quando}`} (${id})`);
      if (teste) continue;
      registro.enviados[`${data}/${chave}`] = { id, sai: quando };
      writeFileSync(registroEm, JSON.stringify(registro, null, 1));
    } catch (e) {
      falhas++;
      console.log(`::error::${data}/${chave}: ${e.message}`);
    }
  }
  if (falhas) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await principal(process.argv[2], process.argv[3], process.env.TESTE === "true");
