import type { SyntheticEvent } from "react";

const limitar = (v: number) => Math.min(1, Math.max(0, v));

export function lerFoco(foco: string | undefined, padrao = "50% 30%"): [number, number] {
  const [x, y] = (foco ?? padrao).split(/\s+/).map((v) => parseFloat(v) / 100);
  return [Number.isFinite(x) ? x! : 0.5, Number.isFinite(y) ? y! : 0.3];
}

export function posicaoCentrada(foco: string | undefined, imagem: { largura: number; altura: number }, caixa: { largura: number; altura: number }): string {
  const [fx, fy] = lerFoco(foco);
  const escala = Math.max(caixa.largura / imagem.largura, caixa.altura / imagem.altura);
  const l = imagem.largura * escala;
  const a = imagem.altura * escala;
  const px = l > caixa.largura + 0.5 ? limitar((fx * l - caixa.largura / 2) / (l - caixa.largura)) : 0.5;
  const py = a > caixa.altura + 0.5 ? limitar((fy * a - caixa.altura / 2) / (a - caixa.altura)) : 0.5;
  return `${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%`;
}

export function centrarNoFoco(foco: string | undefined) {
  return (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.naturalWidth || !img.clientWidth) return;
    img.style.objectPosition = posicaoCentrada(foco, { largura: img.naturalWidth, altura: img.naturalHeight }, { largura: img.clientWidth, altura: img.clientHeight });
  };
}
