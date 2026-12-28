// inclui: 21-pecas.js
const vasoOuro = (s = 1) => g(0, 0, s, `<path d="M-30 -150 H30 L24 -124 Q78 -90 54 -30 Q40 0 0 2 Q-40 0 -54 -30 Q-78 -90 -24 -124Z" fill="${OURO}"/><path d="M8 -124 Q60 -88 40 -30 Q28 0 0 2 Q40 0 54 -30 Q78 -90 24 -124Z" fill="#a8741f" opacity=".5"/><path d="M-60 -70 Q0 -52 60 -70" stroke="#fff3c4" stroke-width="7" fill="none"/>`);
const cachoOuro = (t, k) => g(0, 0, 1, vezes(6, (i) => `<circle cx="${[-18, 18, 0, -10, 10, 0][i]}" cy="${[0, 0, 4, 28, 28, 52][i]}" r="17" fill="${i % 2 ? "#e0a63a" : OURO}"/>`) + folhaFigo("#c9953a", 0.5, 160), S(t * 1.6 + k) * 5);
const doente = (t) => `<rect x="-300" y="-70" width="600" height="70" rx="22" fill="#a56d3f"/><rect x="-290" y="-110" width="580" height="60" rx="26" fill="#efe3c8"/>${g(-190, -108, 1, `<ellipse rx="86" ry="30" fill="#fff"/><circle cy="-34" r="58" fill="${PELE[2] ?? PELE[1]}"/><path d="M-58 -40 Q-50 -100 4 -96 Q56 -92 58 -40 Q20 -66 -58 -40Z" fill="#2a1a0c"/><path d="M-30 -30 q9 9 18 0 M12 -30 q9 9 18 0" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-12 -8 q12 10 24 0" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/>`)}<path d="M-120 -120 Q60 ${n1(-190 + S(t * 1.6) * 6)} 280 -118 V-50 H-120Z" fill="#7a9ac0"/><path d="M-120 -120 q-14 34 0 70" stroke="#fff" stroke-opacity=".5" stroke-width="12" fill="none"/>`;
const PREGOEIRO = { tunica: "#b06ac9", manto: "#f0c04a", faixa: "#e5744f", pele: 0, cabelo: "#2a1a0c", barba: 1 };

