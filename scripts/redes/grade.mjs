import { readFileSync } from "node:fs";
import { HORA_DO_CAPITULO } from "../instagram/horarios.mjs";

export const MEIO_DIA = HORA_DO_CAPITULO;
export const FIM_DA_TARDE = "18:30";
const ENCERRA = "21:00";
const FILA = "docs/marca/filmes/fila.json";

export const instante = (data, hora) => Date.parse(`${data}T${hora}:00-03:00`);

export const capituloDoDia = (data) => JSON.parse(readFileSync(FILA, "utf8")).find((x) => x.data === data && x.aprovado) ?? null;

const comVideo = (publicados, slot) =>
  Object.entries(publicados)
    .filter(([chave, item]) => chave.split("#")[0] === slot && item.video && item.legenda)
    .sort(([, a], [, b]) => b.video.endsWith("/reel-desenho.mp4") - a.video.endsWith("/reel-desenho.mp4"))[0];

export function gradeDoDia(data, publicados, capitulo, agora = Date.now()) {
  if (agora > instante(data, ENCERRA)) return [];
  const hora = capitulo && (capitulo.hora ?? HORA_DO_CAPITULO);
  const livres = !hora ? [MEIO_DIA, FIM_DA_TARDE] : hora <= MEIO_DIA ? [FIM_DA_TARDE] : [MEIO_DIA];
  return [comVideo(publicados, "novena"), comVideo(publicados, "curiosidade")]
    .filter(Boolean)
    .slice(0, livres.length)
    .map(([chave, item], i) => ({ data, chave, item, sai: instante(data, livres[i]) }));
}
