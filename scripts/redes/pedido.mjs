const EM_SILENCIO = ["ss/quinta", "ss/sexta", "ss/sabado"];

export const pedidoDoCapitulo = (capitulo, canal = false) =>
  EM_SILENCIO.includes(capitulo) ? "" : capitulo.startsWith("ss/") ? (canal ? "canal-dia" : "dia") : canal ? "canal" : "serie";
