// inclui: ../lc/13-pecas.js
// a cena: fundo, câmera de a para b e o que vai dentro; [parte, frase] reaproveita uma cena já desenhada
const M8 = (v, t, d, o = {}) => (Array.isArray(d) ? { f: v, ref: `Mt 8,${v}`, t, usa: d, ...o } : { f: v, ref: `Mt 8,${v}`, t, d, ...o });
const C8 = (v, txt, fundo, a, b, dentro, o = {}, sobre) => M8(v, txt, (t, d) => { const u = ease(t / d), c = [0, 1, 2].map((i) => lerp(a[i], b[i], u)); return fundo(c, t, d) + cam(c, dentro(t, d)) + (sobre ? sobre(t, d) : ""); }, o);
// [quem, x, y, escala, pose, cara, mais]: cada um olha para o meio da cena
const gente8m = (t, ...l) => l.map((q, i) => { const [n, x, y, s, pose = "parado", cara = "feliz", o = {}] = q, p = { dir: x > 540 ? -1 : 1, olhar: 0.6, k: i * 1.9 + 1, pose, cara, ...o }; return typeof n === "function" ? n(x, y, s, t, p) : P(n, x, y, s, t, p); }).join("");
POSES.abraca8m = (t) => ({ d: [78, -128 + S(t * 2) * 3], e: [-46, -100], frente: 1 });
POSES.junto8m = (t) => ({ d: [14, -130 + S(t * 2) * 2], e: [-14, -118 + S(t * 2) * 2], frente: 1 });
POSES.baixa8m = (t) => ({ d: [96, -112 + S(t * 2) * 3], e: [-54, -84] });
POSES.mostra8m = (t) => ({ d: [108, -138 + S(t * 3) * 4], e: [-56, -82] });
const GENTES8 = ["mulher", "homem2", "idoso", "mulher2", "pastor", "homem", "idosa", "menino2"];
const planos = [
  C8(11, "Eu vos digo que muitos virão", (c, t) => cam(c, ceu("ouro"), 0.06) + cam(c, clarao(540, 700, 800, 1) + raios(540, 700, 1400, t, 30, 0.45), 0.25) + cam(c, monte(980, 60, 0.7, "#d9b36a"), 0.5) + cam(c, `<path d="M-1300 1060 Q540 1010 2400 1060 V2600 H-1300Z" fill="#e3c27a"/><path d="M500 1040 H580 L980 2400 H100Z" fill="#f3e0ae"/>`), [540, 800, 1], [540, 790, 1.12], (t) => vezes(7, (i) => { const l = i % 2 ? 1 : -1, n = Math.floor(i / 2), x = 540 + l * (560 + n * 230 - t * 90); return P(GENTES8[i], x, 1130 + (i % 3) * 30, 1.6, t, { dir: -l, anda: "anda", cara: i % 3 ? "feliz" : "riso", olhar: 0.6, k: i * 1.7 }); }) + clarao(540, 900, 380, 0.8) + P("jesus", 540, 1210, 2.35, t, { dir: 1, pose: "abre", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }), { tr: "luz", som: [[0.1, "passos"], [0.5, "passos"], [0.6, "coro"]] }),
  M8(11, "do Oriente e do Ocidente", ["13-porta", "Virão muitos do oriente e do ocidente,"], { tr: "desliza", som: [[0.1, "passos"], [0.5, "passos"]] }),
  M8(11, "e se sentarão à mesa com Abraão, Isaac e Jacó", ["13-porta", "quando virdes Abraão, Isaac, Jacó"], { tr: "luz", som: [[0.3, "coro"]] }),
  M8(11, "no Reino dos Céus,", ["13-porta", "e se sentarão à mesa no Reino de Deus."], { som: [[0.2, "coro"], [0.7, "risada"]] }),
  // os lugares guardados estão vazios: ninguém é apontado
  C8(12, "mas os filhos do Reino", reino13, [540, 820, 1.04], [540, 850, 1.14], (t) => clarao(540, 760, 640, 0.9) + [190, 890, -150, 1230].map((x) => g(x, 1110, 1.5, `<path d="M-70 10 V-190 Q-70 -250 0 -254 Q70 -250 70 -190 V10Z" fill="#c98f4a"/><path d="M-50 10 V-180 Q-50 -226 0 -230 Q50 -226 50 -180 V10Z" fill="#b8424a"/>`)).join("") + P("jesus", 540, 1190, 2.25, t, { dir: t < 0.9 ? -1 : 1, pose: "junto8m", cara: "triste", olhar: 0.7, cima: -0.2 }) + mesaReino13(1130, 2300, t), { musica: "noite", tr: "funde", som: [[0.3, "vento"]] }),
  M8(12, "serão lançados lá fora, nas trevas.", ["13-porta", "e vós ficardes excluídos, do lado de fora."], { tr: "funde", som: [[0.3, "porta"]] }),
  M8(12, "Ali haverá choro", ["13-porta", "Ali haverá choro"], { som: [[0.2, "vento"]] }),
  M8(12, "e ranger de dentes.”", ["13-porta", "e ranger de dentes,"], { som: [[0.1, "vento"]] }),
];
