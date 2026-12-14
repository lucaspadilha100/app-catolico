// node quadros.cjs <roteiro.json> <pasta-das-imagens> <saida>: desenha os quadros de cada vídeo do roteiro e grava <nome>.json para o montar.py
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const RAIZ = path.resolve(__dirname, "../../..");
const FONTES = path.join(RAIZ, "src/assets/fontes");
const SIMBOLO = path.join(RAIZ, "public/simbolo.png");

const [roteiroArq, pastaImg, saida] = process.argv.slice(2);
const roteiro = JSON.parse(fs.readFileSync(roteiroArq, "utf8"));
const creditos = JSON.parse(fs.readFileSync(path.join(pastaImg, "creditos.json"), "utf8"));
fs.mkdirSync(saida, { recursive: true });

const esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = (f) => "file://" + f;
const imagem = (n) => {
  const f = path.join(pastaImg, `${n}.jpg`);
  if (!fs.existsSync(f)) throw new Error(`falta a imagem ${n}`);
  return f;
};
const credito = (n) => {
  const c = creditos[n];
  if (!c) return "";
  return `${c.autor}, ${c.obra}${c.data ? ` (${c.data})` : ""}. ${c.licenca}`;
};
const foco = (n) => creditos[n]?.foco ?? "50% 40%";

const base = `
@font-face { font-family: Inter; src: url("${url(FONTES + "/inter-latin-wght-normal.woff2")}") format("woff2-variations"); font-weight: 100 900; }
@font-face { font-family: Literata; src: url("${url(FONTES + "/literata-latin-wght-normal.woff2")}") format("woff2-variations"); font-weight: 200 900; }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1080px; height: 1920px; overflow: hidden; background: #131210; }
.q { position: relative; width: 1080px; height: 1920px; overflow: hidden; color: #fff; text-align: center; }
.fundo { position: absolute; inset: 0; background-size: cover; }
.borrado { position: absolute; inset: -60px; background-size: cover; background-position: center; filter: blur(38px) brightness(.42); }
.marca { position: absolute; left: 0; right: 0; bottom: 140px; font: 600 34px Inter; color: rgba(255,255,255,.75); }
.cred { position: absolute; left: 60px; right: 60px; bottom: 80px; font: 500 23px Inter; color: rgba(255,255,255,.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.grad { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(19,18,16,0) 38%, rgba(19,18,16,.95) 82%); }
.capa-txt { position: absolute; left: 70px; right: 70px; bottom: 300px; }
.rotulo { font: 700 40px Inter; letter-spacing: .22em; color: #D9A94A; text-transform: uppercase; }
.sub { font: 500 42px Inter; color: rgba(255,255,255,.82); margin-top: 26px; }
.titulo { font: 500 86px/1.14 Literata; margin-top: 22px; text-wrap: balance; }
.cartao { position: absolute; left: 50%; top: 210px; transform: translateX(-50%); max-width: 860px; max-height: 760px; border-radius: 26px; box-shadow: 0 30px 80px rgba(0,0,0,.55); }
.texto { position: absolute; left: 80px; right: 80px; top: 1010px; bottom: 260px; display: flex; flex-direction: column; justify-content: center; align-items: center; }
.texto p { font: 500 var(--t, 58px)/1.42 Literata; text-wrap: pretty; }
.ref { font: 600 38px Inter; color: #D9A94A; margin-top: 44px; }
.so-texto { top: 300px; }
.fim { position: absolute; inset: 0; background: #FBF0DD; color: #341E0D; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 0 90px; }
.fim img { width: 220px; margin-bottom: 70px; }
.fim h2 { font: 600 84px Literata; margin-bottom: 70px; }
.fim p { font: 500 50px/1.4 Inter; color: rgba(52,30,13,.82); }
.fim .link { font: 600 46px Inter; color: #A9792A; margin-top: 80px; }
`;

function html(q) {
  const cred = q.img ? `<div class="cred">${esc(credito(q.img))}</div>` : "";
  if (q.tipo === "capa") {
    return `<div class="q"><div class="fundo" style="background-image:url('${url(imagem(q.img))}');background-position:${foco(q.img)}"></div><div class="grad"></div>
      <div class="capa-txt">${q.rotulo ? `<div class="rotulo">${esc(q.rotulo)}</div>` : ""}${q.sub ? `<div class="sub">${esc(q.sub)}</div>` : ""}<div class="titulo">${esc(q.titulo)}</div></div>
      <div class="marca">Minha Igrejinha</div>${cred}</div>`;
  }
  if (q.tipo === "fim") {
    return `<div class="q"><div class="fim"><img src="${url(SIMBOLO)}"><h2>Minha Igrejinha</h2>${(q.linhas ?? []).map((l) => `<p>${esc(l)}</p>`).join("")}<div class="link">Link no perfil: @minhaigrejinhaapp</div></div></div>`;
  }
  const n = (q.texto ?? "").length;
  const t = n > 300 ? 48 : n > 230 ? 52 : n > 160 ? 56 : 60;
  const cartao = q.cartao === false ? "" : `<img class="cartao" src="${url(imagem(q.img))}">`;
  return `<div class="q"><div class="borrado" style="background-image:url('${url(imagem(q.img))}')"></div>${cartao}
    <div class="texto${q.cartao === false ? " so-texto" : ""}" style="--t:${q.tamanho ?? t}px"><p>${esc(q.texto)}</p>${q.ref ? `<div class="ref">${esc(q.ref)}</div>` : ""}</div>
    <div class="marca">Minha Igrejinha</div>${cred}</div>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const tmp = path.join(saida, ".quadro.html");
  for (const v of roteiro.videos) {
    const quadros = [];
    const falas = [];
    for (const [i, q] of v.quadros.entries()) {
      fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${base}</style>${html(q)}`);
      await p.goto(url(tmp));
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(150);
      const ajustou = await p.evaluate(() => {
        const t = document.querySelector(".texto");
        if (!t) return true;
        const pe = t.querySelector("p");
        let s = parseFloat(getComputedStyle(pe).fontSize);
        while (t.scrollHeight > t.clientHeight + 2 && s > 36) {
          s -= 2;
          t.style.setProperty("--t", s + "px");
        }
        return t.scrollHeight <= t.clientHeight + 2;
      });
      if (!ajustou) throw new Error(`${v.nome} quadro ${i}: texto não cabe`);
      const nome = `${v.nome}-${i}.jpg`;
      await p.screenshot({ path: path.join(saida, nome), type: "jpeg", quality: 90 });
      quadros.push(nome);
      falas.push(q.fala ?? q.texto ?? q.titulo);
    }
    fs.writeFileSync(path.join(saida, `${v.nome}.json`), JSON.stringify({ quadros, falas }));
    console.log(`${v.nome}: ${quadros.length} quadros`);
  }
  await p.setViewportSize({ width: 1080, height: 1350 });
  const post = "html, body, .q { height: 1350px; } .capa-txt { bottom: 220px; } .marca { bottom: 110px; } .cred { bottom: 52px; }";
  for (const q of roteiro.posts ?? []) {
    fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${base}${post}</style>${html({ ...q, tipo: "capa" })}`);
    await p.goto(url(tmp));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(saida, `${q.nome}.jpg`), type: "jpeg", quality: 92 });
    console.log(`${q.nome}: post`);
  }
  fs.rmSync(tmp, { force: true });
  await b.close();
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
