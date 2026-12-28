import { describe, expect, it } from "vitest";
import { ehLeitorDaBiblia } from "./leitor";

describe("leitor da Bíblia", () => {
  it("todos os capítulos são a mesma tela: mudar de capítulo pela rolagem não recria a página", () => {
    for (const c of ["/biblia/mateus/1", "/biblia/mateus/2", "/biblia/1-corintios/13", "/biblia/salmos/118/"]) expect(ehLeitorDaBiblia(c)).toBe(true);
    for (const c of ["/biblia", "/biblia/mateus", "/biblia/busca", "/biblia/marcados", "/liturgia/2026-12-28"]) expect(ehLeitorDaBiblia(c)).toBe(false);
  });
});
