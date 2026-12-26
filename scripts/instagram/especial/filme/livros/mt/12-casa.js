// inclui: 12-pecas.js
const planos = [
  M12(43, "Quando o espírito impuro sai de um homem,", ["11-belzebu", "Quando o espírito impuro sai de um homem,"], { tr: "funde", musica: "tenso", som: [[0.3, "vento"]] }),
  M12(43, "anda por lugares secos procurando repouso,", ["11-belzebu", "anda por lugares áridos à procura de repouso."], { tr: "funde", som: [[0.3, "sombra"]] }),
  C12(43, "e não o encontra.", deserto7("tarde"), [640, 800, 1.04], [460, 800, 1.04], (t) => { const u = ease((t - 0.4) / 1.4); return g(lerp(760, 420, u), 640 - 60 * S(PI * u) + S(t * 2) * 10, 1, treva12(0, 0, 0.7, t, 0.8) + nuvem(-110, 30, 1.5, 1, "#5a5570") + `<path d="M-14 12 q14 -18 30 -2 q16 16 32 -4" stroke="#8d88a6" stroke-width="7" fill="none" stroke-linecap="round"/>`); }, { tr: "funde", som: [[0.3, "vento"]] }),
  M12(44, "Então diz: ‘Voltarei", ["11-belzebu", "Não o encontrando, diz:"], { som: [[0.2, "sombra"]] }),
  M12(44, "para a minha casa, de onde saí.’", ["11-belzebu", "‘Voltarei para a minha casa, de onde saí.’"], { tr: "funde" }),
  C12(44, "E, quando chega, a encontra desocupada,", (c, t) => casaDentro(c, t, { noite: 1 }), [540, 800, 1], [540, 850, 1.16], (t) => `<path d="M360 1130 V720 Q360 560 540 560 Q720 560 720 720 V1130Z" fill="#5668a8"/><path d="M360 1130 V1010 Q540 960 720 1010 V1130Z" fill="#46558f"/>${vezes(7, (i) => `<circle cx="${400 + (i * 47) % 280}" cy="${680 + (i * 83) % 220}" r="${3 + (i % 3)}" fill="#fff" opacity="${(0.5 + 0.4 * S(t * 3 + i)).toFixed(2)}"/>`)}<g clip-path="url(#dc12)">${treva12(540, lerp(1040, 900, ease(t / 1.6)), 0.8, t, 0.9)}</g><clipPath id="dc12"><path d="M360 1130 V720 Q360 560 540 560 Q720 560 720 720 V1130Z"/></clipPath><path d="M360 1130 V720 Q360 560 540 560 Q720 560 720 720 V1130" fill="none" stroke="#6b4426" stroke-width="28"/><path d="M360 1130 H720 L860 1330 H220Z" fill="#7f8ac0" opacity=".2"/>` + g(190, 1220, 0.9, `<path d="M-80 0 V-110 H80 V0 M-94 -110 H94" stroke="#8a5a3c" stroke-width="22" fill="none"/>`) + g(890, 1200, 1.1, `<path d="M-50 0 Q-80 -60 -34 -110 H34 Q80 -60 50 0Z" fill="#a86a4a"/><ellipse cy="-110" rx="34" ry="10" fill="#4a2f24"/>`), { tr: "funde", som: [[0.3, "porta"]] }),
  M12(44, "varrida e enfeitada.", ["11-belzebu", "E, quando chega, a encontra varrida e arrumada."], { tr: "desliza", som: [[0.3, "passos"]] }),
  M12(45, "Então vai e toma consigo outros sete espíritos", ["11-belzebu", "Então vai e toma consigo outros sete espíritos"], { tr: "funde", som: [[0.3, "sombra"]] }),
  M12(45, "piores do que ele,", ["11-belzebu", "piores do que ele;"], { som: [[0.3, "vento"]] }),
  M12(45, "e entram e habitam ali.", ["11-belzebu", "entram e passam a morar ali."], { tr: "funde", som: [[0.3, "porta"]] }),
  M12(45, "E o último estado daquele homem", ["11-belzebu", "E o último estado daquele homem"], { tr: "funde" }),
  M12(45, "fica pior que o primeiro.", ["11-belzebu", "se torna pior do que o primeiro.”"], { som: [[0.3, "sombra"]] }),
  // Jesus continua à vista, com a luz acesa: quem o deixa morar na casa não a deixa vazia
  C12(45, "Assim acontecerá também a esta geração perversa.”", campo11m("noite", "#4a6350"), [540, 800, 1.03], [540, 780, 1.12], (t) => vilinha11m(790, 1090, 0.85, 1, 5) + clarao(330, 800, 520, 0.9) + P("jesus", 330, 1220, 2.4, t, { dir: 1, pose: "maos", cara: "triste", fala: 1, olhar: 0.7, cima: -0.2 }), { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
];
