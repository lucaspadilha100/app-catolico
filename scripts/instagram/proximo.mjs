import { existsSync, readFileSync } from "node:fs";
import { HORARIOS, inicioDoCapitulo, minutosDe } from "./horarios.mjs";

const LIMITE = 330 * 60;
const agora = process.env.AGORA ? new Date(process.env.AGORA) : new Date();
const [h, m, s] = agora.toLocaleTimeString("en-GB", { timeZone: "America/Sao_Paulo", hour12: false }).split(":").map(Number);
const segundos = h * 3600 + m * 60 + s;
const hoje = agora.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
const capitulo = JSON.parse(readFileSync(new URL("../../docs/marca/filmes/fila.json", import.meta.url), "utf8")).find((x) => x.data === hoje);
const especial = new URL(`../../docs/marca/instagram/especiais/${hoje}/especial.json`, import.meta.url);
const comExtra = new Set(existsSync(especial) ? JSON.parse(readFileSync(especial, "utf8")).map((x) => x.slot) : []);
const ordenados = HORARIOS.filter((x) => !x.extra || comExtra.has(x.slot)).map((x) => ({ ...x, seg: (x.slot === "capitulo" ? inicioDoCapitulo(capitulo) : minutosDe(x.brasilia)) * 60 })).sort((a, b) => a.seg - b.seg);
const proximo = ordenados.find((x) => x.seg > segundos + 30) ?? { ...ordenados[0], seg: ordenados[0].seg + 86400 };
const espera = proximo.seg - segundos;
console.log(espera > LIMITE ? `${LIMITE} -` : `${espera} ${proximo.slot}`);
