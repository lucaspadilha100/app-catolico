import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { textoDaReferencia } from "@/biblia/texto";
import { diaLiturgico } from "./calendario";
import { deIso, paraIso, somaDias } from "./datas";
import { carregarLecionario, leiturasDoDia } from "./lecionario";

interface Recorte {
  ref: string;
  trecho?: string;
  fontes: string[];
  planos: { t: string }[];
}
const ESPECIAL = "scripts/instagram/especial/filme";
const { recortar, escrever, lerReferencia, nomeDoRoteiro } = createRequire(import.meta.url)(join(process.cwd(), ESPECIAL, "recorte.cjs")) as {
  recortar: (ref: string, texto: string) => Recorte;
  escrever: (r: Recorte) => string;
  lerReferencia: (ref: string) => { livro: string; pedacos: [[number, number], [number, number]][] };
  nomeDoRoteiro: (ref: string) => string;
};

const temPlaywright = (() => {
  try {
    execFileSync("node", ["-e", 'require("playwright")'], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
})();

const CODIGOS: Record<string, string> = { Mt: "MAT", Mc: "MRK", Lc: "LUK", Jo: "JHN" };
const textoDe = async (canonica: string) => (await textoDaReferencia(canonica)).flatMap((t) => t.versiculos.map((v) => v.texto)).join(" ");
const canonicaDe = (ref: string) => ref.replace(/^\w+/, (l) => CODIGOS[l]!).replaceAll(",", ":");

const evangelhoDe = async (iso: string) => {
  const missa = leiturasDoDia(diaLiturgico(deIso(iso)!), await carregarLecionario())[0]!;
  const leitura = missa.leituras.find((x) => x.tipo === "evangelho" && !x.ou && x.forma !== "breve")!;
  return { ref: leitura.referencia, texto: await textoDe(leitura.canonica!) };
};
const dito = (r: Recorte) => r.planos.map((p) => p.t).filter(Boolean).join(" ");

beforeAll(() => {
  vi.stubGlobal("fetch", async (url: string) => new Response(readFileSync(join("public", url))));
});
afterAll(() => {
  vi.unstubAllGlobals();
});

describe("referência do Evangelho do dia", () => {
  it("lê pedaços, letras e leitura que atravessa capítulos", () => {
    expect(lerReferencia("Jo 7,1.2.10.25-30").pedacos).toEqual([[[7, 1], [7, 1]], [[7, 2], [7, 2]], [[7, 10], [7, 10]], [[7, 25], [7, 30]]]);
    expect(lerReferencia("Jo 5,1-3a.5-16").pedacos).toEqual([[[5, 1], [5, 3]], [[5, 5], [5, 16]]]);
    expect(lerReferencia("Mc 2,23-3,6").pedacos).toEqual([[[2, 23], [3, 6]]]);
    expect(lerReferencia("Jo 15,26-27; 16,12-15").pedacos).toEqual([[[15, 26], [15, 27]], [[16, 12], [16, 15]]]);
    expect(() => lerReferencia("Is 9,1-6")).toThrow();
  });
});

describe.skipIf(!temPlaywright)("Evangelho do dia recortado do capítulo desenhado", () => {
  it("de março a maio de 2027, diz o texto do app palavra por palavra", async () => {
    const titulos = JSON.parse(readFileSync(join(ESPECIAL, "recortes.json"), "utf8")) as Record<string, unknown>;
    const faltam: string[] = [];
    for (let d = deIso("2027-03-01")!; paraIso(d) <= "2027-05-31"; d = somaDias(d, 1)) {
      const { ref, texto } = await evangelhoDe(paraIso(d));
      if (existsSync(join(ESPECIAL, "roteiros", `${nomeDoRoteiro(ref)}.js`))) continue;
      try {
        const r = recortar(ref, texto);
        expect(dito(r), ref).toBe(r.trecho ? await textoDe(canonicaDe(r.trecho)) : texto);
        expect(titulos, ref).toHaveProperty(nomeDoRoteiro(ref));
      } catch (e) {
        if (!ref.startsWith("Mt ")) throw e;
        faltam.push(ref);
      }
    }
    expect(faltam.length).toBeLessThanOrEqual(5);
  }, 300_000);

  it.each([
    ["2027-03-21", "Mc 15,1-39", "São Marcos", "Logo de manhã,", "era Filho de Deus.”"],
    ["2027-03-26", "Jo 19,17-30", "São João", "Carregando a sua cruz,", "entregou o espírito."],
  ])("%s: da Paixão sai o trecho %s, e a capa e o fim dizem que é trecho", async (iso, trecho, evangelista, comeca, termina) => {
    const { ref, texto } = await evangelhoDe(iso);
    const r = recortar(ref, texto);
    expect(r.trecho).toBe(trecho);
    expect(dito(r)).toBe(await textoDe(canonicaDe(trecho)));
    expect(texto).toContain(dito(r));
    expect(dito(r).startsWith(comeca) && dito(r).endsWith(termina)).toBe(true);
    const roteiro = escrever(r), planos = roteiro.slice(roteiro.indexOf("const PLANOS = "));
    expect(planos).toContain(`Da Paixão de nosso Senhor Jesus Cristo segundo ${evangelista}.`);
    expect(planos).toContain(`Um trecho da leitura: ${trecho}`);
    expect(planos).toContain("A leitura inteira está no app.");
    expect(planos).not.toMatch(/"musica":"(gloria|caminho)"/);
  }, 60_000);

  it("recusa quando o texto não é o do app", async () => {
    const { ref, texto } = await evangelhoDe("2027-05-19");
    expect(dito(recortar(ref, texto))).toBe(texto);
    expect(() => recortar(ref, texto.replace("Mestre", "Senhor"))).toThrow(/não bate/);
    expect(() => recortar(ref, `${texto} Amém.`)).toThrow(/falta cena/);
    expect(() => recortar(ref, texto.split(". ")[0]!)).toThrow();
    expect(() => recortar("Mc 9,38-39", texto)).toThrow();
  }, 60_000);
});
