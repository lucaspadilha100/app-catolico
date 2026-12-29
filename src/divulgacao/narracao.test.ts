import { describe, expect, it } from "vitest";
import { narracaoDoEvangelho, narracaoDoSanto } from "./narracao";

describe("narração do dia", () => {
  it("diz o Evangelho inteiro, sem perder nem repetir palavra", () => {
    const texto = Array.from({ length: 30 }, (_, i) => `Frase número ${i} com algumas palavras a mais. “Vem”, disse ele. “E tu?”`).join(" ");
    const n = narracaoDoEvangelho("LUK 2:22-35", texto);
    expect(n.falas[0]).toBe("Evangelho de Jesus Cristo segundo São Lucas.");
    expect(n.falas.at(-1)).toBe("Palavra da Salvação.");
    expect(n.blocos.join(" ")).toBe(texto);
    expect(Math.max(...n.blocos.map((b) => b.length))).toBeLessThanOrEqual(170);
  });

  it("só pede a intercessão de quem já tem veneração pública", () => {
    const s = { nome: "Fulano", historia: ["Viveu bem."], calendario: false };
    expect(narracaoDoSanto({ ...s, situacao: "beato" }, "1º de maio").falas).toEqual(["Hoje lembramos, 1º de maio: Fulano.", "Viveu bem.", "Rogai por nós."]);
    expect(narracaoDoSanto({ ...s, situacao: "veneravel" }, "1º de maio").falas.at(-1)).toBe("Minha Igrejinha.");
  });
});
