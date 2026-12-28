import { execFileSync, execSync } from "node:child_process";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { publicarReelDoEndereco } from "./api.mjs";
import { pedidoDoCapitulo } from "../redes/pedido.mjs";
import { HORA_DO_CAPITULO, inicioDoCapitulo } from "./horarios.mjs";

const FILME = "scripts/instagram/especial/filme";
const FILA = "docs/marca/filmes/fila.json";
const SAIDA = "/tmp/capitulo";
const [acao, pasta, data] = process.argv.slice(2);
const teste = process.env.TESTE === "true";
const pedido = process.env.CAPITULO?.trim();
const item = teste && pedido ? { capitulo: pedido } : JSON.parse(readFileSync(FILA, "utf8")).find((x) => x.data === data);
const SAI_AS = item?.hora ?? HORA_DO_CAPITULO;
const REGISTRO = join(pasta, "publicados.json");
const registro = () => (existsSync(REGISTRO) ? JSON.parse(readFileSync(REGISTRO, "utf8")) : {});
const base = item && `${FILME}/livros/${item.capitulo}`;
const capa = join(pasta, "capitulo-capa.jpg");
const video = join(SAIDA, "filme.mp4");

let duracao = 0;

async function ateAHora() {
  const falta = Date.parse(`${data}T${SAI_AS}:00-03:00`) - Date.now();
  if (falta <= 0 || falta > 60 * 60000) return;
  console.log(`Pronto. Esperando as ${SAI_AS} (${Math.round(falta / 60000)} min).`);
  await new Promise((ok) => setTimeout(ok, falta));
}

function hospedar() {
  const leve = join(SAIDA, "instagram.mp4");
  const dur = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video]).toString());
  duracao = Math.round(dur);
  const taxa = Math.min(8000, Math.floor((93e6 * 8) / dur / 1000) - 160);
  const ritmo = dur > 480 ? "veryfast" : "medium";
  const passada = (n, saida) =>
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", video, "-c:v", "libx264", "-profile:v", "high", "-preset", ritmo, "-b:v", `${taxa}k`, "-maxrate", `${Math.max(8000, taxa * 2)}k`, "-bufsize", "16000k", "-pix_fmt", "yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-g", "60", "-pass", String(n), "-passlogfile", join(SAIDA, "passada"), ...saida]);
  passada(1, ["-an", "-f", "null", "/dev/null"]);
  passada(2, ["-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-movflags", "+faststart", leve]);
  const tamanho = statSync(leve).size;
  if (tamanho > 99e6) throw new Error(`a cópia ficou com ${(tamanho / 1e6).toFixed(0)} MB`);
  const git = (args, input) => execFileSync("git", args, { input }).toString().trim();
  const blob = git(["hash-object", "-w", leve]);
  const arvore = git(["mktree"], `100644 blob ${blob}\tcapitulo.mp4\n`);
  const commit = git(["commit-tree", arvore, "-m", `Vídeo do capítulo ${item.capitulo}`]);
  execFileSync("git", ["push", "-q", "--force", "origin", `${commit}:refs/capitulos/atual`], { stdio: "inherit" });
  const url = `https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/${commit}/capitulo.mp4`;
  console.log(`Vídeo de ${(tamanho / 1e6).toFixed(0)} MB em ${url}`);
  return url;
}

const antesDaHora = () => Date.now() < Date.parse(`${data}T00:00:00-03:00`) + (inicioDoCapitulo(item) - 5) * 60000;

if (acao === "falta") {
  const motivo = !item ? "não há capítulo marcado para hoje" : !teste && !item.aprovado ? `${item.capitulo} ainda não foi aprovado` : !teste && registro().capitulo ? "já publicado" : !teste && antesDaHora() ? `ainda é cedo, sai às ${SAI_AS}` : null;
  if (motivo) console.log(`${data}/capitulo: ${motivo}.`);
  process.exit(motivo ? 1 : 0);
}

if (acao === "gravar") {
  const [livro, cap] = item.capitulo.split("/");
  if (!existsSync(`${FILME}/livros/${livro}/voz/${cap}.zip`)) throw new Error("falta a voz guardada do capítulo");
  execFileSync(process.env.PYTHON ?? "python3", [`${FILME}/filme.py`, `${base}.js`, SAIDA], { stdio: "inherit", env: { ...process.env, IG_TOKEN: "", IG_USER_ID: "", FORMATO: "", MESTRE: "1", PEDIDO: pedidoDoCapitulo(item.capitulo) } });
  const { planos } = JSON.parse(readFileSync(join(SAIDA, "tempos.json"), "utf8"));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", (planos[0].dur * 0.62).toFixed(2), "-i", video, "-frames:v", "1", "-q:v", "2", capa]);
}

if (acao === "publicar") {
  const mb = statSync(video).size / 1e6;
  const commit = execSync("git rev-parse HEAD", { cwd: resolve(pasta) }).toString().trim();
  const url = `https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/${commit}/${basename(resolve(pasta))}/capitulo-capa.jpg`;
  const legenda = readFileSync(`${base}.txt`, "utf8").trim();
  console.log(`${item.capitulo}: ${mb.toFixed(0)} MB\nCapa: ${url}\nLegenda:\n${legenda}`);
  const endereco = hospedar();
  const reel = await publicarReelDoEndereco(endereco, legenda, url, { soTeste: teste, segurar: ateAHora });
  if (teste) console.log("Teste: o Instagram recebeu e aceitou o vídeo; nada foi publicado.");
  else {
    writeFileSync(REGISTRO, JSON.stringify({ ...registro(), capitulo: { reel, nome: item.capitulo, em: new Date().toISOString(), video: endereco, legenda, duracao } }, null, 1));
    console.log(`Publicado ${data}/capitulo: reels ${reel}.`);
  }
}
