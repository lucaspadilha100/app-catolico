// inclui: 22-pecas.js
const MA22 = "12-mandamento";
const planos = [
  M22("a", 34, "Os fariseus, quando souberam que Jesus", C22(gal21("dia"), [1.04, 1.13], (t) => quem("rapaz", 260, 1290, 2.05, t, { pose: "bocaL", fala: 1, cara: "surpresa", olhar: 0.7 }) + chefe(2, 570, 1290, 2.25, t, { dir: -1, pose: "ouvido11", cara: "surpresa", olhar: 0.6 }) + chefe(3, 850, 1290, 2.15, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.6 })), { tr: "funde", som: [[0.3, "passos"]] }),
  M22("a", 34, "tinha feito calar os saduceus,", C22(templo21("tarde"), [1.04, 1.13], (t) => J(250, 1230, 1.75, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + saduceu20(0)(560, 1290, 2.2, t, { pose: "queixo", cara: "serio", olhar: -0.4, cima: -0.3 }) + saduceu20(1)(850, 1290, 2.2, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: -0.5, cima: -0.3 })), { som: [[0.4, "vento"]] }),
  M22("a", 34, "reuniram-se em conselho.", C22(gal21("tarde"), [1.03, 1.11], (t) => largo20(chefe(4, -60, 1262, 1.95, t, { pose: "maos", cara: "serio", olhar: 0.7 }) + chefe(1, 1140, 1262, 1.95, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.6 })) + chefe(0, 220, 1275, 2.1, t, { pose: "lado6", fala: 1, cara: "serio", olhar: 0.7 }) + chefe(2, 540, 1210, 2, t, { pose: "ouvido11", cara: "serio", olhar: S(t * 2) * 0.7 }) + doutor22(850, 1275, 2.1, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 })), { som: [[0.4, "sombra"]] }),
  M22("a", 35, "E um deles, que era doutor da lei,", [MA22, "de todos os mandamentos."], { tr: "funde", som: [[0.4, "batida"]] }),
  M22("a", 35, "quis pôr Jesus à prova e perguntou:", [MA22, "Então se aproximou e perguntou a Jesus qual era o primeiro"], {}),
  M22("a", 36, "“Mestre, qual é o maior mandamento da lei?”", C22(rostoF20("ouro", "#d8b878"), [1.03, 1.12], (t) => clarao(540, 620, 620, 0.6) + tabua22(250, 640, 1.15 * pop(t, 0.1, 0.4)) + tabua22(830, 640, 1.15 * pop(t, 0.35, 0.4)) + doutor22(540, 1330, 2.6, t, { pose: "abre", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.8 })), { tr: "luz", som: [[0.3, "batida"]] }),
  M22("a", 37, "Jesus lhe disse:", [MA22, "Jesus lhe respondeu:"], { tr: "funde" }),
  M22("a", 37, "“Amarás o Senhor teu Deus", [MA22, "Amarás o Senhor teu Deus"], { tr: "luz", som: [[0.3, "coro"]] }),
  M22("a", 37, "de todo o teu coração,", [MA22, "de todo o teu coração,"], {}),
  M22("a", 37, "de toda a tua alma", [MA22, "de toda a tua alma,"], { tr: "funde", som: [[0.4, "vento"]] }),
  M22("a", 37, "e de todo o teu entendimento.", [MA22, "de todo o teu entendimento"], {}),
  M22("a", 38, "Este é o maior e o primeiro mandamento.", [MA22, "Este é o primeiro mandamento."], { tr: "luz", som: [[0.4, "coro"]] }),
  M22("a", 39, "E o segundo, semelhante a este, é:", [MA22, "E o segundo, semelhante ao primeiro, é este:"], {}),
  M22("a", 39, "Amarás o teu próximo", [MA22, "‘Amarás o teu próximo"], { tr: "funde", som: [[0.4, "risada"]] }),
  M22("a", 39, "como a ti mesmo.", [MA22, "como a ti mesmo.’"], { som: [[0.4, "vento"]] }),
  M22("a", 40, "Toda a lei e os profetas", (t, d) => { const c = zum(t, d, 1.02, 1.11); return rostoF20("ouro", "#d8b878")(c) + cam(c, [290, 790].map((x, i) => { const u = pop(t, 0.1 + i * 0.35, 0.5); return clarao(x, 620, 420, 0.9) + (u > 0 ? coracao22(x, 620, 2.7 * u * (1 + 0.03 * S(t * 4 + i)), i ? "#ff9d6e" : "#ff7272") : ""); }).join("") + quem("menina2", 540, 1262, 1.75, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.8, cima: 0.4 })); }, { tr: "luz", som: [[0.3, "coro"]] }),
  M22("a", 40, "dependem desses dois mandamentos.”", (t, d) => { const c = zum(t, d, 1.02, 1.1), y = DEITADO ? 0 : 20; return rostoF20("ouro", "#d8b878")(c) + cam(c, `<g transform="translate(0 ${y})">` + clarao(540, 520, 640, 0.9) + [[300, 0], [780, 1]].map(([x, i]) => { const b = S(t * 1.6 + i) * 8; return `<path d="M430 430 L${n1(x - 70 + b)} 790 M650 430 L${n1(x + 70 + b)} 790" stroke="#b5762a" stroke-width="10"/>` + (i ? g(x + b, 890, 1.05, rolinho21) : tabua22(x - 78 + b, 900, 0.72) + tabua22(x + 88 + b, 900, 0.72)); }).join("") + coracao22(430, 430, 2.1, "#ff7272") + coracao22(650, 430, 2.1, "#ff9d6e") + `</g>`); }, { som: [[0.3, "coro"]] }),
];
