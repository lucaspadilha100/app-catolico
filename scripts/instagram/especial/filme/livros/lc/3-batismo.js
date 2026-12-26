// inclui: ../../roteiros/mc-1-7-11.js
const B3 = (f, v, t, d, o = {}) => ({ f, ref: `Lc 3,${v}`, t, d, ...o });
const JA = (f, v, t, usa, o = {}) => ({ f, ref: `Lc 3,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const planos = [
  JA(1, 21, "Quando todo o povo estava sendo batizado,", ["1-inicio", "e eram batizados por ele no rio Jordão,"], { tr: "luz", som: [[0.4, "agua"], [1.1, "agua"]] }),
  JA(1, 21, "Jesus também foi batizado;", ["mc-1-7-11", "e foi batizado por João no Jordão."], { tr: "funde", som: [[0.5, "agua"]] }),
  B3(1, 21, "e, enquanto ele orava,", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.02, 1.16, u)];
    return jordao(c, t, "ouro") + clarao(540, 460, 900, 0.5 + 0.4 * u) + raios(540, 260, 1300, t, 24, 0.35 * u) + cam(c, clarao(540, 820, 560, 0.7) + P("jesus", 540, 1290, 2.7, t, { pose: "ora", cara: "reza", cima: 0.5, balanca: 0.6 }) + `<path d="M-1200 1110 ${vezes(30, (i) => `Q${-1140 + i * 120} ${n1(1098 + S(t * 2 + i) * 8)} ${-1080 + i * 120} 1110`)} V2400 H-1200Z" fill="#3a97c8" opacity=".93"/>${vezes(3, (i) => { const v = (t * 0.5 + i / 3) % 1; return `<ellipse cx="540" cy="1130" rx="${n1(150 + 330 * v)}" ry="${n1(18 + 40 * v)}" fill="none" stroke="#dff3fd" stroke-width="7" opacity="${(0.7 * (1 - v)).toFixed(2)}"/>`; })}`);
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  JA(1, 21, "o céu se abriu,", ["mc-1-7-11", "Jesus viu os céus abertos"], { tr: "luz", som: [[0.1, "coro"]] }),
  JA(2, 22, "e o Espírito Santo desceu sobre ele", ["mc-1-7-11", "e o Espírito Santo descendo sobre ele"], { som: [[0.2, "vento"]] }),
  JA(2, 22, "em forma corporal, como uma pomba.", ["mc-1-7-11", "em forma de pomba."]),
  JA(3, 22, "E do céu veio uma voz:", ["mc-1-7-11", "E dos céus veio uma voz:"], { tr: "luz", som: [[0.3, "trovao"]] }),
  JA(4, 22, "“Tu és o meu Filho muito amado;", ["mc-1-7-11", "“Tu és o meu Filho muito amado;"], { som: [[0.2, "coro"]] }),
  JA(4, 22, "em ti tenho todo o meu agrado.”", ["mc-1-7-11", "em ti tenho todo o meu agrado.”"], { pausa: 0.9 }),
];
