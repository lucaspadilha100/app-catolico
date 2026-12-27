import { writeFileSync } from "node:fs";
import { credenciais } from "./api.mjs";

const { token, id } = credenciais();
const base = `https://graph.${token.startsWith("IG") ? "instagram" : "facebook"}.com/v23.0`;
const erros = {};

async function ler(caminho, parametros = {}) {
  const url = caminho.startsWith("http") ? caminho : `${base}${caminho}?${new URLSearchParams({ ...parametros, access_token: token })}`;
  const r = await fetch(url);
  const json = await r.json().catch(() => ({}));
  if (json.error) throw new Error(json.error.message);
  return json;
}
const tentar = async (nome, f) => {
  try {
    return await f();
  } catch (e) {
    const m = String(e.message).replaceAll(token, "***").slice(0, 200);
    (erros[nome] ??= {})[m] = (erros[nome][m] ?? 0) + 1;
    return null;
  }
};
const valores = (r) => Object.fromEntries((r?.data ?? []).map((m) => [m.name, m.total_value ?? m.values?.map((v) => (m.values.length > 1 ? [v.end_time, v.value] : v.value))]));

const conta = await tentar("conta", () => ler(`/${id}`, { fields: "username,followers_count,follows_count,media_count" }));
const posts = [];
for (let p = await tentar("posts", () => ler(`/${id}/media`, { fields: "id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count", limit: "50" })); p; ) {
  posts.push(...p.data);
  p = p.paging?.next && posts.length < 600 ? await tentar("posts", () => ler(p.paging.next)) : null;
}
const REELS = ["reach,views,likes,comments,saved,shares,total_interactions,ig_reels_avg_watch_time,ig_reels_video_view_total_time", "reach,likes,comments,saved,shares"];
const FEED = ["reach,views,likes,comments,saved,shares,total_interactions,follows,profile_visits", "reach,likes,comments,saved,shares"];
for (const m of posts) {
  m.caption = (m.caption ?? "").slice(0, 90);
  const tipo = m.media_product_type === "REELS" ? "reels" : "feed";
  for (const metric of tipo === "reels" ? REELS : FEED) {
    m.numeros = valores(await tentar(tipo, () => ler(`/${m.id}/insights`, { metric })));
    if (Object.keys(m.numeros).length) break;
  }
}
const stories = (await tentar("stories", () => ler(`/${id}/stories`, { fields: "id,timestamp,media_type" })))?.data ?? [];
for (const s of stories) s.numeros = valores(await tentar("story", () => ler(`/${s.id}/insights`, { metric: "reach,views,replies,navigation,follows,profile_visits" })));

const dia = 86400;
const agora = Math.floor(Date.now() / 1000);
const geral = {};
geral.alcancePorDia = valores(await tentar("alcance", () => ler(`/${id}/insights`, { metric: "reach", period: "day", since: String(agora - 29 * dia), until: String(agora) })));
geral.seguidoresPorDia = valores(await tentar("seguidores", () => ler(`/${id}/insights`, { metric: "follower_count", period: "day", since: String(agora - 29 * dia), until: String(agora) })));
for (const [nome, breakdown] of [["porTipo", "media_product_type"], ["porSeguidor", "follow_type"]])
  geral[nome] = valores(await tentar(nome, () => ler(`/${id}/insights`, { metric: "reach,views", period: "day", metric_type: "total_value", breakdown, since: String(agora - 14 * dia), until: String(agora) })));
geral.total = valores(await tentar("total", () => ler(`/${id}/insights`, { metric: "accounts_engaged,total_interactions,profile_links_taps,profile_views,website_clicks", period: "day", metric_type: "total_value", since: String(agora - 14 * dia), until: String(agora) })));
for (const breakdown of ["age", "gender", "city"])
  geral[breakdown] = valores(await tentar(breakdown, () => ler(`/${id}/insights`, { metric: "follower_demographics", period: "lifetime", metric_type: "total_value", breakdown })));

writeFileSync(process.argv[2], JSON.stringify({ em: new Date().toISOString(), conta, geral, posts, stories, erros }));
console.log(`${posts.length} posts lidos.`);
