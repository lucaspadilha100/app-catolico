// node recorte.cjs "<Jo 5,1-3a.5-16>" <texto.txt> <pasta>: monta <pasta>/recorte.js, o Evangelho do dia com os planos do capítulo que já está desenhado em livros/
// Leitura longa demais: "trecho" em recortes.json troca por uma parte dela, que a capa, o fim e a legenda dizem que é trecho
// Só sai se o texto dos planos for igual ao que o app mostra na liturgia do dia. Título e cena da capa: recortes.json
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const RAIZ = path.resolve(__dirname, "../../../..");
const CODIGOS = { Mt: "MAT", Mc: "MRK", Lc: "LUK", Jo: "JHN" };
const LIVROS = { Mt: ["mt", "Mateus"], Mc: ["mc", "Marcos"], Lc: ["lc", "Lucas"], Jo: ["jo", "João"] };
const PADRAO = { titulo: ["O Evangelho", "de hoje"] };
const nomeDoRoteiro = (ref) => ref.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function lerReferencia(ref) {
  const m = ref.trim().match(/^(Mt|Mc|Lc|Jo) (.+)$/);
  if (!m) throw new Error(`referência que não sei ler: ${ref}`);
  const pedacos = [];
  let cap = 0;
  const ponto = (t) => {
    const p = t.trim().match(/^(?:(\d+),)?(\d+)[a-z]*$/);
    if (!p || !(p[1] || cap)) throw new Error(`referência que não sei ler: ${ref}`);
    if (p[1]) cap = +p[1];
    return [cap, +p[2]];
  };
  for (const parte of m[2].split(";"))
    for (const item of parte.trim().split(".")) {
      const [de, ate] = item.replace(/[–—]/g, "-").split("-");
      const ini = ponto(de);
      pedacos.push([ini, ate ? ponto(ate) : ini]);
    }
  return { livro: m[1], pedacos };
}

const jeitoDe = (ref) => ({ ...PADRAO, ...(JSON.parse(fs.readFileSync(path.join(__dirname, "recortes.json"), "utf8"))[nomeDoRoteiro(ref)] ?? {}) });

function textoDoApp({ livro, pedacos }) {
  const { arquivo } = JSON.parse(fs.readFileSync(path.join(RAIZ, "src/biblia/dados/estado.json"), "utf8"))[CODIGOS[livro]];
  const { capitulos } = JSON.parse(fs.readFileSync(path.join(RAIZ, "public/biblia/f1", arquivo), "utf8"));
  const versos = capitulos.flatMap((c, i) => c.map((t, j) => ({ onde: [i + 1, j + 1], t })));
  return pedacos.flatMap(([ini, fim]) => versos.filter((v) => v.t && antes(v.onde, ini) >= 0 && antes(v.onde, fim) <= 0)).map((v) => v.t).join(" ");
}

const guardados = new Map();
function abrir(fonte) {
  if (!guardados.has(fonte)) {
    const saida = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "recorte-")), "codigo.js");
    execFileSync("node", [path.join(__dirname, "quadros.cjs"), "codigo", path.join(__dirname, "livros", fonte + ".js"), saida]);
    const motor = fs.readFileSync(path.join(__dirname, "filme.js"), "utf8") + "\n", tudo = fs.readFileSync(saida, "utf8");
    fs.rmSync(path.dirname(saida), { recursive: true, force: true });
    if (!tudo.startsWith(motor)) throw new Error("o código do capítulo mudou de formato");
    guardados.set(fonte, { fonte, codigo: tudo.slice(motor.length).replace(/^\/\/ (partes|inclui): .*$/gm, ""), planos: new Function("window", tudo + "\nreturn planos;")({}) });
  }
  return guardados.get(fonte);
}

const onde = (p) => { const m = (p.ref ?? "").match(/^(Mt|Mc|Lc|Jo) (\d+),(\d+)$/); return m && p.t ? { livro: m[1], cap: +m[2], v: +m[3] } : null; };
const antes = (a, b) => a[0] - b[0] || a[1] - b[1];

