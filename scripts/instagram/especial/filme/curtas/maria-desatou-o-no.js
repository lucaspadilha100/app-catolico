// inclui: pecas-maio-2.js
const TITULO = "Maria desatou o nó";
const jardimDoEden = (n) => (c, t) => campo(n)(c, t) + cam(c, g(120, 1140, 1.9, arvore(t, 1)) + g(970, 1140, 1.9, arvore(t, 3)) + [40, 170, 930, 1040].map((x, i) => g(x, 1170 + (i % 2) * 20, 1.4, flor(t, i, ["#f2a0b0", "#fff", "#f6c95c", "#e8637a"][i]))).join(""));
const evaTriste = (x, y, s, t) => P("mulher", x, y, s, t, { k: 2.7, cara: "triste", cima: 0.5, pose: "peito", roupa: { tunica: "#a87a4a", manto: "#8a6238", faixa: "#6b4a2a", veu: undefined, coque: 0, longo: 1, pele: 1, cabelo: "#4a2c18" } });
const planos = [
  { f: 0, t: "Que nó é esse que Maria desatou?", limpo: 1, som: [[0.2, "vento"]], d: abertura("Maria desatou", "o nó", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return ceuLuz("ouro", 1000, 900)([c[0], c[1] - 160, c[2]], t) + cam(c, g(540, 900 + S(t * 2) * 8, 0.95, cordaComNo(t, 1)) + P("menino2", 230, 1700, 2.2, t, { cara: "surpresa", olhar: 0.5, cima: 0.8, pose: "aponta" }) + mariaDe(740, 1690, 2.05, t, { dir: -1, cara: "feliz", olhar: 0.4, cima: 0.4, pose: "maos" }));
  }, MM) },
  K(1, "Sabe quando a corda dá um nó duro?", casaDe(0), (t) => g(540, 640, 0.9, cordaComNo(t, 1)) + P("menina", 540, 1310, 2.6, t, { cara: "surpresa", cima: 0.8, pose: "maos" }), { tr: "funde" }),
  K(1, "No começo, tudo ia bem com Deus.", jardimDoEden("dia"), (t) => adaoEva(t, { cara: "feliz", cima: 0.4, olhar: 0.2 }), { tr: "desliza", som: [[0.1, "passaros"]] }),
  K(1, "Adão e Eva não confiaram em Deus,", jardimDoEden("tarde"), (t) => multiplica("#7a5a78", 0.2) + adaoEva(t), { tr: "funde", som: [[0.1, "vento"]] }),
  K(1, "e a nossa história com ele deu um nó.", ceuLuz("tarde", 700, 900), (t) => g(540, 760, 1, cordaComNo(t, ease(t / 1.6), 1, "#b0685a")), { tr: "funde" }),
  K(2, "Mas Deus nunca desistiu de nós!", campo("ouro"), (t) => lampadaDoPai(540, 420, t, 1) + feixe(540, 420, 540, 1200, 80, 520, 0.6) + povo(t, [["idoso", 300, 2.2], ["menina2", 540, 2.4], ["mulher2", 780, 2.2]], () => ({ cara: "feliz", cima: 0.8, pose: "maos" })), { ...LARGO, tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "O anjo falou com Maria, e ela confiou:", casaDe(0), (t) => gabriel(290, 1190, 2.3, t, { fala: 1, olhar: 0.6, pose: "maos" }) + mariaDe(770, 1260, 2.5, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: 0.3, pose: "peito" }), { ...LARGO, tr: "desliza" }),
  K(3, "“faça-se em mim segundo a tua palavra”.", ceuLuz("ouro", 700, 900), (t) => clarao(540, 760, 480, 0.9) + mariaDe(540, 1260, 2.9, t, { cara: "feliz", fala: 1, cima: 0.7, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "Santo Irineu, um bispo muito antigo,", ladrilho(), (t) => irineu(540, 1260, 2.5, t, { fala: 1, pose: "maos" }), { tr: "desliza" }),
  K(4, "explicou: o não de Eva deu o nó,", campo("tarde"), (t) => g(540, 480, 0.8, cordaComNo(t, 1, 1, "#b0685a")) + evaTriste(540, 1280, 2.15, t), { tr: "funde" }),
  K(4, "e o sim de Maria desatou!", ceuLuz("ouro", 700, 900), (t) => g(540, 480, 0.95, cordaComNo(t, 1 - ease((t - 0.2) / 1.5))) + (t > 1.6 ? faiscas(540, 540, t, 1.6, 16, 320) : "") + mariaDe(540, 1280, 2.15, t, { cara: "riso", cima: 0.7, pose: "ora" }), { tr: "luz", som: [[0.2, "coro"]] }),
  K(5, "Por esse sim veio Jesus,", casaDe(1), (t) => clarao(540, 900, 520, 0.9) + comBebe(540, 1260, 2.9, t, { cara: "riso" }), { tr: "funde" }),
  K(5, "e é ele quem nos salva do pecado.", (c, t) => jardim(c, t, "ouro", { tumulo: [830, 1130, 0.9, 1], cruz: 1500 }), (t) => vivo(480, 1250, 2.7, t) + faiscas(480, 700, t, 0.2, 18, 360), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Tem um nó no seu coração?", casaDe(0), (t) => g(540, 600, 0.75, cordaComNo(t, 0.9, 1, "#b0685a")) + P("menino", 540, 1310, 2.6, t, { cara: "triste", cima: 0.3, olhar: S(t * 3) * 0.4, pose: "peito" }), { tr: "desliza" }),
  K(6, "Peça ajuda a Maria e vá se confessar.", nave(ALVO), (t) => aoPadre("menino", 540, 1250, 0.92, t, { cara: "feliz" }, { cara: "reza" }), { ...LARGO, tr: "desliza" }),
  K(6, "O perdão de Deus desata qualquer nó!", campo("ouro"), (t) => clarao(540, 760, 520, 0.9) + P("jesus", 400, 1250, 2.7, t, { cara: "riso", olhar: 0.5, cima: -0.2, pose: "abraca" }) + P("menino", 730, 1300, 2.6, t, { dir: -1, cara: "riso", olhar: 0.5, cima: 0.4, pose: "abraca" }), { tr: "luz", som: [[0.1, "risada"]] }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O exame de consciência está no app."), t: "Maria, levai-nos ao perdão de Jesus!" },
];
