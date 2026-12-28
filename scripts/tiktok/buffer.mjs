const API = "https://api.buffer.com";
const ENVIO = "https://uploads.buffer.com/uploads/url";
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

export const temChave = () => Boolean(process.env.BUFFER_API_KEY?.trim());
const cabecalho = () => ({ Authorization: `Bearer ${process.env.BUFFER_API_KEY.trim()}`, "Content-Type": "application/json" });

async function perguntar(query, variables = {}) {
  const r = await fetch(API, { method: "POST", headers: cabecalho(), body: JSON.stringify({ query, variables }) });
  const json = await r.json().catch(() => ({}));
  if (!r.ok || json.errors?.length) throw new Error(`Buffer: ${r.status} ${json.errors?.map((e) => e.message).join("; ") ?? ""}`.trim());
  return json.data;
}

export async function canalDoTikTok() {
  const { account } = await perguntar("query { account { organizations { id } } }");
  for (const { id: organizacao } of account.organizations) {
    const { channels } = await perguntar("query($o: OrganizationId!) { channels(input: { organizationId: $o }) { id name service isDisconnected isQueuePaused } }", { o: organizacao });
    const canal = channels.find((c) => c.service === "tiktok");
    if (canal?.isDisconnected) throw new Error("o TikTok está desconectado no Buffer: entrar em buffer.com e reconectar");
    if (canal) return { ...canal, organizacao };
  }
  throw new Error("não há TikTok conectado no Buffer");
}

export async function guardarVideo(url, organizacao, nome) {
  const r = await fetch(ENVIO, { method: "POST", headers: { ...cabecalho(), Prefer: "wait=30" }, body: JSON.stringify({ url, metadata: { filename: nome, organizationId: organizacao } }) });
  const json = await r.json().catch(() => ({}));
  if (!r.ok || !json.id) throw new Error(`Buffer não recebeu o vídeo: ${r.status} ${json.message ?? ""}`);
  let { status } = json;
  for (let i = 0; i < 30 && status !== "ready"; i++) {
    if (status === "failed") throw new Error("Buffer não conseguiu ler o vídeo");
    await esperar(10000);
    const d = await perguntar("query($o: OrganizationId!, $i: [AssetId!]) { assets(input: { organizationId: $o, ids: $i }) { edges { node { id status } } } }", { o: organizacao, i: [json.id] });
    status = d.assets.edges[0]?.node.status;
  }
  if (status !== "ready") throw new Error("o vídeo não ficou pronto no Buffer");
  return json.id;
}

export async function criarPost(input) {
  const { createPost } = await perguntar("mutation($i: CreatePostInput!) { createPost(input: $i) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }", { i: input });
  if (!createPost.post) throw new Error(`Buffer recusou o post: ${createPost.message}`);
  return createPost.post.id;
}

export async function comoFoi(id) {
  const { post } = await perguntar("query($i: PostId!) { post(input: { id: $i }) { status externalLink error { message } } }", { i: id });
  return { situacao: post.status, link: post.externalLink, erro: post.error?.message };
}