// os planos de cada pedaço da leitura, na ordem; a cena sem fala entre dois planos vizinhos fica, a das pontas sai
function escolher({ livro, pedacos }, fontes) {
  return pedacos.map(([ini, fim]) => {
    const lista = [];
    for (const f of fontes) {
      const dentro = f.planos.map((p) => { const o = onde(p); return o && o.livro === livro && antes([o.cap, o.v], ini) >= 0 && antes([o.cap, o.v], fim) <= 0; });
      f.planos.forEach((p, i) => {
        const a = f.planos.findLastIndex((q, k) => k < i && q.t), b = f.planos.findIndex((q, k) => k > i && q.t);
        if (dentro[i] || (!p.t && p.mudo && dentro[a] && dentro[b])) lista.push({ fonte: f.fonte, i, plano: p });
      });
    }
    return lista;
  });
}

// anda no texto do dia plano a plano; só as aspas das pontas podem ser diferentes das do capítulo
function casar(lista, texto) {
  let pos = 0;
  const saida = lista.map((x) => {
    if (!x.plano.t) return { ...x, t: "" };
    if (texto[pos] === " ") pos++;
    const abre = texto.slice(pos).match(/^[“‘]*/)[0];
    const n = [0, 1, 2, 3].find((k) => k <= abre.length && texto.startsWith(x.plano.t, pos + k));
    if (n === undefined) throw new Error(`o texto não bate em "${texto.slice(pos, pos + 60)}": o plano ${x.i} de ${x.fonte} diz "${x.plano.t.slice(0, 60)}"`);
    let fim = pos + n + x.plano.t.length;
    while (/[”’]/.test(texto[fim] ?? "")) fim++;
    const t = texto.slice(pos, fim);
    pos = fim;
    return { ...x, t };
  });
  if (pos !== texto.length) throw new Error(`falta cena para "${texto.slice(pos, pos + 60).trim()}"`);
  if (saida.filter((x) => x.t).map((x) => x.t).join(" ") !== texto) throw new Error("o texto do recorte não é igual ao do dia");
  return saida;
}

const clima = (fonte, i) => { for (let k = i; k >= 0; k--) if (abrir(fonte).planos[k].musica) return abrir(fonte).planos[k].musica; };

function candidatas({ livro, pedacos }) {
  const [sigla] = LIVROS[livro];
  const caps = [...new Set(pedacos.flatMap(([a, b]) => Array.from({ length: b[0] - a[0] + 1 }, (_, i) => a[0] + i)))].map((c) => `${sigla}/${c}`);
  const existe = (f) => fs.existsSync(path.join(__dirname, "livros", f + ".js"));
  const semana = fs.readdirSync(path.join(__dirname, "livros/ss")).filter((n) => /^[a-z]+\.js$/.test(n)).map((n) => [`ss/${n.slice(0, -3)}`]);
  return [...(caps.every(existe) ? [caps] : []), ...semana];
}

// gerar-do-dia.mjs perde o ")" quando ele é a última letra da leitura (Jo 12,33)
const fecharParentese = (t) => (t.split("(").length > t.split(")").length ? `${t})` : t);

function recortar(ref, texto) {
  const { trecho } = jeitoDe(ref), doDia = lerReferencia(ref), leitura = trecho ? lerReferencia(trecho) : doDia, motivos = [];
  if (trecho && !(leitura.livro === doDia.livro && leitura.pedacos.every(([a, b]) => doDia.pedacos.some(([ini, fim]) => antes(a, ini) >= 0 && antes(b, fim) <= 0)))) throw new Error(`${trecho} não é um trecho de ${ref}`);
  const certo = fecharParentese((trecho ? textoDoApp(leitura) : texto).replace(/\s+/g, " ").trim());
  for (const nomes of candidatas(leitura)) {
    try {
      const lista = escolher(leitura, nomes.map(abrir));
      if (lista.some((l) => !l.length)) throw new Error("não tem todos os versículos");
      return { ref, trecho, texto: certo, livro: leitura.livro, fontes: nomes, planos: casar(lista.flat(), certo) };
    } catch (e) {
      motivos.push(`${nomes.join(" + ")}: ${e.message}`);
    }
  }
  throw new Error(motivos.filter((m) => !/não tem todos/.test(m)).join(" | ") || `nenhum capítulo desenhado tem ${ref}`);
}

const cenaDe = (r, frase, padrao) => {
  if (!frase) return padrao;
  const k = r.planos.findIndex((x) => x.t.includes(frase));
  if (k < 0) console.error(`::warning::${r.ref}: recortes.json pede uma cena que não está no recorte: "${frase}"`);
  return k < 0 ? padrao : k;
};

