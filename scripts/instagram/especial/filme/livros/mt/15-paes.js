// inclui: ../mc/8-pecas.js
const A15 = (v, t, d, o = {}) => ({ f: o.g ?? v, ref: `Mt 15,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const Z15 = (v, txt, fundo, a, b, dentro, o = {}) => A15(v, txt, (t, d) => { const u = ease(t / d), c = [0, 1, 2].map((i) => lerp(a[i], b[i], u)); return fundo(c, t, d) + cam(c, dentro(t, d)); }, o);
const PA = "8-paes";
const ermo15 = (n) => (c, t) => ermo(c, t, n);
const planos = [
  A15(32, "Jesus chamou os discípulos e disse:", [PA, "Jesus chamou os seus discípulos"], { som: [[0.2, "passos"], [0.7, "passos"]] }),
  A15(32, "“Tenho compaixão desta gente,", [PA, "“Tenho compaixão desta multidão,"], { som: [[0.3, "vento"]] }),
  A15(32, "porque já faz três dias", [PA, "porque já faz três dias"], { som: [[0.3, "vento"]] }),
  A15(32, "que estão comigo", [PA, "que estão comigo"], { som: [[0.3, "risada"]] }),
  A15(32, "e não têm o que comer.", [PA, "e não têm o que comer."], { som: [[0.3, "sombra"]] }),
  A15(32, "Não quero despedi-los em jejum,", [PA, "Se eu os mandar em jejum para casa,"], { g: "32b", tr: "desliza", som: [[0.2, "passos"]] }),
  A15(32, "para que não desmaiem pelo caminho.”", [PA, "vão desmaiar pelo caminho,"], { g: "32b", som: [[0.4, "vento"]] }),
  A15(33, "Os discípulos lhe disseram:", [PA, "Os seus discípulos lhe responderam:"], { tr: "funde", som: [[0.2, "passos"]] }),
  A15(33, "“Como vamos encontrar, neste deserto,", [PA, "neste lugar deserto?”"], { som: [[0.3, "vento"]] }),
  A15(33, "tantos pães", [PA, "“Como alguém poderá conseguir pão"], { som: [[0.3, "passos"]] }),
  A15(33, "para saciar uma multidão tão grande?”", [PA, "para toda essa gente aqui,"], { som: [[0.3, "risada"]] }),
  A15(34, "Jesus lhes perguntou:", [PA, "Jesus lhes perguntou:"], { tr: "luz" }),
  A15(34, "“Quantos pães tendes?”", [PA, "“Quantos pães tendes?”"], { som: [[0.4, "batida"]] }),
  Z15(34, "Eles responderam:", ermo15("dia"), [480, 800, 1.06], [600, 800, 1.1], (t) => ap("andre", 210, 1225, 2.2, t, { pose: "procura", cara: "feliz", olhar: 0.6, cima: -0.7 }) + g(370, 1235, 1.25, cesto("", 1)) + ap("pedro", 660, 1235, 2.35, t, { pose: [[0, "maos"], [0.4, "acena"]], fala: 1, cara: "riso", olhar: 0.6 }) + ap("joao", 930, 1225, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }), { g: "34b", som: [[0.3, "risada"]] }),
  Z15(34, "“Sete, e alguns peixinhos.”", ermo15("dia"), [540, 800, 1.04], [540, 830, 1.16], (t, d) => { const h = d * 0.55; return ap("joao", 205, 1215, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + ap("andre", 875, 1215, 2.1, t, { dir: -1, pose: [[0, "peito"], [h - 0.2, "ergue"]], cara: "riso", olhar: 0.6, mao: t > h - 0.1 ? g(0, -26, 0.75, peixe(1, "#7fa8c9") + g(10, 40, 1, peixe(1, "#f0a93a"))) : "" }) + ap("pedro", 540, 1225, 2.25, t, { pose: "maos", fala: 1, cara: "riso", olhar: S(t * 3) * 0.5 }) + g(540, 1160, 1.35, bandeja(sete(1, Math.min(7, Math.floor(t * 5) + 1)), 1, 200)); }, { g: "34b", som: [[0.3, "batida"], [0.8, "batida"]] }),
  A15(35, "Então ele mandou que o povo", [PA, "Mandou que a multidão"], { tr: "funde", som: [[0.3, "passaros"]] }),
  A15(35, "se recostasse no chão.", [PA, "se sentasse no chão."], { som: [[0.4, "batida"], [0.9, "risada"]] }),
  Z15(36, "Tomou os sete pães e os peixes,", ermo15("ouro"), [540, 800, 1.06], [540, 830, 1.18], (t) => clarao(540, 900, 620, 0.8) + ap("filipe", 940, 1200, 2, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.6 }) + ap("tiago", 140, 1200, 2, t, { pose: "oferece", cara: "feliz", olhar: 0.6 }) + P("jesus", 540, 1230, 2.6, t, { pose: "carrega", cara: "feliz", cima: -0.5 }) + g(540, 1065, 1.5, bandeja(sete(0.95) + g(-150, -26, 0.9, peixe(1, "#7fa8c9"), -12) + g(150, -26, 0.9, peixe(1, "#9ab86a"), 192))), { tr: "luz", som: [[0.3, "batida"]] }),
  A15(36, "deu graças,", [PA, "deu graças,"], { som: [[0.1, "coro"]] }),
  A15(36, "partiu-os e os deu aos discípulos,", [PA, "partiu os pães e os entregou"], { som: [[0.4, "estouro"], [0.7, "coro"]] }),
  A15(36, "e os discípulos os deram ao povo.", [PA, "E eles os distribuíram ao povo."], { tr: "desliza", som: [[0.2, "risada"], [0.8, "passos"]] }),
  A15(37, "Todos comeram e ficaram saciados.", [PA, "Comeram e ficaram saciados,"], { tr: "funde", som: [[0.5, "risada"]] }),
  A15(37, "E dos pedaços que sobraram", [PA, "e dos pedaços que sobraram"], { g: "37b", tr: "desliza", som: [[0.3, "batida"]] }),
  A15(37, "recolheram sete cestas cheias.", [PA, "recolheram sete cestos."], { g: "37b", som: [[0.2, "batida"], [0.6, "batida"], [1, "batida"]] }),
  A15(38, "Os que comeram foram quatro mil homens,", [PA, "eram cerca de quatro mil."], { tr: "sobe", som: [[0.3, "risada"]] }),
  Z15(38, "sem contar as crianças e as mulheres.", ermo15("ouro"), [420, 800, 1.04], [660, 800, 1.06], (t) => [["mulher", 60, 1190, "peito"], ["mulher2", 380, 1190, "maos"], ["idosa", 700, 1190, "acena"], ["mulher", 1020, 1190, "maos"], ["mulher2", -260, 1190, "acena"], ["idosa", 1330, 1190, "peito"]].map(([n, x, y, p], i) => P(n, x, y, 2, t, { dir: i % 2 ? -1 : 1, pose: p, cara: "riso", olhar: 0.4, k: i * 2, roupa: i === 3 ? { veu: "#6f9a6a", tunica: "#e9d3b0", manto: "#b5653f", pele: 1 } : {} })).join("") + [["menino", -80], ["menina", 210], ["menino2", 540], ["menina2", 850], ["menino", 1180]].map(([n, x], i) => P(n, x, 1300 - Math.abs(S(t * 5 + i)) * 22, 2.05, t, { dir: i % 2 ? -1 : 1, pose: i % 2 ? "alegria" : "maos", cara: "riso", olhar: 0.4, k: i * 1.7, mao: i % 2 ? "" : pao(0.6) })).join(""), { som: [[0.2, "risada"], [0.9, "risada"]] }),
  A15(39, "Depois de despedir o povo,", [PA, "E Jesus os despediu."], { tr: "funde", som: [[0.3, "passos"]] }),
  A15(39, "Jesus entrou num barco", [PA, "Logo depois, entrou no barco"], { tr: "desliza", som: [[0.2, "agua"]] }),
  Z15(39, "e foi para a região de Magedan.", (c, t) => mar(c, t, { ceu: "ouro", atras: `<path d="M720 1030 Q980 960 1300 975 T2000 960 V1140 H720Z" fill="#c9a562"/>` + [[930, 160, 200], [1110, 170, 250], [1320, 180, 210], [1500, 170, 240]].map(([x, w, h], i) => g(x, 1000, 0.8, casa(w, h, ["#f1dcb8", "#e8cfa6", "#eed6ae", "#dfc297"][i]))).join("") + g(1020, 1005, 0.6, palmeira(t)), frente: barco8(t, 170 + t * 75, 1135, 1.35, P("jesus", 120, -30, 1.08, t, { pose: "apontaAlto", cara: "feliz", olhar: 0.6 }) + ap("pedro", -170, -30, 1, t, { pose: "rema", cara: "riso", olhar: 0.5 }) + ap("joao", -30, -30, 1, t, { pose: "peito", cara: "riso", olhar: 0.6 })) }), [430, 780, 1.03], [600, 780, 1.08], (t) => bando(200 + t * 120, 440, t, 4, "#fff") + letreiro("Magedan", 540, 340, 130, t, 0.4, "#fff", 0.03), { som: [[0.1, "agua"], [1, "agua"]] }),
];
