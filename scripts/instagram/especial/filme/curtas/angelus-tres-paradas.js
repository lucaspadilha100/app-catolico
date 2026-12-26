// inclui: pecas-maio-2.js
const TITULO = "O Ângelus voltou";
const planos = [
  { f: 0, t: "O Ângelus voltou! Sabe por quê?", limpo: 1, som: [[0.2, "batida"]], d: abertura("O Ângelus", "voltou!", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return campo("ouro")([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(540, 900, 560, 0.8) + g(540, 850, 1, sinoDeTorre(t)) + P("menina", 230, 1700, 2.2, t, { cara: "riso", olhar: 0.3, cima: 0.8, pose: "alegria" }) + P("menino2", 850, 1700, 2.2, t, { dir: -1, cara: "riso", olhar: 0.3, cima: 0.8, pose: "alegria" }));
  }, MM) },
  K(1, "Na Páscoa, rezamos o Rainha do Céu.", (c, t) => jardim(c, t, "ouro", { tumulo: [250, 1130, 0.8, 1], cruz: 1500 }), (t) => vivo(700, 1245, 2.4, t) + mariaDe(330, 1260, 2.2, t, { cara: "riso", olhar: 0.6, pose: "maos" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "O tempo pascal acabou em Pentecostes,", campo("dia"), (t) => g(540, 640, 1.7, espirito(t)) + povo(t, [["mulher", 225, 1.75], ["menino", 440, 2.1], ["menina2", 640, 2.1], ["homem2", 855, 1.75]], () => ({ cara: "riso", olhar: 0.2, cima: 0.8, pose: "alegria" })), { tr: "funde" }),
  K(1, "e agora o sino volta a chamar.", (c, t) => campo("dia")(c, t), (t) => g(540, 500, 1.6, sinoDeTorre(t)), { tr: "desliza", som: [[0.1, "batida"]] }),
  K(2, "De manhã, quando o dia começa,", campo("ouro"), (t) => solNoCeu(820, lerp(900, 640, ease(t / 2)), 90, t) + g(800, 1170, 1.2, casaDeTelha(320, 270, "#f1dcb8")) + P("mulher2", 330, 1270, 2.7, t, { cara: "reza", cima: 0.4, pose: "ora" }), { tr: "funde", som: [[0.1, "passaros"]] }),
  K(2, "ao meio-dia, no meio do trabalho,", campo("dia"), (t) => solNoCeu(540, 480, 90, t) + P("homem", 330, 1270, 2.6, t, { cara: "reza", cima: 0.3, pose: "ora" }) + P("mulher", 780, 1270, 2.5, t, { dir: -1, cara: "reza", cima: 0.3, pose: "ora" }), { tr: "desliza" }),
  K(2, "e à tardinha, quando o sol vai embora.", campo("tarde"), (t) => solNoCeu(780, lerp(820, 960, ease(t / 2.6)), 90, t) + P("idosa", 250, 1270, 2.3, t, { cara: "reza", pose: "ora" }) + P("idoso", 500, 1270, 2.3, t, { cara: "reza", pose: "ora" }) + P("menina", 720, 1300, 2.4, t, { dir: -1, cara: "reza", pose: "ora" }), { tr: "funde" }),
  K(3, "Nas três paradas, a mesma lembrança:", campo("ouro"), (t) => [0, 1, 2].map((i) => g(230 + i * 310, 640 - Math.abs(S(t * 3 + i)) * 16, 1.5 * pop(t, 0.1 + i * 0.35, 0.4), `<circle r="86" fill="#fffaf0"/><circle r="86" fill="none" stroke="${OURO}" stroke-width="12"/>` + txt(0, 0, 100, i + 1, "#3e72bd"))).join("") + P("menino2", 540, 1330, 2.4, t, { cara: "riso", cima: 0.7, pose: "alegria" }), { tr: "sobe" }),
  K(3, "o anjo levou a notícia a Maria,", casaDe(0), (t) => gabriel(300, 1200, 2.4, t, { olhar: 0.5, fala: 1, pose: "aponta" }) + mariaDe(790, 1270, 2.5, t, { dir: -1, cara: "surpresa", olhar: 0.5, pose: "peito" }), { tr: "desliza", som: [[0.1, "coro"]] }),
  K(3, "ela disse sim a Deus,", casaDe(0), (t) => clarao(540, 780, 520, 0.9) + mariaDe(540, 1270, 3, t, { cara: "feliz", cima: 0.5, pose: [[0, "peito"], [0.7, "ora"]] }), { tr: "funde" }),
  K(3, "e o Filho de Deus se fez homem!", ceuLuz("ouro", 700, 900), (t) => comBebe(400, 1260, 2.7, t, { olhar: 0.2 }) + joseDe(760, 1260, 2.6, t, { dir: -1, olhar: 0.5, cima: -0.3, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "São três frases e três Ave-Marias.", casaDe(0), (t) => g(540, 700, 1.9, biblia(t)) + [0, 1, 2].map((i) => g(330 + i * 210, 960, 1.1 * pop(t, 0.3 + i * 0.4, 0.4), flor(t, i, ["#e8637a", "#fff", "#f6c95c"][i]))).join("") + P("menina2", 540, 1330, 2.2, t, { cara: "riso", cima: 0.7, pose: "ora" }), { tr: "desliza" }),
  K(4, "Está com pressa hoje?", turim("dia"), (t) => P("mulher", 540 + S(t * 1.2) * 60, 1270, 2.8, t, { cara: "surpresa", anda: "corre", olhar: 0.6 }), { tr: "desliza", som: [[0.1, "passos"]] }),
  K(4, "Reze ao menos as três Ave-Marias.", campo("dia"), (t) => comTerco("homem2", 540, 1260, 3, t, { cara: "reza", cima: 0.2 }), { tr: "funde" }),
  K(5, "Ponha um lembrete para o meio-dia!", casaDe(0), (t) => g(850, 700, 1.7, celular(1 + 0.02 * S(t * 20), solNoCeu(0, -20, 18, t) + txt(0, 56, 32, "12:00", "#2a2230"), S(t * 18) * 3)) + P("mulher", 300, 1270, 2.6, t, { cara: "riso", olhar: 0.6, cima: 0.2, pose: "aponta" }), { tr: "desliza", som: [[0.3, "batida"]] }),
  { f: 6, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O Ângelus está no app."), t: "Maria, ensinai-nos a dizer sim a Deus!" },
];
