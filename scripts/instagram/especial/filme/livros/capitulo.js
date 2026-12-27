// peças dos capítulos: junta os trechos já desenhados, põe os respiros, a abertura com a capa e o fim
const DEITADO = VISTA[0] !== 0;
const versiculo = (p) => +((p.ref ?? "").match(/,(\d+)$/) ?? [0, 0])[1];
// lados: [[cor, y de cima, y de baixo], ...] cobre o que sobra dos lados na versão deitada
const comLados = (p) => !p.lados || !DEITADO ? p : { ...p, d: (t, d) => p.d(t, d) + p.lados.map(([cor, a, b]) => `<path d="M-900 ${a} H2 V${b} H-900Z M1078 ${a} H2000 V${b} H1078Z" fill="${cor}"/>`).join("") };
const trecho = (nome, de = 1, ate = 999, o = {}) => PARTES[nome]
  .map((p, i) => ({ ...p, f: `${nome}:${p.f}`, ...(o.ajustes?.[i] ?? {}) }))
  .map(comLados)
  .filter((p) => p.ref && versiculo(p) >= de && versiculo(p) <= ate)
  .map((p, i, todos) => ({ ...p, ...(i === 0 ? { tr: o.tr ?? "funde" } : {}), ...(i === 0 && o.musica ? { musica: o.musica } : {}), ...(todos[i + 1]?.f !== p.f ? { pausa: i === todos.length - 1 ? 0.7 : 0.5 } : {}) }));
const respiro = (mudo, d, o = {}) => ({ f: `respiro:${sem(mudo * 7 + (o.k ?? 1))}`, t: "", mudo, limpo: 1, tr: "funde", d, ...o });
const texto = (txt, x, y, tam, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.lado ?? "middle"}" font-family="${o.fonte ?? "Literata"}" font-weight="700" font-size="${tam}" letter-spacing="${o.espaco ?? 0}" fill="${o.cor ?? "#fff"}" stroke="#2a1608" stroke-width="${n1(tam * 0.1)}" stroke-linejoin="round" paint-order="stroke">${txt}</text>`;
const PALCO = DEITADO ? 940 : 540;
const cartaz = (sobre, grande, linha, cena) => (t, d) => {
  const x = DEITADO ? 40 : 540, y = DEITADO ? 560 : 330, s = pop(t, 0.35, 0.5), u = ease((t - 0.1) / 0.5);
  const tam = Math.min(100, Math.floor((DEITADO ? 1500 : 1560) / linha.length)), meia = Math.max(330, linha.length * tam * 0.27 + 66);
  const sombra = DEITADO ? `<rect x="${VISTA[0]}" y="${VISTA[1]}" width="1200" height="${VISTA[3]}" fill="url(#lado)"/>` : `<rect width="1080" height="980" fill="url(#topo)"/>`;
  return cena(t, d, PALCO) + `<linearGradient id="lado"><stop offset=".25" stop-color="#0a0818" stop-opacity=".66"/><stop offset="1" stop-color="#0a0818" stop-opacity="0"/></linearGradient>` + sombra
    + op(u, texto(sobre, x, y - 30 * (1 - u), 50, { fonte: "Inter", espaco: 12 }))
    + letreiro(grande, x, y + 105, DEITADO ? 190 : 184, t, 0.15, OURO, 0.045, 0.68)
    + g(x, y + 300, s, `<rect x="${n1(-meia)}" y="-82" width="${n1(meia * 2)}" height="164" rx="82" fill="${OURO}" stroke="#2a1608" stroke-width="12"/><text y="34" text-anchor="middle" font-family="Literata" font-weight="700" font-size="${tam}" fill="#2a1608">${linha}</text>`);
};
const capa = (livro, n, cena) => cartaz("EVANGELHO DE", livro, `Capítulo ${n}`, cena);
const capaDeAtos = (n, cena) => cartaz("LIVRO DOS", "ATOS", `Capítulo ${n}`, cena);
const fimDoCapitulo = (cena, linha) => ({
  f: "fim", t: "", mudo: 5.2, limpo: 1, claro: 2.6, tr: "funde", som: [[0.3, "coro"]],
  d: (t, d) => cena(t, d) + op(ease((t - 2.5) / 0.7), `<rect width="1080" height="1920" fill="#FBF0DD"/><image href="SIMBOLO" x="430" y="430" width="220" height="220"/><text x="540" y="760" text-anchor="middle" font-family="Literata" font-weight="600" font-size="84" fill="#341E0D">Minha Igrejinha</text><text x="540" y="890" text-anchor="middle" font-family="Literata" font-weight="600" font-size="58" fill="#A9792A">${linha}</text><text x="540" y="990" text-anchor="middle" font-family="Inter" font-weight="500" font-size="42" fill="#5a4330">A Bíblia inteira, grátis, no app.</text>`),
});