const planos = [
  L21(1, 5, "Alguns comentavam a respeito do templo,", (t, d) => {
    const c = chaves(t, [[0, 560, 700, 1.14], [d, 540, 780, 1.02]]);
    return atrio(c, t, "dia") + cam(c, gente21(t, [["homem", 150, 1215, 2.1, { pose: "apontaAlto", cara: "riso", olhar: 0.6, cima: 0.5 }], ["mulher2", 390, 1200, 2, { pose: "maos", cara: "feliz", olhar: 0.3, cima: 0.6 }], ["homem2", 700, 1205, 2.05, { dir: -1, pose: "abre", fala: 1, cara: "riso", olhar: 0.4, cima: 0.4 }], ["idoso", 930, 1215, 2.05, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.5, cima: 0.5 }], ["menina", 545, 1280, 2, { pose: "apontaAlto", cara: "surpresa", cima: 0.8 }]]) + g(-90, 1260, 1.2, pomba(t)) + g(1160, 1270, 1.1, pomba(t + 1)));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "passaros"]] }),
  L21(1, 5, "que estava ornado de belas pedras", TEM("“Olha, Mestre, que pedras")),
  L21(1, 5, "e de ricos donativos.", (t, d) => {
    const c = chaves(t, [[0, 420, 760, 1.12], [d, 640, 780, 1.06]]);
    return galeria(c, t, "ouro") + cam(c, `<path d="M-500 470 Q-120 560 200 470 T900 470 T1600 470" stroke="#c9953a" stroke-width="20" fill="none"/>${vezes(9, (i) => g(-400 + i * 220, 500 + (i % 2) * 24, 1.15, cachoOuro(t, i)))}` + [[60, 1.5], [300, 1.9], [560, 1.6], [820, 1.9], [1060, 1.5]].map(([x, s], i) => g(x, 1150, s, `<path d="M-60 0 H60 L50 56 H-50Z" fill="#b9a27a"/>${i % 2 ? vasoOuro(1) : g(0, -50, 1, `<circle r="52" fill="none" stroke="${OURO}" stroke-width="18"/>${vezes(9, (j) => `<ellipse cx="${n1(C(j * 0.7) * 52)}" cy="${n1(S(j * 0.7) * 52)}" rx="13" ry="7" fill="#e6b23c" transform="rotate(${n1(j * 40 + 60)} ${n1(C(j * 0.7) * 52)} ${n1(S(j * 0.7) * 52)})"/>`)}`)}`)).join("") + estrelinha(300, 880, 1.6 + S(t * 4) * 0.5, t * 40) + estrelinha(840, 900, 1.4 + S(t * 4 + 2) * 0.5, -t * 40)) + cam(c, P("menino2", 200, 1330, 2, t, { pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.7 }) + P("idosa", 935, 1320, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.5, cima: 0.6 }));
  }),
  L21(2, 5, "Jesus lhes respondeu:", TEM("Jesus lhe respondeu:"), { tr: "desliza" }),
  L21(2, 6, "“Quanto a estas coisas que vedes,", TEM("“Vês todos esses grandes edifícios?")),
  L21(2, 6, "virão dias em que não ficará pedra sobre pedra", TEM("Não ficará pedra sobre pedra"), { tr: "funde" }),
  L21(2, 6, "que não seja derrubada.”", TEM("que não seja derrubada.”")),
  L21(3, 7, "Então lhe perguntaram:", (t, d) => ensina21(chaves(t, [[0, 700, 790, 1.1], [d, 500, 790, 1.06]]), t, "ouro", { fala: 0, olhar: [[0, 0.5], [1.1, -0.5]] }, { cara: "surpresa" }), { tr: "funde" }),
  L21(3, 7, "“Mestre, quando será isso?", (t, d) => {
    const c = [540, 780, lerp(1.06, 1.14, t / d)];
    return atrio(c, t, "ouro") + cam(c, clarao(790, 850, 480, 0.7) + P("mulher", -40, 1190, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + ap("andre", 320, 1225, 2.3, t, { pose: "oferece", fala: 1, cara: "surpresa", olhar: 0.7 }) + P("jesus", 790, 1220, 2.4, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 })) + pergunta(420, 470, 200, t, 0.4);
  }),
  L21(3, 7, "E que sinal haverá", (t, d) => {
    const c = chaves(t, [[0, 480, 800, 1.1], [d, 600, 760, 1.06]]);
    return atrio(c, t, "ouro") + cam(c, ap("joao", 330, 1230, 2.25, t, { pose: "apontaAlto", fala: 1, cara: "surpresa", olhar: 0.4, cima: 0.8 }) + ap("tiago", 730, 1230, 2.25, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.2, cima: 0.8 }) + P("menina2", 1010, 1270, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.3, cima: 0.8 })) + bando(700 - t * 60, 430, t, 5, "#fff");
  }),
  L21(3, 7, "quando essas coisas começarem a se cumprir?”", (t, d) => ensina21([540, 790, lerp(1.02, 1.1, t / d)], t, "ouro", { fala: 0, pose: "peito", olhar: [[0, -0.5], [1.4, 0]] }, { cara: "surpresa", pose: "maos" })),
  L21(4, 8, "Jesus respondeu:", (t, d) => ensina21([540, 790, lerp(1.12, 1.18, t / d)], t, "ouro", { pose: "oferece" }, { cara: "surpresa" }), { tr: "funde", musica: "sereno" }),
  L21(4, 8, "“Cuidado para não serdes enganados.", (t, d) => perto21(t, d, "ouro", { pose: [[0, "maos"], [0.4, "oferece"]], cara: "serio" })),
  L21(5, 8, "Porque muitos virão em meu nome,", DOR("Muitos virão em meu nome,"), { tr: "desliza", som: [] }),
  L21(5, 8, "dizendo: ‘Sou eu’", DOR("dizendo: ‘Sou eu’,"), { som: [] }),
  L21(5, 8, "e ‘O tempo está próximo’.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.1, t / d)];
    return vila(c, t, "tarde") + cam(c, g(560, 1230, 1.15, relogioSol(0.2 + 0.7 * (t / d))) + P("homem", 270, 1220, 2.25, t, { pose: "aponta", fala: 1, cara: "surpresa", olhar: 0.7, k: 3, roupa: PREGOEIRO }) + P("menino", 880, 1275, 2.15, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.7, cima: 0.3 }) + P("idosa", 1090, 1210, 2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }));
  }),
  L21(6, 8, "Guardai-vos de segui-los.", DOR("“Cuidado para que ninguém vos engane."), { tr: "funde", som: [[0.4, "passaros"]] }),
  L21(7, 9, "Quando ouvirdes falar de guerras e de revoltas,", DOR("Quando ouvirdes falar de guerras"), { tr: "funde", som: [[0.3, "vento"]] }),
  L21(7, 9, "não vos assusteis.", DOR("não tenhais medo;"), { tr: "luz", som: [[0.3, "coro"]] }),
  L21(8, 9, "É preciso que essas coisas aconteçam primeiro,", DOR("é preciso que essas coisas aconteçam,"), { tr: "funde", som: [[0.3, "vento"]] }),
  L21(8, 9, "mas não será logo o fim.”", DOR("mas ainda não será o fim."), { som: [[0.3, "coro"]] }),
  L21(9, 10, "Então lhes dizia:", (t, d) => perto21(t, d, "tarde", { cara: "serio", pose: "maos" }), { tr: "funde" }),
  L21(9, 10, "“Uma nação se levantará contra outra nação,", DOR("Pois nação se levantará contra nação"), { tr: "funde", som: [[0.3, "vento"]] }),
  L21(9, 10, "e um reino contra outro reino.", DOR("e reino contra reino."), { som: [] }),
  L21(10, 11, "Haverá grandes terremotos em vários lugares,", DOR("Haverá terremotos em vários lugares,"), { tr: "funde", som: [[0.2, "sombra"]] }),
  L21(10, 11, "epidemias e fomes;", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.12, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(620, 930, 560, 0.85) + g(420, 1240, 1.15, doente(t)) + P("mulher", 800, 1225, 2.25, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.4, mao: g(0, -8, 0.8, `<path d="M-40 -26 H40 Q36 26 0 28 Q-36 26 -40 -26Z" fill="#b5683f"/><ellipse cy="-26" rx="40" ry="9" fill="#9fdcf7"/>`) }) + P("menino", 1020, 1270, 2, t, { dir: -1, pose: "ora", cara: "reza" }) + g(120, 1040, 1.3, lamparina(t)));
  }, { som: [] }),
  L21(10, 11, "aparecerão coisas espantosas", (t, d) => {
    const c = chaves(t, [[0, 540, 720, 1.1], [d, 540, 790, 1.02]]);
    return nuvemEscura(c, t) + cam(c, clarao(540, 470, 520, 0.55), 0.3) + cam(c, encosta("#4c4a66") + clarao(540, 960, 480, 0.8) + gente21(t, [["homem", 300, 1220, 2.05, { pose: "abraco", cara: "surpresa", olhar: 0.4, cima: 0.8 }], ["mulher", 720, 1220, 2.05, { dir: -1, pose: "abraco", cara: "surpresa", olhar: 0.4, cima: 0.8 }], ["menina", 510, 1280, 2, { pose: "vela13", cara: "surpresa", cima: 0.8, mao: g(-10, 0, 1, lamparina(t)) }]]));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L21(10, 11, "e grandes sinais no céu.", (t, d) => {
    const u = t / d, c = [540, lerp(720, 780, u), 1.05], x = lerp(820, 640, u), y = lerp(400, 470, u);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 1000), 0.12) + `<path d="M${n1(x)} ${n1(y - 26)} Q${n1(x + 330)} ${n1(y - 190)} ${n1(x + 900)} ${n1(y - 330)} Q${n1(x + 420)} ${n1(y - 60)} ${n1(x)} ${n1(y + 26)}Z" fill="#fff3c4" opacity=".55"/>` + clarao(x, y, 260, 1) + estrelinha(x, y, 4 + S(t * 3) * 0.4, t * 12) + cam(c, encosta("#26315e") + clarao(540, 1040, 420, 0.6) + gente21(t, [["idoso", 270, 1220, 2.05, { pose: "apontaAlto", cara: "surpresa", olhar: 0.4, cima: 0.9 }], ["mulher2", 800, 1220, 2.05, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.3, cima: 0.9 }], ["menino2", 530, 1280, 2, { pose: "maos", cara: "surpresa", olhar: 0.3, cima: 0.9 }]]));
  }),
  L21(11, 12, "Mas, antes de tudo isso,", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return atrio(c, t, "tarde") + cam(c, clarao(540, 850, 620, 0.9) + ap("pedro", 235, 1225, 2.15, t, { pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + ap("joao", 850, 1225, 2.15, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + P("jesus", 540, 1225, 2.45, t, { pose: "maos", fala: 1, cara: "feliz", olhar: [[0, -0.6], [1, 0.6]] }));
  }, { tr: "funde" }),
  L21(11, 12, "eles vos prenderão e vos perseguirão,", DOR("e, por minha causa, sereis levados"), { musica: "tenso", som: [[0.3, "passos"]] }),
  L21(11, 12, "entregando-vos às sinagogas", DOR("Pois vos entregarão aos tribunais,"), { som: [] }),
  L21(11, 12, "e às prisões,", DOR("sereis açoitados nas sinagogas"), { som: [[0.3, "porta"]] }),
  L21(11, 12, "levando-vos diante de reis e governadores", DOR("diante de governadores e reis,"), { som: [] }),
  L21(11, 12, "por causa do meu nome.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)], u = ease(t / (d * 0.6));
    return cam(c, ret("#2d2748"), 0.05) + clarao(540, 560, 900, 0.6 * u) + raios(540, 520, 1100, t, 26, 0.3 * u) + cam(c, `<path d="M-1200 1120 H2300 V2400 H-1200Z" fill="#3b3560"/>`) + op(0.35 + 0.65 * u, cam(c, P("jesus", 540, 1080, 1.9, t, { pose: "abre", cara: "feliz", olhar: 0, cima: -0.5 }))) + cam(c, clarao(540, 1000, 520, 0.7) + ap("tiago", 215, 1255, 2.05, t, { pose: "peito", cara: "reza", cima: 0.5 }) + ap("andre", 865, 1255, 2.05, t, { dir: -1, pose: "ora", cara: "reza", cima: 0.5 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L21(12, 13, "Isso vos dará ocasião de dar testemunho.", DOR("para dardes testemunho de mim diante deles."), { tr: "funde", som: [] }),
  L21(13, 14, "Gravai, pois, nos vossos corações", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)], b = (x, i) => coracao(x, 930, 0.62 * pop(t, 0.5 + i * 0.35, 0.4), t);
    return campo(c, t, "ouro") + cam(c, clarao(540, 850, 620, 0.9) + ap("pedro", 200, 1235, 2.2, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2 }) + ap("joao", 880, 1235, 2.2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2 }) + P("jesus", 540, 1225, 2.45, t, { pose: "peito", fala: 1, cara: "feliz", olhar: [[0, -0.5], [1.2, 0.5]] }) + clarao(200, 930, 170, cl(t - 0.4)) + clarao(880, 930, 170, cl(t - 0.8)) + b(200, 0) + b(880, 1));
  }, { tr: "funde", musica: "sereno" }),
  L21(13, 14, "que não deveis preparar antes a vossa defesa.", DOR("não vos preocupeis de antemão"), { som: [] }),
  L21(14, 15, "Porque eu vos darei palavras", (t, d) => {
    const u = ease((t - 0.3) / 1.2), c = [540, 790, lerp(1.04, 1.1, t / d)];
    return campo(c, t, "ouro", { atras: raios(300, 700, 1300, t, 28, 0.35) }) + cam(c, clarao(300, 820, 560, 0.95) + P("jesus", 300, 1225, 2.5, t, { pose: "estende", fala: 1, cara: "riso", olhar: 0.7 }) + ap("andre", 800, 1235, 2.25, t, { dir: -1, pose: "recebe21", cara: "feliz", olhar: 0.7, cima: 0.2 }) + vezes(9, (i) => { const q = cl(u * 1.6 - i * 0.07); return q <= 0 || q >= 1 ? "" : estrelinha(lerp(440, 760, q), 900 - S(q * PI) * 150 + S(i * 2) * 26, 1.1, t * 60 + i * 30); }) + clarao(780, 940, 240 * u, 0.9));
  }, { tr: "luz" }),
  L21(14, 15, "e uma sabedoria", (t, d) => {
    const u = sai(t / 0.9), c = [540, 760, lerp(1.02, 1.1, t / d)];
    return cam(c, ceu("ouro"), 0.08) + raios(540, 720, 1500, t, 32, 0.55) + clarao(540, 720, 900, 1) + cam(c, g(540, 740 + S(t * 2) * 10, 1.35, pergaminho(1, 0.2 + 0.8 * u))) + faiscas(540, 740, t, 0.5, 16, 420) + nuvem(80 + S(t) * 10, 1120, 1.8, 1, "#fff6dc") + nuvem(620 - S(t) * 10, 1150, 2, 1, "#ffeab8") + nuvem(-380, 1160, 1.8, 1, "#ffeab8") + nuvem(1150, 1130, 1.8, 1, "#fff6dc");
  }),
  L21(14, 15, "a que nenhum dos vossos inimigos", DOR("Dizei o que vos for inspirado naquela hora,"), { tr: "funde", som: [] }),
  L21(14, 15, "poderá resistir nem contradizer.", DOR("pois não sereis vós que falareis,"), { som: [[0.2, "coro"]] }),
  L21(15, 16, "Sereis entregues pelos vossos pais, irmãos,", DOR("e o pai, o filho."), { tr: "funde", som: [] }),
  L21(15, 16, "parentes e amigos,", DOR("O irmão entregará o irmão à morte,"), { som: [] }),
  L21(15, 16, "e farão morrer alguns de vós.", DOR("e os farão morrer."), { som: [] }),
  L21(16, 17, "Sereis odiados por todos por causa do meu nome.", DOR("E sereis odiados por todos por causa do meu nome."), { tr: "funde", som: [] }),
  L21(17, 18, "Mas não se perderá um só cabelo", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)], m = S(t * 3) * 12;
    return casaDentro(c, t, {}) + cam(c, clarao(500, 900, 620, 0.9) + P("mulher", 360, 1225, 2.4, t, { pose: "afaga", cara: "feliz", olhar: 0.7, cima: -0.5 }) + P("menina", 640, 1285, 2.5, t, { dir: 1, pose: "maos", cara: "riso", olhar: 0.2, cima: 0.1 }) + g(568, 905 + m, 1, `<rect x="-46" y="-13" width="92" height="22" rx="8" fill="#b5822a"/>${vezes(8, (i) => `<rect x="${-42 + i * 12}" y="4" width="5" height="32" rx="2" fill="#b5822a"/>`)}`, 74) + g(960, 1260, 1.3, gato(t, 1)));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L21(17, 18, "da vossa cabeça.", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.18, t / d)];
    return campo(c, t, "ouro", { atras: raios(540, 660, 1300, t, 28, 0.4) }) + cam(c, clarao(520, 850, 640, 1) + P("jesus", 390, 1225, 2.55, t, { pose: "impoe", cara: "riso", olhar: 0.7, cima: -0.4 }) + ap("joao", 720, 1290, 2.2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.7 }));
  }),
  L21(18, 19, "Pela vossa perseverança", DOR("Mas quem perseverar até o fim,"), { tr: "funde", som: [[0.2, "vento"]] }),
  L21(18, 19, "salvareis as vossas almas.", DOR("esse será salvo."), { tr: "luz", som: [[0.2, "coro"]] }),
];
