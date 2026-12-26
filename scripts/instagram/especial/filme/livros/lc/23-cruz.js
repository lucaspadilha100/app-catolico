// inclui: 23-monte-pecas.js
const silhueta = (c) => vulto(c, "#3a2438");
const planos = [
  L23(50, 33, "Quando chegaram ao lugar chamado Calvário,", CAM("Quando chegaram ao lugar chamado Calvário,"), { tr: "funde", som: [[0.2, "vento"], [1, "passos"]] }),
  L23(50, 33, "ali o crucificaram,", CAM("ali o crucificaram,"), { tr: "funde", pausa: 0.5, som: [[0.1, "sombra"]] }),
  L23(50, 33, "e também os ladrões,", CAM("e também os ladrões,"), { tr: "funde", som: [[0.4, "vento"]] }),
  L23(50, 33, "um à direita e outro à esquerda.", CAM("um à direita e outro à esquerda."), { pausa: 0.9 }),
  L23(51, 34, "Jesus dizia:", CAM("Jesus dizia:"), { tr: "funde" }),
  L23(51, 34, "“Pai, perdoa-lhes,", CAM("“Pai, perdoa-lhes,"), { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  L23(51, 34, "porque não sabem o que fazem.”", CAM("porque não sabem o que fazem.”"), { tr: "funde", pausa: 0.4 }),
  { ref: "Lc 23,34", f: "calado 34", t: "", mudo: 4, limpo: 1, tr: "funde", usa: CAM("porque não sabem o que fazem.”", 1), d: 0, som: [[0.6, "coro"]] },
  L23(52, 34, "Depois repartiram as suas vestes,", CRU("os soldados tomaram as suas vestes"), { tr: "funde", som: [[0.3, "vento"]] }),
  L23(52, 34, "tirando a sorte.", CRU("mas tiremos a sorte para ver com quem ficará.”"), { tr: "funde", pausa: 0.6, som: [[0.3, "batida"]] }),
  L23(53, 35, "O povo estava ali olhando,", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.12], [d, 540, 780, 1.02]]);
    return calvario(c, t, "tarde", { luz: [540, 540, 900] }) + cam(c, tres2(540, 930, 0.78, t) + gente23(1, 185, 1240, 1.7, t, { pose: "noPeito", lagrima: 1, olhar: 0.6, cima: 0.8 }) + gente23(0, 370, 1262, 1.75, t, { pose: "maos", olhar: 0.4, cima: 0.8 }) + gente23(5, 715, 1262, 1.75, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.4, cima: 0.8 }) + gente23(4, 900, 1240, 1.7, t, { dir: -1, pose: "ora", olhar: 0.6, cima: 0.8 }) + gente23(2, -120, 1235, 1.65, t, { pose: "cruzados", olhar: 0.6, cima: 0.7 }) + gente23(6, 1210, 1235, 1.65, t, { dir: -1, pose: "ora", olhar: 0.6, cima: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L23(53, 35, "e os chefes dos sacerdotes, com o povo,", CR15("Da mesma forma, os chefes dos sacerdotes,"), { tr: "funde", musica: "tenso" }),
  L23(53, 35, "zombavam dele, dizendo:", CR15("zombavam dele e diziam uns aos outros:")),
  L23(54, 35, "“Salvou os outros;", CR15("“Salvou os outros,"), { tr: "luz", som: [[0.2, "coro"]] }),
  L23(54, 35, "que salve a si mesmo,", CR15("e a si mesmo não pode salvar!"), { tr: "funde" }),
  L23(54, 35, "se é o Cristo, o escolhido de Deus!”", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 540, 760, 1.1], [d, 540, 640, 1.42]]);
    return TEMPO(c, t, { luz: [540, 440, 1000], semCidade: 1 }) + cam(c, doAlto2(540, 1000, 0.25 + 0.5 * u, t) + cruz2(540, 1000, 1.1, t, { cabeca: 4, corAro: "#fff0c0" }));
  }, { tr: "funde", pausa: 0.9, som: [[0.3, "vento"]] }),
  L23(55, 36, "Do mesmo modo zombavam dele os soldados,", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.09);
    return TEMPO(c, t) + cam(c, cruz2(540, 965, 0.95, t, { cabeca: 6 }) + vulto(sold(1, 190, 1240, 1.75, t, { pose: "apontaAlto" }) + sold(2, 420, 1255, 1.7, t, { pose: "cruzados" }) + sold(3, 890, 1240, 1.75, t, { dir: -1, pose: "apontaAlto" }) + sold(0, -90, 1235, 1.7, t, { pose: "cruzados" }) + sold(4, 1160, 1235, 1.7, t, { dir: -1, pose: "cruzados" }), "#2f2740"));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  L23(55, 36, "que se aproximavam e lhe ofereciam vinagre para beber,", (t, d) => {
    const u = ease(t / (d * 0.75)), c = zoom2(t, d, 1.03, 1.1), x = lerp(1010, 850, u);
    return TEMPO(c, t, { luz: [500, 460, 820] }) + cam(c, cruz2(480, 985, 1.02, t, { cabeca: lerp(-6, 9, u) }) + vulto(sold(2, x, 1235, 1.7, t, { dir: -1, pose: "apontaAlto", anda: u < 0.94 ? "anda" : 0 }) + sold(1, 1230, 1235, 1.65, t, { dir: -1, pose: "cruzados" }), "#2f2740") + g(x - 150, 850, 1, vara2(lerp(120, 210, u)) + esponja2(-lerp(120, 210, u) - 20, 0.75), -26));
  }, { som: [[0.2, "passos"]] }),
  L23(56, 37, "dizendo: “Se tu és o rei dos judeus,", (t, d) => {
    const c = [lerp(520, 580, t / d), 780, 1.06];
    return TEMPO([600, 760, 1.3], t, { luz: [800, 420, 800], semCidade: 1 }) + cam(c, cruz2(800, 1010, 1, t, { cabeca: -5 }) + sold(1, 290, 1290, 2.35, t, { pose: [[0, "cruzados"], [0.7, "apontaAlto"]], fala: 1, olhar: 0.7, cima: 0.7 }) + sold(3, 20, 1270, 2.15, t, { pose: "cruzados", olhar: 0.7, cima: 0.6 }));
  }, { tr: "funde" }),
  L23(56, 37, "salva-te a ti mesmo!”", CRU("Se és Filho de Deus, desce da cruz!”"), { tr: "funde", pausa: 0.9, som: [[0.3, "vento"]] }),
  L23(57, 38, "Acima dele havia também uma inscrição", CRU("Nele estava escrito:"), { tr: "funde" }),
  L23(57, 38, "escrita em letras gregas, latinas e hebraicas:", JO19("E estava escrito em hebraico,", 2), { tr: "funde", som: [[0.2, "coro"]] }),
  L23(57, 38, "“ESTE É O REI DOS JUDEUS.”", (t, d) => {
    const c = [540, 740, lerp(1, 1.08, t / d)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 640, 1000, 1) + raios(540, 640, 1200, t, 28, 0.4) + `<rect x="478" y="-200" width="124" height="2300" fill="#4a3040"/><rect x="-900" y="1010" width="2900" height="118" fill="#4a3040"/>` + g(540, 640, 1.3, placa23(1, (t + 0.25) / (d * 0.55))));
  }, { tr: "funde", pausa: 1, som: [[0.1, "coro"]] }),
];
