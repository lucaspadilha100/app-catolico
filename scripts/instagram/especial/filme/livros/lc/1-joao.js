// inclui: 1-pecas.js
const balaoNome = (x, y, s, txt, lado = 1) => (s <= 0 ? "" : g(x, y, s, `<path d="M${lado * 60} 70 L${lado * 150} 190 L${lado * 150} 50Z" fill="#fff"/><rect x="-220" y="-90" width="440" height="180" rx="84" fill="#fff"/><text y="28" text-anchor="middle" font-family="Literata" font-weight="700" font-size="84" fill="#4a2f1a">${txt}</text>`));
const viz = (t, l, y, s, o = {}) => l.map(([n, x, k], i) => quem(n.replace("P:", ""), x, y + (i % 2) * 14, s * (k ?? 1), t, { dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.6, k: i * 2.3 + 1, ...(typeof o === "function" ? o(i, x) : o) })).join("");

const planos = [
  L1("a", 57, "Para Isabel chegou o tempo de dar à luz,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), x = 330 + S(t * 1.6) * 130, l = C(t * 1.6) > 0 ? 1 : -1;
    return patio(c, t, "noite") + clarao(820, 900, 420 + S(t * 3) * 30, 0.9) + cam(c, quem("zac", x, 1245, 2.3, t, { dir: l, anda: "anda", pose: "ora", cara: "surpresa", cima: 0.6, olhar: 0.3 }) + g(1060, 1240, 1.1, galinha(t)) + g(-160, 1240, 1.35, ovelha(t)));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  L1("a", 57, "e ela teve um filho.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return salaZ(c, t, "madrugada") + cam(c, clarao(540, 900, 620, 0.9) + raios(540, 900, 700, t, 22, 0.3) + comBebe("isa", 430, 1250, 2.5, t, JOAOZINHO, { inclina: S(t * 1.8) * 5 }) + quem("zac", 830, 1245, 2.3, t, { dir: -1, pose: [[0, "abre"], [1, "ora"]], cara: "riso", olhar: 0.7, cima: -0.2 }));
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  L1("a", 58, "Os seus vizinhos e parentes ouviram", (t, d) => {
    const c = vai(t, d, 640, 440, 1.05), u = t / d;
    return vila(c, t, "dia") + cam(c, P("menino", lerp(1000, 640, u), 1250, 2.1, t, { dir: -1, anda: "corre", pose: "alegria", cara: "riso", fala: 2 }) + viz(t, [["viz1", 330], ["viz2", 90], ["viz0", -160]], 1245, 2.2, (i) => ({ pose: i ? "ouvido" : "alegria", cara: [[0, "surpresa"], [0.9 + i * 0.2, "riso"]] })) + g(lerp(1180, 830, u), 1250, 1, galinha(t, 0, { anda: 1 })));
  }, { musica: "caminho", tr: "desliza", som: [[0.1, "passos"], [1, "risada"]] }),
  L1("a", 58, "que o Senhor tinha mostrado nela a sua misericórdia,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return patio(c, t, "dia", { aberta: 1 }) + cam(c, clarao(540, 900, 520, 0.8) + comBebe("isa", 540, 1245, 2.4, t, JOAOZINHO, {}) + viz(t, [["viz1", 210], ["viz0", 880], ["P:menina", 1060, 1.05], ["viz2", -60], ["mara", -290], ["dan", 1290]], 1250, 2.15, (i) => ({ pose: i % 2 ? "ora" : "peito", cara: i % 3 ? "riso" : [[0, "surpresa"], [1, "riso"]], cima: -0.2 })));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  L1("a", 58, "e se alegravam com ela.", (t, d) => {
    const c = zum(t, d, 1.08, 1), p = (i) => Math.abs(S(t * 5 + i)) * 40;
    return patio(c, t, "ouro", { aberta: 1 }) + cam(c, [["viz2", 130, 0], ["viz1", 370, 1], ["P:menino2", 560, 2], ["viz0", 750, 3], ["eli", 980, 4], ["P:menina", -80, 5], ["dan", -300, 6], ["mara", 1230, 7]].map(([n, x, i]) => quem(n.replace("P:", ""), x, 1250 - p(i), n[1] === ":" ? 2.2 : 2.15, t, { pose: i % 3 === 1 ? "ergue7" : "alegria", mao: i % 3 === 1 ? g(0, -30, 1, `<circle r="46" fill="#f3dcae" stroke="#a5703f" stroke-width="12"/>${vezes(6, (j) => `<circle cx="${n1(C(j * 1.05) * 46)}" cy="${n1(S(j * 1.05) * 46)}" r="8" fill="${OURO}"/>`)}`, S(t * 14) * 14) : "", cara: "riso", tomba: S(t * 5 + i) * 6, k: i * 2 })).join(""));
  }, { som: [[0.2, "batida"], [0.7, "risada"], [1.1, "batida"]] }),
  L1("a", 59, "No oitavo dia vieram circuncidar o menino", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = sai(t / 1.3);
    return salaZ(c, t, "dia") + cam(c, g(700, 1235, 1.25, berco(t, {}), S(t * 2.4) * 3) + quem("isa", 960, 1240, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + quem("sacer", lerp(20, 320, u), 1250, 2.3, t, { anda: u < 0.96 ? "anda" : 0, pose: "leva7", mao: g(-20, 10, 1, rolinho()), cara: "feliz", olhar: 0.7 }) + quem("eli", lerp(-240, 70, u), 1240, 2.15, t, { anda: u < 0.96 ? "anda" : 0, pose: "peito", cara: "riso", olhar: 0.7 }) + quem("viz1", lerp(-460, -190, u), 1240, 2.1, t, { anda: u < 0.96 ? "anda" : 0, pose: "leva7", mao: g(-30, 30, 0.55, cesto(pao())), cara: "riso", olhar: 0.7 }) + quem("zac", 1250, 1240, 2.2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  L1("a", 59, "e queriam dar-lhe o nome de seu pai, Zacarias.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), s = pop(t, 0.5, 0.5);
    return salaZ(c, t, "dia") + cam(c, g(470, 1245, 1.15, berco(t), S(t * 2.4) * 3) + quem("eli", 190, 1240, 2.2, t, { pose: "aponta7", cara: "riso", fala: 1, olhar: 0.7 }) + quem("zac", 850, 1240, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.9, "nega"]], cara: [[0, "feliz"], [0.9, "surpresa"]], olhar: 0.7 }) + viz(t, [["viz0", -80], ["viz2", -300], ["dan", 1120], ["viz1", 1350]], 1235, 2.1, { pose: "alegria" })) + balaoNome(VISTA[0] ? 470 : 520, 480, s, "Zacarias", -1);
  }, { som: [[0.5, "estouro"], [1.2, "risada"]] }),
  L1("a", 60, "Mas a mãe respondeu: “De modo nenhum;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 750);
    return salaZ([540, 760, 1.35], t, "dia") + cam(c, quem("isa", 540, 1490, 3.2, t, { pose: [[0, "maos"], [0.7, "nega"]], cara: "feliz", fala: [[0, 0], [0.7, 1]], olhar: [[0, -0.6], [0.8, S(t * 7) * 0.5]], cima: 0.1 }));
  }, { tr: "funde", som: [[0.7, "batida"]] }),
  L1("a", 60, "ele se chamará João.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return salaZ(c, t, "ouro") + cam(c, clarao(540, 940, 560, 0.9) + comBebe("isa", 540, 1255, 2.2, t, JOAOZINHO, { fala: 1 })) + nomeL("João", 540, 370, 180, t, 0.5);
  }, { tr: "luz", som: [[0.5, "estouro"]] }),
  L1("a", 61, "Disseram-lhe: “Não há ninguém na tua parentela", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), h = lerp(60, 560, ease((t - 0.4) / 1.2));
    return salaZ(c, t, "dia") + cam(c, viz(t, [["viz1", 200], ["viz0", 890], ["dan", -60], ["viz2", 1150], ["mara", -300], ["noe", 1390]], 1240, 2.15, (i) => ({ pose: i % 2 ? "ombrinhos" : "bocaL", cara: "surpresa", cima: 0 })) + quem("mestre", 540, 1200, 2.3, t, { pose: "tabuinha", cara: "surpresa", cima: -0.7, olhar: S(t * 3) * 0.4, fala: 1 }) + `<path d="M430 ${n1(840)} H650 V${n1(840 + h)} H430Z" fill="#f8ecc9"/>${vezes(12, (i) => (56 + i * 44 < h ? `<path d="M456 ${n1(872 + i * 44)} H${620 - (i % 3) * 34}" stroke="#7d5a38" stroke-width="10" stroke-linecap="round"/>` : ""))}<rect x="412" y="816" width="256" height="34" rx="16" fill="#c9a062"/><rect x="418" y="${n1(830 + h)}" width="244" height="32" rx="16" fill="#c9a062"/>`);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L1("a", 61, "que tenha esse nome.”", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05);
    return salaZ(c, t, "dia") + cam(c, viz(t, [["eli", 180], ["viz1", 440], ["P:menino", 640, 1.1], ["viz2", 850], ["viz0", 1100], ["dan", -80], ["mara", 1340]], 1245, 2.2, (i) => ({ pose: ["queixo", "ombrinhos", "maos"][i % 3], cara: "surpresa", olhar: S(t * 3 + i * 2) * 0.8 }))) + pergunta(320, 520, 150, t, 0.2) + pergunta(760, 470, 170, t, 0.5);
  }, { som: [[0.2, "estouro"]] }),
  L1("a", 62, "Então perguntaram por acenos ao pai do menino", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaZ(c, t, "dia") + cam(c, quem("zac", 860, 1245, 2.35, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }) + quem("eli", 400, 1245, 2.25, t, { pose: [[0, "apontaAlto"], [0.6, "abre"], [1.2, "ouvido"], [1.8, "aponta7"]], cara: "surpresa", olhar: 0.7 }) + quem("viz1", 140, 1240, 2.1, t, { pose: [[0, "abre"], [0.7, "alegria"], [1.5, "ombrinhos"]], cara: "surpresa", olhar: 0.7 }) + quem("viz2", -110, 1235, 2.1, t, { pose: [[0, "alegria"], [0.9, "aponta7"]], cara: "surpresa", olhar: 0.7 }) + P("menino2", 620, 1262, 2.1, t, { pose: [[0, "abre"], [0.8, "alegria"]], cara: "riso", olhar: 0.7 }) + quem("isa", 1130, 1240, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.8, "risada"]] }),
  L1("a", 62, "como queria que ele se chamasse.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 750);
    return salaZ([540, 760, 1.35], t, "dia") + cam(c, quem("zac", 540, 1490, 3.2, t, { pose: [[0, "queixo"], [1.1, "peito"]], cara: [[0, "feliz"], [1.1, "riso"]], olhar: [[0, -0.6], [0.9, 0.3]], cima: [[0, 0.1], [0.9, 0.6]] }));
  }),
  L1("a", 63, "Ele pediu uma tabuinha e escreveu:", (t, d) => {
    const c = zum(t, d, 1.03, 1.13, 540, 880), u = cl((t - 0.8) / Math.max(0.6, d - 1.1));
    return salaZ(c, t, "dia") + cam(c, quem("zac", 540, 1290, 2.9, t, { pose: "tabuinha", cara: "feliz", cima: -0.8, olhar: 0 }) + g(540, 1010, 1.75, tabuinha(1, "João", u)) + g(540 + 1.75 * (-80 + 160 * u), 1030, 0.9, pena, S(t * 14) * 6) + viz(t, [["eli", 170], ["viz1", 930], ["viz2", -90], ["viz0", 1190]], 1245, 2.1, { pose: "maos", cara: "surpresa", cima: -0.2 }));
  }, { tr: "funde", som: [[0.8, "vento"]] }),
  L1("b", 63, "“João é o seu nome.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800), u = pop(t, 0.05, 0.5);
    return salaZ(c, t, "ouro") + clarao(540, 760, 900, 0.8) + raios(540, 760, 900, t, 26, 0.35) + cam(c, quem("zac", 540, 1265, 2.6, t, { pose: "ergue", cara: "riso", cima: 0.2 }) + g(540, 445, 2 * u, tabuinha(1, "João", 1), S(t * 3) * 2));
  }, { musica: "gloria", tr: "luz", som: [[0.1, "estouro"], [0.6, "coro"]] }),
  L1("c", 63, "E todos ficaram assombrados.", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05);
    return salaZ(c, t, "ouro") + cam(c, viz(t, [["viz0", 60], ["eli", 300], ["P:menino2", 500, 1.1], ["viz1", 690], ["viz2", 930], ["dan", 1170], ["mara", -180], ["noe", -400], ["rute", 1410]], 1245, 2.2, (i) => ({ pose: ["bocaL", "abre", "peito"][i % 3], cara: [[0, "feliz"], [0.15 + i * 0.07, "surpresa"]], cima: 0.2, tomba: -5 * ease((t - 0.2) / 0.4) })));
  }, { som: [[0.3, "batida"]] }),
  L1("a", 64, "No mesmo instante se abriram", (t, d) => {
    const c = zum(t, d, 1.02, 1.13, 540, 740), u = ease((t - 0.3) / 0.6);
    return salaZ([540, 760, 1.35], t, "ouro") + clarao(540, 800, 700 * u, 0.9) + raios(540, 800, 900 * u, t, 24, 0.4) + cam(c, quem("zac", 540, 1500, 3.4, t, { pose: [[0, "bocaL"], [0.7, "peito"]], cara: [[0, "surpresa"], [1.1, "riso"]], cima: [[0, 0], [0.9, 0.6]] }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 64, "a sua boca e a sua língua,", (t, d) => {
    const c = zum(t, d, 1.06, 1.16, 540, 760);
    return salaZ([540, 760, 1.35], t, "ouro") + clarao(540, 760, 900, 0.9) + vezes(9, (i) => { const u = (t * 0.7 + i / 9) % 1, a = -PI * (0.08 + 0.105 * i); return estrelinha(540 + C(a) * (330 + 330 * u), 800 + S(a) * (330 + 330 * u), 2, t * 90 + i * 30, S(u * PI)); }) + cam(c, quem("zac", 540, 1500, 3.4, t, { pose: [[0, "peito"], [0.4, "abre"]], cara: "riso", fala: 2, cima: 0.4 }));
  }, { som: [[0.2, "coro"]] }),
  L1("a", 64, "e ele falava, bendizendo a Deus.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return salaZ(c, t, "ouro") + ceuDoPai(t, 0.8) + cam(c, quem("zac", 470, 1245, 2.45, t, { pose: "ergue", cara: "riso", fala: 1, cima: 0.8, tomba: S(t * 4) * 4 }) + comBebe("isa", 830, 1245, 2.2, t, JOAOZINHO, { dir: -1 }) + viz(t, [["eli", 130], ["viz1", -110], ["viz2", 1120], ["viz0", 1350]], 1240, 2.1, { pose: "alegria", cima: 0.4 }));
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  L1("a", 65, "O temor se apoderou de todos os vizinhos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.4) / 0.9);
    return patio(c, t, "noite") + clarao(800, 860, 520, 0.9) + cam(c, viz(t, [["eli", 150], ["viz1", 400], ["P:menina", 570, 1.05], ["viz2", -100], ["viz0", 960], ["dan", 1210], ["mara", -330]], 1235, 2.15, (i) => ({ dir: i < 4 || i === 6 ? 1 : -1, ajoelha: u, pose: "ora", cara: [[0, "surpresa"], [1.2, "reza"]], cima: 0.4 })));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L1("a", 65, "e por toda a região montanhosa da Judeia", (t, d) => {
    const c = [540, 780, lerp(1.12, 1, ease(t / d))], u = t / d;
    return serra(c, t, "noite", { longe: g(180, 830, 1, cidadezinha(0, 0, 0.5, "noite", pop(t, 0.5) * 0.9, 4)) + g(-280, 880, 1, cidadezinha(0, 0, 0.5, "noite", pop(t, 0.9) * 0.9, 1)) + g(1330, 850, 1, cidadezinha(0, 0, 0.5, "noite", pop(t, 1.2) * 0.9, 6)) }) + cam(c, quem("viz2", lerp(200, 760, u), 1245, 1.9, t, { anda: "corre", pose: "ergue7", mao: g(0, 10, 0.8, lanterna(t)), cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  L1("a", 65, "se divulgavam todas essas maravilhas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return serra(c, t, "madrugada") + cam(c, P("pastor", 270, 1245, 2.25, t, { pose: "prega", cara: "riso", fala: fala2(t), olhar: 0.7 }) + P("mulher", 560, 1245, 2.15, t, { pose: "bocaL", cara: "surpresa", olhar: [[0, -0.6], [1.2, 0.6]] }) + P("idoso", 850, 1245, 2.2, t, { dir: -1, pose: "ouvido", cara: "riso", olhar: 0.7 }) + g(60, 1245, 1.35, ovelha(t)) + g(1060, 1245, 1.35, ovelha(t, 3)) + quem("rute", -230, 1240, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + P("menino2", 1260, 1250, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  L1("a", 66, "Todos os que as ouviam as guardavam no coração", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 760);
    return casaDentro([540, 760, 1.2], t, { noite: 1 }) + clarao(540, 900, 620, 0.7) + cam(c, quem("rute", 300, 1430, 2.9, t, { pose: "peito", cara: [[0, "feliz"], [1.2, "reza"]], olhar: 0.3 }) + quem("dan", 780, 1440, 3, t, { dir: -1, pose: "peito", cara: [[0, "feliz"], [1.6, "reza"]], olhar: 0.3 })) + [[300, 1085], [780, 1085]].map(([x, y], i) => clarao(x, y, 130 * pop(t, 0.4 + i * 0.3), 0.8) + g(x, y, 0.85 * pop(t, 0.4 + i * 0.3), coracao(0, 0, 1, t))).join("");
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L1("b", 66, "e diziam: “Que pensais vós", (t, d) => {
    const c = vai(t, d, 480, 600, 1.05);
    return patio(c, t, "dia", { aberta: 1 }) + cam(c, viz(t, [["viz2", 250], ["viz1", 520], ["eli", 800], ["viz0", 1060], ["P:menino", 40, 1.05], ["mara", -170]], 1245, 2.2, (i) => ({ pose: ["cochicha", "queixo", "ombrinhos"][i % 3], cara: "surpresa", fala: i === 0 ? 1 : 0, olhar: S(t * 2 + i * 2) * 0.7 }))) + pergunta(540, 480, 170, t, 0.3);
  }, { tr: "luz", som: [[0.3, "estouro"]] }),
  L1("b", 66, "que virá a ser este menino?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 900);
    return salaZ(c, t, "ouro") + cam(c, viz(t, [["eli", 170], ["viz1", 390], ["viz0", 700], ["viz2", 920], ["P:menina", -30, 1.05], ["mara", -230], ["dan", 1180]], 1150, 2, (i) => ({ pose: "maos", cara: i % 2 ? "riso" : "surpresa", cima: -0.7 })) + clarao(540, 1060, 380, 0.8) + g(540, 1240, 1.5, berco(t), S(t * 2.4) * 4));
  }, { som: [[0.3, "risada"]] }),
  L1("c", 66, "Porque a mão do Senhor estava com ele.", (t, d) => {
    const c = [540, lerp(760, 860, ease(t / d)), lerp(1, 1.12, ease(t / d))];
    return salaZ(c, t, "noite") + ceuDoPai(t, 0.9) + cam(c, clarao(540, 1050, 520, 1) + raios(540, 1050, 620, t, 24, 0.4) + g(540, 1240, 1.7, berco(t, { acordado: t < 1.4 ? 1 : 0 }), S(t * 1.8) * 4) + quem("zac", 180, 1245, 2.15, t, { pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.5 }) + quem("isa", 900, 1245, 2.1, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.5 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
];
