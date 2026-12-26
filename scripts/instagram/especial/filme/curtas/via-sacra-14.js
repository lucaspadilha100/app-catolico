// inclui: pecas-viasacra.js
const TITULO = "XIV estação: Jesus é sepultado";
const [A, B] = ["homem2", "mulher"];

const planos = [
  capa(14, "Décima quarta estação. Jesus é sepultado.", "Jesus", "é sepultado", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 1000);
    return horto(c, t, "tarde", { tumulo: [540, 1330, 1.75, 1, 0], semCruz: 1, flor: 0.7 }) + crepusculo(0.4) + cam(c, clarao(540, 1300, 640, 0.8) + doisLevam(540, 1700, 1.75, t));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "José de Arimateia envolve o corpo num lençol", (t, d) => {
    const c = zoom(t, d, 1.04, 1.18, 540, 900);
    return horto(c, t, "tarde", { flor: 0.7 }) + crepusculo(0.4) + cam(c, clarao(540, 980, 640, 0.9) + jose(270, 1150, 2, t, { ajoelha: 1, pose: "junto", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 8 }) + nicodemos(810, 1150, 2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 8 }) + g(540, 1120, 1.75, `<ellipse cy="40" rx="230" ry="22" fill="#000" opacity=".16"/><rect x="-220" y="14" width="440" height="40" rx="12" fill="#b8a39c"/>` + envolto()));
  }, { tr: "funde" }),
  Q(1, "e o deposita no seu sepulcro novo.", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.14], [d, 790, 830, 1]]);
    return dentro(c, t, { semPanos: 1, luz: 0.45 }) + multiplica("#6a5f9a", 0.55) + cam(c, clarao(920, 940, 640, 0.9) + g(920, 960, 1.5, envolto()) + g(540, 975, 1.1, lanterna(t)) + clarao(540, 960, 240, 0.7) + nicodemos(300, 1240, 1.9, t, { pose: "ora", cara: "triste", olhar: 0.6, inclina: 9 }) + jose(530, 1260, 1.95, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.6, inclina: 8 }));
  }, { tr: "funde" }),
  Q(2, "Uma grande pedra fecha a entrada.", (t, d) => {
    const u = ease(t / (d * 1.05)), px = lerp(1180, 660, u), c = [540, 780, lerp(1.04, 1.1, t / d)];
    return ret("#191430") + cam(c, `<clipPath id="porta-s"><path d="M240 1200 V640 Q250 380 540 380 Q830 380 840 640 V1200Z"/></clipPath><g clip-path="url(#porta-s)">` + horto([540, 780, 1], t, "tarde", { flor: 0.6 }) + jose(px + 330, 1235, 2, t, { dir: -1, anda: "anda", pose: "empurra", cara: "triste", tomba: 8, olhar: 0.6 }) + g(px, 850, 2.75, rochedo(1, -px * 0.3)) + `</g><path d="M240 1200 V640 Q250 380 540 380 Q830 380 840 640 V1200" fill="none" stroke="#40355c" stroke-width="44"/>` + `<path d="M260 1200 H820 L${n1(1050)} 1700 H30Z" fill="#ffd9a0" opacity="${n1(0.34 * (1 - u))}"/>`) + clarao(540, 820, 620 * (1 - 0.75 * u), 0.5);
  }, { tr: "funde", som: [[0.2, "batida"], [1.2, "batida"]] }),
  Q(2, "As mulheres ficam ali, em silêncio.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return horto(c, t, "madrugada", { tumulo: [720, 1150, 1.4, 0, 0], semCruz: 0, flor: 0.7 }) + noiteFunda(0.3) + cam(c, clarao(330, 960, 520, 0.7) + dama(1, 170, 1255, 1.95, t, { ajoelha: 1, cara: "triste", pose: "abraca", olhar: 0.8 }) + dama(0, 420, 1265, 2.05, t, { ajoelha: 1, cara: "triste", lagrima: 1, pose: "ora", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(3, "Mas a pedra não terá a última palavra!", (t, d) => {
    const u = ease((t - 0.4) / 1.4), c = [540, lerp(800, 860, u), lerp(1, 1.12, u)];
    return horto(c, t, "madrugada", { tumulo: [540, 1160, 1.6, 0, 0.2 + 0.8 * u], semCruz: 1, flor: 0.7 }) + noiteFunda(0.3 * (1 - u)) + cam(c, clarao(540, 960, 800 * u, 0.8 * u) + raios(540, 960, 1100 * u, t, 30, 0.35 * u));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  Q(3, "Ao terceiro dia, o anjo dirá:", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 800);
    return horto(c, t, "ouro", { tumulo: [700, 1150, 1.5, 1, 0.6], semCruz: 1, flor: 0.9 }) + cam(c, clarao(400, 840, 760, 1) + P("anjo", 380, 1235, 2.2, t, { pose: "leva", fala: 1, cara: "feliz", olhar: 0.3, cima: 0, k: 2 }));
  }, { tr: "luz" }),
  Q(3, "“Ele não está aqui,", (t, d) => {
    const c = zoom(t, d, 1.15, 1.45, 540, 960);
    return horto(c, t, "ouro", { tumulo: [540, 1150, 1.7, 1, 0.55], semCruz: 1, flor: 0.9 }) + cam(c, clarao(540, 960, 500, 0.6));
  }, { tr: "funde" }),
  Q(3, "porque ressuscitou, como tinha dito.”", (t, d) => {
    const u = ease(t / 0.9), c = [540, 780, lerp(1.14, 1, ease(t / d))];
    return horto(c, t, "ouro", { tumulo: [540, 1150, 1.7, 1, 0.55], semCruz: 1, flor: 0.9 }) + cam(c, clarao(540, 960, 900 * u, 0.7) + raios(540, 960, 1500 * u, t, 34, 0.5)) + bando(120 + t * 200, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.1, "coro"], [0.8, "passaros"]] }),
  Q(4, "Por isso temos esperança.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 820);
    return colinas(c, t, "ouro") + cam(c, clarao(760, 840, 760, 0.95) + sepultura(790, 1240, 1.7) + g(790, 1180, 1.1, flor(t, 1, "#ff8fa6")) + P("mulher", 230, 1240, 2.15, t, { pose: "noPeito", cara: "sereno", olhar: 0.6, cima: 0.3, k: 5 }) + P("menina", 480, 1250, 2.4, t, { pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.3, k: 7 }));
  }, { tr: "funde" }),
  Q(5, "Senhor Jesus, sepultado e ressuscitado,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 800);
    return horto(c, t, "ouro", { tumulo: [540, 1130, 1.9, 1, 0.7], semCruz: 1, flor: 0.9 }) + cam(c, clarao(540, 820, 900, 1) + raios(540, 800, 1200, t, 30, 0.4) + ressuscitado(540, 1235, 2.35, t, { cara: "sereno", olhar: 0, cima: 0 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "fazei-nos morrer para o pecado", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 760);
    return nave(c, t) + cam(c, aoPadre("homem2", 540, 1240, 0.98, t, { pose: "absolve", fala: 1 }, { cara: "reza" }));
  }, { tr: "funde" }),
  Q(5, "e ressuscitar convosco para a vida nova.", (t, d) => {
    const x = 330 + t * 56, c = [lerp(490, 590, t / d), 800, 1.05];
    return adro(c, t, "dia", 900, 0.75) + cam(c, clarao(x + 100, 860, 620, 0.9) + P("mulher", x - 60, 1240, 2.15, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.5, cima: 0.2, k: 4 }) + P("homem2", x + 230, 1240, 2.2, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: -0.3, cima: 0.2, k: 7 }));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  ...resposta(A, B),
];
