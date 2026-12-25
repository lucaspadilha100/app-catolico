import { readFileSync } from "node:fs";
import { request } from "node:https";

const V = "v23.0", token = process.env.IG_TOKEN.trim(), id = process.env.IG_USER_ID.trim();
const graph = `https://graph.${token.startsWith("IG") ? "instagram" : "facebook"}.com/${V}`;
const limpo = (x) => String(x).replaceAll(token, "***").replaceAll(id, "ID");
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const enviar = (url, headers, corpo) => new Promise((ok, erro) => {
  const r = request(url, { method: "POST", headers }, (res) => { let s = ""; res.on("data", (x) => (s += x)); res.on("end", () => ok([res.statusCode, s])); });
  r.on("error", erro); r.end(corpo);
});
console.log("host", graph);
for (const [nome, arq, cabecalhos] of [
  ["pequeno", "/tmp/pequeno.mp4", {}],
  ["pequeno com tipo", "/tmp/pequeno.mp4", { "Content-Type": "application/octet-stream" }],
  ["medio", "/tmp/medio.mp4", {}],
  ["grande", "/tmp/grande.mp4", {}],
]) {
  try {
    const corpo = readFileSync(arq), t0 = Date.now();
    const c = await (await fetch(`${graph}/${id}/media`, { method: "POST", body: new URLSearchParams({ media_type: "REELS", upload_type: "resumable", caption: "prova", access_token: token }) })).json();
    console.log(`\n== ${nome} ${(corpo.length / 1e6).toFixed(1)} MB`, limpo(JSON.stringify(c)));
    const [st, s] = await enviar(c.uri ?? `https://rupload.facebook.com/ig-api-upload/${V}/${c.id}`, { Authorization: `OAuth ${token}`, offset: "0", file_size: String(corpo.length), "Content-Length": corpo.length, ...cabecalhos }, corpo);
    console.log(st, limpo(s), ((Date.now() - t0) / 1000).toFixed(0) + " s");
    for (let i = 0; i < 24; i++) {
      const e = await (await fetch(`${graph}/${c.id}?fields=status_code,status,video_status&access_token=${encodeURIComponent(token)}`)).json();
      if (i === 0 || e.status_code !== "IN_PROGRESS") console.log(limpo(JSON.stringify(e)));
      if (e.status_code !== "IN_PROGRESS") break;
      await esperar(10000);
    }
  } catch (e) { console.log(nome, limpo(e.message)); }
}
// segunda rodada
