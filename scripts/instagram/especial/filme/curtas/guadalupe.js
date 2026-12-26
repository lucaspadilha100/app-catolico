// inclui: pecas-maio-2.js
const TITULO = "Guadalupe e Juan Diego";
const planos = [
  { f: 0, t: "A Mãe que falou a língua de Juan Diego!", limpo: 1, som: [[0.2, "coro"]], d: abertura("Nossa Senhora", "de Guadalupe", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960);
    return tepeyac("ouro")([c[0], c[1] - 480, c[2]], t) + cam(c, senhoraDeGuadalupe(700, 1560, 2.35, t) + juanDiego(260, 1670, 2.3, t, { cara: "surpresa", olhar: 0.6, cima: 0.5, pose: "ora" }));
  }, MM) },
  K(1, "Foi no México, há muito tempo.", tepeyac("tarde"), (t) => juanDiego(330 + t * 70, 1260, 2.6, t, { cara: "feliz", olhar: 0.5, anda: "anda" }), { tr: "funde", som: [[0.1, "passaros"]] }),
  K(1, "Juan Diego era um indígena de fé.", tepeyac("tarde"), (t) => juanDiego(540, 1260, 3, t, { cara: "feliz", pose: "peito" }), { tr: "desliza" }),
  K(1, "A Igreja conta que, no alto da colina,", tepeyac("ouro"), (t) => clarao(660, 640, 420 * ease(t / 1), 1) + raios(660, 640, 520 * ease(t / 1), t, 24, 0.5) + juanDiego(290, 1260, 2.5, t, { cara: "surpresa", olhar: 0.6, cima: 0.7, pose: "peito" }), { tr: "luz", som: [[0.1, "passaros"]] }),
  K(1, "Maria falou com ele, na língua dele!", tepeyac("ouro"), (t) => senhoraDeGuadalupe(730, 1180, 2.3, t, { fala: 1 }) + juanDiego(280, 1265, 2.3, t, { cara: "riso", olhar: 0.6, cima: 0.4, pose: "ora" }), { tr: "funde", som: [[0.1, "coro"]] }),
  K(2, "E com o rosto moreno do povo dali.", ceuLuz("ouro", 700, 900), (t) => senhoraDeGuadalupe(540, 1130, 2.5, t), { z: [1, 1.12, 540, 700], tr: "funde" }),
  K(2, "Ela pediu ali uma igreja.", tepeyac("ouro"), (t) => clarao(290, 480, 260, 0.9) + g(270, 650, 0.32 * pop(t, 0.2, 0.6), igrejinha(t, 1, { luz: 1 })) + senhoraDeGuadalupe(770, 1180, 2.1, t, { fala: 1 }) + juanDiego(270, 1275, 1.75, t, { cara: "feliz", olhar: 0.6, cima: 0.5, pose: "maos" }), { tr: "desliza" }),
  K(2, "E ele: mande alguém mais importante!", tepeyac("ouro"), (t) => juanDiego(540, 1260, 2.9, t, { cara: "surpresa", fala: 1, olhar: 0.5, cima: 0.4, pose: "nega" }), { tr: "desliza" }),
  K(2, "Mas era ele que ela queria.", tepeyac("ouro"), (t) => senhoraDeGuadalupe(730, 1180, 2.3, t, { cara: "riso" }) + juanDiego(280, 1265, 2.3, t, { cara: "riso", olhar: 0.6, cima: 0.4, pose: "peito" }), { tr: "funde" }),
  K(3, "Ele levou rosas ao bispo no manto.", ladrilho(), (t) => juanDiego(320, 1260, 2.5, t, { cara: "feliz", olhar: 0.6, pose: "carrega", mao: g(20, 0, 0.55, rosasSoltas(1, 0, -14, 9, 60, 0) + `<path d="M-90 -8 Q0 90 90 -8 Q0 30 -90 -8Z" fill="#e2c795"/>`) }) + frei(790, 1260, 2.4, t, { dir: -1, cara: "surpresa", olhar: 0.5, pose: "peito" }), { tr: "desliza", som: [[0.1, "passos"]] }),
  K(3, "Quando abriu, lá estava a imagem dela!", ladrilho(), (t) => clarao(540, 820, 520, 0.9) + g(540, 560, 1.4, tilma(t, ease((t - 0.3) / 0.9))) + rosasSoltas(t, 540, 1200, 11, 210) + frei(865, 1265, 1.8, t, { dir: -1, cara: "surpresa", olhar: 0.5, cima: 0.4, pose: "ora" }) + juanDiego(215, 1265, 1.8, t, { cara: "riso", olhar: 0.5, cima: 0.4, pose: "ora" }), { tr: "luz", som: [[0.2, "coro"]] }),
  K(4, "O Papa o declarou santo:", pracaSaoPedro("dia"), (t) => jp2(300, 1260, 2.4, t, { fala: 1, olhar: 0.5, pose: "maos" }) + painel(750, 760, 420, 620, "jd", "#f6dc9a", clarao(0, -60, 260, 0.9) + juanDiego(0, 270, 1.75, t, { cara: "feliz", pose: "ora" })), { tr: "desliza" }),
  K(4, "o primeiro santo indígena da América!", campo("ouro"), (t) => clarao(540, 700, 520, 0.9) + raios(540, 700, 620, t, 26, 0.4) + juanDiego(540, 1260, 2.9, t, { cara: "riso", cima: 0.5, pose: "abre" }) + faiscas(540, 640, t, 0.2, 18, 380), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "E Maria sempre nos leva a Jesus.", campo("ouro"), (t) => mariaDe(290, 1260, 2.5, t, { olhar: 0.6, pose: "maos" }) + P("jesus", 760, 1250, 2.7, t, { dir: -1, cara: "riso", olhar: 0.4, pose: "maos" }), { tr: "funde" }),
  K(6, "Você se acha pequeno demais?", campo("dia"), (t) => P("menina", 540, 1290, 2.2, t, { cara: "triste", cima: 0.6, pose: "peito" }) + g(150, 1150, 1.3, arvore(t, 1)) + g(940, 1150, 1.3, arvore(t, 2)), { z: [1.12, 1], tr: "desliza" }),
  K(6, "Deus conta com você hoje!", campo("dia"), (t) => clarao(540, 800, 520, 0.9) + P("menina", 540, 1300, 3.1, t, { cara: "riso", cima: 0.6, pose: "alegria" }), { tr: "luz", som: [[0.1, "risada"]] }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + senhoraDeGuadalupe(540, 1380, 2.6, t), "O mês de Maria, dia a dia, no app."), t: "Nossa Senhora de Guadalupe, rogai por nós!" },
];
