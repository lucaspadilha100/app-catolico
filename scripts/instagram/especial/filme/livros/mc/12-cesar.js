// inclui: 12-pecas.js
const QUATRO = [[chefe(1), 0], [herodiano, 1], [fariseu2, 2], [herodiano2, 3]];
const mascara = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 60 V210" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/><path d="M-78 -50 Q0 -92 78 -50 Q84 40 0 84 Q-84 40 -78 -50Z" fill="#fff3da" stroke="#d9a03a" stroke-width="9"/><path d="M-46 -14 q14 -20 32 0 M14 -14 q14 -20 32 0" stroke="${TINTA}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-42 22 Q0 66 42 22" stroke="#c23a34" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="-52" cy="16" r="12" fill="#f0706a" opacity=".5"/><circle cx="52" cy="16" r="12" fill="#f0706a" opacity=".5"/>`, r);
const bancaDeImposto = (c = "", s = 1) => g(0, 0, s, `<path d="M-200 0 V-128 H200 V0Z" fill="#8a5a34"/><rect x="-224" y="-150" width="448" height="34" rx="8" fill="#a56d3f"/><path d="M-196 -112 H196 V-20 Q0 -46 -196 -20Z" fill="#a83a3a"/><path d="M-196 -30 Q0 -56 196 -30" stroke="${OURO}" stroke-width="9" fill="none"/>${c}`);
const pilhas = (l) => l.map(([x, n]) => vezes(n, (i) => `<ellipse cx="${x}" cy="${-156 - i * 11}" rx="26" ry="9" fill="#e6e2d8" stroke="#9a9488" stroke-width="4"/>`)).join("");

