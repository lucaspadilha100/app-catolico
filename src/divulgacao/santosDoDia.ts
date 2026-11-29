import { NOVENAS } from "@/devocao/catalogo";
import type { Santo } from "@/santos/tipos";

const ORDEM = { "nossa-senhora": 0, santo: 1, beato: 2, veneravel: 3, servo: 4 } as const;

const normal = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function temNovena(s: Pick<Santo, "nome" | "data">): boolean {
  const nome = normal(s.nome.split(",")[0]!);
  return NOVENAS.some((n) => "mes" in n.festa && `${String(n.festa.mes).padStart(2, "0")}${String(n.festa.dia).padStart(2, "0")}` === s.data && normal(n.nomeDaFesta) === nome);
}

const peso = (s: Santo) => ORDEM[s.situacao ?? "santo"] ?? 1;

export function santosDoDia(doDia: Santo[], lembrados: Santo[], solenidade: boolean): { post: Santo[]; reel: Santo | null } {
  const vistos = new Set<string>();
  const unicos = (l: Santo[]) => l.filter((s) => !vistos.has(s.id) && vistos.add(s.id));
  const outros = [...doDia.filter((s) => !s.calendario), ...lembrados].filter((s) => s.imagem);
  const marianos = outros.filter((s) => s.situacao === "nossa-senhora");
  const devocoes = outros.filter((s) => s.situacao !== "nossa-senhora" && temNovena(s));
  const calendario = doDia.filter((s) => s.calendario);
  const fixos = unicos([...marianos, ...devocoes, ...(solenidade ? [] : calendario)]);
  const post = fixos.length || solenidade ? fixos : unicos([...outros].sort((a, b) => peso(a) - peso(b))).slice(0, 3);
  const comHistoria = (s: Santo) => s.historia.join(" ").length >= 300;
  const reel = [...marianos, ...devocoes].find(comHistoria) ?? (solenidade ? null : calendario[0] ?? post.find(comHistoria) ?? null);
  return { post: post.slice(0, 10), reel };
}
