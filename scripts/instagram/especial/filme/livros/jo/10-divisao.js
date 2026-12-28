// inclui: 10-pecas.js
const planos = [
  cena(19, "19", "Houve de novo divisão entre os judeus", (t, d) => {
    const c = zum(t, d, 1.12, 1), u = ease((t - 0.35) / 0.9), a = 130 * u;
    return praca10(c, t) + clarao(540, 760, 460, 0.6) + cam(c, J(540, 1120, 1.75, t, { pose: "maos", cara: "feliz", olhar: S(t * 2) * 0.7 }) + [[1, 330, "abre", "bravo"], [0, 150, "queixo", "serio"], [3, -60, "cruzados", "serio"], [2, -260, "pare", "triste"]].map(([i, x, p, f], k) => chefe(i, x - a * (0.4 + k * 0.1) + 40, 1240 + (k % 2) * 26, 1.85, t, { dir: u > 0.6 ? -1 : 1, pose: u > 0.6 ? p : "queixo", cara: f, olhar: 0.6 })).join("") + [["mulher", 740, "abre", "riso"], ["idoso", 930, "peito", "feliz"], ["homem2", 1130, "alegria", "riso"], ["idosa", 1330, "ora", "feliz"]].map(([n, x, p, f], k) => P(n, x + a * (0.4 + k * 0.1) - 30, 1240 + (k % 2) * 26, 1.85, t, { dir: u > 0.6 ? 1 : -1, pose: u > 0.6 ? p : "queixo", cara: u > 0.6 ? f : "surpresa", olhar: 0.6, k: k + 2 })).join(""));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "passos"]] }),
  cena(19, "19", "por causa destas palavras.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return praca10([540, 770, 1.2], t) + cam(c, chefe(4, -170, 1290, 2.1, t, { pose: "cruzados", cara: "serio", olhar: 0.6 }) + P("mulher2", 1250, 1290, 2.1, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }) + chefe(3, 260, 1330, 2.6, t, { pose: [[0, "pare"], [0.8, "cruzados"]], fala: [[0, 1], [d * 0.5, 0]], cara: "bravo", olhar: 0.7 }) + P("homem2", 820, 1330, 2.6, t, { dir: -1, pose: [[0, "peito"], [d * 0.45, "acolhe"]], fala: [[0, 0], [d * 0.5, 1]], cara: "surpresa", olhar: 0.7, k: 4 })) + faiscas(540, 640, t, 0.4, 10, 140);
  }),
  cena(20, "20", "Muitos deles diziam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praca10([540, 780, 1.3], t) + cam(c, [[3, 130, 1250, 2], [2, 960, 1250, 2], [4, -200, 1240, 1.9], [0, 1280, 1240, 1.9]].map(([i, x, y, s]) => chefe(i, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: "cochicha", fala: 0.6, cara: "serio", olhar: 0.7 })).join("") + chefe(1, 540, 1340, 2.7, t, { pose: [[0, "queixo"], [0.6, "pare"]], fala: [[0, 0], [0.5, 1]], cara: "bravo", olhar: [[0, -0.7], [0.8, 0.7]] }));
  }, { tr: "desliza" }),
  cena(20, "20", "“Ele está possuído pelo demônio e fora de si.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return praca10([540, 780, 1.25], t) + cam(c, clarao(880, 720, 360, 0.7) + J(890, 1110, 1.7, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.3 }) + ov("pingo", 1060, 1130, 1.3, t, { dir: -1, cara: "riso" }) + P("homem", -180, 1300, 2.1, t, { pose: "tapa10", cara: "surpresa", olhar: 0.7, k: 5 }) + chefe(1, 330, 1370, 2.9, t, { pose: [[0, "pare"], [1.1, "tapa10"], [1.8, "pare"]], fala: 1, cara: "bravo", olhar: [[0, 0.8], [1, -0.5], [1.8, 0.8]] }));
  }, { som: [[0.3, "vento"]] }),
  cena(20, "20", "Por que o ouvis?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), p = S(t * 8) * 10;
    return praca10([540, 780, 1.15], t) + cam(c, chefe(2, 230 + p, 1290, 2.4, t, { dir: -1, pose: "abre", fala: 1, cara: "bravo", olhar: -0.6 }) + P("menino", 520, 1290, 2.2, t, { cara: "riso", olhar: 0.8, pose: "ouvido", k: 3 }) + P("homem", 800 + p * 0.6, 1290, 2.35, t, { pose: "ouvido", cara: "feliz", olhar: 0.8, k: 2, tomba: S(t * 8) * 2 }) + P("idosa", 1060, 1270, 2.1, t, { pose: "ouvido", cara: "feliz", olhar: 0.8 }) + P("mulher2", 1310, 1260, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.8 }));
  }, { som: [[0.3, "passos"]] }),
  cena(21, "21a", "Outros diziam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praca10([540, 780, 1.2], t, "ouro") + clarao(540, 800, 620, 0.6) + cam(c, P("idosa", 110, 1270, 2.15, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + P("homem2", 970, 1270, 2.2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + P("menina", -120, 1290, 2, t, { cara: "riso" }) + P("idoso", 1230, 1270, 2.1, t, { dir: -1, pose: "ora", cara: "feliz" }) + P("mulher", 540, 1310, 2.6, t, { pose: [[0, "peito"], [0.5, "abre"]], fala: [[0, 0], [0.4, 1]], cara: "riso", olhar: [[0, -0.6], [0.8, 0.6]] }));
  }, { tr: "luz", musica: "sereno" }),
  cena(21, "21a", "“Estas palavras não são de quem", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praca10([540, 780, 1.25], t, "ouro") + cam(c, chefe(1, 850, 1310, 2.4, t, { dir: -1, pose: [[0, "cruzados"], [d * 0.6, "queixo"]], cara: [[0, "bravo"], [d * 0.6, "surpresa"]], olhar: 0.7 }) + P("idoso", 300, 1330, 2.6, t, { pose: [[0, "nega"], [0.9, "peito"]], fala: 1, cara: "feliz", olhar: 0.7 }) + P("menina2", 590, 1330, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.8 }));
  }),
  cena(21, "21a", "está possuído pelo demônio.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease(t / 0.8);
    return pasto(c, t, "ouro", { caminho: 1 }) + clarao(540, 780, 900 * u, 0.9) + raios(540, 780, 1000 * u, t, 24, 0.35) + lembranca(cam(c, J(420, 1250, 2.5, t, { pose: [[0, "acolhe"], [0.6, "abraco"]], cara: "riso", olhar: 0.7, cima: -0.5 }) + P("menina2", 640, 1260, 2.15, t, { dir: -1, pose: "alegria", cara: "riso", cima: 0.7, olhar: 0.7 }) + P("menino", 850, 1270 + salto(t, 0.5, 60, 0.4), 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.5 }) + ov("pingo", 180, 1290, 1.9, t, { cara: "riso", olhar: 0.7, cima: 0.8 })));
  }, { tr: "funde", som: [[0.6, "risada"]] }),
  cena(21, "21b", "Pode, por acaso, o demônio", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), x = lerp(780, 560, ease(t / 0.8));
    return praca10([540, 780, 1.15], t, "ouro") + cam(c, chefe(1, 130, 1270, 2.15, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + chefe(3, -110, 1260, 2.05, t, { pose: "cruzados", cara: "serio", olhar: 0.7 }) + P("mulher", 930, 1265, 2.1, t, { dir: -1, pose: "aponta", cara: "riso", olhar: 0.7 }) + P("idosa", 1180, 1260, 2.05, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + clarao(x, 820, 460, 0.6) + curado(x, 1310, 2.6, t, { dir: -1, anda: t < 0.75 ? "anda" : 0, pose: t < 0.75 ? undefined : "peito", cara: [[0, "feliz"], [0.9, "riso"]], olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  cena(21, "21b", "abrir os olhos dos cegos?”", (t, d) => {
    const v = t > d * 0.36;
    return praca10([540, 800, 1.5], t, "ouro") + clarao(540, 760, v ? 1000 : 400, 0.95) + (v ? raios(540, 760, 1200, t, 26, 0.45) : "") + curado(540, lerp(1560, 1600, ease(t / d)), 3.7, t, { pose: [[0, "parado"], [d * 0.34, "alegria"]], cara: v ? "riso" : "dorme", olhar: v ? S(t * 4) * 0.8 : 0, cima: 0.4 }) + (v ? faiscas(540, 760, t, d * 0.36, 26, 420) : "");
  }, { som: [[0.6, "estouro"], [0.8, "coro"]] }),
];
