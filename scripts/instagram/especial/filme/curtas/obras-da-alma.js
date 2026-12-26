// inclui: pecas-quaresma.js
const TITULO = "Sete obras da alma";
const chamego = (x, y, s, t) => coracao(x, y + S(t * 3) * 8, s, t);
const degraus = (n, u, t, cs = ["#e0455a", "#f0b03a", "#4f9ac0", "#6ab06a", "#b07ac0"]) => vezes(n, (i) => { const q = cl((u - (n - 1 - i) * 0.08) / 0.6), l = i % 2 ? 1 : -1; return g(l * (150 + i * 26) * q + S(i * 3) * 6, -46 - i * 88 + (i * 88) * q * q - 60 * S(q * PI), 1, `<rect x="-46" y="-42" width="92" height="84" rx="12" fill="${cs[i % 5]}"/><rect x="-46" y="-42" width="92" height="18" rx="9" fill="#fff" opacity=".25"/>`, l * 200 * q); });
const retrato = (x, y, s, dentro) => g(x, y, s, `<rect x="-86" y="-206" width="172" height="206" rx="12" fill="#a56d3f"/><rect x="-66" y="-186" width="132" height="166" rx="8" fill="#f6ead0"/><clipPath id="rt"><rect x="-66" y="-186" width="132" height="166" rx="8"/></clipPath><g clip-path="url(#rt)">${dentro}</g>`);
const encruzilhada = (t) => `<path d="M420 2300 Q520 1500 540 1290 Q560 1190 250 1120 L300 1100 Q560 1140 610 1180 Q700 1110 900 1070 L930 1090 Q700 1180 690 1290 Q700 1500 800 2300Z" fill="#efd9a8"/>`;