const planos = [
  V(1, 13, "Enviaram a Jesus alguns fariseus e herodianos,", (t, d) => {
    const c = chaves(t, [[0, 300, 800, 1.12], [d, 640, 800, 1.04]]), u = ease((t - 0.7) / (d - 0.5));
    return portico(c, t) + cam(c, chefe(0)(130, 1190, 2.2, t, { pose: [[0, "peito"], [0.4, "aponta"]], fala: 1, cara: "serio", olhar: 0.7 }) + QUATRO.map(([q, i]) => q(lerp(380 + i * 190, 640 + i * 190, u), 1210 + (i % 2) * 30, 2, t, { dir: t < 0.7 ? -1 : 1, anda: t > 0.7 ? "anda" : 0, pose: ["peito", "maos", "peito", "maos"][i], cara: i % 2 ? "feliz" : "serio", olhar: 0.6, k: i * 2.1 })).join("") + g(lerp(250, 470, u), 1290, 1.1, pombinha(t, 1, { anda: t > 0.7 })));
  }, { tr: "luz", som: [[0.8, "passos"], [1.5, "passos"]] }),
  V(1, 13, "para apanhá-lo em alguma coisa que dissesse.", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.1], [d, 540, 850, 1.24]]), a = lerp(1, 0.3, ease((t - 1.1) / 0.3)), foge = t > 1.15, v = cl((t - 1.15) / 0.8);
    return portico(c, t) + cam(c, chefe(1)(190, 1170, 2.2, t, { pose: "oferece", cara: [[0, "serio"], [1.3, "surpresa"]], olhar: 0.7, cima: -0.6, tomba: 6 }) + herodiano(900, 1170, 2.2, t, { dir: -1, pose: "maos", cara: [[0, "riso"], [1.3, "surpresa"]], olhar: 0.7, cima: -0.6, tomba: 6 }) + `<path d="M330 900 Q400 1060 ${n1(540 - 130 * a)} 1236" stroke="#c9a062" stroke-width="12" fill="none"/><ellipse cx="540" cy="1240" rx="${n1(140 * a)}" ry="${n1(40 * a)}" fill="none" stroke="#c9a062" stroke-width="14"/>` + vezes(5, (i) => `<circle cx="${500 + i * 20}" cy="${1236 + (i % 2) * 10}" r="6" fill="#e0b050"/>`) + g(lerp(lerp(700, 540, cl(t / 0.7)), 540, v), 1232 - 860 * v, 1.55, vira(pombinha(t, 0, { anda: t < 0.7, bica: 1, voa: foge }), foge ? 1 : -1)));
  }, { som: [[1.15, "vento"], [1.5, "risada"]] }),
  V(2, 14, "Eles chegaram e lhe disseram:", (t, d) => {
    const u = sai(t / 0.7), h = 0.75, c = [540, 790, lerp(1.02, 1.1, t / d)];
    return patio(c, t) + cam(c, clarao(830, 800, 460, 0.6) + jesus(845, 1200, 2.35, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + P("menina", 1000, 1290, 1.75, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + QUATRO.slice().reverse().map(([q, i]) => q(lerp(-500, 420 - i * 165, u), 1185 + (3 - i) * 18, 1.95, t, { anda: t < 0.6 ? "anda" : 0, pose: t < 0.6 ? undefined : "peito", cara: "riso", tomba: 24 * S(cl((t - h) / 1.1) * PI), olhar: 0.5, fala: i === 0 && t > h + 0.4 ? 1 : 0, k: i * 2.1 })).join(""));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.5, "passos"]] }),
  V(3, 14, "“Mestre, sabemos que és sincero", (t, d) => {
    const c = [540, 760, lerp(1.25, 1.36, t / d)];
    return patio(c, t) + herodiano2(860, 1420, 2.6, t, { dir: -1, pose: [[0, "peito"], [1, "boca"]], cara: [[0, "feliz"], [1, "serio"]], olhar: [[0, 0.5], [0.8, -0.8]], cima: [[0.8, 0], [1.1, 0.7]] }) + chefe(1)(420, 1480, 3.1, t, { pose: [[0, "peito"], [0.8, "ora"]], fala: 1, cara: "riso", olhar: 0.7, inclina: S(t * 2.4) * 8 }) + vezes(5, (i) => { const v = (t * 0.6 + i / 5) % 1; return g(180 + i * 130 + S(v * 7) * 20, 640 - 330 * v, 0.9, flor(t, i, ["#fff", "#ffb7c5", "#ffd98a"][i % 3]).replace(/<path d="M0 0 Q.*?\/>/, "")); });
  }, { som: [[0.9, "sombra"]] }),
  V(3, 14, "e não te deixas levar pela opinião dos outros,", (t, d) => {
    const x = lerp(430, 640, t / d), c = [540, 790, 1.05];
    return aldeia(c, t) + cam(c, estrada("#f0d79c", 1130) + G(t, [["homem", 60, 1130, 1.8, { pose: "aponta", fala: 2, cara: "serio" }], ["idosa", 280, 1115, 1.7, { pose: "nega", fala: 1, cara: "bravo" }], ["homem2", 1000, 1130, 1.8, { pose: "aponta", fala: 2, cara: "serio" }], ["mulher", 800, 1115, 1.7, { pose: "nega", fala: 1, cara: "serio" }]]) + clarao(x, 880, 480, 0.8) + jesus(x, 1240, 2.4, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.4 }) + g(x - 250, 1290, 1.1, ovelha(t * 3))) + rajada(t, 7);
  }, { tr: "funde", som: [[0.1, "vento"], [0.8, "passos"]] }),
  V(3, 14, "pois não olhas a aparência das pessoas,", (t, d) => {
    const u = ease(t / 1.1), c = [540, 790, lerp(1.04, 1.14, t / d)], RICAO = { tunica: "#fbf5e6", manto: "#8a3f9e", faixa: OURO, turbante: "#8a3f9e", barba: 1, pele: 0, cabelo: "#3a2413" };
    return aldeia(c, t, "ouro") + cam(c, P("homem", 250, 1190, 2.2, t, { pose: [[0, "abre"], [1.1, "quadril"]], cara: [[0, "riso"], [1.1, "surpresa"]], olhar: 0.6, cima: 0.2, roupa: RICAO }) + [-34, 0, 34].map((x) => `<circle cx="${250 + x}" cy="${n1(1190 - 2.2 * (108 - Math.abs(x) * 0.5))}" r="13" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`).join("") + clarao(800, 1000, 480 * u, 0.8) + P("leproso", 920, 1225, 2.2, t, { dir: -1, pose: [[0, "cobre"], [1.1, "maos"]], cara: [[0, "triste"], [1.1, "surpresa"], [1.6, "riso"]], olhar: 0.7, cima: 0.2 }) + jesus(lerp(200, 600, u), 1235, 2.4, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "estende", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.2, "passos"], [1.2, "coro"]] }),
  V(3, 14, "mas ensinas o caminho de Deus segundo a verdade.", (t, d) => {
    const u = ease(t / (d * 0.9)), c = chaves(t, [[0, 540, 820, 1.12], [d, 540, 770, 1]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 470, 900, 1) + raios(540, 470, 1300, t, 28, 0.55), 0.3) + cam(c, monte(960, 60, 0.8, "#a7d58c"), 0.45) + cam(c, monte(1060, 40, 2.6, "#84c072") + `<path d="M150 2300 Q300 1330 ${540} 1130 T560 860 L590 860 Q640 1010 700 1130 T1000 2300Z" fill="#fff2c4"/>` + clarao(570, 880, 300 * u, 1) + jesus(330, 1230, 2.4, t, { pose: [[0, "maos"], [0.5, "aponta"]], fala: 1, cara: "riso", olhar: 0.7, cima: 0.2 }) + G(t, [["menino2", 760, 1250, 2.2, { dir: -1, pose: [[0, "maos"], [0.9, "alegria"]], cara: "riso", cima: 0.4 }], ["mulher2", 930, 1210, 2.1, { pose: "ora", cara: "feliz" }], ["idoso", 90, 1200, 1.9, { pose: "maos", cara: "feliz" }]]) + vezes(8, (i) => g(-380 + i * 260, 1320 + (i % 2) * 20, 1.1, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))) + bando(250 + 420 * u, 400, t, 5, "#fff");
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V(4, 14, "É permitido pagar o tributo a César,", (t, d) => {
    const c = chaves(t, [[0, 640, 830, 1.16], [d, 500, 810, 1.04]]), l = [["homem", 0], ["mulher", 1], ["idoso", 2]], x0 = 480 - t * 70;
    return aldeia(c, t) + cam(c, P("soldado", 1030, 1180, 2.1, t, { dir: -1, pose: "parado", cara: "serio", olhar: 0.6 }) + P("homem", 800, 1170, 2.1, t, { dir: -1, pose: "oferece", cara: "serio", olhar: 0.7, cima: -0.4, roupa: { tunica: "#c9a23f", manto: "#7a2f4a", turbante: "#f1e8d2", faixa: OURO } }) + g(800, 1240, 1.1, bancaDeImposto(pilhas([[-120, 4], [-60, 2 + Math.floor(t * 2.5)], [120, 7]]) + g(40, -150, 0.8, bolsa()))) + l.map(([n, i]) => P(n, 520 - i * 230 + S(t * 2 + i) * 6, 1215 + i * 10, 2.1, t, { pose: i ? "carrega" : "lanca", cara: "triste", olhar: 0.7, cima: -0.2, k: i * 2 })).join("") + [0, 1].map((i) => { const v = (t * 1.3 + i * 0.5) % 1; return pratinha(lerp(640, 735, v), 850 + 210 * v * v - 60 * S(v * PI), 1, v * 300); }).join("") + g(-140, 1240, 1.3, jumento(t)));
  }, { tr: "funde", som: [[0.5, "batida"], [1.2, "batida"]] }),
  V(4, 14, "ou não devemos pagar?”", (t, d) => {
    const c = [540, 760, lerp(1.2, 1.32, t / d)];
    return patio(c, t, "dia") + clarao(540, 740, 700, 0.5) + fariseu2(-170, 1420, 2.3, t, { pose: "maos", cara: "feliz", olhar: 0.8, tomba: 4 }) + herodiano2(1250, 1420, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.8, tomba: 4 }) + jesus(540, 1430, 2.9, t, { pose: "maos", cara: "serio", olhar: [[0, -0.6], [1, 0.6]] }) + chefe(1)(lerp(80, 185, sai(t / 0.5)), 1500, 2.35, t, { pose: "maos", fala: 1, cara: "surpresa", olhar: 0.8, cima: 0.4 }) + herodiano(lerp(1000, 895, sai((t - 0.3) / 0.5)), 1500, 2.35, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.8, cima: 0.4 }) + pergunta(200, 560, 170, t, 0.4) + pergunta(880, 560, 170, t, 0.8);
  }, { musica: "tenso", som: [[0.4, "estouro"], [0.8, "estouro"]] }),
  V(5, 15, "Jesus, conhecendo a hipocrisia deles,", (t, d) => {
    const h = d * 0.5, u = ease((t - h) / 0.4), c = [540, 790, 1.08];
    return portico(c, t, "ouro") + cam(c, clarao(250, 800, 520, 0.7) + jesus(230, 1215, 2.5, t, { pose: "maos", cara: "serio", olhar: 0.8 }) + herodiano(990, 1190, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "riso"], [h, "surpresa"]], olhar: 0.7 }) + chefe(1)(730, 1230, 2.5, t, { dir: -1, pose: "carrega", cara: [[0, "bravo"], [h + 0.2, "bravo"], [h + 0.7, "surpresa"]], olhar: 0.7 }) + g(lerp(712, 560, u), lerp(715, 960, u), lerp(1.95, 1.4, u), mascara(1, S(t * 3) * 3 - 32 * u)));
  }, { tr: "funde", som: [[1.2, "vento"]] }),
  V(5, 15, "respondeu: “Por que me pondes à prova?", (t, d) => {
    const z = lerp(3.4, 3.8, ease(t / d));
    return portico([540, 730, 1.5], t, "ouro") + clarao(540, 720, 800, 0.6) + jesus(540, 1540, z, t, { pose: [[0, "maos"], [0.9, "oferece"]], fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: [[0, 0.7], [1.2, -0.6], [2, 0]] }) + fariseu2(lerp(1000, 1040, t / d), 1620, 2.5, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: -0.4, cima: -0.5 });
  }, {  }),
  V(5, 15, "Trazei-me um denário para que eu o veja.”", (t, d) => {
    const c = [540, 790, 1.06], v = cl((t - 1.4) / 1.2);
    return patio(c, t) + cam(c, clarao(180, 800, 460, 0.6) + jesus(160, 1210, 2.4, t, { pose: [[0, "maos"], [0.3, "estende"]], fala: 1, cara: "feliz", olhar: 0.7 }) + G(t, [[fariseu2, 1180, 1180, 2, { pose: "coca", cara: "surpresa", olhar: S(t * 6) * 0.8 }], [chefe(1), 625, 1215, 2.15, { dir: 1, pose: "oferece", cara: "surpresa", olhar: S(t * 7) * 0.8, cima: -0.7 }], [herodiano2, 935, 1220, 2.15, { pose: "maos", cara: "surpresa", cima: -0.5 }]]) + g(790, 1035, 1.1, `<path d="M-30 -30 Q-44 40 -26 60 H26 Q44 40 30 -30Z" fill="#a87f4a"/><path d="M-30 60 H30" stroke="#6b4426" stroke-width="9"/>`, S(t * 16) * 9) + (v > 0 ? borboleta(t, "#c9b7e6").replace(/^/, `<g transform="translate(${n1(790 + S(v * 9) * 60)} ${n1(1060 - 560 * v)})">`) + "</g>" : ""));
  }, { tr: "funde", som: [[0.6, "batida"], [1.5, "risada"]] }),
  V(6, 16, "Eles o trouxeram.", (t, d) => {
    const u = ease((t - 0.45) / 0.6), c = chaves(t, [[0, 680, 800, 1.14], [d, 440, 810, 1.2]]);
    return patio(c, t) + cam(c, clarao(230, 800, 420, 0.6) + jesus(230, 1210, 2.45, t, { pose: "estende", cara: "feliz", olhar: 0.7 }) + fariseu2(1000, 1185, 2.1, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + herodiano(lerp(880, 700, sai(t / 0.6)), 1220, 2.3, t, { dir: -1, anda: t < 0.5 ? "anda" : 0, pose: "estende", cara: [[0, "feliz"], [0.9, "surpresa"]], olhar: 0.7, cima: -0.2 }) + pratinha(lerp(600, 555, u) + (t < 0.5 ? 180 - 180 * sai(t / 0.6) : 0), 945 - 70 * S(u * PI), 1.7, u * 360));
  }, { som: [[0.1, "passos"]] }),
  V(6, 16, "Jesus lhes perguntou:", (t, d) => {
    const u = ease(t / 0.6);
    return patio([540, 750, 1.45], t, "ouro") + clarao(560, 720, 760, 0.6) + jesus(440, 1500, 3.2, t, { pose: [[0, "maos"], [0.15, "mostra"]], fala: [[0, 0], [0.6, 1]], cara: "feliz", olhar: [[0, 0.2], [0.6, 0.8]], cima: 0.2 }) + g(lerp(560, 795, u), lerp(1130, 700, u), 0.42 * Math.max(0.3, u), g(0, 0, [Math.max(0.12, Math.abs(C(t * 3.2))), 1], denario())) + faiscas(795, 690, t, 0.55, 14, 220);
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V(6, 16, "“De quem é esta imagem", (t, d) => {
    const u = sai(t / 0.6);
    return patio([540, 760, 1.7], t, "ouro") + ret("#6a4a30", 0.35) + clarao(540, 690, 900, 0.8) + raios(540, 690, 900, t, 22, 0.35) + g(540, 690, lerp(0.5, 1.75, u), g(0, 0, [Math.max(0.1, Math.abs(C((1 - u) * 5))), 1], denario(1, { marcas: 0.35 }))) + g(lerp(-200, 150, sai((t - 0.5) / 0.5)), 1290, 2.5, P("menino", 0, 0, 1, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.8 })) + g(lerp(1300, 930, sai((t - 0.7) / 0.5)), 1290, 2.5, P("menina2", 0, 0, 1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.8 }));
  }, { tr: "luz", som: [[0.4, "batida"]] }),
  V(6, 16, "e esta inscrição?”", (t, d) => {
    const a = lerp(-60, 60, ease(t / d)) * PI / 180, z = 3.2;
    return ret("#a8875a") + clarao(540, 600, 1000, 0.7) + g(540 - S(a) * 330, 1330, z, denario(1, { marcas: 1, giro: 0 })) + `<g style="mix-blend-mode:screen">` + clarao(540 + S(a) * 380, 860, 300, 0.85) + `</g>` + g(540 + S(a) * 380, 900, 1.2, `<circle r="140" fill="#fff" fill-opacity=".14" stroke="${OURO}" stroke-width="16"/><path d="M0 0" /><path d="M-60 -84 Q-90 -60 -98 -24" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`);
  }, { som: [[0.2, "vento"]] }),
  V(6, 16, "Responderam-lhe: “De César.”", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.12, t / d)], h = 0.45;
    return patio(c, t, "dia") + cam(c, chefe(1)(180, 1230, 2.25, t, { pose: [[0, "peito"], [0.5, "aponta"]], fala: [[0.4, 1]], cara: "serio", olhar: 0.7, cima: 0.5 }) + herodiano(900, 1230, 2.25, t, { dir: -1, pose: [[0, "maos"], [0.5, "aponta"]], fala: [[0.4, 1]], cara: "feliz", olhar: 0.7, cima: 0.5 }) + fariseu2(-60, 1190, 2, t, { pose: "peito", cara: "serio", olhar: 0.7, cima: 0.4 }) + herodiano2(1150, 1190, 2, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7, cima: 0.4 }) + clarao(540, 700, 480, 0.6) + g(540, 690, 1.15 + 0.06 * S(cl((t - h) / 0.5) * PI), denario(1, { nome: "CÉSAR", t, ini: h })));
  }, { tr: "desliza", som: [[1, "batida"]] }),
  V(7, 17, "Então Jesus lhes disse:", (t, d) => {
    const u = ease((t - 0.3) / 0.5), c = [540, 800, lerp(1.1, 1.22, t / d)];
    return patio(c, t, "ouro") + cam(c, clarao(360, 800, 560, 0.7) + jesus(330, 1220, 2.6, t, { pose: [[0, "mostra"], [0.3, "oferece"]], fala: [[0, 0], [0.7, 1]], cara: "feliz", olhar: 0.7 }) + herodiano(770, 1220, 2.4, t, { dir: -1, pose: "oferece", cara: "surpresa", olhar: 0.7, cima: [[0, 0.3], [0.6, -0.4]] }) + pratinha(lerp(600, 560, u), lerp(700, 900, u), 1.8, u * 180) + chefe(1)(1010, 1190, 2.1, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", musica: "gloria" }),
  V(7, 17, "“Dai, pois, a César o que é de César,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.06], [d, 560, 830, 1.2]]), v = cl((t - 0.45) / 0.7);
    return aldeia(c, t) + cam(c, P("soldado", 960, 1180, 2.1, t, { dir: -1, pose: "parado", cara: "serio", olhar: 0.7 }) + P("homem", 720, 1170, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "serio"], [1.2, "feliz"]], olhar: 0.7, cima: -0.3, roupa: { tunica: "#c9a23f", manto: "#7a2f4a", turbante: "#f1e8d2", faixa: OURO } }) + g(720, 1240, 1.15, bancaDeImposto(pilhas([[-130, 3], [130, 6]]) + g(20, -150, 0.9, bolsa()))) + herodiano(270, 1220, 2.35, t, { pose: [[0, "carrega"], [0.4, "lanca"]], cara: "feliz", olhar: 0.7 }) + pratinha(lerp(560, 590, v), lerp(820, 1040, v * v) - 90 * S(v * PI), 1.7, v * 540));
  }, { som: [[1.1, "batida"]] }),
  V(7, 17, "e a Deus o que é de Deus.”", (t, d) => {
    const u = ease(t / 0.9), c = chaves(t, [[0, 540, 800, 1.16], [d, 540, 770, 1]]), l = [["mulher", 40, 1200, 1.95], ["homem2", 205, 1225, 2], ["idosa", 875, 1225, 2], ["homem", 1040, 1200, 1.95], ["mulher2", -140, 1180, 1.9], ["idoso", 1220, 1180, 1.9]];
    return reino(c, t, 300) + cam(c, monte(1090, 24, 1, "#a7d58c") + `<path d="M-1300 1140 Q540 1090 2400 1140 V2400 H-1300Z" fill="#84c072"/>` + G(t, [...l.map(([n, x, y, s], i) => [n, x, y, s, { pose: ["ergue", "abre", "ora"][i % 3], cara: "riso", cima: 0.9 }]), ["menina", 345, 1285, 2, { pose: "ergue", cara: "riso", cima: 0.8 }], ["menino2", 735, 1285, 2, { pose: "ergue", cara: "riso", cima: 0.8 }]]) + P("jesus", 540, 1190, 2.2, t, { pose: [[0, "maos"], [0.5, "ergue"]], cara: "riso", cima: 0.6 })) + vezes(9, (i) => { const v = (t * 0.42 + sem(i)) % 1; return op(S(v * PI) * u, coracao(i < 4 ? -160 + i * 160 : 760 + (i - 4) * 160, lerp(570, 230, v), 0.75, t + i)); });
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V(8, 17, "E ficaram admirados com essa resposta.", (t, d) => {
    const c = chaves(t, [[0, 400, 790, 1.24], [d, 580, 790, 1.12]]), v = sai((t - 0.6) / 0.8);
    return patio(c, t) + cam(c, QUATRO.map(([q, i]) => q([130, 385, 650, 920][i], 1200 + (i % 2) * 34, 2.2, t, { pose: [["maos"], ["cobre"], ["coca"], ["peito"]][i][0], cara: [[0, "serio"], [0.2 + i * 0.22, "surpresa"]], olhar: S(t * 3 + i) * 0.7, k: i * 2.1 })).join("") + g(lerp(1300, 660, v), lerp(420, 1234 - 296 * 2.2 + 26, v), 1.15, vira(pombinha(t, 0, { voa: v < 0.98, bica: 0 }))));
  }, { tr: "funde", som: [[0.3, "estouro"], [1.5, "risada"]] }),
];
