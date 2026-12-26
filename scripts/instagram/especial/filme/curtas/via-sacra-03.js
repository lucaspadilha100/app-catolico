// inclui: pecas-viasacra.js
const TITULO = "III estação: Jesus cai pela primeira vez";
const [A, B] = ["mulher2", "menino2"];

const planos = [
  capa(3, "Terceira estação. Jesus cai pela primeira vez.", "Jesus cai", "pela primeira vez", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 560, 960);
    return viela([540, 700, 1.15], t, "tarde") + cam(c, clarao(560, 1240, 760, 0.9) + caido(1, 500, 1640, 2.7, t));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "A tradição da Igreja conta que,", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 600, 800);
    return nave(c, t, 0.42) + cam(c, clarao(690, 700, 460, 0.7) + g(700, 690, 1.5, `<path d="M0 -196 v-62 M-24 -234 H24" stroke="${OURO}" stroke-width="13" stroke-linecap="round"/><rect x="-156" y="-190" width="312" height="376" rx="12" fill="#8a5a34"/><clipPath id="q3"><rect x="-130" y="-160" width="260" height="316"/></clipPath><g clip-path="url(#q3)"><rect x="-130" y="-160" width="260" height="320" fill="#f7d9a0"/><path d="M-130 96 Q0 70 130 96 V160 H-130Z" fill="#b98f66"/>${caido(1, -10, 128, 0.62, 0)}</g><rect x="-58" y="160" width="116" height="60" rx="10" fill="#fff6e0" stroke="#8a5a34" stroke-width="7"/>` + txt(0, 190, 40, "III", "#5a3a22")) + P("mulher2", 210, 1260, 2, t, { pose: "peito", olhar: 0.6, cima: 0.6, k: 2 }) + P("menino2", 400, 1265, 2.2, t, { pose: "ora", olhar: 0.5, cima: 0.8, k: 4 }));
  }, { tr: "funde" }),
  Q(1, "no caminho, Jesus caiu.", (t, d) => {
    const u = ease((t - 0.25) / 0.6), c = zoom(t, d, 1, 1.1, 540, 820);
    return viela(c, t, "tarde") + cam(c, vulto(P("mulher", 70, 1140, 1.55, t, { pose: "noPeito", k: 3 }) + P("homem", 1020, 1140, 1.55, t, { dir: -1, pose: "maos", k: 6 }), "#8f5f5c") + clarao(500, 900, 600, 0.85) + (u < 0.5 ? comCruz2(430, 1225, 2.05, t, { cara: "triste", tomba: 3 + 20 * u }) : caido(1, 480, 1225, 2.05, t)));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "batida"]] }),
  Q(2, "Os açoites e a noite sem dormir", (t, d) => {
    const c = zoom(t, d, 1.12, 1, 540, 800);
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#6a5a88", 0.5) + cam(c, clarao(540, 820, 620, 0.8) + feixe(300, -200, 560, 1200, 90, 380, 0.4) + g(470, 1190, 1.1, coluna1(t)) + g(720, 1216, 1, bloco15() + g(0, -98, 0.95, dobradas()))) + poeira(t, 26);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(2, "tiraram as suas forças.", (t, d) => viela([560, 760, 1.5], t, "tarde") + clarao(560, 860, 760, 0.85) + caido(1, 470, 1300, lerp(2.7, 2.95, ease(t / d)), t, { cara: "reza", olhar: 0.2, cima: -0.4 }), { tr: "funde" }),
  Q(3, "O profeta Isaías já tinha dito:", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 500, 800);
    return noiteAntiga(c, t, { estrela: [780, 430] }) + cam(c, clarao(480, 880, 520, 0.6) + autor("isaias", 400, 1240, 2.4, t, { pose: "leva", fala: 1, cara: "triste", olhar: 0.5, cima: 0.1 }) + g(800, 1010, 0.85, rolo(t, 1, ease(t / 0.8), 5)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(3, "“tomou sobre si as nossas fraquezas", (t, d) => {
    const c = zoom(t, d, 1, 1.08), jx = 790, vai = (i) => ease((t - 0.15 - i * 0.25) / 1), gente = [["homem2", 110], ["idosa", 310], ["mulher", 500]];
    return LADEIRA(c, t, "ouro", { luz: [800, 560, 900] }) + cam(c, gente.map(([n, x], i) => P(n, x, 1225, 1.75, t, { k: i * 2, cara: "triste", pose: i % 2 ? "ora" : "noPeito", olhar: 0.6, cima: lerp(-0.4, 0.4, vai(i)) })).join("") + clarao(jx, 860, 560, 0.9) + comCruz2(jx, 1225, 1.95, t, { anda: 0, cara: "triste", olhar: -0.5 }) + gente.map(([, x], i) => g(lerp(x, jx - 170 + i * 60, vai(i)), lerp(1000, 900 - i * 30, vai(i)) - 430 * S(vai(i) * PI), 0.9 - 0.3 * vai(i), fardo(1, 1.15 - 1.1 * ease((vai(i) - 0.6) / 0.4)))).join(""));
  }, { tr: "luz" }),
  Q(3, "e carregou as nossas dores”.", (t, d) => LADEIRA([620, 740, 1.5], t, "ouro", { luz: [620, 420, 900] }) + clarao(560, 760, 860, 0.95) + comMadeiro(560, 1500, 2.95) + jesus2(560, 1500, lerp(2.95, 3.2, ease(t / d)), t, { pose: "segura", cara: "triste", olhar: 0, cima: -0.1 }), { tr: "funde", som: [[0.1, "coro"]] }),
  Q(4, "Caiu no pecado? Levante-se logo,", (t, d) => {
    const u = ease((t - 1) / 0.9), c = zoom(t, d, 1, 1.1, 540, 840);
    return adro(c, t, "ouro", 800, 0.8) + cam(c, clarao(360, 980, 460, 0.6) + (u < 0.4 ? ajoelhado("homem2", 330, 1250, 2.35, t, { pose: "maos", cara: "triste", cima: -0.6, olhar: 0.1, k: 6 }) : P("homem2", 330, 1250, 2.35, t, { ajoelha: 1 - ease((u - 0.4) / 0.6), pose: "peito", cara: "sereno", olhar: 0.6, cima: 0.3, k: 6 })));
  }, { tr: "funde", som: [[0.9, "passos"]] }),
  Q(4, "e procure a Confissão.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 760);
    return nave(c, t) + cam(c, aoPadre("homem2", 540, 1240, 0.98, t, { pose: "absolve", fala: 1 }, { cara: "reza" }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(5, "Senhor Jesus, caído", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 860);
    return viela(c, t, "ouro") + cam(c, clarao(540, 940, 760, 1) + raios(560, 900, 900, t, 24, 0.3) + caido(1, 480, 1230, 2.3, t));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "sob o peso dos nossos pecados,", (t, d) => viela([560, 760, 1.5], t, "ouro") + clarao(560, 860, 820, 1) + raios(560, 840, 1000, t + 3, 24, 0.3) + caido(1, 470, 1300, lerp(2.7, 2.95, ease(t / d)), t, { olhar: 0, cima: 0 }), { tr: "funde" }),
  Q(5, "levantai-nos sempre que cairmos.", (t, d) => {
    const u = ease((t - 0.4) / 1), c = zoom(t, d, 1.02, 1.1);
    return colinas(c, t, "ouro") + cam(c, clarao(340, 840, 640, 0.95) + J(310, 1235, 2.35, t, { pose: "leva", cara: "sereno", olhar: 0.7, cima: lerp(-0.4, 0, u) }) + (u < 0.15 ? ajoelhado("homem2", 770, 1245, 2.2, t, { dir: -1, pose: "leva", cara: "triste", olhar: 0.7, cima: 0.6, k: 6 }) : P("homem2", 770, 1245, 2.2, t, { dir: -1, ajoelha: 1 - ease((u - 0.15) / 0.85), pose: "leva", cara: "feliz", olhar: 0.7, cima: 0.3, k: 6 })));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  ...resposta(A, B),
];
