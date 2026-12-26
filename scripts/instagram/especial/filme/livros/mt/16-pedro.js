// inclui: 16-pecas.js
const CF = "8-confissao";
const tardinha = (c, t) => cesareia(c, t, "tarde"), dourada = (c, t) => cesareia(c, t, "ouro");
const planos = [
  A16(20, "Então ordenou aos discípulos", [CF, "E Jesus os proibiu severamente"], { tr: "funde", musica: "sereno", som: [[0.3, "agua"]] }),
  A16(20, "que não dissessem a ninguém", [CF, "de dizer isso dele a alguém."], { som: [[0.3, "vento"]] }),
  Z16(20, "que ele era Jesus Cristo.", dourada, [540, 780, 1.04], [540, 770, 1.18], (t) => clarao(540, 760, 820, 1) + raios(540, 760, 1050, t, 26, 0.5) + J16(540, 1230, 2.6, t, { pose: [[0, "peito"], [0.6, "abre"]], cara: "feliz", cima: 0.1 }) + ap("andre", 130, 1250, 1.95, t, { ajoelha: [[0.2, 0], [0.7, 1]], pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.6 }) + ap("joao", 945, 1250, 1.95, t, { dir: -1, ajoelha: [[0.2, 0], [0.7, 1]], pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.6 }), { tr: "luz", som: [[0.2, "coro"]] }),
  A16(21, "Desde então, Jesus começou a explicar aos discípulos", [CF, "Começou então a ensinar-lhes que era preciso"], { tr: "funde", musica: "caminho", som: [[0.3, "vento"]] }),
  A16(21, "que era preciso que ele fosse a Jerusalém", ["10-subida", "“Eis que subimos a Jerusalém,"], { tr: "desliza", som: [[0.3, "passos"]] }),
  A16(21, "e sofresse muito", [CF, "que o Filho do Homem sofresse muito,"], { tr: "funde", som: [[0.3, "vento"]] }),
  A16(21, "da parte dos anciãos,", [CF, "que fosse rejeitado pelos anciãos,"], { som: [[0.3, "sombra"]] }),
  A16(21, "dos escribas e dos chefes dos sacerdotes,", [CF, "pelos chefes dos sacerdotes e pelos escribas,"], { som: [[0.3, "sombra"]] }),
  A16(21, "que fosse morto", [CF, "que fosse morto"], { tr: "funde", som: [[0.4, "trovao"]] }),
  A16(21, "e ressuscitasse ao terceiro dia.", [CF, "e que ressuscitasse depois de três dias."], { tr: "luz", som: [[0.2, "coro"]] }),
  A16(22, "Pedro o chamou à parte", [CF, "Então Pedro o chamou à parte"], { tr: "funde", som: [[0.4, "passos"]] }),
  A16(22, "e começou a repreendê-lo:", [CF, "e começou a repreendê-lo."], { musica: "tenso", som: [[0.3, "batida"]] }),
  Z16(22, "“Deus não permita tal coisa, Senhor!", tardinha, [440, 780, 1.12], [500, 780, 1.24], (t) => J16(850, 1250, 2.45, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + ap("pedro", 430, 1280, 2.8, t, { pose: [[0, "cobre"], [0.7, "prega"], [1.4, "nega"]], fala: 2, cara: "triste", olhar: 0.7, tomba: S(t * 5) * 3 }), { g: "22b", som: [[0.3, "vento"]] }),
  Z16(22, "Isso não vai te acontecer.”", tardinha, [540, 790, 1.04], [540, 790, 1.14], (t) => J16(700, 1200, 2.35, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.6 }) + ap("pedro", 400, 1250, 2.4, t, { dir: -1, pose: "barra16", fala: 1, cara: "serio", olhar: 0.3, tomba: 3 }) + g(1010, 1200, 1.5, arvore(t, 1)), { g: "22b", som: [[0.3, "passos"]] }),
  A16(23, "Mas ele se voltou para Pedro e disse:", [CF, "Mas Jesus se voltou,"], { tr: "funde", som: [[0.4, "vento"]] }),
  A16(23, "“Sai da minha frente, Satanás!", [CF, "“Afasta-te de mim, Satanás,"], { g: "23b", som: [[0.1, "vento"]] }),
  Z16(23, "Tu me serves de escândalo,", tardinha, [430, 800, 1.04], [600, 800, 1.06], (t) => { const u = sai(t / 0.7); return J16(lerp(60, 250, u), 1215, 2.35, t, { anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "estende", fala: 1, cara: "serio", olhar: 0.7, cima: -0.2 }) + g(600, 1265, 1.35, pedra16(1), S(t * 30) * 0.6 * (1 - u)) + ap("pedro", 910, 1220, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.6, "peito"]], cara: [[0, "surpresa"], [0.6, "triste"]], olhar: 0.7, cima: -0.5 }); }, { g: "23c", tr: "desliza", som: [[0, "passos"], [0.7, "batida"]] }),
  A16(23, "porque não tens gosto pelas coisas de Deus,", [CF, "porque não tens gosto pelas coisas de Deus,"], { g: "23c", tr: "luz", musica: "sereno", som: [[0.3, "coro"]] }),
  A16(23, "mas pelas dos homens.”", [CF, "mas pelas dos homens.”"], { g: "23c", tr: "funde", som: [[0.3, "sombra"]] }),
];
