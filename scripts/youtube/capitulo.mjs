import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { enviarVideo, temChaves } from "./api.mjs";
import { HORA_DO_CAPITULO } from "../instagram/horarios.mjs";

const FILME = "scripts/instagram/especial/filme";
const FILA = "docs/marca/filmes/fila.json";
const CONFIG = "docs/marca/filmes/youtube.json";
const SAIDA = "/tmp/capitulo-youtube";
const DIAS_ANTES = 4;
const LIVROS = { mt: "Evangelho de Mateus", mc: "Evangelho de Marcos", lc: "Evangelho de Lucas", jo: "Evangelho de João", at: "Atos dos Apóstolos", gn: "Livro do Gênesis" };
const SEMANA_SANTA = {
  ramos: "Domingo de Ramos: a entrada em Jerusalém",
  segunda: "Segunda-feira Santa: o perfume de Betânia",
  terca: "Terça-feira Santa: um de vós me há de entregar",
  quarta: "Quarta-feira Santa: as trinta moedas",
  quinta: "Quinta-feira Santa: a Ceia do Senhor",
  sexta: "Sexta-feira Santa: a Paixão do Senhor",
  sabado: "Sábado Santo: o silêncio do sepulcro",
  pascoa: "Domingo de Páscoa: Jesus ressuscitou",
};

const [acao, registroEm] = process.argv.slice(2);
const teste = process.env.TESTE === "true";
const ligado = () => teste || JSON.parse(readFileSync(CONFIG, "utf8")).ligado === true;
const registro = () => (existsSync(registroEm) ? JSON.parse(readFileSync(registroEm, "utf8")) : {});

export function proximo(fila, enviados, agora = Date.now()) {
  return fila.find((x) => x.aprovado && !enviados[x.capitulo] && Date.parse(`${x.data}T00:00:00-03:00`) - agora < DIAS_ANTES * 86400000) ?? null;
}

export function dadosDoVideo(capitulo, legenda, { data, hora = HORA_DO_CAPITULO, paraCriancas, privado = false, agora = Date.now() }) {
  if (typeof paraCriancas !== "boolean") throw new Error("falta decidir em docs/marca/filmes/youtube.json se é feito para crianças");
  const [livro, cap] = capitulo.split("/");
  const partes = legenda.trim().split(/\n\s*\n/);
  const hashtags = partes.at(-1).split(/\s+/).filter((h) => h.startsWith("#"));
  const sai = Date.parse(`${data}T${hora}:00-03:00`);
  const santa = livro === "ss";
  const title = santa ? `${SEMANA_SANTA[cap]} | Semana Santa em desenho` : `${LIVROS[livro]}, Capítulo ${cap} | Bíblia em desenho`;
  return {
    snippet: {
      title: privado ? `Teste: ${title}` : title,
      description: [
        ...partes.slice(0, 2),
        santa ? "A Semana Santa em desenho, um vídeo por dia, do Domingo de Ramos ao Domingo de Páscoa. Inscreva-se para acompanhar." : "Os Evangelhos completos em desenho, um capítulo dia sim, dia não. Inscreva-se para acompanhar.",
        "A Bíblia inteira, grátis e sem anúncio, no app Minha Igrejinha:\nhttps://minhaigrejinha.vercel.app",
        "Instagram: @minhaigrejinhaapp",
        hashtags.slice(0, 5).join(" "),
      ].join("\n\n"),
      tags: [...(santa ? ["Semana Santa", SEMANA_SANTA[cap].split(":")[0], "Paixão de Cristo"] : [LIVROS[livro], `${LIVROS[livro]} capítulo ${cap}`]), "Bíblia em desenho", "Bíblia narrada", "Evangelho", "Bíblia católica", "Minha Igrejinha"],
      categoryId: "27",
      defaultLanguage: "pt-BR",
      defaultAudioLanguage: "pt-BR",
    },
    status: {
      privacyStatus: privado || sai > agora ? "private" : "public",
      ...(!privado && sai > agora ? { publishAt: new Date(sai).toISOString() } : {}),
      selfDeclaredMadeForKids: paraCriancas,
      embeddable: true,
      license: "youtube",
    },
  };
}

const item = () => (teste ? { capitulo: process.env.CAPITULO || "mc/1", data: "2100-01-01" } : proximo(JSON.parse(readFileSync(FILA, "utf8")), registro()));

if (acao === "falta") {
  const motivo = !temChaves() ? "faltam as chaves do YouTube" : !ligado() ? "o envio automático espera o sim do dono (docs/marca/filmes/youtube.json)" : !item() ? "nenhum capítulo aprovado para os próximos dias" : null;
  console.log(motivo ? `YouTube: ${motivo}.` : `YouTube: vai ${item().capitulo}.`);
  process.exit(motivo ? 1 : 0);
}

if (acao === "enviar") {
  const { capitulo, data, hora } = item();
  const base = `${FILME}/livros/${capitulo}`;
  const [livro, cap] = capitulo.split("/");
  const { paraCriancas } = JSON.parse(readFileSync(CONFIG, "utf8"));
  const dados = dadosDoVideo(capitulo, readFileSync(`${base}.txt`, "utf8"), { data, hora, paraCriancas, privado: teste });
  if (!existsSync(`${FILME}/livros/${livro}/voz/${cap}.zip`)) throw new Error("falta a voz guardada do capítulo");
  mkdirSync(SAIDA, { recursive: true });
  const { YT_CLIENT_ID: _a, YT_CLIENT_SECRET: _b, YT_REFRESH_TOKEN: _c, ...limpo } = process.env;
  execFileSync(process.env.PYTHON ?? "python3", [`${FILME}/filme.py`, `${base}.js`, SAIDA], { stdio: "inherit", env: { ...limpo, FORMATO: "deitado" } });
  const video = join(SAIDA, "filme-deitado.mp4");
  const capa = join(SAIDA, "capa.jpg");
  const { planos } = JSON.parse(readFileSync(join(SAIDA, "tempos.json"), "utf8"));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", (planos[0].dur * 0.62).toFixed(2), "-i", video, "-frames:v", "1", "-vf", "scale=1280:720", "-q:v", "2", capa]);
  const { id, aviso } = await enviarVideo(video, dados, capa);
  if (aviso) console.log(`::warning::${aviso}`);
  console.log(`YouTube: ${dados.snippet.title}, ${dados.status.publishAt ? `marcado para ${data} ${hora ?? HORA_DO_CAPITULO}` : dados.status.privacyStatus}. https://youtu.be/${id}`);
  if (!teste) {
    mkdirSync(dirname(registroEm), { recursive: true });
    writeFileSync(registroEm, JSON.stringify({ ...registro(), [capitulo]: { id, data, em: new Date().toISOString() } }, null, 1));
  }
}
