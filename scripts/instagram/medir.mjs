import { execFileSync } from "node:child_process";
import { credenciais } from "./api.mjs";

const { token, id } = credenciais();
const base = `https://graph.${token.startsWith("IG") ? "instagram" : "facebook"}.com/v23.0`;
const limpar = (t) => String(t).replaceAll(token, "***").replace(/https?:\/\/\S+/g, "(endereço)").slice(0, 300);

try {
  const r = await (await fetch(`${base}/${id}/media?${new URLSearchParams({ fields: "caption,media_type,timestamp,media_url", limit: "40", access_token: token })}`)).json();
  if (r.error) throw new Error(r.error.message);
  const videos = r.data.filter((m) => m.media_type === "VIDEO" && m.media_url).slice(0, 14);
  for (const [i, m] of videos.entries()) {
    try {
      const arquivo = `/tmp/v${i}.mp4`;
      execFileSync("curl", ["-sfL", "--max-time", "120", "-o", arquivo, m.media_url], { stdio: "pipe" });
      const s = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=codec_name,width,height,bit_rate,color_range,color_space:format=duration", "-of", "json", arquivo]).toString());
      const v = s.streams[0], dur = Number(s.format.duration);
      console.log(`MEDIDA ${m.timestamp} ${v.width}x${v.height} ${v.codec_name} ${Math.round(v.bit_rate / 1000)}k ${Math.round(dur)}s ${v.color_range ?? "-"} ${v.color_space ?? "-"} | ${(m.caption ?? "").split("\n")[0].slice(0, 70)}`);
      if (i < 6) {
        const foto = execFileSync("ffmpeg", ["-v", "error", "-ss", String(dur > 200 ? 75 : dur * 0.4), "-i", arquivo, "-frames:v", "1", "-q:v", "2", "-f", "mjpeg", "pipe:1"], { maxBuffer: 2e7 });
        for (const p of foto.toString("base64").match(/.{1,4000}/g)) console.log(`FOTO${i}:${p}`);
      }
    } catch (e) {
      console.log(`MEDIDA ${m.timestamp} não deu: ${limpar(e.message)}`);
    }
  }
} catch (e) {
  console.log(`MEDIDA não deu: ${limpar(e.message)}`);
}