function escrever(r) {
  const jeito = jeitoDe(r.ref), tom = (m) => jeito.musica?.[m] ?? m;
  const falados = r.planos.map((x, k) => (x.t ? k : -1)).filter((k) => k >= 0);
  const capa = cenaDe(r, jeito.capa, falados[0]), fim = cenaDe(r, jeito.fim, falados.at(-1));
  const primeira = r.planos[falados[0]];
  let grupo = 0;
  const planos = r.planos.map((x, k) => {
    const vizinho = r.planos[k - 1], segue = vizinho && vizinho.fonte === x.fonte && vizinho.i === x.i - 1;
    if (!segue || x.plano.f !== vizinho.plano.f) grupo++;
    const novo = !segue && vizinho ? clima(x.fonte, x.i) : x.plano.musica;
    const pausa = jeito.silencio && k === falados.at(-1) ? { pausa: jeito.silencio } : {};
    return { fonte: x.fonte, i: x.i, muda: { t: x.t, f: grupo, ...(segue || !vizinho ? {} : { tr: "funde" }), ...(novo ? { musica: tom(novo) } : {}), ...pausa } };
  });
  const [l1, l2] = jeito.titulo, js = JSON.stringify;
  const inicio = jeito.inicio ?? `Evangelho de Jesus Cristo segundo São ${LIVROS[r.livro][1]}.`;
  const naCapa = r.trecho ? `, ${js(`Um trecho da leitura: ${r.trecho}`)}` : "", noFim = r.trecho ? `, "A leitura inteira está no app."` : "";
  const codigo = `const TITULO = ${js(`${l1} ${l2}`)};
const FONTES = {}, LIMPO = { POSES: { ...POSES }, TIPOS: { ...TIPOS } };
const trocar = (alvo, por) => { for (const k of Object.keys(alvo)) delete alvo[k]; Object.assign(alvo, por); };
const guardar = (planos) => {
  const P = { ...POSES }, T = { ...TIPOS };
  trocar(POSES, LIMPO.POSES); trocar(TIPOS, LIMPO.TIPOS);
  return planos.map((p) => ({ ...p, d: (...a) => { trocar(POSES, P); trocar(TIPOS, T); try { return p.d(...a); } finally { trocar(POSES, LIMPO.POSES); trocar(TIPOS, LIMPO.TIPOS); } } }));
};
${r.fontes.map((f) => `FONTES[${js(f)}] = guardar((() => {\n${abrir(f).codigo}\nreturn planos;\n})());`).join("\n")}
const PLANOS = ${js(planos)}.map(({ fonte, i, muda }) => ({ ...FONTES[fonte][i], ...muda }));
const cenaDaCapa = (cena, desce) => (t, d) => {
  const s = cena(t, d);
  return desce ? \`<clipPath id="faixaDaCapa"><rect width="1080" height="\${desce + 2}"/></clipPath><g clip-path="url(#faixaDaCapa)"><g transform="matrix(1 0 0 -1 0 \${2 * desce})">\${s}</g></g><g transform="translate(0 \${desce})">\${s}</g>\` : s;
};
const planos = [
  { f: 0, t: ${js(inicio)}, dia: 1, limpo: 1, musica: ${js(tom(clima(primeira.fonte, primeira.i) ?? "sereno"))}, som: [[0.2, "vento"]], d: abertura(${js(l1)}, ${js(l2)}, cenaDaCapa(PLANOS[${capa}].d, ${jeito.desce ?? 330})${naCapa}) },
  ...PLANOS,
  { f: ${grupo + 1}, ...fecho((t, d) => PLANOS[${fim}].d(t + 0.8, 4.4)${noFim})${jeito.somDoFim ? `, som: ${js(jeito.somDoFim)}` : ""} },
];
`;
  return codigo;
}

module.exports = { recortar, escrever, lerReferencia, nomeDoRoteiro };

if (require.main === module) {
  const [ref, texto, pasta] = process.argv.slice(2);
  try {
    const r = recortar(ref, fs.readFileSync(texto, "utf8"));
    fs.mkdirSync(pasta, { recursive: true });
    fs.writeFileSync(path.join(pasta, "recorte.js"), escrever(r));
    fs.writeFileSync(path.join(pasta, "recorte.json"), JSON.stringify({ ref, trecho: r.trecho, texto: r.texto, fontes: r.fontes, planos: r.planos.length }));
    console.log(`${ref}: ${r.planos.length} planos de ${r.fontes.join(" + ")}`);
  } catch (e) {
    console.error(`${ref}: sem recorte (${e.message})`);
    process.exit(1);
  }
}
