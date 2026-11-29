import { describe, expect, it } from "vitest";
import type { Santo } from "@/santos/tipos";
import { santosDoDia, temNovena } from "./santosDoDia";

const santo = (id: string, extra: Partial<Santo> = {}): Santo =>
  ({ id, nome: id, data: "1127", calendario: false, grupo: "x", nomes: [], resumo: "", historia: ["x".repeat(400)], imagem: { arquivo: `${id}.webp` }, ...extra }) as Santo;

describe("santos do post do dia", () => {
  it("27/11: Nossa Senhora das Graças entra antes dos lembrados", () => {
    const graças = santo("ns-gracas", { nome: "Nossa Senhora das Graças", situacao: "nossa-senhora" });
    const r = santosDoDia([], [santo("veneravel", { situacao: "veneravel" }), santo("beato", { situacao: "beato" }), graças], false);
    expect(r.post.map((s) => s.id)).toEqual(["ns-gracas"]);
    expect(r.reel?.id).toBe("ns-gracas");
  });

  it("27/6: Perpétuo Socorro entra junto com o santo do calendário, e na frente", () => {
    const cirilo = santo("cirilo", { calendario: true, data: "0627" });
    const socorro = santo("socorro", { situacao: "nossa-senhora", data: "0627" });
    expect(santosDoDia([cirilo], [socorro], false).post.map((s) => s.id)).toEqual(["socorro", "cirilo"]);
  });

  it("dia sem calendário: ordem santo, beato, venerável", () => {
    const r = santosDoDia([], [santo("v", { situacao: "veneravel" }), santo("b", { situacao: "beato" }), santo("s", { situacao: "santo" }), santo("x", { situacao: "servo" })], false);
    expect(r.post.map((s) => s.id)).toEqual(["s", "b", "v"]);
  });

  it("solenidade: só os títulos de Nossa Senhora", () => {
    const abadia = santo("abadia", { situacao: "nossa-senhora", data: "0815" });
    expect(santosDoDia([santo("assuncao", { calendario: true })], [abadia, santo("outro")], true).post.map((s) => s.id)).toEqual(["abadia"]);
    expect(santosDoDia([santo("assuncao", { calendario: true })], [santo("outro")], true).post).toEqual([]);
  });

  it("santo com novena no app entra no dia dele", () => {
    expect(temNovena({ nome: "São Cristóvão, mártir", data: "0725" })).toBe(true);
    expect(temNovena({ nome: "São Cristóvão", data: "0726" })).toBe(false);
    const cristovao = santo("cristovao", { nome: "São Cristóvão, mártir", data: "0725", situacao: "santo" });
    expect(santosDoDia([santo("tiago", { calendario: true, data: "0725" })], [cristovao], false).post.map((s) => s.id)).toEqual(["cristovao", "tiago"]);
  });

  it("sem foto não entra", () => {
    expect(santosDoDia([], [santo("ns", { situacao: "nossa-senhora", imagem: undefined })], false).post).toEqual([]);
  });
});
