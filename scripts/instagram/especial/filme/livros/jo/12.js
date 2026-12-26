// partes: 12-betania 12-ramos 12-hora 12-luz 12-respiros ../ss/segunda-lazaro ../ss/segunda-hora ../ss/ramos-festa ../ss/ramos-templo
const R = PARTES["12-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
// as cenas que a Semana Santa já tem voltam com outro enquadramento
const outra = (d0, o = {}) => (t, d) => { const [a, b] = Array.isArray(o.z) ? o.z : [o.z ?? 1.15, (o.z ?? 1.15) + 0.06], z = lerp(a, b, ease(t / d)), [x, y] = o.em ?? [540, 800], [X, Y] = o.vai ?? [540, y], l = o.igual ? 1 : -1; return `<g transform="translate(${X} ${Y}) scale(${n1(l * z * 1000) / 1000} ${n1(z * 1000) / 1000}) translate(${-x} ${-y})">${d0(t, d)}</g>`; };
const parte = (...a) => trecho(...a).map((p) => (p.de ? { ...p, d: outra(PARTES[p.de[0]][p.de[1]].d, p.como) } : p));
const TOM = { 0: "gloria", 1: "sereno", 15: "tenso", 24: "sereno", 40: "gloria", 72: "sereno", 90: "gloria", 99: "tenso", 103: "gloria", 119: "caminho", 133: "noite", 160: "sereno", 183: "gloria" };
const lista = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 12.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 12, CENA) },
  ...parte("12-betania", 1, 11, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...parte("12-ramos", 12, 19, {}),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passos"], [1.2, "vento"]] }),
  ...parte("12-hora", 20, 26, {}),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...parte("12-hora", 27, 36, {}),
  respiro(2.8, R[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...parte("12-luz", 37, 50, {}),
  fimDoCapitulo((t, d) => R[5].d(t, d), "Continua no capítulo 13"),
];
const planos = lista.map((p, i) => ({ ...p, musica: TOM[i] }));
