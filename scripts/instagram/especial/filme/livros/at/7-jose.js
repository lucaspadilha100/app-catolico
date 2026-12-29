// inclui: 7-antigo.js
const poco7 = (t, s = 1) => g(0, 0, s, `<ellipse cy="10" rx="240" ry="30" fill="#000" opacity=".16"/><path d="M-200 -110 V0 Q0 60 200 0 V-110Z" fill="#a99c8e"/><ellipse cy="-110" rx="200" ry="46" fill="#c4b8aa"/><ellipse cy="-108" rx="156" ry="32" fill="#3a2f3a"/>${vezes(6, (i) => `<path d="M${-160 + i * 64} ${-50 + (i % 2) * 30} h44" stroke="#8f8375" stroke-width="7" stroke-linecap="round"/>`)}`);
const caravana7 = (t, x, s = 1.3, n = 3, anda = 1) => vezes(n, (i) => g(x - i * 400 * s / 1.3, 1235 + (i % 2) * 14, s, camelo7(t, anda, i * 2, ["#b5563f", "#2f7f8a", "#8a5a9a"][i % 3], { dono: i === 1 ? "" : P("homem", -4, -222, 0.8, t, { olhar: 0.5, k: i + 1, voa: 1, roupa: { tunica: ["#d9883f", "", "#7da36c"][i % 3] || "#d9883f", manto: "#5f4a86", turbante: "#f0dcae", pele: 2, cabelo: "#17100a", barba: 1 } }) })));
const cela7 = (c, t, u = 1) => ret("#2f2a3a") + cam(c, `<rect x="-900" y="-400" width="2900" height="1520" fill="#4f4658"/>${vezes(48, (i) => `<rect x="${-880 + (i % 12) * 240 + (Math.floor(i / 12) % 2) * 110}" y="${180 + Math.floor(i / 12) * 220}" width="190" height="96" rx="14" fill="#fff" opacity=".04"/>`)}<rect x="700" y="330" width="190" height="230" rx="16" fill="#8fb8d9"/>${vezes(3, (i) => `<rect x="${738 + i * 48}" y="330" width="15" height="230" fill="#2f2a3a"/>`)}<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#6a5a5a"/>`) + feixe(795, 440, 460, 1290, 80, 330, 0.85 * u) + clarao(480, 1000, 520, 0.7 * u);
const celeiro = (c, t, n = "ouro") => egitoM(c, t, n) + cam(c, [-420, 40, 1040, 1480].map((x, i) => g(x, 1140, 1, `<path d="M-170 0 V-240 Q-170 -430 0 -450 Q170 -430 170 -240 V0Z" fill="#e6c48e"/><path d="M60 0 V-430 Q170 -400 170 -240 V0Z" fill="#000" opacity=".08"/><path d="M-54 0 V-110 Q0 -170 54 -110 V0Z" fill="#7a4f2c"/><path d="M-170 -230 H170" stroke="#b98a4a" stroke-width="12"/>`)).join(""));
const seco = (c, t, n = "tarde") => ermo(c, t, n) + cam(c, vezes(9, (i) => `<path d="M${-460 + i * 220} ${1165 + (i % 3) * 40} l46 -14 l30 20 l52 -10 M${-414 + i * 220} ${1151 + (i % 3) * 40} l14 38" stroke="#9a6a44" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`) + [[-300, 1100, 1.2], [1330, 1110, 1.3]].map(([x, y, s]) => g(x, y, s, `<path d="M0 0 V-190 M0 -90 L-70 -170 M0 -120 L66 -200 M-40 -136 L-46 -200 M34 -160 L74 -160" stroke="#7a5a44" stroke-width="17" fill="none" stroke-linecap="round"/>`)).join(""));
const planos = [
  A7("9a1", "Os patriarcas tiveram inveja de José, seu irmão,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return serra(c, t, "dia", { semVila: 1 }) + cam(c, quem("joseE", 800, 1245, 2.25, t, { pose: [[0, "abre"], [1, "alegria"]], cara: "riso", olhar: -0.2, dir: -1 }) + E(t, [[0, 330, 1250, 2.2, { pose: "cruzados", cara: "bravo", olhar: 0.7 }], [4, 110, 1240, 2.05, { pose: "cochicha", cara: "bravo", olhar: 0.7 }], [2, -140, 1235, 1.95, { pose: "cruzados", cara: "bravo", olhar: 0.7 }], [9, -330, 1240, 1.9, { pose: "queixo", cara: "serio", olhar: 0.7 }]]) + g(1190, 1250, 1.3, ovelha(t)) + g(1370, 1230, 1.2, ovelha(t, 2)));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "passaros"]] }),
  A7("9a2", "e o venderam", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = ease((t - 0.4) / 0.6);
    return deserto(c, t, "tarde") + cam(c, g(1250, 1235, 1.35, camelo7(t, 0, 2, "#2f7f8a")) + g(-180, 1230, 1.1, poco7(t)) + E(t, [[0, 150, 1245, 2.1, { pose: "recebe", cara: "serio", olhar: 0.7 }], ["joseE", 480, 1255, 2.2, { pose: "seguraM", cara: "triste", olhar: -0.5, lagrima: 1 }], ["mercador", 820, 1245, 2.2, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7 }]]) + g(lerp(690, 260, u), lerp(1000, 1010, u) - 80 * S(u * PI), 0.8, `<path d="M-34 24 Q-50 -20 -14 -36 H14 Q50 -20 34 24Z" fill="#8a5a3a"/><path d="M-18 -36 H18" stroke="${OURO}" stroke-width="8"/>`));
  }, { som: [[0.6, "porta"]] }),
  A7("9a3", "para ser levado ao Egito.", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.02], x = lerp(560, 800, u);
    return egitoM(c, t, "tarde") + cam(c, caravana7(t, x + 180, 1.3, 3) + quem("joseE", x - 90, 1262, 2, t, { anda: "anda", pose: "seguraM", cara: "triste", olhar: [[0, -0.7], [1.2, 0.5]] }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  A7("9b1", "Mas Deus estava com ele", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.1, 500, 860);
    return cela7(c, t, u) + cam(c, quem("joseE", 460, 1250, 2.4, t, { ajoelha: 1, pose: "ora", cara: [[0, "triste"], [0.9, "feliz"]], cima: [[0, -0.3], [0.8, 0.9]], olhar: 0.4 }) + g(850, 1235, 0.9, `<path d="M-40 0 Q-52 -60 0 -62 Q52 -60 40 0Z" fill="#a8643a"/>`) + g(200, 1240, 0.9, passaro7(t)));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "coro"]] }),

  A7("10a1", "e o livrou de todos os seus sofrimentos.", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = zum(t, d, 1, 1.08), x = lerp(540, 560, u);
    return ret("#2f2a3a") + cam(c, `<rect x="-900" y="-400" width="2900" height="1520" fill="#4f4658"/><path d="M300 1110 V420 Q540 230 780 420 V1110Z" fill="#ffe9b0"/><path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#6a5a5a"/><path d="M300 1110 H780 L960 1400 H120Z" fill="#ffe9b0" opacity=".45"/><path d="M${n1(300 - 240 * u)} 1110 V420 L300 440 V1110Z" fill="#7a4f2c"/><path d="M780 1110 V440 L${n1(780 + 240 * u)} 420 V1110Z" fill="#7a4f2c"/>`) + clarao(540, 760, 680 * u, 0.9) + raios(540, 760, 900 * u + 1, t, 24, 0.4) + cam(c, quem("joseE", x, 1250, 2.4, t, { pose: [[0, "peito"], [0.8, "abre"]], cara: "riso", cima: 0.5 }) + quem("egipcio2", 1210, 1240, 2, t, { dir: -1, pose: "mostra", cara: "feliz" }) + quem("hebB", -140, 1240, 2, t, { pose: "alegria", cara: "riso" }));
  }, { tr: "luz", som: [[0.2, "porta"], [0.7, "coro"]] }),
  A7("10b1", "Deus deu a José graça e sabedoria", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return salaoFarao(c, t) + luz7(t, 540, 0.8, 0.8) + quem("joseE", 540, 1470, 3.5, t, { pose: [[0, "peito"], [0.7, "mostra"]], cara: "riso", olhar: S(t * 1.2) * 0.5, cima: 0.3 }) + vezes(7, (i) => { const a = PI + (i + 0.5) * PI / 7; return g(540 + C(a) * 400, 760 + S(a) * 380, 0.8 * pop(t, 0.2 + i * 0.12), trigo(t, i), (i - 3) * 14); });
  }, { tr: "luz", musica: "caminho" }),
  A7("10b2", "diante do Faraó, rei do Egito,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 860);
    return salaoFarao(c, t) + cam(c, g(830, 1150, 1.5, trono) + E(t, [["farao", 800, 1235, 2.35, { dir: -1, pose: [[0, "queixo"], [1, "maos"]], cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.6 }], ["joseE", 320, 1250, 2.2, { pose: "mostra", cara: "feliz", olhar: 0.7, cima: 0.2 }], ["egipcio", 1230, 1240, 2.05, { dir: -1, pose: "ombrinhos", cara: "surpresa" }], ["aia", -150, 1240, 2, { pose: "maos", cara: "feliz", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A7("10b3", "e o Faraó fez de José o governador do Egito", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 540, 860), u = ease((t - 0.3) / 0.7);
    return salaoFarao(c, t) + clarao(540, 820, 560, 0.7) + cam(c, E(t, [["joseG", 380, 1250, 2.35, { pose: "peito", cara: "riso", olhar: 0.5 }], ["farao", 770, 1245, 2.35, { dir: -1, pose: "daM", cara: "riso", olhar: 0.6 }], ["egipcio2", -150, 1235, 2, { pose: "alegria", cara: "riso" }], ["princesa", 1230, 1235, 2, { dir: -1, pose: "maos", cara: "feliz" }]]) + g(lerp(650, 380, u), lerp(1000, 1052, u) - 50 * S(u * PI), 1.05, `<path d="M-70 -34 Q0 44 70 -34" stroke="${OURO}" stroke-width="17" fill="none"/><circle cy="22" r="22" fill="#2f7f8a" stroke="${OURO}" stroke-width="8"/>`));
  }, { som: [[0.6, "coro"]] }),
  A7("10b4", "e de toda a sua casa.", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.03], x = lerp(420, 660, u);
    return celeiro(c, t, "ouro") + cam(c, fila7(t, ["egipcio2", "aia", "mercador", "egipcio"], -330, 190, 1215, 1.8, () => ({ inclina: 12, pose: "peito", cara: "feliz", olhar: 0.6 })) + E(t, [["aia", 920, 1220, 1.75, { dir: -1, inclina: 12, pose: "peito" }], ["egipcio2", 1230, 1225, 1.85, { dir: -1, inclina: 12, pose: "peito" }]]) + quem("joseG", x, 1270, 2.35, t, { anda: "anda", pose: "acena", cara: "riso", olhar: 0.6 }) + g(x - 260, 1275, 1, gatinho7(t)));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "risada"]] }),

  A7("11a1", "Depois veio uma fome", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return seco(c, t, "tarde") + cam(c, vezes(16, (i) => g(-440 + i * 124, 1200 + (i % 2) * 34, 0.9, `<path d="M0 0 Q${n1(6 + S(t + i) * 5)} -60 ${n1(30 + S(t + i) * 8)} -84 q16 24 10 44" stroke="#a87f4a" stroke-width="9" fill="none" stroke-linecap="round"/>`)) + E(t, [["hebC", 540, 1250, 2.3, { pose: "queixo", cara: "triste", olhar: S(t) * 0.7, cima: -0.4 }]])) + poeirao(200, 1230, t, 0.4, 12, 1.4, "#e2b98a") + poeirao(860, 1240, t, 0.9, 12, 1.4, "#e2b98a");
  }, { tr: "funde", musica: "tenso", som: [[0.1, "vento"]] }),
  A7("11a2", "sobre toda a terra do Egito e de Canaã,", (t, d) => {
    const m = d * 0.5, c = [540, 780, 1.04];
    return t < m ? egitoM(c, t, "tarde") + multiplica("#a86a4a", 0.3) + cam(c, vezes(7, (i) => `<path d="M${-420 + i * 260} 1200 l46 -14 l30 20 l52 -10" stroke="#9a6a34" stroke-width="7" fill="none"/>`) + E(t, [["egipcio", 330, 1250, 2.15, { pose: "barriga", cara: "triste", cima: -0.2 }], ["aia", 690, 1250, 2.1, { dir: -1, pose: "despeja", cara: "triste", mao: g(0, 0, 0.8, `<path d="M-26 -30 Q-36 20 0 26 Q36 20 26 -30Z" fill="#a8643a"/>`) }]]))
      : seco(c, t, "ouro") + cam(c, E(t, [["hebA", 300, 1250, 2.15, { pose: "ombrinhos", cara: "triste" }], ["hebD", 610, 1250, 2.1, { dir: -1, pose: "cobre", cara: "triste" }], ["menino", 850, 1255, 2.1, { dir: -1, pose: "barriga", cara: "triste", olhar: 0.5, cima: 0.5 }]]) + g(1200, 1240, 1.2, ovelha(t)));
  }, { som: [[1.2, "vento"]] }),
  A7("11b1", "e o sofrimento era grande.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 880);
    return ermo(c, t, "noite") + cam(c, tenda(800, 1140, 1.9) + clarao(470, 1050, 380, 0.7) + E(t, [["jaco", 330, 1250, 2.3, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.5 }], ["menina2", 610, 1260, 2.2, { dir: -1, pose: "barriga", cara: "triste", olhar: 0.6 }], [5, -160, 1240, 2, { pose: "queixo", cara: "triste" }], ["hebD", 1230, 1240, 2, { dir: -1, pose: "ora", cara: "triste" }]]));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A7("11b2", "Os nossos pais não achavam o que comer.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 900), v = t > d * 0.45;
    return casaHeb(c, t, "dia") + cam(c, g(540, 1245, 1.5, mesa(300, g(0, -26, 1.5, `<path d="M-90 -20 Q-70 36 0 38 Q70 36 90 -20Z" fill="#a8643a"/><ellipse cy="-20" rx="90" ry="20" fill="#7a4526"/>`))) + E(t, [[0, 230, 1180, 2.1, { pose: v ? "ombrinhos" : "procura", cara: "triste", olhar: 0.6, cima: -0.5 }], [1, 860, 1180, 2.05, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.6, cima: -0.4 }], [3, -170, 1230, 2, { pose: "barriga", cara: "triste" }], ["menino", 1220, 1240, 2.1, { dir: -1, pose: "barriga", cara: "triste" }]]) + g(640, 1262, 0.75, ratinho7(t, v)));
  }, { tr: "funde", som: [[1, "batida"]] }),

  A7("12a1", "Jacó ouviu dizer", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return acampamento(c, t, "tarde") + cam(c, E(t, [["jaco", 720, 1250, 2.35, { dir: -1, pose: "ouvido", cara: [[0, "serio"], [0.9, "surpresa"]], olhar: 0.7 }], ["mercador", 330, 1250, 2.2, { pose: "aponta7", cara: "riso", fala: 1, olhar: 0.7 }], [2, 1230, 1235, 2, { dir: -1, pose: "maos", cara: "surpresa" }]]) + g(-120, 1235, 1.35, camelo7(t, 0, 1, "#b5563f")));
  }, { tr: "funde", musica: "caminho" }),
  A7("12a2", "que havia trigo no Egito", cenaM((c, t) => celeiro(c, t, "ouro"), [1.08, 1], (t) => vezes(5, (i) => g(120 + i * 210, 1240 + (i % 2) * 26, 1.6, feixeTrigo(t + i))) + quem("joseG", 540, 1215, 2.15, t, { pose: "mostra", cara: "riso", olhar: S(t) * 0.5 }) + g(-190, 1240, 1.4, saco()) + g(1230, 1240, 1.4, saco(1, "#c29a5e")) + vezes(3, (i) => g(200 + i * 330 + S(t * 2 + i) * 40, 330 + (i % 2) * 90, 0.8, ave(t, "#fff", i)))), { som: [[0.2, "passaros"]] }),
  A7("12a3", "e mandou para lá os nossos pais,", (t, d) => {
    const u = t / d, c = [540, 780, 1.02];
    return acampamento(c, t, "dia") + cam(c, quem("jaco", 150, 1245, 2.3, t, { pose: "acena", cara: "feliz", olhar: 0.7 }) + vezes(4, (i) => { const x = lerp(430, 700, u) + i * 230; return g(x - 70, 1240, 1.15, jumento(t + i * 0.3, 1)) + irmao7([0, 4, 2, 3][i], x + 60, 1250 + (i % 2) * 14, 1.9, t, { anda: "anda", olhar: i ? 0.6 : -0.6, cara: "feliz", pose: i ? undefined : "acena" }); }) + quem("menino", -140, 1255, 2, t, { pose: "acena", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  A7("12a4", "pela primeira vez.", (t, d) => {
    const u = t / d, c = [540, 780, 1.03];
    return celeiro(c, t, "dia") + cam(c, quem("joseG", 800, 1235, 2.3, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.7, cima: -0.3 }) + g(980, 1250, 1.3, saco()) + [0, 4, 2, 3, 7].map((n, i) => irmao7(n, 480 - i * 190 + 30 * u, 1260 + (i % 2) * 14, 1.95, t, { ajoelha: 1, inclina: 22, pose: "peito", cara: "serio", olhar: 0.6, cima: 0.2 })).join("") + quem("egipcio", 1240, 1235, 2, t, { dir: -1, pose: "tabuinha" }));
  }, { tr: "funde" }),

  A7("13a1", "Na segunda vez, José foi reconhecido", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 820), q = t > d * 0.45;
    return salaoFarao(c, t) + clarao(540, 820, 560, 0.7) + quem("joseG", 540, 1470, 3.5, t, { pose: [[0, "peito"], [d * 0.45, "abre"]], cara: q ? "riso" : "triste", lagrima: 1, olhar: [[0, -0.5], [d * 0.45, 0.2]] });
  }, { tr: "funde", musica: "sereno" }),
  A7("13a2", "pelos irmãos,", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.02, 1.1, 540, 880);
    return salaoFarao(c, t) + clarao(540, 900, 620, 0.9) + cam(c, E(t, [[2, 160, 1225, 2, { pose: "nosOlhos", cara: "riso", lagrima: 1, olhar: 0.6 }], [6, 930, 1225, 2, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }], [4, -140, 1235, 1.95, { pose: "alegria", cara: "surpresa" }], [7, 1230, 1235, 1.95, { dir: -1, pose: "nosOlhos", cara: "riso", lagrima: 1 }], ["joseG", lerp(330, 430, u), 1255, 2.3, { pose: "abracaL", cara: "riso", lagrima: 1, olhar: 0.6 }], [9, lerp(800, 660, u), 1255, 2.2, { dir: -1, pose: "abraco", cara: "riso", lagrima: 1, olhar: 0.6 }]]));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  A7("13b1", "e o Faraó ficou sabendo", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 860);
    return salaoFarao(c, t) + cam(c, g(330, 1150, 1.5, trono) + E(t, [["farao", 350, 1235, 2.35, { pose: [[0, "ouvido"], [0.9, "ombros"]], cara: [[0, "serio"], [0.9, "riso"]], olhar: 0.7 }], ["egipcio", 760, 1245, 2.2, { dir: -1, pose: "cochicha", cara: "feliz", fala: 1, olhar: 0.7 }], ["princesa", -180, 1240, 2, { pose: "ouvido", cara: "surpresa", olhar: 0.7 }], ["aia", 1220, 1240, 2, { dir: -1, pose: "ouvido", cara: "surpresa" }]]));
  }, { tr: "funde", som: [[0.7, "risada"]] }),
  A7("13b2", "de que família ele era.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return salaoFarao(c, t) + clarao(540, 900, 640, 0.6) + cam(c, [0, 1, 2, 3, 4, 5].map((n, i) => irmao7(n, -330 + i * 348, 1150, 1.7, t, { dir: i < 3 ? 1 : -1, pose: "acena", cara: "riso" })).join("") + [6, 7, 8, 9].map((n, i) => irmao7(n, [90, 280, 800, 990][i], 1225, 1.8, t, { dir: i < 2 ? 1 : -1, pose: "maos", cara: "riso" })).join("") + quem("joseG", 540, 1260, 2.2, t, { pose: "ombros", cara: "riso" }));
  }, { som: [[0.3, "risada"]] }),

  A7("14a1", "José mandou buscar", (t, d) => {
    const u = t / d, c = [540, 780, 1.03];
    return egitoM(c, t, "dia") + cam(c, quem("joseG", 170, 1245, 2.25, t, { pose: "apontaAlto", cara: "riso", olhar: 0.7 }) + g(lerp(560, 760, u), 1250, 1.35, camelo7(t, 1, 1, "#2f7f8a", { dono: P("homem2", -4, -222, 0.8, t, { voa: 1, pose: "acena", cara: "riso", olhar: 0.5, roupa: { tunica: "#f7efdc", manto: "#d9b06a", turbante: "#2f7f8a", pele: 1 } }) })) + g(lerp(1050, 1300, u), 1230, 1.2, camelo7(t, 1, 3, "#b5563f")) + poeirao(500, 1240, t, 0.3, 9, 1.1));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"], [0.9, "passos"]] }),
  A7("14a2", "Jacó, seu pai,", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.12, 540, 860);
    return egitoM(c, t, "ouro") + clarao(540, 900, 560, 0.9) + cam(c, E(t, [["joseG", lerp(260, 420, u), 1250, 2.35, { anda: t < 0.8 ? "corre" : 0, pose: "abracaL", cara: "riso", lagrima: 1, olhar: 0.6 }], ["jaco", lerp(860, 680, u), 1250, 2.3, { dir: -1, pose: "abraco", cara: "riso", lagrima: 1, olhar: 0.6 }], [1, 1230, 1240, 2, { dir: -1, pose: "alegria", cara: "riso" }], ["egipcio2", -160, 1235, 2, { pose: "nosOlhos", cara: "riso", lagrima: 1 }]]));
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "coro"]] }),
  A7("14a3", "e toda a sua família,", (t, d) => {
    const u = t / d, c = [lerp(480, 610, u), 780, 1.02], x = lerp(60, 330, u);
    return egitoM(c, t, "ouro") + cam(c, fila7(t, [0, "hebD", "menino", 3, "menina2", 5, "hebF", 8, "menino2"], x - 420, 178, 1235, 1.95, (i) => ({ anda: "anda", cara: "riso", olhar: 0.6, pose: i % 3 === 2 ? "bate" : undefined })) + g(x + 1160, 1250, 1.2, ovelha(t * 1.6)));
  }, { som: [[0.1, "passos"], [0.6, "risada"]] }),
  A7("14a4", "que era de setenta e cinco pessoas.", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return egitoM(c, t, "dia") + cam(c, povo(t, 1040, 1230, 5, 0.75, 1.25, { ...LADOS, cada: (j, r) => ({ olhar: S(t + j) * 0.8, bracos: (j + r) % 4 === 0, pula: (j * 3 + r) % 5 === 0 ? 18 : 0 }) }) + quem("jaco", 540, 1290, 1.9, t, { pose: "conta", cara: "riso", olhar: S(t * 2) * 0.7 }));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  A7("15a1", "Jacó foi para o Egito,", (t, d) => {
    const u = t / d, c = [lerp(470, 600, u), 780, 1.03], x = lerp(300, 510, u);
    return egitoM(c, t, "tarde") + cam(c, g(x + 60, 1250, 1.45, jumento(t, 1)) + quem("jaco", x + 45, 1086, 1.6, t, { pose: "seguraM", ajoelha: 1, voa: 1, cara: "feliz", olhar: 0.6 }) + irmao7(0, x + 390, 1250, 2.1, t, { anda: "anda", cara: "feliz", olhar: -0.4, pose: "redea" }) + quem("menino", x - 210, 1262, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + g(x - 420, 1250, 1.2, ovelha(t * 1.6)));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A7("15a2", "e ali morreram ele e os nossos pais.", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 920);
    return casaHeb(c, t, "noite") + cam(c, clarao(520, 960, 560, 0.8) + g(560, 1200, 1.25, cama(deitado("idoso", t, { cara: "dorme", manta: "#5f6fa8", roupa: { ...GENTE.jaco[1] } }))) + E(t, [["joseG", 160, 1275, 2, { ajoelha: 1, pose: "ora", cara: "triste", lagrima: 1, olhar: 0.6 }], [0, 960, 1255, 2, { dir: -1, pose: "nosOlhos", cara: "triste", lagrima: 1 }], [3, -170, 1240, 1.95, { pose: "ora", cara: "reza" }], [9, 1230, 1240, 1.95, { dir: -1, pose: "ora", cara: "reza" }]]));
  }, { tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),

  A7("16a1", "Os corpos deles foram levados para Siquém", (t, d) => {
    const u = t / d, c = [lerp(460, 620, u), 780, 1.02], x = lerp(300, 560, u);
    return serra(c, t, "tarde", { semVila: 1 }) + cam(c, vezes(2, (i) => { const q = x - i * 640, maca = g(q, 1090, 1.25, `<path d="M-200 34 H200" stroke="#7d5230" stroke-width="13" stroke-linecap="round"/><path d="M-130 30 V-20 Q-130 -58 -90 -60 H90 Q130 -58 130 -20 V30Z" fill="#f0e4cc"/><path d="M-130 -10 H130" stroke="#c9b48c" stroke-width="7"/>`); return irmao7(i * 4, q - 200, 1250, 2, t, { anda: "anda", pose: "leva7", cara: "serio", olhar: 0.6 }) + irmao7(i * 4 + 3, q + 200, 1250, 2, t, { anda: "anda", pose: "leva7", cara: "serio", olhar: 0.6 }) + maca; }) + quem("hebC", x + 460, 1250, 2, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "serio", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1.1, "passos"]] }),
  A7("16a2", "e postos no sepulcro", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 900);
    return serra(c, t, "tarde", { semVila: 1 }) + cam(c, `<path d="M40 1150 Q60 640 540 600 Q1020 640 1040 1150Z" fill="#a89a88"/><path d="M700 1150 Q760 700 560 602 Q1020 640 1040 1150Z" fill="#000" opacity=".1"/><path d="M400 1150 V900 Q540 780 680 900 V1150Z" fill="#3a3038"/>` + clarao(540, 1020, 220, 0.6) + vezes(5, (i) => g(90 + i * 225, 1235, 0.9, flor(t, i, ["#fff", "#b9a2ff", "#fff1a0"][i % 3]))) + E(t, [["hebC", 210, 1250, 2.05, { pose: "ora", cara: "reza" }], [3, 880, 1250, 2.05, { dir: -1, pose: "peito", cara: "triste" }], ["hebD", -170, 1240, 1.95, { pose: "ora", cara: "triste" }], ["menino", 1220, 1245, 2, { dir: -1, pose: "peito", cara: "triste" }]]));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  A7("16b1", "que Abraão tinha comprado ali, por certa quantia de prata,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 880);
    return serra(c, t, "ouro", { semVila: 1 }) + cam(c, g(545, 1190, 1.15, mesa(330, "")) + quem("abraao", 210, 1220, 2.2, t, { pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.3 }) + quem("hebB", 880, 1220, 2.15, t, { dir: -1, pose: "conta", cara: "riso", olhar: 0.7, cima: -0.4 }) + vezes(9, (i) => { const u = ease((t - 0.2 - i * 0.13) / 0.35); return u <= 0 ? "" : moeda7(lerp(330, 470 + (i % 3) * 62, u), lerp(980, 1142 - Math.floor(i / 3) * 20, u) - 60 * S(u * PI)); }) + quem("hebE", 1240, 1230, 1.95, t, { dir: -1, pose: "maos", olhar: 0.6 }));
  }, { tr: "funde", musica: "caminho", som: [[0.5, "porta"]] }),

  A7("17a1", "Estava chegando o tempo", (t, d) => {
    const c = zum(t, d, 1, 1.07), u = ease(t / d);
    return egitoM(c, t, "noite") + cam(c, vezes(5, (i) => casinhas7(-420 + i * 420, 1130, 0.75, i, t)), 1) + estrelas(t, 120, 800) + clarao(540, 420, 600 * u, 0.8) + vezes(20, (i) => estrelinha(90 + (i * 171) % 920, 250 + (i * 83) % 330, 1.6 * pop(t, i * 0.08), t * 30 + i * 20));
  }, { tr: "luz", som: [[0.2, "vento"], [0.8, "coro"]], musica: "sereno" }),
  A7("17a2", "em que Deus ia cumprir o que tinha jurado a Abraão.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return noite7(c, t) + luz7(t, 540, 1, 0.9) + quem("abraao", 540, 1500, 3.6, t, { pose: "peito", cara: "riso", cima: 0.8, olhar: S(t) * 0.3 });
  }, { tr: "funde" }),
  A7("17b1", "O povo cresceu e se multiplicou no Egito,", (t, d) => {
    const c = zum(t, d, 1.12, 1), n = Math.min(6, 1 + Math.floor((t / (d * 0.75)) * 6));
    return egitoM(c, t, "dia") + cam(c, vezes(n, (r) => { const k = 5 - r, y = 1050 + k * 40; return g(0, y * (1 - pop(t, r * d * 0.125, 0.3)), [1, pop(t, r * d * 0.125, 0.3)], povo(t, y, y, 1, 0.8 + k * 0.1, 0.8 + k * 0.1, { ...LADOS, k: k * 13, cada: (j) => ({ bracos: j % 3 === 0, pula: j % 4 === 0 ? 14 : 0, olhar: S(t + j) * 0.6 }) })); }) + comBebe("hebD", 330, 1290, 1.8, t, { acordado: 1, manta: "#ffe3a3", cabelo: "#3a2413" }) + comBebe("hebF", 740, 1290, 1.8, t, { acordado: 0, manta: "#dbe8b8", cabelo: "#17100a" }, { dir: -1 }));
  }, { tr: "funde", som: [[0.3, "risada"], [1.4, "risada"]] }),
  A7("18a1", "até que começou a reinar no Egito outro rei,", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 820), u = ease((t - 0.2) / 0.7);
    return salaoFarao(c, t, { escuro: 1 }) + cam(c, g(540, 1140, 1.8, trono) + quem("farao2", 540, lerp(1230, 1200, u), 2.5, t, { ajoelha: [[0, 1], [0.7, 0]], pose: [[0, "maos"], [0.8, "cruzados"]], cara: "serio", olhar: S(t * 1.3) * 0.5 }) + E(t, [["egipcio", 190, 1260, 1.8, { inclina: 14, pose: "peito", olhar: 0.7 }], ["egipcio2", 890, 1260, 1.8, { dir: -1, inclina: 14, pose: "peito", olhar: 0.7 }]]));
  }, { tr: "sobe", musica: "tenso", som: [[0.4, "passos"]] }),
  A7("18a2", "que não sabia nada de José.", (t, d) => {
    const c = zum(t, d, 1.04, 1.1, 540, 840);
    return salaoFarao(c, t, { escuro: 1 }) + cam(c, `<rect x="560" y="430" width="420" height="560" fill="#e8c88f"/><rect x="560" y="430" width="420" height="560" fill="none" stroke="#2f7f8a" stroke-width="18"/>` + op(0.75, quem("joseG", 770, 940, 2, t * 0.001, { pose: "peito" })) + quem("farao2", 300, 1250, 2.4, t, { pose: [[0, "queixo"], [1, "ombrinhos"]], cara: "serio", olhar: 0.7 }) + quem("egipcio", 1230, 1240, 2, t, { dir: -1, pose: "ombrinhos", cara: "surpresa" }));
  }, { tr: "funde" }),

  A7("19a1", "Esse rei agiu com maldade e esperteza contra o nosso povo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 840);
    return salaoFarao(c, t, { escuro: 1 }) + multiplica("#5a4a7a", 0.3) + cam(c, E(t, [["farao2", 410, 1250, 2.4, { pose: [[0, "queixo"], [1.2, "cochicha"]], cara: "bravo", olhar: 0.6, fala: t > 1.2 ? 1 : 0 }], ["egipcio2", 740, 1250, 2.2, { dir: -1, pose: "ouvido", cara: "surpresa", olhar: 0.6 }], ["egipcio", 1220, 1240, 2, { dir: -1, pose: "tabuinha", cara: "serio" }]]) + g(-60, 1250, 1.1, gatinho7(t)));
  }, { som: [[0.4, "sombra"]] }),
  A7("19a2", "Fez sofrer os nossos pais", (t, d) => {
    const u = t / d, c = [540, 780, 1.04], x = lerp(330, 500, u);
    return olaria(c, t, "tarde") + cam(c, g(x - 310, 1240, 1.35, `<rect x="-230" y="-40" width="420" height="30" rx="8" fill="#7d5230"/>${vezes(4, (i) => g(-160 + i * 104, -66, 0.9, tijolo7))}${vezes(3, (i) => g(-60 + i * 104 - 40, -112, 0.9, tijolo7))}`) + `<path d="M${n1(x - 40)} 1215 Q${n1(x + 60)} 1160 ${n1(x + 350)} 1110" stroke="#c9a26a" stroke-width="11" fill="none"/>` + E(t, [["hebE", x + 360, 1250, 2.05, { anda: "anda", pose: "puxa7", cara: "triste", tomba: 10, olhar: 0.5 }], ["hebA", x + 70, 1262, 2.05, { anda: "anda", pose: "puxa7", cara: "triste", tomba: 10, olhar: 0.5 }], ["hebC", -180, 1240, 1.95, { pose: "carga7", cara: "triste" }], ["egipcio", 1220, 1240, 2, { dir: -1, pose: "cruzados", cara: "bravo" }]]) + g(-180, 1240 - 284 * 1.95, 1.95, tijolo7));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "batida"]] }),
  A7("19b1", "e os obrigou a abandonar os filhos recém-nascidos,", (t, d) => {
    const c = zum(t, d, 1.03, 1.13, 480, 880);
    return casaHeb(c, t, "noite") + sombraDe(cam(c, quem("egipcio", 1030, 1200, 2.7, t, { dir: -1, pose: "maos" })), 0.4, "#1f1a34") + cam(c, clarao(420, 980, 420, 0.7) + comBebe("hebD", 330, 1250, 2.3, t, { acordado: 1, manta: "#ffe3a3", cabelo: "#3a2413" }, { cara: "triste", lagrima: 1, olhar: 0.2, cima: -0.3 }) + quem("hebB", 640, 1250, 2.25, t, { dir: -1, pose: "ombro", cara: "triste", lagrima: 1, olhar: 0.6 }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  A7("19b2", "para que não vivessem.", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 960);
    return nilo(c, t, "noite") + multiplica("#4a4a86", 0.3) + cam(c, clarao(540, 1130, 260, 0.5) + g(540 + S(t) * 14, 1190 + S(t * 1.7) * 6, 1.3, cestinho(t, { vazio: 1 }), S(t * 1.5) * 4) + g(lerp(840, 780, t / d), 1240, 0.8, flor(t, 1, "#fff")));
  }, { tr: "funde", musica: "noite", som: [[0.2, "agua"], [0.6, "vento"]], pausa: 0.4 }),
];