const planos = [
  { f: 0, t: "Existem sete obras de misericórdia da alma. Quais são?", limpo: 1, som: [[0.3, "coro"]], d: abertura("Sete obras", "da alma", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960), v = pop(t, 0.8, 0.5);
    return colinas([c[0], c[1] - 160, c[2]], t, "ouro") + cam(c, `<rect x="-900" y="1290" width="2900" height="1300" fill="#7cba66"/>` + clarao(540, 1240, 640, 0.9) + P("mulher", 290, 1600, 2.5, t, { cara: "feliz", olhar: 0.6, pose: [[0, "maos"], [0.7, "estende"]] }) + P("menino2", 790, 1610, 2.9, t, { dir: -1, cara: [[0, "triste"], [1.1, "riso"]], olhar: 0.6, cima: 0.4, pose: [[0, "maos"], [1.1, "peito"]], k: 4 }) + (v > 0 ? chamego(560, 1080, 1.5 * v, t) : ""));
  }, "Quaresma em desenho") },
  Q(1, "Ensinar quem não sabe.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 860, 560, 0.8) + P("idosa", 270, 1170, 2.3, t, { cara: "feliz", fala: 1, olhar: 0.6, cima: -0.3, pose: "estende" }) + P("menino", 840, 1180, 2.7, t, { dir: -1, cara: "riso", olhar: 0.6, cima: -0.4, pose: "maos", k: 5 }) + g(560, 1200, 1.2, mesa(330)) + g(560, 1110, 0.8, livro(1, t)) + ["a", "b", "c"].map((l, i) => { const v = (t * 0.6 + i / 3) % 1; return op(S(v * PI), txt(470 + i * 90 + S(v * 5) * 20, 990 - 330 * v, 96, l, ["#c23a34", "#2f7f9a", "#d98a1e"][i])); }).join("")) + numero(1, t);
  }, { tr: "desliza", som: [[0.05, "estouro"]] }),
  Q(2, "Dar bom conselho.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return colinas(c, t, "dia") + cam(c, encruzilhada(t) + g(890, 1080, 0.42, igrejinha(t)) + clarao(880, 980, 260, 0.8) + P("homem2", 700, 1250, 2.2, t, { cara: [[0, "surpresa"], [0.7, "feliz"]], olhar: [[0, -0.6], [0.6, 0.6]], pose: "maos", k: 5 }) + P("idoso", 290, 1255, 2.5, t, { cara: "feliz", fala: 1, olhar: 0.7, pose: [[0, "maos"], [0.3, "oferece"]] })) + numero(2, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.3, "passaros"]] }),
  Q(3, "Corrigir quem erra, com carinho.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820), h = d * 0.55, u = ease((t - h) / 0.5);
    return colinas(c, t, "dia") + cam(c, P("mulher2", 250, 1240, 2.5, t, { cara: "feliz", fala: [[0, 1], [h, 0]], olhar: 0.6, cima: -0.3, pose: "estende" }) + P("menino", 590, 1290, 2.6, t, { cara: [[0, "triste"], [h, "feliz"]], olhar: [[0, -0.5], [h, 0.6]], cima: [[0, 0.2], [h, 0]], pose: [[0, "carrega"], [h - 0.1, "oferece"]], k: 5 }) + P("menina", 900, 1290, 2.6, t, { dir: -1, cara: [[0, "triste"], [h + 0.4, "riso"]], olhar: 0.6, pose: [[0, "maos"], [h + 0.3, "carrega"]], k: 3 }) + g(lerp(596, 896, u), lerp(1130, 1135, u) - 60 * S(u * PI), 1, `<circle r="52" fill="#e0455a"/><path d="M-50 -10 Q0 -40 50 -10 M-48 20 Q0 -4 48 20" stroke="#fff" stroke-width="9" fill="none"/>`, u * 360)) + numero(3, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [1.6, "risada"]] }),
  Q(4, "Consolar quem está triste.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = sai(t / 0.7);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 600 * u, 0.9) + P("idosa", 640, 1230, 2.6, t, { dir: -1, cara: [[0, "triste"], [1.1, "feliz"]], lagrima: t < 1.3 ? 1 : 0, olhar: 0.4, cima: [[0, -0.5], [1, 0]], pose: [[0, "maos"], [0.9, "peito"]] }) + P("menina2", lerp(20, 330, u), 1275, 2.8, t, { anda: u < 0.97 ? "anda" : 0, cara: "feliz", olhar: 0.7, cima: 0.4, pose: "estende", k: 4 }) + (t > 0.9 ? chamego(420, 640, 1.2 * pop(t, 0.9, 0.4), t) : "")) + numero(4, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.3, "passos"]] }),
  Q(5, "Perdoar as ofensas.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.35) / 0.6);
    return adro(c, t, "tarde", 540, 0.9) + cam(c, clarao(540, 900, 620 * u, 0.9) + P("homem", lerp(210, 330, u), 1240, 2.5, t, { cara: [[0, "triste"], [0.7, "feliz"]], olhar: 0.6, pose: [[0, "peito"], [0.5, "estende"]] }) + P("homem2", lerp(870, 750, u), 1240, 2.5, t, { dir: -1, cara: [[0, "triste"], [0.8, "riso"]], olhar: 0.6, pose: [[0, "maos"], [0.5, "estende"]], k: 5 }) + op(1 - u, nuvem(450, 760 - 80 * u, 0.9, 0.95, "#5a5470")) + (u > 0.6 ? chamego(540, 560, 1.3 * pop(t, 0.75, 0.4), t) : "")) + numero(5, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.8, "coro"]] }),
  Q(6, "Ter paciência com as fraquezas dos outros.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820), h = 0.5;
    return casaDentro(c, t) + cam(c, clarao(540, 900, 520, 0.7) + g(560, 1250, 1.1, degraus(5, cl((t - h) / 1), t)) + P("menino", 850, 1280, 2.6, t, { dir: -1, cara: "surpresa", olhar: 0.6, pose: [[0, "estende"], [h + 0.1, "cobre"], [1.7, "maos"]], tomba: t < h ? 8 : 0, k: 4 }) + P("menina2", 270, 1275, 2.9, t, { cara: [[0, "riso"], [h, "surpresa"], [1.4, "feliz"]], olhar: 0.6, pose: [[0, "maos"], [h, "ergue"], [1.4, "peito"]], k: 2 }) + (t > 1.5 ? chamego(560, 760, 1.1 * pop(t, 1.5, 0.4), t) : "")) + numero(6, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.6, "batida"], [0.9, "batida"]] }),
  Q(7, "E rezar a Deus pelos vivos e pelos mortos.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(560, 820, 700, 0.85) + g(560, 1130, 1.15, mesa(300)) + g(560, 1100, 0.85, crucifixo(1, t, {})) + retrato(375, 1104, 0.85, P("idoso", 0, 60, 0.95, 0, { cara: "feliz", pose: "parado" })) + g(770, 1104, 1.4, vela(t)) + P("mulher", 170, 1265, 2.2, t, { cara: "reza", pose: "ora", olhar: 0.3 }) + P("menino", 920, 1290, 2.4, t, { dir: -1, cara: "reza", pose: "ora", olhar: 0.3, k: 4 })) + numero(7, t);
  }, { tr: "funde", som: [[0.05, "estouro"], [0.4, "coro"]] }),
  Q(8, "Jesus fez assim com tanta gente!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + clarao(540, 760, 800, 0.95) + raios(540, 760, 1100, t, 24, 0.35) + cam(c, [["idoso", 150, 1.9], ["idosa", 930, 1.9]].map(([p, x, s], i) => P(p, x, 1210, s, t, { dir: x > 540 ? -1 : 1, cara: "feliz", olhar: 0.6, cima: 0.3, pose: "peito", k: i * 3 })).join("") + P("jesus", 540, 1220, 2.6, t, { cara: "feliz", fala: [[0, 1], [1.4, 0]], olhar: [[0, -0.5], [d, 0.5]], cima: -0.2, pose: [[0, "maos"], [1, "peito"]] }) + P("menino", 290, 1290, 2.2, t, { cara: "riso", olhar: 0.6, cima: 0.7, pose: "maos", k: 5 }) + P("menina", 800, 1290, 2.2, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.7, pose: "maos", k: 2 }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(8, "E continua fazendo com a gente.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t) + cam(c, clarao(640, 800, 620, 0.9) + P("homem2", 330, 1250, 2.6, t, { ajoelha: 1, cara: [[0, "reza"], [1, "feliz"]], pose: "ora", olhar: 0.5, cima: 0.4 }) + chamego(330, 640, 1.1 * pop(t, 0.5, 0.45), t));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q(9, "Quem da sua casa precisa de uma delas?", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 820, 560, 0.7) + P("idoso", 170, 1200, 1.9, t, { cara: "triste", olhar: 0.2, pose: "maos", k: 6 }) + P("menino2", 920, 1250, 2.1, t, { dir: -1, cara: "triste", olhar: 0.2, pose: "maos", k: 3 }) + P("mulher2", 540, 1250, 2.8, t, { cara: "feliz", olhar: [[0, -0.7], [d * 0.45, -0.7], [d * 0.65, 0.7]], cima: 0.1, pose: "procura" }));
  }, { tr: "desliza" }),
  Q(9, "Escolha uma e comece agora!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = sai(t / 0.6);
    return casaDentro(c, t) + cam(c, clarao(540, 880, 600, 0.9) + P("idoso", 690, 1240, 2.6, t, { dir: -1, cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.5, pose: [[0, "maos"], [0.7, "peito"]], k: 6 }) + P("mulher2", lerp(150, 330, u), 1245, 2.6, t, { anda: u < 0.97 ? "anda" : 0, cara: "riso", olhar: 0.6, pose: "estende" }) + chamego(520, 560, 1.2 * pop(t, 0.6, 0.4), t));
  }, { som: [[0.1, "passos"], [0.8, "risada"]] }),
  { f: 10, ...fecho((t, d) => capela([540, 820, 1.06], t) + clarao(540, 800, 700, 0.85) + P("menina2", 540, 1450, 4.2, t, { cara: "reza", pose: "ora", k: 4 }), "As obras de misericórdia no app."), t: "Jesus, dai-nos um coração como o vosso!" },
];
