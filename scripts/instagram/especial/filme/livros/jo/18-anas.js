// inclui: ../ss/sexta1-noite.js
const J18 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 18,${v}`, t, d, ...o });
const JA18 = (f, v, t, parte, o = {}) => ({ f, ref: `Jo 18,${v}`, t, usa: [parte, t], d: () => ret("#20264f"), ...o });
const CASA18 = "sexta1-casa", PEDRO18 = "sexta1-pedro", PRISAO18 = "quinta-prisao";
const anas18 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 8.2, cara: "serio", ...o, roupa: { tunica: "#ead9b6", manto: "#6a4460", faixa: OURO, calvo: 0, turbante: "#f7efdc", pele: 1, cabelo: "#f3f0e8", barba: 2 } });
const caifas18 = (x, y, s, t, o = {}) => chefe(0, x, y, s, t, o);
const joao18 = (x, y, s, t, o = {}) => ap("joao", x, y, s, t, { cara: "triste", ...o });
const legio18 = (i, x, y, s, t, o = {}) => P("soldado", x, y, s, t, { k: i * 1.9 + 4, cara: "serio", ...o, roupa: { pele: [1, 0, 3][i % 3] } });
const PARENTE18 = { tunica: "#8f9a72", manto: "#5a6a80", pele: 3, cabelo: "#5a3a1f", barba: 0, faixa: "#c9a062" };
const parente18 = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 6.1, cara: "serio", ...o, roupa: PARENTE18 });
const malco18 = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 7.3, ...o, roupa: { tunica: "#a8936a", manto: "#4f6a80", pele: 3, cabelo: "#5a3a1f", barba: 0, faixa: "#c9a062" } });
const servo18 = (i, x, y, s, t, o = {}) => (i === 2 ? P("homem2", x, y, s, t, { k: 5, cara: "serio", ...o, roupa: { tunica: "#8a8f7a", manto: "#6b5a7a", pele: 0, cabelo: "#7a4a22" } }) : guarda(i, x, y, s, t, o));
const jardim18 = (t, x = 640) => jardimPerto(t, x) + luar(0.3);
// a porta do pátio vista da rua: u = quanto está aberta
const porta18 = (c, t, u = 0) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 700), 0.1) + cam(c, lua(140, 330, 60), 0.12)
  + cam(c, `<rect x="-900" y="420" width="2900" height="710" fill="#4c4f7c"/><rect x="-900" y="392" width="2900" height="40" fill="#6d70a2"/>${vezes(18, (i) => `<rect x="${-860 + (i % 9) * 320 + (i > 8 ? 150 : 0)}" y="${i > 8 ? 760 : 520}" width="180" height="62" rx="10" fill="#000" opacity=".09"/>`)}<path d="M600 1130 V760 Q790 560 980 760 V1130Z" fill="#ffcf86"/>${clarao(790, 960, 330 * Math.max(0.2, u), 0.8 * u)}<path d="M600 1130 V760 Q${n1(790 - 190 * u)} ${n1(560 + 130 * u)} ${n1(980 - 330 * u)} ${n1(760 - 20 * u)} V1130Z" fill="#6b4a34"/><path d="M${n1(600 + 95 * (1 - 0.86 * u))} 1130 V${n1(690 + 40 * u)} M${n1(600 + 285 * (1 - 0.86 * u))} 1130 V${n1(690 + 40 * u)} M604 900 H${n1(976 - 330 * u)}" stroke="#4a3020" stroke-width="12" fill="none"/><path d="M600 1130 V760 Q790 560 980 760 V1130" fill="none" stroke="#7d80b2" stroke-width="30"/><path d="M-900 1116 H2100 V2400 H-900Z" fill="#3f4470"/>`)
  + cam(c, clarao(470, 720, 300, 0.5) + g(470, 830, 1.05, tocha(t)));
const calor18 = (t, x = 540) => brasa(t, x, 1060, 0.5);
const brasas18 = (t, s = 1) => g(0, 0, s, `<circle cy="-40" r="260" fill="url(#clarao)" opacity="${(0.55 + 0.08 * S(t * 9)).toFixed(2)}"/><ellipse cy="14" rx="150" ry="30" fill="#2b2440"/>${vezes(15, (i) => { const x = -118 + (i % 8) * 34 + (i > 7 ? 16 : 0), y = i > 7 ? 14 : -4; return `<ellipse cx="${x}" cy="${y}" rx="24" ry="15" fill="${["#ff8a2e", "#e2562a", "#ffb347"][i % 3]}" opacity="${(0.72 + 0.28 * S(t * 4 + i * 1.7)).toFixed(2)}"/><ellipse cx="${x - 4}" cy="${y - 4}" rx="10" ry="5" fill="#fff0b0" opacity="${(0.5 + 0.4 * S(t * 5 + i)).toFixed(2)}"/>`; })}${[-62, 0, 60].map((x, k) => `<path d="M${x - 16} -8 Q${x - 22} -34 ${n1(x + S(t * 9 + k) * 6)} ${n1(-62 - S(t * 12 + k) * 10)} Q${x + 22} -34 ${x + 16} -8Z" fill="#ff9a2e" opacity=".85"/>`).join("")}${vezes(8, (i) => `<ellipse cx="${-154 + i * 44}" cy="${30 + (i % 2) * 6}" rx="26" ry="13" fill="${i % 2 ? "#6a6a7a" : "#565868"}"/>`)}`);
const bafo18 = (x, y, t, k = 0) => { const u = (t * 0.45 + k) % 1; return `<ellipse cx="${n1(x + 60 * u)}" cy="${n1(y - 26 * u)}" rx="${n1(14 + 34 * u)}" ry="${n1(9 + 18 * u)}" fill="#fff" opacity="${(0.4 * S(u * PI)).toFixed(2)}"/>`; };
POSES.aquece18 = (t) => ({ d: [96, -106 + S(t * 2.4) * 4], e: [64, -100 - S(t * 2.4) * 4], frente: 1 });
POSES.amarra18 = (t) => ({ d: [104 + S(t * 6) * 6, -96], e: [70 - S(t * 6) * 6, -90], frente: 1 });
const gente18 = (l, y, s, t, f = () => ({})) => l.map(([q, o], i) => P(q, -330 + i * 250, y + (i % 2) * 24, s, t, { k: i * 1.7, dir: i < l.length / 2 ? 1 : -1, cara: "feliz", olhar: 0.7, ...f(i), roupa: o ?? {} })).join("");

const planos = [
  J18(1, 12, "Os soldados, o comandante deles", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), x = 20 * ease(t / d);
    return getsemani([540, 740, 1.25], t, { semArvore: 1, lua: [200, 330, 66] }) + luar(0.28) + clarao(900, 760, 640, 0.35) + cam(c, [[0, -160], [1, 60], [2, 1020], [0, 1230]].map(([i, q], k) => legio18(i, q + (q < 540 ? x : -x), 1190, 1.85, t, { dir: q < 540 ? 1 : -1, pose: k % 2 ? "peito" : "alto", mao: k % 2 ? "" : g(0, -6, 0.72, tocha(t + k)), olhar: 0.6 })).join("") + legio18(1, 540, 1240, 2.4, t, { pose: [[0, "maos"], [0.9, "aponta"]], olhar: 0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  J18(1, 12, "e os guardas dos judeus prenderam Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 1.2);
    return jardim18(t, 540) + cam(c, clarao(540, 840, 760, 0.75) + J(540, 1290, 2.55, t, { pose: [[0, "maos"], [0.8, "presas"]], cara: "sereno", olhar: 0, cima: [[0, 0.1], [1, 0.3]] }) + guarda(2, lerp(-60, 130, u), 1290, 2.25, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "amarra18", olhar: 0.7 }) + guarda(1, lerp(1140, 950, u), 1290, 2.25, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "amarra18", olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),
  J18(1, 12, "e o amarraram.", (t, d) => jardim18(t, 640) + multiplica("#3a3f70", 0.25) + clarao(540, 800, 820, 0.8) + PR(540, 1440, lerp(3, 3.14, ease(t / d)), t, { olhar: 0, cima: [[0, -0.7], [1, 0.2]] })),

  J18(2, 13, "Levaram Jesus primeiro à casa de Anás,", (t, d) => {
    const u = t / d, x = lerp(260, 520, u), c = [lerp(520, 580, u), 790, lerp(1.02, 1.1, u)];
    return casarao(c, t, { lua: [180, 300, 60] }) + cam(c, halo(x, 1212, 1.45, 0.9) + tropa(t, [[x - 350, "t"], [x - 180, ""]], 1200, 1.35, () => ({ anda: "anda", olhar: 0.5 })) + PR(x, 1212, 1.45, t, { anda: "anda", olhar: 0.5 }) + tropa(t + 1, [[x + 180, ""], [x + 340, "t"]], 1200, 1.35, () => ({ anda: "anda", olhar: 0.5 })));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  J18(2, 13, "porque ele era sogro de Caifás,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return conselho([540, 740, 1.25], t) + cam(c, clarao(540, 820, 620, 0.35) + anas18(300, 1330, 2.5, t, { pose: "maos", olhar: 0.6 }) + caifas18(790, 1330, 2.45, t, { dir: -1, pose: "peito", olhar: 0.6 })) + op(ease((t - 0.1) / 0.3), nome("Anás", 290, 520, t, 0.15, 92)) + nome("Caifás", 790, 520, t, 0.6, 92);
  }, { tr: "funde" }),
  J18(2, 13, "o sumo sacerdote daquele ano.", (t, d) => conselho([540, 740, 1.4], t) + clarao(540, 780, 680, 0.45) + caifas18(540, 1450, lerp(2.95, 3.1, ease(t / d)), t, { pose: [[0, "peito"], [1, "maos"]], olhar: [[0, 0.5], [1.2, 0]] })),
  J18(3, 14, "Caifás era aquele que tinha dado aos judeus este conselho:", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.08], [d, 600, 800, 1.08]]);
    return sessao(t, c, (i) => ({ olhar: 0.7, pose: ["maos", "queixo", "peito"][i % 3], cara: i === 5 ? "triste" : "serio" }), { vao: [540, 120] }) + cam(c, caifas18(540, 1245, 2.25, t, { pose: "prega", fala: 1, olhar: S(t * 2) * 0.7 })) + LEMBRANCA(t);
  }, { tr: "luz" }),
  J18(3, 14, "era melhor que um homem morresse pelo povo.", (t, d) => {
    const u = ease((t - 0.6) / 1.5), c = zum(t, d, 1.02, 1.09);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 620, 1000, 0.9) + monte(1040, 50, 1.2, "#8a6a86"), 0.4) + cam(c, `<path d="M-1200 1120 Q540 1080 2300 1120 V2600 H-1200Z" fill="#7a5f74"/>` + op(0.55 * u, clarao(540, 560, 520, 1) + g(540, 900, 2, cruz(1, "#4a3350", "#3a2744"))) + gente18([["idosa"], ["homem2"], ["mulher"], ["mulher2"], ["idoso"], ["homem"], ["pastor"], ["menina"]].map((q, i) => (i === 3 ? ["menino"] : i === 4 ? ["menina"] : q)), 1210, 1.65, t, () => ({ cara: "sereno", olhar: 0.7, cima: 0.4, pose: "maos" })) + halo(540, 1225, 2.4, 1) + J(540, 1225, 2.4, t, { pose: [[0, "maos"], [0.8, "abre"]], cara: "sereno", olhar: 0, cima: [[0, 0], [1, 0.5]] }));
  }, { tr: "funde" }),

  J18(4, 15, "Simão Pedro e outro discípulo seguiam Jesus.", (t, d) => {
    const u = t / d, c = [lerp(480, 580, u), 790, 1.06];
    return rua(c, t, "noite", 0.6) + luar(0.15) + cam(c, tropa(t, [[850 + u * 90, "t"], [1050 + u * 90, ""]], 1110, 0.85, () => ({ anda: "anda" })) + clarao(950 + u * 90, 1000, 260, 0.6) + PR(950 + u * 90, 1116, 0.9, t, { anda: "anda" }) + pedro(lerp(110, 260, u), 1240, 2.15, t, { anda: "anda", olhar: 0.8 }) + joao18(lerp(370, 530, u), 1230, 2.1, t, { anda: "anda", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  J18(5, 15, "Esse discípulo era conhecido do sumo sacerdote", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return porta18([660, 760, 1.12], t, 0.7) + cam(c, clarao(640, 820, 560, 0.45) + pedro(40, 1240, 1.95, t, { pose: "maos", olhar: 0.7 }) + joao18(370, 1300, 2.35, t, { pose: [[0, "maos"], [0.7, "peito"]], cara: "serio", fala: [[0, 0], [1, 1]], olhar: 0.7 }) + servo18(2, 830, 1290, 2.25, t, { dir: -1, pose: [[0, "maos"], [1.3, "acolhe"]], cara: [[0, "serio"], [1.2, "feliz"]], olhar: 0.7, inclina: 5 * S(cl((t - 1.2) / 0.8) * PI) }));
  }, { tr: "funde" }),
  J18(5, 15, "e entrou com Jesus no pátio do sumo sacerdote.", (t, d) => {
    const c = chaves(t, [[0, 460, 780, 1.02], [d, 600, 790, 1.1]]), x = t * 40;
    return patio1(c, t, { lua: [200, 260, 56] }) + cam(c, clarao(560 + x, 860, 560, 0.55) + tropa(t, [[880 + x, "t"], [1090 + x, ""]], 1200, 1.85, () => ({ anda: "anda", olhar: 0.5 })) + PR(640 + x, 1225, 2.15, t, { anda: "anda", olhar: 0.5 }) + guarda(4, 390 + x, 1205, 1.85, t, { anda: "anda", olhar: 0.5 }) + joao18(110 + x, 1230, 1.95, t, { anda: "anda", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.9, "passos"]] }),

  J18(6, 16, "Mas Pedro", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 480, 790);
    return porta18(c, t, 0.9) + cam(c, pedro(400, 1240, 2.4, t, { pose: "maos", olhar: 0.8, cima: 0.1 }));
  }, { tr: "funde" }),
  J18(6, 16, "ficou do lado de fora, junto à porta.", (t, d) => {
    const c = zum(t, d, 1.12, 1.02, 620, 790), u = 1 - ease((t - 0.2) / 0.9);
    return porta18(c, t, 0.9 * u) + cam(c, pedro(360, 1235, 2.2, t, { pose: [[0, "maos"], [1.3, "abraca"]], olhar: [[0, 0.8], [1.8, 0.2]], cima: [[0, 0.1], [1.8, -0.7]] }));
  }, { som: [[0.6, "porta"]] }),
  J18(7, 16, "Então o outro discípulo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return perto1(t, { x: 480 }) + cam(c, brasa(t, 900, 1100, 0.4) + joao18(480, 1370, 2.65, t, { dir: t > 0.7 ? -1 : 1, pose: [[0, "maos"], [0.7, "queixo"]], olhar: 0.7 }));
  }),
  J18(7, 16, "que era conhecido do sumo sacerdote,", (t, d) => {
    const c = chaves(t, [[0, 620, 790, 1.04], [d, 520, 790, 1.08]]), x = -46 * t;
    return patio1(c, t, { lua: [200, 260, 56] }) + cam(c, guarda(3, 960, 1210, 2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + servo18(2, 1190, 1200, 1.9, t, { dir: -1, pose: "maos", olhar: 0.7 }) + joao18(620 + x, 1240, 2.2, t, { dir: -1, anda: "anda", olhar: 0.6 }));
  }, { som: [[0.2, "passos"]] }),
  J18(7, 16, "saiu, falou com a porteira", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return porta18([700, 760, 1.12], t, 1) + cam(c, clarao(640, 860, 520, 0.4) + criada(810, 1290, 2.2, t, { dir: -1, pose: "lampada", cara: "serio", olhar: 0.7, mao: g(0, -12, 0.75, lamparina(t)) }) + joao18(400, 1300, 2.3, t, { pose: "acolhe", fala: 1, olhar: 0.7 }) + pedro(40, 1250, 1.95, t, { pose: "maos", olhar: 0.7 }));
  }, { som: [[0.1, "porta"]] }),
  J18(7, 16, "e ela deixou Pedro entrar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease(t / (d * 0.9));
    return patio1(c, t, { lua: [200, 260, 56] }) + cam(c, joao18(820, 1215, 1.9, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + criada(140, 1215, 1.95, t, { pose: "estende", cara: "serio", olhar: 0.7 }) + pedro(lerp(330, 520, u), 1250, 2.2, t, { anda: u < 0.97 ? "anda" : 0, olhar: 0.6, cima: -0.2 }));
  }, { som: [[0.1, "passos"]] }),

  J18(8, 17, "A porteira, que era uma escrava, disse a Pedro:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return perto1(t, { x: 620 }) + cam(c, brasa(t, 980, 1100, 0.45) + criada(300, 1340, 2.5, t, { pose: [[0, "lampada"]], cara: [[0, "serio"], [0.9, "surpresa"]], fala: [[0, 0], [1.6, 1]], olhar: 0.7, mao: g(0, -12, 0.75, lamparina(t)) }) + pedro(800, 1350, 2.5, t, { pose: "abraca", olhar: [[0, 0.5], [1.6, -0.5]] }));
  }, { tr: "funde" }),
  J18(8, 17, "“Tu também não és um dos discípulos deste homem?”", (t, d) => perto1(t) + clarao(300, 860, 620, 0.5) + criada(540, 1450, lerp(2.95, 3.15, ease(t / d)), t, { pose: [[0, "queixo"], [1, "acolhe"]], cara: "surpresa", fala: [[0, 1], [d - 0.4, 0]], olhar: 0.7, tomba: 3 })),
  J18(8, 17, "Ele respondeu: “Não sou.”", (t, d) => perto1(t, { x: 420 }) + multiplica("#5a5490", 0.2) + clarao(860, 1000, 560, 0.4) + pedro(540, 1470, lerp(3, 3.15, ease(t / d)), t, { pose: [[0, "peito"], [0.9, "nega"], [2, "abraca"]], fala: [[0, 0], [0.9, 1], [d - 0.3, 0]], olhar: [[0, -0.6], [1, 0.5]], cima: [[0, 0], [1.6, -0.6]] })),

  J18(9, 18, "Os servos e os guardas tinham acendido um fogo,", (t, d) => {
    const y = VISTA[0] ? 90 : 0, c = chaves(t, [[0, 600, 700 + y, 1.02], [d, 520, 790 + y, 1.1]]);
    return patio1(c, t, { lua: [180, 260, 56] }) + cam(c, calor18(t) + [[0, 60, 1], [4, 1020, -1], [2, 1230, -1], [3, -150, 1], [1, 270, 1], [2, 820, -1]].map(([i, x, l], k) => servo18(i === 2 && k === 5 ? 0 : i, x, 1180 + (k > 3 ? 40 : 0), 1.8, t, { dir: l, pose: "aquece18", olhar: 0.6, cima: -0.3 })).join("") + g(545, 1195, 1.05, brasas18(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  J18(9, 18, "porque fazia frio, e estavam ali de pé, aquecendo-se.", (t, d) => perto1(t, { x: 640 }) + luar(0.12) + calor18(t, 560) + g(0, VISTA[0] ? -80 : 0, 1, servo18(4, 250, 1370, 2.45, t, { pose: [[0, "abraca"], [1.2, "aquece18"]], olhar: 0.5, cima: -0.3 }) + servo18(2, 850, 1370, 2.45, t, { dir: -1, pose: [[0, "maos"], [0.8, "aquece18"]], olhar: 0.5, cima: -0.3 }) + g(550, 1230, 1.2, brasas18(t)))),
  J18(10, 18, "Pedro também estava de pé com eles", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return perto1(t, { x: 640 }) + luar(0.12) + cam(c, calor18(t, 640) + servo18(0, 120, 1310, 2.2, t, { pose: "maos", olhar: 0.6 }) + servo18(1, 970, 1310, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + pedro(540, 1350, 2.5, t, { pose: "maos", olhar: [[0, 0.5], [0.9, -0.5]], cima: [[0, 0.2], [0.9, -0.3]] }));
  }),
  J18(10, 18, "e se aquecia.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, VISTA[0] ? 870 : 780);
    return patio1(c, t, { lua: [820, 260, 56] }) + cam(c, calor18(t, 640) + servo18(0, 60, 1200, 1.95, t, { pose: "maos", olhar: 0.6 }) + servo18(4, 1010, 1215, 1.95, t, { dir: -1, pose: "aquece18", olhar: 0.6, cima: -0.3 }) + servo18(1, 1220, 1200, 1.85, t, { dir: -1, pose: "maos", olhar: 0.6 }) + pedro(400, 1240, 2.3, t, { pose: "aquece18", olhar: [[0, 0.5], [1.4, -0.3], [2.3, 0.4]], cima: [[0, -0.3], [1.4, 0.4]] }) + g(700, 1205, 0.95, brasas18(t)));
  }),

  J18(11, 19, "Enquanto isso, o sumo sacerdote perguntou a Jesus", (t, d) => {
    const c = chaves(t, [[0, 620, 790, 1.12], [d, 520, 780, 1.04]]), u = ease(t / 1.5);
    return conselho([540, 740, 1.1], t) + contra(0.15) + cam(c, guarda(1, -110, 1220, 1.9, t, { olhar: 0.6, pose: "maos" }) + guarda(4, 1190, 1220, 1.9, t, { dir: -1, olhar: 0.6, pose: "maos" }) + halo(300, 1250, 2.25, 0.9) + PR(300, 1250, 2.25, t, { olhar: 0.5 }) + anas18(lerp(970, 760, u), 1245, 2.25, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "acolhe", fala: [[0, 0], [1.6, 1]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  J18(11, 19, "sobre os seus discípulos e sobre o que ele ensinava.", (t, d) => conselho([540, 740, 1.35], t) + clarao(650, 900, 560, 0.35) + anas18(770, 1420, 2.65, t, { dir: -1, pose: "queixo", fala: 1, olhar: 0.7, cima: 0.4 }) + sonho(370, 500, 1.02 * pop(t, 0.15, 0.5), "a18a", `<rect x="-300" y="-220" width="600" height="440" fill="#bfe6f5"/><path d="M-300 90 Q-60 40 300 100 V230 H-300Z" fill="#b9d08a"/>` + ap("pedro", -205, 196, 0.86, t, { olhar: 0.7 }) + ap("joao", -110, 206, 0.84, t, { olhar: 0.7 }) + J(18, 200, 1.02, t, { pose: "prega", fala: 1 }) + ap("tiago", 138, 206, 0.84, t, { dir: -1, olhar: 0.7 }) + ap("andre", 228, 196, 0.86, t, { dir: -1, olhar: 0.7 }), 1)),

  JA18(12, 20, "Jesus respondeu: “Eu falei ao mundo diante de todos.", CASA18, { usa: [CASA18, "Jesus respondeu: “Eu falei ao mundo diante de todos.”"], tr: "funde", som: [[1.8, "passaros"]] }),
  J18(13, 20, "Sempre ensinei na sinagoga", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return sinagoga(c, t) + cam(c, clarao(540, 760, 640, 0.8) + [["homem", -390], ["idoso", -160], ["mulher", 20], ["menino", 212], ["menina", 880], ["homem2", 1070], ["mulher2", 1240]].map(([q, x], i) => P(q, x, 1225 + (i % 2) * 20, 1.75, t, { k: i * 1.7, dir: x < 540 ? 1 : -1, cara: "feliz", olhar: 0.7, cima: 0.2, pose: i % 2 ? "maos" : "peito" })).join("") + J(540, 1150, 2.15, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: S(t * 1.8) * 0.6 }));
  }, { tr: "luz" }),
  J18(13, 20, "e no Templo, onde todos os judeus se reúnem.", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.06], [d, 640, 790, 1.06]]);
    return templo(c, t) + cam(c, clarao(540, 800, 640, 0.75) + J(540, 1160, 2.1, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: S(t * 1.6) * 0.6 }) + [["idosa", 60, 1], ["homem2", 260, 1], ["mulher", 830, -1], ["idoso", 1030, -1], ["pastor", -150, 1], ["mulher2", 1240, -1]].map(([q, x, l], i) => P(q, x, 1215 + (i % 2) * 20, 1.8, t, { k: i * 1.7, dir: l, cara: "feliz", olhar: 0.7, cima: 0.2, pose: i % 2 ? "maos" : "peito" })).join(""));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  J18(13, 20, "Não disse nada em segredo.", (t, d) => conselho([540, 720, 1.4], t, { semLuz: 1 }) + contra(0.15) + clarao(540, 760, 900, 0.95) + PR(540, 1470, lerp(3.1, 3.25, ease(t / d)), t, { fala: [[0, 1], [d - 0.4, 0]], olhar: 0.4, cima: 0 }), { tr: "funde" }),

  J18(14, 21, "Por que perguntas a mim?", (t, d) => conselho([540, 740, 1.3], t) + contra(0.15) + clarao(330, 780, 700, 0.75) + PR(320, 1400, 2.75, t, { fala: [[0, 1], [d - 0.3, 0]], olhar: 0.7 }) + anas18(830, 1400, 2.55, t, { dir: -1, pose: "queixo", olhar: 0.7 }), { tr: "funde" }),
  JA18(14, 21, "Pergunta aos que ouviram o que eu lhes disse.", CASA18, { usa: [CASA18, "Pergunta aos que ouviram o que eu lhes disse.”"], tr: "luz", som: [[0.3, "coro"]] }),
  J18(15, 21, "Eles sabem o que eu ensinei.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 860, 760, 0.7) + P("idosa", 330, 1290, 2.2, t, { pose: "noPeito18", cara: "feliz", fala: 1, olhar: 0.7 }) + P("menino", 560, 1300, 2.2, t, { pose: "maos", cara: "feliz", olhar: -0.4, cima: 0.7 }) + P("menina", 760, 1300, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.6 }) + P("homem2", 60, 1260, 2.1, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + P("mulher", 1000, 1260, 2.1, t, { dir: -1, pose: "noPeito18", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),

  JA18(16, 22, "Quando Jesus disse isso,", CASA18, { tr: "funde" }),
  JA18(16, 22, "um dos guardas que estavam ali", CASA18, { som: [[0.1, "passos"]] }),
  JA18(16, 22, "deu uma bofetada nele e disse:", CASA18, { som: [[1.1, "sombra"]] }),
  J18(17, 22, "“É assim que respondes ao sumo sacerdote?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return conselho([540, 740, 1.25], t) + contra(0.3) + cam(c, anas18(1080, 1260, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6, cara: "surpresa" }) + halo(720, 1330, 2.45, 0.85) + PR(720, 1330, 2.45, t, { dir: -1, cara: "triste", cima: -0.7, olhar: 0.2, inclina: [[0, 9], [d, 4]] }) + guarda(2, 250, 1320, 2.45, t, { pose: "acolhe", fala: 1, cara: "bravo", olhar: 0.7 }));
  }, { tr: "funde" }),
  JA18(18, 23, "Jesus lhe disse:", CASA18, { tr: "funde" }),
  JA18(18, 23, "“Se eu falei mal, mostra o que falei de mal.", CASA18),
  JA18(18, 23, "Mas, se falei bem, por que me bates?”", CASA18),

  J18(19, 24, "Então Anás enviou Jesus, amarrado,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), x = 46 * t;
    return conselho([540, 740, 1.15], t) + contra(0.2) + cam(c, anas18(130, 1240, 2.2, t, { pose: [[0, "maos"], [0.4, "estende"]], olhar: 0.7 }) + halo(720 + x, 1240, 2.2, 0.9) + guarda(4, 410 + x, 1215, 1.95, t, { anda: "anda", olhar: 0.6 }) + PR(720 + x, 1240, 2.2, t, { anda: "anda", olhar: 0.5 }) + guarda(1, 990 + x, 1215, 1.95, t, { anda: "anda", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  J18(19, 24, "ao sumo sacerdote Caifás.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease(t / 1.1);
    return sessao(t, c, (i) => ({ olhar: 0.7, pose: "maos", cara: i % 3 ? "serio" : "surpresa" }), { vao: [540, 10] }) + contra(0.15) + cam(c, halo(lerp(40, 290, u), 1240, 2.2, 0.9) + PR(lerp(40, 290, u), 1240, 2.2, t, { anda: u < 0.95 ? "anda" : 0, olhar: 0.6 }) + caifas18(800, 1240, 2.2, t, { dir: -1, pose: "cruzados18", olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),

  J18(20, 25, "Simão Pedro continuava ali de pé, aquecendo-se.", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, VISTA[0] ? 850 : 780);
    return patio1(c, t, { claro: 0.2, dentro: vultoAlto(t, 720, 0.55) }) + cam(c, calor18(t, 480) + servo18(0, 1060, 1210, 1.9, t, { dir: -1, pose: "maos", olhar: 0.7 }) + servo18(2, 810, 1240, 1.95, t, { dir: -1, pose: "aquece18", olhar: 0.7 }) + pedro(240, 1245, 2.2, t, { pose: "aquece18", olhar: [[0, 0.4], [1.2, 0.7]], cima: [[0, -0.4], [1.2, 0.7]] }) + g(520, 1210, 0.9, brasas18(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  J18(20, 25, "Então lhe disseram: “Tu também não és um dos discípulos dele?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.09);
    return perto1(t, { x: 620, claro: 0.2 }) + cam(c, brasa(t, 540, 1150, 0.45) + servo18(1, 1130, 1260, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + servo18(2, 800, 1330, 2.4, t, { dir: -1, pose: [[0, "queixo"], [0.8, "acolhe"]], fala: [[0, 0], [0.7, 1]], olhar: 0.7 }) + servo18(4, -120, 1260, 2.05, t, { pose: "maos", olhar: 0.7, fala: [[0, 0], [1.4, 1]] }) + pedro(290, 1340, 2.45, t, { pose: "peito", cara: "surpresa", olhar: [[0, 0.7], [1.6, -0.4]] }));
  }),
  J18(20, 25, "Pedro negou e disse: “Não sou.”", (t, d) => perto1(t, { x: 440, claro: 0.25 }) + multiplica("#5a5490", 0.3) + clarao(860, 1000, 560, 0.4) + pedro(540, 1480, lerp(3.1, 3.3, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.7, "nega"], [2, "abraca"]], fala: [[0, 0], [1.1, 1], [d - 0.3, 0]], olhar: [[0, 0.6], [1, -0.5], [2, 0]], cima: [[0, 0], [2, -0.7]] })),

  J18(21, 26, "Um dos servos do sumo sacerdote era parente do homem a quem Pedro tinha cortado a orelha.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease(t / 1.2);
    return patio1(c, t, { claro: 0.4, dentro: vultoAlto(t) }) + cam(c, brasa(t, 620, 1080, 0.35) + servo18(0, 1060, 1205, 1.85, t, { dir: -1, pose: "maos", olhar: 0.7 }) + pedro(260, 1245, 2.15, t, { pose: "abraca", olhar: 0.7 }) + parente18(lerp(1010, 730, u), 1245, 2.15, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "queixo", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  J18(21, 26, "Esse servo disse a Pedro:", (t, d) => perto1(t, { x: 640, claro: 0.4 }) + clarao(300, 900, 560, 0.4) + parente18(330, 1410, 2.7, t, { pose: "queixo", olhar: 0.6, cima: 0.4 }) + sonho(710, 510, 1.02 * pop(t, 0.2, 0.5), "a18b", `<rect x="-300" y="-220" width="600" height="440" fill="#33406e"/><circle cx="-160" cy="-120" r="40" fill="#fdf3d0"/><path d="M-300 120 Q0 80 300 120 V230 H-300Z" fill="#3f5674"/>` + g(190, 130, 0.9, oliveira(t, 2, 1)) + malco18(10, 220, 1.25, t, { pose: "ouvido", cara: "triste", olhar: -0.3, cima: -0.3 }), -1)),
  J18(22, 26, "“Eu não te vi com ele no jardim?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return perto1(t, { x: 560, claro: 0.45 }) + cam(c, brasa(t, 540, 1150, 0.3) + pedro(270, 1330, 2.45, t, { pose: [[0, "maos"], [0.9, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [1.6, -0.4]] }) + parente18(790, 1330, 2.5, t, { dir: -1, pose: [[0, "maos"], [0.4, "acolhe"]], fala: [[0, 0], [0.4, 1]], olhar: 0.7 }));
  }),
  J18(23, 27, "Pedro negou outra vez,", (t, d) => perto1(t, { claro: 0.6 }) + multiplica("#5a5490", 0.2) + clarao(540, 800, 620, 0.4) + pedro(540, 1500, lerp(3.3, 3.5, ease(t / d)), t, { pose: "nega", fala: 1, olhar: [[0, 0.6], [0.9, -0.6]], inclina: S(t * 6) * 2.5 }), { tr: "funde" }),
  JA18(23, 27, "e no mesmo instante o galo cantou.", PEDRO18, { usa: [PEDRO18, "o galo cantou."], som: [[0.35, "vento"], [0.6, "coro"]] }),
];
POSES.noPeito18 = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
POSES.cruzados18 = (t) => ({ d: [-24, -126 + S(t * 2) * 2], e: [26, -112 + S(t * 2) * 2], frente: 1 });
