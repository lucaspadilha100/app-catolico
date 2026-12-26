// partes: 13-lavapes 13-traicao 13-amor 13-respiros ../ss/quinta-amor
const R = PARTES["13-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
// as cenas que a Semana Santa já tem voltam com outro enquadramento
const outra = (d0, o = {}) => (t, d) => { const [a, b] = Array.isArray(o.z) ? o.z : [o.z ?? 1.15, (o.z ?? 1.15) + 0.06], z = lerp(a, b, ease(t / d)), [x, y] = o.em ?? [540, 800], [X, Y] = o.vai ?? [540, y], l = o.igual ? 1 : -1; return `<g transform="translate(${X} ${Y}) scale(${n1(l * z * 1000) / 1000} ${n1(z * 1000) / 1000}) translate(${-x} ${-y})">${d0(t, d)}</g>`; };
const parte = (...a) => trecho(...a).map((p) => (p.de ? { ...p, d: outra(PARTES[p.de[0]][p.de[1]].d, p.como) } : p));
const TOM = { 0: "gloria", 1: "noite", 7: "tenso", 12: "sereno", 41: "tenso", 46: "sereno", 67: "tenso", 72: "gloria", 77: "tenso", 85: "sereno", 92: "tenso", 110: "gloria", 130: "noite" };
const lista = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 13.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.3, "agua"], [1.2, "coro"]], d: capa("JOÃO", 13, CENA) },
  ...parte("13-lavapes", 1, 11, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "agua"]] }),
  ...parte("13-lavapes", 12, 17, {}),
  ...parte("13-traicao", 18, 20, {}),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...parte("13-traicao", 21, 30, {}),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...parte("13-amor", 31, 35, {}),
  respiro(2.8, R[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...parte("13-amor", 36, 38, {}),
  fimDoCapitulo((t, d) => R[5].d(t, d), "Continua no capítulo 14"),
];
const planos = lista.map((p, i) => ({ ...p, musica: TOM[i] }));
