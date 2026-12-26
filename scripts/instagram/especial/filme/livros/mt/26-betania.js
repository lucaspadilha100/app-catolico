// inclui: 26-pecas.js
const B = "14-betania";
const planos = [
  M26("a", 6, "Estando Jesus em Betânia,", 0, { usa: [B, "Jesus estava em Betânia,"], tr: "luz", som: [[0.2, "passos"], [0.8, "risada"]] }),
  M26("a", 6, "em casa de Simão, o Leproso,", 0, { usa: [B, "na casa de Simão, o leproso,"], tr: "funde" }),
  M26("a", 7, "aproximou-se dele uma mulher", 0, { usa: [B, "Chegou uma mulher com um frasco de alabastro"], som: [[0.2, "passos"], [0.8, "passos"]] }),
  M26("a", 7, "com um frasco de alabastro", 0, { usa: [B, "Ela fez o que estava ao seu alcance:"] }),
  M26("a", 7, "cheio de bálsamo precioso,", 0, { usa: [B, "cheio de um perfume precioso,"], tr: "funde", som: [[0.3, "coro"]] }),
  M26("a", 7, "e o derramou sobre a cabeça de Jesus,", 0, { usa: [B, "e derramou o perfume sobre a cabeça dele."], tr: "luz", som: [[0.3, "agua"], [0.9, "coro"]] }),
  M26("a", 7, "que estava recostado à mesa.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casa26(c, t) + cam(c, clarao(520, 760, 700, 0.8) + ap("joao", 60, 1220, 1.9, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + J(470, 1250, 2.35, t, { ajoelha: 1, pose: "peito", cara: "reza", tomba: -5 }) + toalha(1075, g(250, 1070, 1, chato(1)) + g(690, 1070, 1, copo(0.9)) + g(-180, 1070, 1, chato(1)) + g(1240, 1070, 1, prato(0.8))) + ela(880, 1290, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: 0.2 }) + aroma26(500, 700, t));
  }, { tr: "funde" }),
  M26("b", 8, "Vendo isso, os discípulos ficaram indignados", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), w = S(t * 9) * 1.5;
    return casa26(c, t) + cam(c, [["simao", 90, 1], ["tome", 390, 1], ["mateus", 700, -1], ["filipe", 990, -1], ["tadeu", -210, 1], ["menor", 1290, -1]].map(([n, x, l], i) => ap(n, x, 1250 - (i % 2) * 20, 2.05, t, { dir: l, pose: ["maos", "queixo", "peito", "maos", "peito", "queixo"][i], cara: [[0, "surpresa"], [0.6 + i * 0.1, "firme"]], olhar: 0.6, fala: i % 2 ? 1 : 0, tomba: i % 2 ? w : 0 })).join(""));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  M26("b", 8, "e disseram: “Para que esse desperdício?", (t, d) => {
    const c = zum(t, d, 1.08, 1.16);
    return casa26(c, t) + cam(c, ap("mateus", 290, 1310, 2.45, t, { dir: 1, pose: [[0, "maos"], [0.5, "oferece"]], cara: "firme", fala: 1, olhar: 0.7 }) + ap("simao", 800, 1310, 2.45, t, { dir: -1, pose: [[0, "queixo"], [1.2, "peito"]], cara: "firme", olhar: 0.7, cima: 0.1 }));
  }, {}),
  M26("b", 9, "Isso podia ser vendido por bom preço,", 0, { usa: [B, "Ele podia ser vendido por mais de trezentos denários,"], tr: "funde", som: [[0.4, "batida"]] }),
  M26("b", 9, "e o dinheiro ser dado aos pobres.”", 0, { usa: [B, "e o dinheiro ser dado aos pobres.”"], tr: "funde" }),
  M26("c", 10, "Percebendo isso, Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.11);
    return casa26(c, t) + cam(c, clarao(440, 800, 620, 0.85) + ela(150, 1255, 1.95, t, { dir: 1, pose: "peito", cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.6, cima: 0.3 }) + ap("tome", 1010, 1240, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("mateus", 820, 1262, 2.05, t, { dir: -1, pose: "queixo", cara: [[0, "firme"], [1, "triste"]], olhar: 0.7 }) + J(465, 1262, 2.4, t, { dir: 1, pose: [[0, "peito"], [0.5, "guarda26"]], cara: "sereno", fala: [[0, 0], [0.7, 1]], olhar: [[0, -0.6], [0.6, 0.7]] }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  M26("c", 10, "“Por que incomodais esta mulher?", 0, { usa: [B, "Por que a incomodais?"] }),
  M26("c", 10, "Ela me fez uma boa obra.", 0, { usa: [B, "Ela praticou uma boa ação para comigo."], tr: "luz", som: [[0.3, "coro"]] }),
  M26("d", 11, "Pois os pobres, sempre os tendes convosco;", 0, { usa: [B, "Os pobres, vós os tendes sempre convosco,"], tr: "funde" }),
  M26("d", 11, "mas a mim nem sempre me tereis.", 0, { usa: [B, "mas a mim nem sempre me tereis."], tr: "funde", som: [[0.3, "vento"]] }),
  M26("e", 12, "Derramando este bálsamo sobre o meu corpo,", 0, { usa: [B, "ungiu de antemão o meu corpo"], tr: "funde" }),
  M26("e", 12, "ela me ungiu para ser sepultado.", 0, { usa: [B, "para a sepultura."], tr: "funde", som: [[0.3, "vento"]] }),
  M26("f", 13, "Em verdade vos digo:", 0, { usa: [B, "Em verdade vos digo:"], tr: "funde" }),
  M26("f", 13, "onde quer que for pregado este Evangelho,", 0, { usa: [B, "onde quer que este Evangelho for pregado,"], tr: "luz", som: [[0.3, "coro"]] }),
  M26("f", 13, "e o será no mundo inteiro,", 0, { usa: [B, "e o será no mundo inteiro,"], tr: "funde", som: [[0.3, "coro"]] }),
  M26("f", 13, "também se contará, em memória dela,", 0, { usa: [B, "também se contará, em sua memória,"], tr: "funde", som: [[0.5, "risada"]] }),
  M26("f", 13, "o que esta mulher fez.”", 0, { usa: [B, "o que ela fez.”"], tr: "luz", som: [[0.3, "coro"]] }),
];
const aroma26 = (x, y, t) => vezes(7, (i) => { const u = (t * 0.4 + i / 7) % 1, q = x + (i / 6 - 0.5) * 420; return `<path d="M${n1(q)} ${n1(y - 220 * u)} q30 -34 0 -68 t0 -68" stroke="${["#ffe28a", "#d9b9f0", "#fff3d0"][i % 3]}" stroke-width="11" fill="none" stroke-linecap="round" opacity="${(0.8 * S(u * PI)).toFixed(2)}"/>`; });
