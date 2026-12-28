import { closeSync, openSync, readFileSync, readSync, statSync } from "node:fs";

const PEDACO = 16 * 1024 * 1024;
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

export const temChaves = () => ["YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"].every((n) => process.env[n]?.trim());

async function entrar() {
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: process.env.YT_CLIENT_ID.trim(),
      client_secret: process.env.YT_CLIENT_SECRET.trim(),
      refresh_token: process.env.YT_REFRESH_TOKEN.trim(),
      grant_type: "refresh_token",
    }),
  });
  const json = await r.json().catch(() => ({}));
  if (!json.access_token) throw new Error(`YouTube não aceitou as chaves: ${json.error ?? r.status} ${json.error_description ?? ""}`);
  return json.access_token;
}

async function lerErro(r) {
  const json = await r.json().catch(() => ({}));
  return `${r.status} ${json.error?.errors?.[0]?.reason ?? ""} ${json.error?.message ?? ""}`.trim();
}

async function abrirEnvio(token, dados, tamanho) {
  const r = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Length": String(tamanho), "X-Upload-Content-Type": "video/mp4" },
    body: JSON.stringify(dados),
  });
  const destino = r.headers.get("location");
  if (!r.ok || !destino) throw new Error(`YouTube não abriu o envio: ${await lerErro(r)}`);
  return destino;
}

async function mandarPedacos(destino, arquivo, tamanho) {
  const fd = openSync(arquivo, "r");
  try {
    let inicio = 0;
    let falhas = 0;
    let perguntar = false;
    for (;;) {
      const n = perguntar ? 0 : Math.min(PEDACO, tamanho - inicio);
      const corpo = Buffer.alloc(n);
      if (n) readSync(fd, corpo, 0, n, inicio);
      const faixa = perguntar ? `bytes */${tamanho}` : `bytes ${inicio}-${inicio + n - 1}/${tamanho}`;
      const r = await fetch(destino, { method: "PUT", headers: { "Content-Range": faixa }, body: corpo, redirect: "manual" }).catch(() => null);
      if (r?.status === 200 || r?.status === 201) return (await r.json()).id;
      if (r?.status === 308) {
        const chegou = r.headers.get("range")?.match(/-(\d+)$/)?.[1];
        const novo = chegou ? Number(chegou) + 1 : 0;
        if (novo > inicio) falhas = 0;
        inicio = novo;
        perguntar = false;
        continue;
      }
      if (r && r.status < 500 && r.status !== 429) throw new Error(`YouTube recusou o vídeo: ${await lerErro(r)}`);
      if (++falhas > 6) throw new Error("YouTube não respondeu ao envio do vídeo.");
      await esperar(Math.min(60000, 2000 * 2 ** falhas));
      perguntar = true;
    }
  } finally {
    closeSync(fd);
  }
}

export async function mudarVideo(id, partes) {
  const token = await entrar();
  const r = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=${Object.keys(partes).join(",")}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ id, ...partes }),
  });
  if (!r.ok) throw new Error(`YouTube não mudou o vídeo ${id}: ${await lerErro(r)}`);
}

export async function enviarVideo(arquivo, dados, capa) {
  const token = await entrar();
  const tamanho = statSync(arquivo).size;
  const id = await mandarPedacos(await abrirEnvio(token, dados, tamanho), arquivo, tamanho);
  let aviso = null;
  if (capa) {
    const r = await fetch(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "image/jpeg" },
      body: readFileSync(capa),
    }).catch((e) => ({ ok: false, status: e.message, json: async () => ({}) }));
    if (!r.ok) aviso = `a capa não entrou: ${await lerErro(r)}`;
  }
  return { id, aviso };
}
