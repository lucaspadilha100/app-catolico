import { describe, expect, it } from "vitest";
import { posicaoCentrada } from "./foco";

describe("foco centrado", () => {
  it("imagem em pé num cartão deitado: o ponto do foco fica no meio do cartão", () => {
    const p = posicaoCentrada("50% 20%", { largura: 400, altura: 640 }, { largura: 240, altura: 144 });
    const escala = 240 / 400;
    const altura = 640 * escala;
    const topo = (parseFloat(p.split(" ")[1]!) / 100) * (altura - 144);
    expect(topo + 72).toBeCloseTo(0.2 * altura, 1);
  });
  it("foco perto da borda encosta na borda sem sair da imagem", () => {
    expect(posicaoCentrada("50% 2%", { largura: 400, altura: 640 }, { largura: 240, altura: 144 })).toBe("50.0% 0.0%");
    expect(posicaoCentrada("50% 99%", { largura: 400, altura: 640 }, { largura: 240, altura: 144 })).toBe("50.0% 100.0%");
  });
  it("sem sobra numa direção, fica no meio", () => {
    expect(posicaoCentrada("10% 20%", { largura: 400, altura: 640 }, { largura: 240, altura: 144 }).startsWith("50.0%")).toBe(true);
  });
});
