// inclui: 26-pecas.js
const S14 = "14-sinedrio", CASA = "sexta1-casa";
const planos = [
  M26("a", 57, "Os que tinham prendido Jesus", 0, { usa: [CASA, "Então prenderam Jesus"], tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  M26("a", 57, "levaram-no à casa de Caifás, o sumo sacerdote,", 0, { usa: [S14, "Levaram Jesus à casa do sumo sacerdote,"], tr: "funde", som: [[0.3, "passos"]] }),
  M26("a", 57, "onde se tinham reunido", 0, { usa: [S14, "e reuniram-se todos os sacerdotes,"], tr: "funde" }),
  M26("a", 57, "os escribas e os anciãos.", 0, { usa: [S14, "os escribas e os anciãos."] }),
  M26("b", 58, "Pedro o seguia de longe,", 0, { usa: [S14, "Pedro o seguiu de longe"], tr: "funde", som: [[0.2, "passos"]] }),
  M26("b", 58, "até o pátio do sumo sacerdote.", 0, { usa: [S14, "até dentro do pátio do sumo sacerdote."] }),
  M26("b", 58, "Entrou e ficou sentado com os guardas,", 0, { usa: [S14, "Estava sentado junto ao fogo com os guardas,"] }),
  M26("b", 58, "para ver como terminaria o caso.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.04], [d, 580, 700, 1.12]]);
    return patio(c, t, { topo: 380 }) + cam(c, clarao(800, 520, 340, 0.8) + `<path d="M690 640 V500 Q800 400 910 500 V640Z" fill="#ffd27a"/><path d="M690 640 V500 Q800 400 910 500 V640Z" fill="none" stroke="#6d70a2" stroke-width="20"/>` + recorte(`<g><circle cx="${n1(770 + S(t * 1.4) * 4)}" cy="548" r="33"/><path d="M724 640 Q728 584 770 584 Q812 584 816 640Z"/><path d="M${n1(822 + S(t * 1.7) * 4)} 576 q-6 -46 30 -50 q34 2 32 44 q-4 24 -30 26 q-24 0 -32 -20Z"/><path d="M806 640 Q812 598 852 598 Q886 600 890 640Z"/></g>`, "#6a4a3a") + ap("pedro", 380, 1262, 2.4, t, { ajoelha: 1, dir: 1, pose: "abraca", cara: "triste", olhar: 0.8, cima: 0.9 }) + g(720, 1130, 0.8, fogueira(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M26("c", 59, "Enquanto isso, os chefes dos sacerdotes", 0, { usa: [S14, "Os chefes dos sacerdotes e todo o conselho"], tr: "funde" }),
  M26("c", 59, "e todo o conselho procuravam", 0, { usa: [CASA, "Os chefes dos sacerdotes e todo o conselho"] }),
  M26("c", 59, "alguém que jurasse um falso testemunho", 0, { usa: [S14, "procuravam algum testemunho contra Jesus"], som: [[0.4, "papel"]] }),
  M26("c", 59, "contra Jesus, para o condenarem à morte.", 0, { usa: [S14, "para condená-lo à morte,"], tr: "funde" }),
  M26("d", 60, "Mas não o encontraram,", 0, { usa: [S14, "mas não encontravam."], tr: "funde" }),
  M26("d", 60, "embora muitos se tivessem apresentado", 0, { usa: [S14, "Alguns se levantaram"], tr: "funde" }),
  M26("d", 60, "para jurar falso.", 0, { usa: [S14, "Pois muitos davam falso testemunho contra ele,"] }),
  M26("e", 60, "Por fim chegaram duas testemunhas falsas", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = sai(t / 1.4);
    return conselho(c, t) + cam(c, assembleia(t, (i) => ({ cara: i % 2 ? "surpresa" : "serio", olhar: 0.6 })) + P("homem2", lerp(-120, 400, u), 1250, 2.05, t, { k: 3, dir: 1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "maos", cara: "firme", olhar: [[0, 0.6], [1.6, -0.5]], roupa: { tunica: "#7f6a9a", manto: "#5f7a5a" } }) + P("homem", lerp(-420, 150, u), 1262, 2.05, t, { k: 6, dir: 1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "queixo", cara: "firme", olhar: 0.7, roupa: { tunica: "#b08a5a", manto: "#4f6f7a" } }) + halo(830, 1250, 2.2, 0.8) + preso(830, 1250, 2.2, t, { dir: -1, cara: "sereno", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  M26("e", 61, "e declararam:", 0, { usa: [S14, "“Nós o ouvimos dizer:"] }),
  M26("e", 61, "“Este homem disse:", 0, { usa: [S14, "e davam falso testemunho contra ele, dizendo:"] }),
  M26("e", 61, "‘Posso destruir o templo de Deus", 0, { usa: [S14, "‘Eu destruirei este templo,"], tr: "funde", som: [[0.4, "batida"]] }),
  M26("e", 61, "e reconstruí-lo em três dias.’”", 0, { usa: [S14, "e em três dias construirei outro,"], tr: "funde" }),
  M26("f", 62, "Então o sumo sacerdote levantou-se", 0, { usa: [S14, "Então o sumo sacerdote se levantou"], tr: "funde", som: [[0.4, "batida"]] }),
  M26("f", 62, "e lhe disse: “Não respondes nada", 0, { usa: [S14, "e perguntou a Jesus: “Não respondes nada"] }),
  M26("f", 62, "ao que estes depõem contra ti?”", 0, { usa: [S14, "ao que estes testemunham contra ti?”"] }),
  M26("g", 63, "Mas Jesus ficou calado.", 0, { usa: [S14, "Mas ele ficou em silêncio"], tr: "funde", silencio: 1.2 }),
  M26("g", 63, "E o sumo sacerdote lhe disse:", 0, { usa: [S14, "O sumo sacerdote o interrogou de novo:"], tr: "funde" }),
  M26("g", 63, "“Eu te conjuro pelo Deus vivo", (t, d) => {
    const c = zum(t, d, 1.04, 1.14), u = ease((t - 0.3) / 0.8);
    return conselho(c, t) + op(0.7 * u, feixe(560, -300, 560, 1260, 110, 420, 0.7)) + cam(c, clarao(540, 480, 560, 0.7 * u) + chefe(0, 540, 1300, 2.6, t, { dir: 1, pose: [[0, "maos"], [0.4, "jura26"]], cara: "serio", fala: 1, olhar: 0.3, cima: [[0, 0], [0.5, 0.9]] }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  M26("g", 63, "que nos digas se tu és o Cristo,", 0, { usa: [S14, "“És tu o Cristo,"] }),
  M26("g", 63, "o Filho de Deus.”", 0, { usa: [S14, "o Filho de Deus bendito?”"] }),
  M26("h", 64, "Jesus respondeu: “Tu o disseste.", 0, { usa: [S14, "Jesus disse: “Eu o sou."], tr: "luz", som: [[0.3, "coro"]] }),
  M26("h", 64, "Mas eu vos declaro: daqui a pouco", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease(t / 1.2);
    return conselho(c, t) + cam(c, assembleia(t, (i) => ({ cara: "surpresa", olhar: 0.5 }))) + op(0.75 * u, feixe(540, -300, 540, 1280, 130, 560, 0.6)) + clarao(540, 760, 700, 0.6 + 0.3 * u) + cam(c, preso(540, 1290, 2.6, t, { cara: "sereno", fala: 1, olhar: S(t * 1.5) * 0.4, cima: [[0, 0], [0.8, 0.5]] }));
  }, { tr: "funde" }),
  M26("h", 64, "vereis o Filho do Homem", 0, { usa: [S14, "E vereis o Filho do Homem"], tr: "luz", som: [[0.2, "coro"]] }),
  M26("h", 64, "sentado à direita do poder de Deus", 0, { usa: [S14, "sentado à direita do poder de Deus,"], tr: "funde" }),
  M26("h", 64, "e vindo sobre as nuvens do céu.”", 0, { usa: [S14, "vindo sobre as nuvens do céu.”"], tr: "funde", silencio: 0.8 }),
  M26("i", 67, "Então uns lhe cuspiram no rosto", 0, { usa: [S14, "Alguns começaram a cuspir nele,"], tr: "funde", musica: "noite", som: [[0.4, "sombra"]] }),
  M26("i", 67, "e lhe deram socos,", 0, { usa: [S14, "E os guardas lhe davam bofetadas."], tr: "funde" }),
  M26("i", 67, "e outros lhe deram bofetadas no rosto,", 0, { usa: [CASA, "e lhe perguntavam:"], tr: "funde" }),
  M26("i", 68, "dizendo: “Adivinha, Cristo:", 0, { usa: [S14, "a cobrir-lhe o rosto,"], tr: "funde", som: [[0.4, "sombra"]] }),
  M26("i", 68, "quem foi que te bateu?”", 0, { usa: [CASA, "“Adivinha quem foi que te bateu?”"], tr: "funde", silencio: 1 }),
];
