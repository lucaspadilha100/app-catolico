// inclui: pecas-abril-2.js
const TITULO = "A fumaça do incenso";

const planos = [
  { f: 0, t: "Para que serve a fumaça do incenso na igreja?", limpo: 1, som: [[0.2, "coro"]], d: abertura("A fumaça", "do incenso", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, comTuribulo(350, 1590, 2.2, t) + P("menina", 830, 1620, 2.8, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: 0.3, pose: "peito" }));
  }, AB) },
  K(1, "Não é só para perfumar o ar!", nave(ALVO), (t) => incenso(780, 1130, t, 1.1, 0.6) + P("menino2", 400, 1300, 3.3, t, { cara: "riso", olhar: 0.6, cima: 0.4, pose: "nega" }), { tr: "funde" }),
  K(1, "O incenso são grãozinhos cheirosos,", casaDe(0), (t) => clarao(540, 900, 480, 0.8) + g(540, 1180, 1.5, mesa(280)) + g(540, 1140, 1.55, bacia(1, vezes(26, (i) => `<circle cx="${n1(-120 + sem(i) * 240)}" cy="${n1(-150 - sem(i + 9) * 40 * (1 - Math.abs(sem(i) - 0.5) * 1.4))}" r="${n1(12 + sem(i + 3) * 8)}" fill="${["#e8b85a", "#f3d490", "#c98a3a"][i % 3]}"/>`))), { z: [1, 1.2, 540, 940], tr: "sobe" }),
  K(1, "postos em cima da brasa.", nave(ALVO), (t) => incenso(540, 940, t, 1.1, 0.7) + g(540, 1090, 2.1, fogareiro(t)) + vezes(5, (i) => { const u = (t * 0.9 + i / 5) % 1; return `<circle cx="${n1(500 + sem(i) * 90)}" cy="${n1(640 + 380 * u * u)}" r="13" fill="#e8b85a"/>`; }), { z: [1, 1.12, 540, 960], tr: "funde", som: [[0.2, "vento"]] }),
  K(1, "Este vaso se chama turíbulo.", nave(ALVO), (t) => { const a = S(t * 3) * 15, r = (a * PI) / 180; return incenso(540 - S(r) * 470, 420 + C(r) * 470, t, 1, 0.6) + g(540, 420, 3, turibulo(1, a)); }, { z: [1, 1.06, 540, 800], tr: "desliza" }),
  K(2, "Repare: a fumaça sempre sobe!", nave(ALVO), (t) => feixe(540, -100, 540, 1100, 120, 330, 0.55) + incenso(540, 1100, t, 1.6, 0.9, 16) + povo(t, [["menino", 220, 2.4], ["mulher2", 835, 2]], () => ({ cara: "surpresa", olhar: 0.5, cima: 0.9, pose: "peito" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "Há muito tempo, a Bíblia já rezava assim:", campo("tarde"), (t) => clarao(540, 860, 520, 0.85) + g(540, 880, 1.9, rolo(t, 1, 1)), { z: [1, 1.15, 540, 880], tr: "funde" }),
  K(3, "“Que a minha oração suba direto", ceuLuz("ouro", 420, 1000), (t) => lampadaDoPai(540, 230, t, 0.8) + incenso(300, 1190, t, 1.3, 0.6) + P("mulher", 620, 1250, 2.6, t, { cara: "reza", cima: 0.6, pose: "ora" }), { tr: "luz" }),
  K(3, "como incenso na tua presença.”", ceuLuz("ouro", 420, 1000), (t) => lampadaDoPai(540, 300, t, 1) + incenso(540, 1150, t, 1.7, 0.75, 16) + g(540, 1180, 1.6, fogareiro(t)), { z: [1, 1.14, 540, 820], tr: "funde", som: [[0.1, "coro"]] }),
  K(4, "A fumaça que sobe lembra a nossa oração.", nave(ALVO), (t) => incenso(540, 1130, t, 1.4, 0.6) + povo(t, [["idosa", 245, 2.1], ["homem", 830, 2.1]], () => ({ cara: "reza", cima: 0.4, pose: "ora" })), { tr: "funde" }),
  K(5, "O incenso vai para o altar, para a cruz,", nave(ALVO, { semAltar: 0 }), (t) => comTuribulo(220, 1250, 1.85, t, { casula: 1 }), { tr: "desliza" }),
  K(5, "para o livro do Evangelho,", nave(ALVO), (t) => comTuribulo(270, 1250, 2.2, t, { casula: 1 }) + g(800, 1280, 1.45, ambao()), { tr: "funde" }),
  K(5, "e também para você!", nave(ALVO), (t) => incenso(300, 1130, t, 1, 0.5) + P("menino", 580, 1300, 3.5, t, { cara: "surpresa", olhar: -0.3, cima: 0.2, pose: "peito" }), { tr: "sobe", som: [[0.1, "risada"]] }),
  K(5, "No Batismo, você virou filho de Deus!", nave(ALVO), (t) => batiza(t), { tr: "luz", som: [[0.1, "agua"]] }),
  K(6, "Quando o incenso vier, incline a cabeça", nave(ALVO), (t) => comTuribulo(250, 1250, 2.1, t) + P("mulher2", 830, 1250, 2.2, t, { dir: -1, cara: "reza", cima: -0.5, inclina: 12, pose: "ora" }), { tr: "desliza" }),
  K(6, "e deixe a sua oração subir também.", nave(ALVO), (t) => feixe(540, -100, 540, 1100, 120, 330, 0.55) + incenso(170, 1130, t, 1.1, 0.55) + incenso(930, 1130, t + 2, 1.1, 0.55) + P("menina2", 540, 1300, 3.3, t, { cara: "reza", cima: 0.5, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 420, 1000)([540, 820, 1.06], t) + povo(t, [["mulher", 320, 2.5], ["menino2", 760, 3]], () => ({ cara: "reza", cima: 0.5, pose: "ora" }), 1430), "O Evangelho da Missa no app."), t: "Senhor, escutai a minha oração!" },
];
