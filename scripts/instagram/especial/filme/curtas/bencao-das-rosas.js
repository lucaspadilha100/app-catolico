// inclui: pecas-maio-2.js
const TITULO = "A bênção das rosas";
const padreBenze = (x, y, s, t) => alva(x, y, s, t, { cara: "feliz", olhar: 0.3, pose: "abencoa", roupa: { estola: OURO, pele: 0, cabelo: "#5c3a1f" } });
const ruaDoSanto = (c, t) => casario("dia", {})(c, t) + cam(c, g(540, 1120, 0.9, igrejinha(t, 1, { luz: 1 })));
const leitoDe = (t, quem) => `<rect x="60" y="1010" width="620" height="180" rx="24" fill="#8a5a34"/><rect x="60" y="820" width="46" height="430" rx="16" fill="#7a4d28"/><rect x="640" y="960" width="46" height="290" rx="16" fill="#7a4d28"/><rect x="96" y="640" width="60" height="560" rx="20" fill="#7a4d28"/><rect x="120" y="700" width="300" height="330" rx="70" fill="#fffaf0"/>` + quem + `<path d="M120 1010 Q380 ${n1(960 + S(t * 1.6) * 8)} 650 1030 V1180 H120Z" fill="#7f9fc0"/><path d="M120 1022 Q380 ${n1(974 + S(t * 1.6) * 8)} 650 1042" stroke="#fffaf0" stroke-width="16" fill="none"/>`;
const deitada = (t, tipo, o) => P(tipo, 270, 1190, 2, t, o);
const monjaDeitada = (t) => deitada(t, "mulher", { k: 2.6, cara: "feliz", pose: "ora", roupa: { ...HABITO, aureola: 1 } });
const avoDeitada = (t, cara = "riso") => deitada(t, "idosa", { cara, pose: "ora" });
const neve = (c, t) => cam(c, `<rect x="-1500" y="-900" width="4080" height="3600" fill="#b9cfe0"/>`, 0.08) + cam(c, `<path d="M-900 1060 Q-200 820 420 980 Q900 860 2000 1040 V1400 H-900Z" fill="#dfeaf3"/>`, 0.4) + cam(c, `<path d="M-900 1130 Q540 1060 2000 1130 V2400 H-900Z" fill="#f7fbff"/>`);
const flocos = (t) => vezes(26, (i) => { const u = (t * 0.16 + sem(i)) % 1; return `<circle cx="${n1(sem(i + 4) * 1080 + S(t + i) * 24)}" cy="${n1(180 + u * 1000)}" r="${n1(6 + sem(i + 9) * 7)}" fill="#fff"/>`; });
const roseiraSeca = `<path d="M0 0 Q-10 -90 10 -190 M2 -70 Q-60 -110 -96 -190 M4 -110 Q70 -150 92 -230 M-50 -132 L-110 -140 M54 -160 L112 -168" stroke="#7a5a44" stroke-width="15" fill="none" stroke-linecap="round"/><ellipse cy="4" rx="150" ry="20" fill="#fff"/>`;
const cestoDeRosas = (t) => vezes(5, (i) => g(-72 + i * 36, -40, 0.72, rosa(t, i), (i - 2) * 12)) + `<path d="M-100 -60 H100 L76 30 H-76Z" fill="#b5803f"/><path d="M-94 -36 H94 M-86 -10 H86" stroke="#8a5a34" stroke-width="8"/><path d="M-106 -62 H106" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/>`;
const vasoDeRosas = (t) => vezes(3, (i) => g((i - 1) * 24, -70, 0.9, rosa(t, i), (i - 1) * 16)) + `<path d="M-46 -84 H46 L34 0 H-34Z" fill="#5f9fb0"/><path d="M-52 -92 H52 V-74 H-52Z" fill="#4a8595"/>`;
const mesinha = `<path d="M-170 -160 H170 V-128 H-170Z" fill="#8a5a34"/><path d="M-130 -128 V0 M130 -128 V0" stroke="#6b4426" stroke-width="24" stroke-linecap="round"/>`;
const planos = [
  { f: 0, t: "Por que o padre benze rosas hoje?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Por que benzer", "as rosas?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return nave(ALVO)([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(540, 1080, 560, 0.7) + padreBenze(540, 1640, 2.8, t) + P("menina", 210, 1680, 2.5, t, { cara: "riso", olhar: 0.5, cima: 0.5, pose: "oferece", mao: g(8, 44, 0.8, rosa(t, 1)) }) + P("mulher2", 890, 1650, 2, t, { dir: -1, cara: "riso", olhar: 0.5, cima: 0.2, pose: "oferece", mao: g(8, 44, 0.7, rosa(t, 2)) }));
  }, AB) },
  K(1, "Hoje a Igreja lembra Santa Rita,", campo("ouro"), (t) => ritaMonja(540, 1260, 2.9, t, { cara: "feliz", pose: "peito" }) + g(210, 1230, 1.5, roseira(t)) + g(880, 1230, 1.5, roseira(t + 1)), { tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "e as igrejas se enchem de rosas!", ruaDoSanto, (t) => povo(t, [["mulher", 190, 1.9], ["menino", 520, 2.4], ["idosa", 900, 1.9]], (i) => ({ cara: "riso", olhar: 0.3, pose: "oferece", mao: g(8, 44, 0.62, rosa(t, i)) })), { ...LARGO, tr: "desliza" }),
  K(2, "Conta a tradição que ela já estava doente", casaDe(1), (t) => leitoDe(t, monjaDeitada(t)) + monja(800, 1290, 2.3, t, { dir: -1, cara: "triste", olhar: 0.5, pose: "maos" }), { tr: "funde" }),
  K(2, "e pediu uma rosa, no meio do inverno.", neve, (t) => g(700, 1210, 1.7, roseiraSeca) + P("mulher", 180 + t * 60, 1260, 2.4, t, { cara: "surpresa", olhar: 0.6, anda: "anda", k: 5 }) + flocos(t), { z: [1, 1.12, 540, 900], tr: "funde", som: [[0.1, "vento"]] }),
  K(2, "Lá no jardim, havia uma aberta!", neve, (t) => g(540, 1210, 1.6, roseiraSeca) + clarao(560, 700, 420, 0.95) + g(556, 1010, 2.4 * pop(t, 0.1, 0.6), rosa(t, 1)) + flocos(t), { tr: "luz", som: [[0.2, "coro"]] }),
  K(3, "Por isso o padre benze as rosas.", nave(ALVO), (t) => padreBenze(360, 1260, 2.6, t) + g(790, 1180, 1.55, cestoDeRosas(t)), { tr: "desliza" }),
  K(3, "Elas viram mágica?", campo("dia"), (t) => P("menino2", 540, 1300, 3.3, t, { cara: "riso", olhar: S(t * 9) * 0.5, pose: "nega" }) + g(180, 1240, 1.2, rosa(t, 1)) + g(900, 1240, 1.2, rosa(t, 2)), { tr: "desliza", som: [[0.1, "risada"]] }),
  K(3, "Não viram amuleto nem remédio.", casaDe(0), (t) => P("mulher2", 360, 1260, 2.7, t, { cara: "feliz", fala: 1, olhar: 0.4, pose: "nega" }) + g(790, 1190, 1.7, vasoDeRosas(t)), { tr: "funde" }),
  K(4, "Bênção é oração: a gente louva a Deus", campo("ouro"), (t) => clarao(540, 420, 520, 0.9) + povo(t, [["mulher", 240, 1.85], ["menino", 540, 2.3], ["homem", 840, 1.85]], () => ({ cara: "riso", cima: 0.8, pose: "alegria" })), { ...LARGO, tr: "funde" }),
  K(4, "e pede a ele os seus dons.", campo("ouro"), (t) => clarao(540, 420, 520, 0.9) + feixe(540, 200, 540, 1200, 80, 420, 0.5) + povo(t, [["idosa", 330, 2.3], ["homem2", 750, 2.3]], () => ({ cara: "reza", cima: 0.6, pose: "ora" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "E a rosa em casa vira um lembrete:", casaDe(0), (t) => clarao(540, 800, 420, 0.7) + g(540, 1230, 1.8, mesinha) + g(540, 940, 1.7, vasoDeRosas(t)), { tr: "desliza" }),
  K(5, "Deus não me esquece no inverno da vida.", neve, (t) => flocos(t) + clarao(540, 860, 480, 0.9) + P("jesus", 700, 1255, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: -0.2, pose: "abraca" }) + P("idoso", 380, 1275, 2.2, t, { cara: "feliz", olhar: 0.5, pose: "peito" }), { tr: "funde" }),
  K(6, "Que tal levar uma rosa a quem está doente?", casaDe(0), (t) => leitoDe(t, avoDeitada(t)) + P("menina", 800, 1310, 2.7, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "oferece", mao: g(8, 44, 1, rosa(t, 1)) }), { tr: "desliza" }),
  K(6, "E fique um pouquinho, para rezar junto.", casaDe(0), (t) => leitoDe(t, avoDeitada(t, "reza")) + P("menina", 800, 1310, 2.7, t, { dir: -1, cara: "reza", olhar: 0.4, pose: "ora" }), { tr: "funde" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + ritaMonja(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O santo de cada dia no app."), t: "Santa Rita, rogai por nós!" },
];
