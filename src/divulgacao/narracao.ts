import type { Santo } from "@/santos/tipos";

const LIVRO: Record<string, string> = { MAT: "Mateus", MRK: "Marcos", LUK: "Lucas", JHN: "João" };
const POR_TELA = 170;

export type Narracao = { blocos: string[]; completo: boolean; falas: string[] };

function emBlocos(frases: string[], maximo: number): string[] {
  const blocos: string[] = [];
  let atual = "";
  for (const f of frases) {
    if ((atual + f).length > POR_TELA && atual) {
      blocos.push(atual.trim());
      atual = f;
    } else atual += f;
    if (blocos.length >= maximo) return blocos;
  }
  if (atual) blocos.push(atual.trim());
  return blocos;
}

export function narracaoDoEvangelho(canonica: string, texto: string): Narracao {
  const corrido = texto.replace(/\s+/g, " ");
  const blocos = emBlocos(corrido.match(/[^.!?]+(?:[.!?]+["”’']*\s*|$)/g) ?? [texto], 60);
  const completo = blocos.join(" ").length >= corrido.trim().length - 2;
  const livro = LIVRO[canonica.split(" ")[0]!];
  return {
    blocos,
    completo,
    falas: [
      livro ? `Evangelho de Jesus Cristo segundo São ${livro}.` : "Evangelho de Jesus Cristo.",
      ...blocos,
      completo ? "Palavra da Salvação." : "Continue a leitura no app Minha Igrejinha.",
    ],
  };
}

export function narracaoDoSanto(s: Pick<Santo, "nome" | "historia" | "calendario" | "situacao">, diaEMes: string): Narracao {
  const historia = s.historia.join(" ").replace(/\s+/g, " ").trim();
  const blocos = emBlocos(historia.match(/[^.!?]+[.!?]+["”)]?\s*/g) ?? [historia], 4);
  const completo = blocos.join(" ").length >= historia.length - 2;
  const pede = s.calendario || ["santo", "beato", "nossa-senhora"].includes(s.situacao ?? "");
  const fecho = [completo ? "" : "A história continua no app Minha Igrejinha.", pede ? "Rogai por nós." : ""].filter(Boolean).join(" ");
  return {
    blocos,
    completo,
    falas: [`${s.calendario ? "Santo do dia" : "Hoje lembramos"}, ${diaEMes}: ${s.nome}.`, ...blocos, fecho || "Minha Igrejinha."],
  };
}
