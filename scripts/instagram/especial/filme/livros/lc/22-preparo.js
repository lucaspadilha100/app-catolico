// inclui: 22-pecas.js
const planos = [
  L22(7, 7, "Chegou o dia dos pães ázimos,", QCE("Chegou o dia dos pães ázimos,"), { tr: "luz", musica: "caminho", som: [[0.3, "passaros"]] }),
  L22(7, 7, "em que se devia imolar o cordeiro da Páscoa.", QCE("em que se devia imolar o cordeiro da Páscoa."), { tr: "funde", som: [[0.3, "passos"]] }),
  L22(8, 8, "Jesus enviou Pedro e João, dizendo:", QCE("Jesus enviou Pedro e João, dizendo:"), { tr: "funde" }),
  L22(8, 8, "“Ide preparar a Páscoa para nós,", QCE("“Ide preparar a Páscoa para nós,")),
  L22(8, 8, "para que a comamos.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860), its = [[-300, () => chato()], [-140, () => ervas(0.9)], [60, () => chato(1.1)], [230, () => prato(1)], [395, () => g(0, 0, 0.8, lamparina(t))], [560, () => chato(1.1)], [720, () => ervas(0.9)], [900, () => chato(1.1)], [1060, () => g(0, 0, 0.8, lamparina(t + 1))], [1220, () => prato(0.9)], [1370, () => chato()]];
    return cenaculo(c, t, { janela: "tarde" }) + cam(c, ap("pedro", 300, 1190, 2.05, t, { pose: "oferece", olhar: 0.4, cima: -0.4 }) + ap("joao", 800, 1190, 2, t, { dir: -1, pose: "oferece", olhar: 0.4, cima: -0.4 }) + toalha(1060, its.map(([x, f], i) => { const q = pop(t, 0.05 + i * 0.09, 0.3); return g(x, 1054 - 70 * (1 - q), q, f()); }).join("")));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  L22(9, 9, "Eles lhe perguntaram:", CEI("os discípulos lhe perguntaram:"), { tr: "funde" }),
  L22(9, 9, "“Onde queres que a preparemos?”", CEI("“Onde queres que vamos preparar")),
  L22(10, 10, "Jesus lhes respondeu:", CEI("Ele enviou dois dos seus discípulos e lhes disse:"), { tr: "funde" }),
  L22(10, 10, "“Assim que entrardes na cidade,", CEI("“Ide à cidade.")),
  L22(11, 10, "virá ao vosso encontro", CEI("virá ao vosso encontro;"), { tr: "funde", som: [[0.2, "passos"]] }),
  L22(11, 10, "um homem carregando um cântaro de água.", CEI("Um homem levando um cântaro de água"), { som: [[0.3, "agua"]] }),
  L22(11, 10, "Segui-o até a casa em que ele entrar.", CEI("ide atrás dele."), { som: [[0.2, "passos"]] }),
  L22(12, 11, "E direis ao dono da casa:", CEI("Onde ele entrar, dizei ao dono da casa:"), { tr: "funde", som: [[0.3, "porta"]] }),
  L22(12, 11, "‘O Mestre te manda perguntar:", CEI("‘O Mestre pergunta:")),
  L22(12, 11, "Onde está a sala que me dás,", CEI("Onde é a sala em que poderei comer a Páscoa")),
  L22(12, 11, "para eu comer nela a Páscoa com os meus discípulos?’", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 840);
    return ceia22(t, c, { pose: "acolhe", olhar: [[0, -0.5], [1.4, 0.5]] }, (n, i) => ({ pose: i % 2 ? "peito" : "maos", cara: "feliz" }), { posta: 1, luz: 0.7 }) + lembranca(t);
  }, { tr: "luz" }),
  L22(13, 12, "Ele vos mostrará uma grande sala", CEI("Ele vos mostrará uma sala no andar de cima,"), { tr: "funde" }),
  L22(13, 12, "toda arrumada.", (t, d) => {
    const c = chaves(t, [[0, 400, 760, 1.12], [d, 660, 760, 1.05]]);
    return cenaculo(c, t, { janela: "tarde", semLampada: 1 }) + cam(c, [[-60, 0], [240, 1], [840, 2], [1140, 3], [540, 4]].map(([x, i]) => g(x, 430, 0.8, pendente(t, i)) + clarao(x, 420, 240 * pop(t, 0.15 + i * 0.2, 0.4), 0.8)).join("") + toalha(1060, [[-300, cantaro], [540, ervas], [1330, cantaro]].map(([x, f]) => g(x, 1040, 0.8, f(1))).join("") + luzes(t, 1060)) + vezes(8, (i) => `<ellipse cx="${-240 + i * 220}" cy="1275" rx="92" ry="34" fill="${["#b5454a", "#3f7f8a", "#d9a94a"][i % 3]}"/><ellipse cx="${-240 + i * 220}" cy="1262" rx="80" ry="24" fill="#fff" opacity=".14"/>`));
  }, { som: [[0.2, "porta"]] }),
  L22(13, 12, "Ali fazei os preparativos.”", CEI("Preparai ali o que é preciso para nós.”")),
  L22(14, 13, "Eles foram", CEI("Os discípulos partiram,"), { tr: "funde", som: [[0.1, "passos"]] }),
  L22(14, 13, "e encontraram tudo como o Senhor lhes tinha dito,", CEI("encontraram tudo como ele lhes tinha dito")),
  L22(14, 13, "e prepararam a Páscoa.", (t, d) => {
    const c = zum(t, d, 1.1, 1), its = [[-330, () => chato()], [-120, () => ervas(0.9)], [90, () => g(0, 0, 0.8, lamparina(t))], [330, () => chato(1.1)], [540, () => ervas(1.1)], [750, () => chato(1.1)], [960, () => g(0, 0, 0.8, lamparina(t + 1))], [1180, () => prato(0.9)], [1380, () => chato()]];
    return cenaculo(c, t, { janela: "tarde" }) + cam(c, clarao(540, 860, 560, 0.5) + ap("pedro", 270, 1190, 2, t, { pose: [[0, "oferece"], [1.1, "peito"]], cara: "riso", olhar: 0.5, cima: [[0, -0.3], [1.1, 0.3]] }) + ap("joao", 830, 1190, 1.95, t, { dir: -1, pose: [[0, "oferece"], [1.3, "ora"]], cara: "riso", olhar: 0.5, cima: [[0, -0.3], [1.3, 0.3]] }) + toalha(1050, its.map(([x, f]) => g(x, 1046, 1, f())).join("")));
  }, { som: [[0.4, "batida"]] }),
];
