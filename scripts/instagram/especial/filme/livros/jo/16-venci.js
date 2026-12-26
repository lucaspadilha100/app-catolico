// inclui: 16-pecas.js
const creem = (t, i) => ({ cara: "riso", pose: ["ora", "peito", "maos"][i % 3], olhar: 0.7 });
const planos = [
  Q16(1, 29, "Os seus discípulos lhe disseram:", (t, d) => {
    const c = pan(t, d, 600, 500, 1.06);
    return cenaculo(c, t, { luz: 0.7 }) + cam(c, clarao(540, 900, 640, 0.8) + J(890, 1225, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.8 }) + G14(t, [["andre", -220, 1215, 1.95, creem(t, 1)], ["mateus", -10, 1240, 2.05, creem(t, 2)], ["tiago", 180, 1225, 2, creem(t, 0)], ["pedro", 560, 1250, 2.15, { dir: 1, fala: 1, pose: "maos", cara: "riso", olhar: 0.8 }], ["filipe", 370, 1240, 2.05, { ...creem(t, 1), dir: 1 }], ["simao", 1160, 1215, 1.95, { dir: -1, ...creem(t, 2) }]]));
  }, { tr: "funde", musica: "caminho" }),
  Q16(1, 29, "“Eis que agora falas abertamente,", (t, d) => {
    const c = Z(t, d, 1.04, 1.16, 540);
    return noTerraco(t, c, [["filipe", 540, 1250, 2.4, { fala: 1, pose: [[0, "maos"], [0.4, "abre14"]], cara: "riso", olhar: 0.3 }], ["tiago", 160, 1235, 2.05, { dir: 1, cara: "riso", olhar: 0.8 }], ["tome", 930, 1235, 2.05, { dir: -1, cara: "riso", olhar: 0.8, pose: "ora" }], ["andre", -130, 1220, 1.95, { cara: "riso" }], ["menor", 1210, 1220, 1.95, { cara: "riso" }]], { ceu: "madrugada", luz: 0.7 });
  }, { tr: "luz" }),
  Q16(1, 29, "e não usas nenhuma parábola.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1), l = [`<circle cx="0" cy="-20" r="62" fill="#fff"/>` + g(0, 30, 0.95, ovelha(t)), g(0, 40, 1.1, flor(t, 1, "#fff1a0") + g(-34, 0, 0.8, flor(t, 2, "#fff"))), g(-6, 14, 1.4, lamparina(t))];
    return noTerraco(t, c, [["tome", 330, 1255, 2.25, { dir: 1, pose: "coca16", fala: 1, cara: "riso", olhar: 0.7, cima: 0.7 }], ["bartolomeu", 780, 1255, 2.2, { dir: -1, pose: "nega", cara: "riso", olhar: 0.6, cima: 0.5 }], ["tadeu", -20, 1225, 1.95, { cara: "riso", olhar: 0.8 }], ["mateus", 1110, 1225, 1.95, { cara: "riso", olhar: 0.8 }]], { ceu: "madrugada", luz: 0.7 }) + l.map((x, i) => { const u = pop(t, 0.1 + i * 0.15, 0.35) * (1 - ease((t - 1.2 - i * 0.2) / 0.35)); return u <= 0.01 ? "" : g(270 + i * 270, 400 - (i % 2) * 60, u * 1.05, `<circle r="104" fill="#fff" opacity=".96"/><circle r="104" fill="none" stroke="#f6c95c" stroke-width="8"/>` + x); }).join("");
  }, { som: [[1.3, "vento"]], pausa: 0.6 }),
  Q16(2, 30, "Agora sabemos que tu sabes tudo,", (t, d) => {
    const c = Z(t, d, 1.03, 1.14, 520);
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, g(850, 1200, 3, arvore(t, 1)) + clarao(330, 860, 420, 0.7) + J(300, 1235, 2.3, t, { dir: 1, pose: [[0, "maos"], [0.4, "leva"]], fala: 1, cara: "riso", olhar: 0.8 }) + ap("bartolomeu", 800, 1250, 2.15, t, { dir: -1, pose: [[0, "maos"], [0.9, "peito"]], cara: [[0, "surpresa"], [1.4, "riso"]], olhar: 0.7 }) + ap("filipe", LARGO ? 1130 : 1040, 1225, 1.95, t, { dir: -1, cara: "riso", olhar: 0.7 }) + (LARGO ? ap("pedro", -60, 1220, 1.95, t, { dir: 1, cara: "riso", olhar: 0.8 }) + g(-330, 1200, 1.4, arvore(t, 3)) : ""));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "passaros"]] }),
  Q16(2, 30, "e que não precisas que alguém te faça perguntas.", (t, d) => {
    const c = pan(t, d, 480, 600, 1.06);
    return colinas(c, t, "tarde") + cam(c, clarao(320, 860, 420, 0.7) + J(270, 1230, 2.25, t, { dir: 1, pose: [[0, "maos"], [0.6, "abre14"]], fala: 1, cara: "feliz", olhar: 0.8 }) + P("mulher", 830, 1235, 2.15, t, { k: 5.3, roupa: { tunica: "#e39a63", manto: "#2f7f78", veu: "#3a9488", faixa: "#f0c04a", pele: 1, cabelo: "#3a2413" }, dir: -1, pose: [[0, "maos"], [1, "testa"]], cara: "surpresa", olhar: 0.8 }) + g(550, 1250, 1.05, poco16()) + (LARGO ? g(1190, 1230, 1.2, jarro16()) + g(-250, 1200, 1.4, arvore(t, 2)) : "")) ;
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  Q16(3, 30, "Por isso cremos que saíste de Deus.”", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return cenaculo(c, t, { semLampada: 1, janela: "ouro", luz: 0.8 }) + clarao(540, 700, 900, 0.9) + cam(c, J(540, 1180, 2.35, t, { pose: "acolhe", cara: "feliz", olhar: [[0, -0.6], [1, 0.6]], cima: -0.3 }) + G14(t, [["tome", 170, 1235, 2.05, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.7, ajoelha: [[0, 0], [0.7, 1]] }], ["mateus", 920, 1235, 2.05, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.8, cima: 0.7, ajoelha: [[0, 0], [0.8, 1]] }], ["andre", -100, 1220, 2, { dir: 1, pose: "peito", cara: "feliz", olhar: 0.8, cima: 0.7, ajoelha: [[0, 0], [0.9, 1]] }], ["filipe", 1190, 1220, 2, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.7, ajoelha: [[0, 0], [0.6, 1]] }]]));
  }, { tr: "luz", som: [[0.3, "coro"]], pausa: 0.9 }),
  Q16(4, 31, "Jesus lhes respondeu:", (t, d) => {
    const c = Z(t, d, 1.05, 1.2);
    return naSala(t, c, [["tiago", 70, 1205, 1.9, { cara: "riso" }], ["bartolomeu", 1030, 1205, 1.9, { cara: "riso" }], ["J", 540, 1230, 2.4, { pose: [[0, "maos"], [0.6, "peito"]], cara: [[0, "feliz"], [0.8, "serio"]], olhar: [[0, -0.8], [0.9, 0.8]] }], ["pedro", 230, 1255, 2.05, { cara: "riso", olhar: 0.8 }], ["joao", 850, 1255, 2.05, { cara: "riso", olhar: 0.8 }]]);
  }, { tr: "funde", musica: "noite" }),
  Q16(4, 31, "“Agora credes?", (t, d) => rosto(t, d, { pose: "peito", cara: [[0, "serio"], [0.8, "feliz"]], olhar: 0, cima: 0 }, { lados: ["simao", "andre"], caras: "surpresa", luz: 0.35 }), { pausa: 0.7 }),
  Q16(5, 32, "Eis que vem a hora, e já chegou,", (t, d) => {
    const c = pan(t, d, 460, 620, 1.05);
    return noJardim(c, t) + cam(c, vezes(7, (i) => { const x = 1500 - i * 130 - t * 60, y = 1040 + (i % 3) * 16; return clarao(x, y - 40, 90, 0.8) + g(x, y, 0.55, lanterna(t + i)); }) + G14(t, [["pedro", 170, 1250, 2.15, { dir: 1, cara: "surpresa", olhar: 0.9, pose: "abraca" }], ["joao", 420, 1240, 2.05, { dir: 1, cara: "surpresa", olhar: 0.9, pose: "maos" }], ["tiago", -110, 1225, 1.95, { dir: 1, cara: "triste", olhar: 0.9 }]]));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"]] }),
  Q16(5, 32, "em que sereis dispersos, cada um para o seu lado,", (t, d) => {
    const c = Z(t, d, 1.08, 1), u = ease(t / d);
    return noJardim(c, t) + cam(c, clarao(540, 1000, 420, 0.4) + g(540, 1180, 1.7, oliveira(t, 3, 1)) + G14(t, [["andre", 420 - u * 620, 1215, 1.85, { dir: -1, anda: "corre", cara: "surpresa" }], ["filipe", 660 + u * 620, 1215, 1.85, { dir: 1, anda: "corre", cara: "surpresa" }], ["tome", 500 - u * 330, 1265, 2.05, { dir: -1, anda: "corre", cara: "surpresa" }], ["tadeu", 590 + u * 330, 1265, 2.05, { dir: 1, anda: "corre", cara: "surpresa" }]].map(([n, x, y, s, o]) => [n, x, y, s, { pose: undefined, ...o }])));
  }, { tr: "desliza", som: [[0, "passos"], [0.6, "vento"]] }),
  Q16(5, 32, "e me deixareis sozinho.", (t, d) => {
    const c = Z(t, d, 1.16, 1);
    return noJardim(c, t) + multiplica("#4a5590", 0.25) + cam(c, clarao(540, 960, 360, 0.5) + g(60, 1200, 1.7, oliveira(t, 1, 1)) + g(1030, 1200, 1.7, oliveira(t, 2, 1)) + (LARGO ? g(-300, 1210, 1.6, oliveira(t, 3, 1)) + g(1400, 1210, 1.6, oliveira(t, 4, 1)) : "") + J(540, 1235, 2.2, t, { pose: "peito", cara: "triste", olhar: [[0, -0.7], [1, 0.6]], cima: -0.2 }));
  }, { tr: "funde", som: [[0.2, "vento"]], pausa: 0.7 }),
  Q16(6, 32, "Mas eu não estou só, porque o Pai está comigo.", (t, d) => {
    const c = Z(t, d, 1.02, 1.14), u = ease((t - 0.3) / 1);
    return noJardim(c, t) + op(u, feixe(540, -200, 540, 1300, 130, 560, 0.85) + clarao(540, 40, 900, 1) + raios(540, 40, 1200, t, 28, 0.35)) + cam(c, clarao(540, 900, 640 * u + 60, 0.95) + g(100, 1200, 1.6, oliveira(t, 1, 1 - u * 0.6)) + g(990, 1200, 1.6, oliveira(t, 2, 1 - u * 0.6)) + (LARGO ? g(-290, 1210, 1.6, oliveira(t, 3, 1)) + g(1390, 1210, 1.6, oliveira(t, 4, 1)) : "") + J(540, 1240, 2.35, t, { pose: [[0, "peito"], [0.7, "ceu14"]], cara: [[0, "triste"], [0.8, "feliz"]], cima: [[0, -0.2], [0.6, 1]], olhar: 0.1 }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]], pausa: 1 }),
  Q16(7, 33, "Eu vos disse estas coisas", (t, d) => {
    const c = Z(t, d, 1.03, 1.14);
    return ceia11(t, c, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, 0.6], [0.9, -0.6]] }, (n, i) => ({ cara: "feliz", olhar: 0.8, cima: 0.1, pose: ["peito", "maos"][i % 2] }), { luz: 0.9 });
  }, { tr: "funde", musica: "sereno" }),
  Q16(7, 33, "para que tenhais paz em mim.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return campo(c, t, "tarde", {}) + clarao(540, 700, 900, 0.9) + cam(c, clarao(540, 900, 600, 0.9) + J(540, 1230, 2.4, t, { pose: "envolve16", cara: "feliz", olhar: [[0, -0.5], [1.2, 0.5]], cima: -0.3 }) + G14(t, [["joao", 270, 1255, 2.1, { dir: 1, pose: "peito", cara: "reza", tomba: 6 }], ["pedro", 830, 1255, 2.1, { dir: -1, pose: "ora", cara: "reza" }], ["tiago", -10, 1230, 1.95, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.7 }], ["simao", 1100, 1230, 1.95, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }]])) + bando(300 + t * 50, 360, t, 4, "#fff");
  }, { tr: "luz", som: [[0.1, "passaros"]], pausa: 0.6 }),
  Q16(8, 33, "No mundo tereis aflições;", (t, d) => {
    const c = Z(t, d, 1.02, 1.1);
    return mar([540, 740, 1.02], t, { tempestade: 1 }) + cam(c, g(540, 1130 + S(t * 3.1) * 22, 1.45, barco(t, G14(t, [["pedro", -130, -26, 1, { dir: 1, pose: "abraca", cara: "surpresa", cima: 0.5 }], ["andre", 120, -26, 1, { dir: -1, pose: "abraca", cara: "surpresa", cima: 0.5 }]])), S(t * 3.1) * 7)) + `<path d="M-900 ${n1(1190 + S(t * 3) * 14)} Q-600 1120 -300 1190 T300 1190 T900 1190 T1500 1190 T2100 1190 V2400 H-900Z" fill="#223142"/>` + chuva(t, 80, 0.5) + rajada(t, 8);
  }, { tr: "funde", musica: "tenso", som: [[0, "trovao"], [0.5, "agua"]] }),
  Q16(8, 33, "mas tende confiança:", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return mar([540, 740, 1.02], t, { ceu: "ouro" }) + clarao(700, 620, 900, 0.95) + cam(c, g(540, 1130 + S(t * 1.6) * 8, 1.45, barco(t, vivo(60, -26, 1.12, t, { pose: "acolhe", cara: "riso", luz: 0.6 }) + G14(t, [["pedro", -150, -26, 1, { dir: 1, pose: "ora", cara: "riso", olhar: 0.7 }], ["andre", 210, -26, 1, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }]])), S(t * 1.6) * 2)) + `<path d="M-900 ${n1(1195 + S(t * 1.6) * 6)} Q-600 1165 -300 1195 T300 1195 T900 1195 T1500 1195 T2100 1195 V2400 H-900Z" fill="#3f8fc0"/>`;
  }, { tr: "luz", musica: "gloria", som: [[0.1, "agua"], [0.4, "coro"]] }),
  Q16(9, 33, "eu venci o mundo.”", (t, d) => {
    const c = Z(t, d, 1, 1.12), u = ease(t / 1.3);
    return ceuAberto(t, "madrugada", 640, 0.6) + clarao(540, 700, 1100 * u + 100, 1) + cam(c, calvario(LARGO ? 60 : 210, 1110, 0.72, "#4a3560") + monte(1120, 26, 1, "#6a4f86")) + cam(c, vivo(LARGO ? 600 : 620, lerp(1240, 1215, u), 2.3, t, { pose: [[0, "maos"], [0.5, "ceu14"]], cara: "riso", cima: 0.3, olhar: 0 }) + semear(t, u * 1.3, 18, 1290)) + bando(240 + t * 60, 330, t, 5, "#fff");
  }, { tr: "luz", som: [[0.1, "estouro"], [0.4, "coro"]], pausa: 1.4 }),
];
