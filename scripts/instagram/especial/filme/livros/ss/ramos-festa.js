// inclui: ../mc/11-ramos.js
// de João 12, Lucas 19 e Mateus 21: a festa do povo, o choro sobre a cidade e a entrada
const LARGO = VISTA[0] !== 0;
const cena = (ref, f, t, d, o = {}) => ({ f, ref, t, d, ...o });
const zum = (t, d, a, b, x = 540, y = 790) => [x, y, lerp(a, b, ease(t / d))];
const FARISEUS = [
  { tunica: "#efe3c8", manto: "#46588a", turbante: "#f7efdc", faixa: "#46588a", cabelo: "#6b5a4a", pele: 0, barba: 2 },
  { tunica: "#dccfa6", manto: "#6a4f7a", turbante: "#efe6d0", faixa: "#6a4f7a", cabelo: "#2a1a0c", pele: 3, barba: 1 },
  { tunica: "#d8d2e0", manto: "#4f6f62", turbante: "#e9dcc0", faixa: "#4f6f62", cabelo: "#d9d2c4", pele: 0, barba: 2 },
];
const fari = (i, x, y, s, t, o = {}) => P("fariseu", x, y, s, t, { k: i * 2.3 + 1, cara: "serio", ...o, roupa: FARISEUS[i % 3] });
const trouxa = (s = 1, cor = "#c9824a") => g(0, 0, s, `<path d="M-46 0 Q-66 -56 -14 -72 H14 Q66 -56 46 0 Q0 16 -46 0Z" fill="${cor}"/><path d="M-16 -72 q-22 -24 -2 -30 q18 6 18 26 q4 -24 22 -24 q14 10 -6 30Z" fill="${cor}"/><path d="M-44 -22 Q0 -8 46 -26" stroke="#fff" stroke-opacity=".4" stroke-width="7" fill="none"/>`);
const ecos = (x, y, t, n = 4, l = 1, cor = "#fff6d0", alt = 1) => vezes(n, (i) => { const u = (t * 0.8 + i / n) % 1, r = (50 + 230 * u) * alt; return `<path d="M${n1(x + l * r * 0.72)} ${n1(y - r * 0.7)} Q${n1(x + l * r * 1.25)} ${n1(y)} ${n1(x + l * r * 0.72)} ${n1(y + r * 0.45)}" stroke="${cor}" stroke-width="${n1(10 * (1 - u) + 3)}" fill="none" stroke-linecap="round" opacity="${(0.9 * S(u * PI)).toFixed(2)}"/>`; });
const familia = (t, x, y, s) => P("homem", x, y, s, t, { anda: "anda", pose: "carrega", cara: "riso", olhar: 0.5, k: 2 }) + g(x + 6 * s, y - 60 * s, 0.62 * s, trouxa()) + P("mulher", x - 130 * s, y + 12, s * 0.96, t, { anda: "anda", cara: "riso", colo: { acordado: 1 }, olhar: 0.5, k: 4 }) + P("menina", x + 112 * s, y + 20, s, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.5, k: 6 });
// casa com janela onde aparece alguém
const casaJanela = (id, x, y, s, cor, cabeca, u, t) => g(x, y, s, `<rect x="-150" y="-520" width="300" height="530" rx="8" fill="${cor}"/><rect x="70" y="-520" width="80" height="530" fill="#000" opacity=".07"/><rect x="-164" y="-540" width="328" height="30" rx="9" fill="#a57b52"/><path d="M-44 8 V-120 Q0 -176 44 -120 V8Z" fill="#7a4a2a"/><rect x="-96" y="-452" width="192" height="196" rx="24" fill="#4a2f22"/><clipPath id="${id}"><rect x="-96" y="-640" width="192" height="384" rx="24"/></clipPath><g clip-path="url(#${id})">${g(0, -196 + 250 * (1 - u), 1.05, cabeca)}</g><rect x="-112" y="-266" width="224" height="26" rx="9" fill="#a57b52"/><path d="M${n1(-96 - 70 * u)} -452 h${n1(18 + 52 * u)} v196 h-${n1(18 + 52 * u)}Z M${n1(96 + 70 * u)} -452 h-${n1(18 + 52 * u)} v196 h${n1(18 + 52 * u)}Z" fill="#5f8f8a"/>`);
const muralhaDeTras = (c, t, n = "ouro") => campo(c, t, n, { cidade: [560, 880, 1.25] });
const nevoa = (t, u, y = 760, cor = "#c9a08a") => vezes(9, (i) => { const l = i % 2 ? 1 : -1; return op(cl(u * 1.4 - (i % 4) * 0.1), nuvem(330 + l * lerp(1100, 120 + (i % 3) * 150, u) + S(t * 0.7 + i) * 16, y - 90 + (i % 4) * 62, 1.9, 0.94, i % 3 ? cor : "#dcb8a0")); });

const planos = [
  cena("Mc 11,4", "mc4b", "no cruzamento,", (t, d) => {
    const u = t / d, c = [540, 800, lerp(1.12, 1.02, ease(u))];
    return vila(c, t, "dia", { casas: [-560, -240, 1290, 1600] }) + cam(c, `<path d="M-1200 1170 H2300 V1290 H-1200Z M330 1070 H600 L820 1700 H60Z" fill="#f8ead0" opacity=".8"/>` + P("mulher", lerp(-330, 120, u), 1175, 1.7, t, { anda: "anda", pose: "procura", cara: "feliz", olhar: 0.5 }) + g(lerp(-330, 120, u) + 6, 1175 - 308 * 1.7, 0.7, cesto(vezes(4, (i) => `<circle cx="${-45 + i * 30}" cy="-44" r="22" fill="${["#e2583e", "#f0a93a"][i % 2]}"/>`))) + casaDoAsno(840, 1090, 1.15) + g(905, 1190, 1.2, estaca) + corda(905, 1045, 700, 925, 90) + g(745, 1220, 1.75, vira(burrico(t, { orelha: 20 * S(t * 5), baixa: 9 * S(t * 3) }))) + P("menino2", lerp(-120, 420, u), 1300, 1.95, t, { anda: "corre", pose: "abre", cara: "riso", olhar: 0.6 }) + g(lerp(120, 660, u), 1305, 1.25, galinha(t, 1, { anda: 1 })) + P("idoso", lerp(1380, 1140, u), 1210, 1.8, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.5, k: 5 }));
  }, { som: [[0.1, "risada"], [0.5, "passos"]] }),

  // João 12: a multidão
  cena("Jo 12,12", "jo12a", "uma grande multidão,", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 1.35], [d, 540, 770, 0.98]]), x = t * 46;
    return campo(c, t, "ouro", { cidade: [820, 850, 0.72] }) + cam(c, `<g transform="translate(${n1(x)} 0)">${plateia(t, 960, 1120, 5, 0.72, 1.15, { bracos: 0, pula: 9 })}</g>` + [["homem2", -300], ["idosa", -90], ["homem", 130], ["mulher2", 350], ["menino", 560], ["idoso", 780], ["mulher", 1000], ["menina2", 1230]].map(([n, px], i) => P(n, px + x * 1.4 - 60, 1225 + (i % 2) * 30, 1.75, t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: S(t * 2 + i) * 0.6, k: i * 1.7 })).join(""));
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "passos"]] }),
  cena("Jo 12,12", "jo12a", "que tinha vindo para a festa,", (t, d) => {
    const x = 470 + t * 90, c = [540 + t * 40, 790, 1.04];
    return campo(c, t, "ouro", { cidade: [900, 850, 0.8] }) + cam(c, plateia(t, 1040, 1080, 2, 0.8, 0.95, { bracos: 0 }) + g(x - 660, 1210, 1.6, burrico(t, { anda: 1, mantas: ["#7a5aa0"] })) + g(x - 670, 985, 0.95, trouxa(1, "#e0a63a")) + g(x - 600, 985, 0.85, trouxa(1, "#5f9a8a")) + P("idoso", x - 420, 1205, 1.9, t, { anda: "anda", cara: "riso", olhar: 0.5, k: 9 }) + familia(t, x + 60, 1230, 2.05) + g(x + 470, 1255, 1.15, ovelha(t * 2)));
  }, { som: [[0.2, "passos"], [1, "risada"]] }),
  cena("Jo 12,12", "jo12b", "ouviu dizer que Jesus estava chegando a Jerusalém.", (t, d) => {
    const c = chaves(t, [[0, 360, 800, 1.14], [d, 700, 790, 1.06]]), l = [["homem", 60, 0], ["idosa", 330, 0.55], ["homem2", 610, 1.1], ["mulher2", 890, 1.65]];
    return porta(c, t, "ouro", { luzPorta: 0.7 }) + cam(c, plateia(t, 1040, 1080, 2, 0.8, 0.95, { bracos: 0 }) + l.map(([n, x, q], i) => P(n, x, 1225 + (i % 2) * 16, 2.15, t, { pose: [[0, "maos"], [q, i % 2 ? "ouvido" : "cochicha"], [q + 0.6, i === 3 ? "alegria" : "cochicha"]], cara: [[0, "feliz"], [q, "surpresa"], [q + 0.5, "riso"]], fala: [[0, 0], [q + 0.35, 1], [q + 1, 0]], olhar: [[0, i ? -0.6 : 0.6], [q + 0.4, 0.8]], k: i * 2 + 1 })).join("") + P("menino", 1160, 1250 + salto(t, 2, 90, 0.5), 2.05, t, { pose: [[0, "maos"], [1.95, "alegria"]], cara: [[0, "feliz"], [1.9, "riso"]], olhar: -0.5, k: 6 })) + l.map(([, x, q]) => (t > q + 0.3 && t < q + 1 ? ecos(540 + (x + 130 - c[0]) * c[2], 740, t - q, 3, 1, "#fff6d0", 0.4) : "")).join("");
  }, { tr: "funde", som: [[0.4, "vento"], [2, "risada"]] }),
  cena("Jo 12,13", "jo13a", "Tomaram ramos de palmeira", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), h = 0.5;
    return ruaDeFesta(c, t) + cam(c, g(-60, 1190, 2.2, palmeira(t)) + g(1160, 1190, 2.3, palmeira(t, 2)) + vezes(7, (i) => palmaNoChao(230 + i * 80, 1230 + (i % 3) * 26, 1.05, 70 + i * 9)) + [["mulher", 200, 0.1], ["homem", 470, 0.45], ["mulher2", 740, 0.8], ["menina", 980, 0.3]].map(([n, x, q], i) => P(n, x, 1240 + (i % 2) * 14, i === 3 ? 2.2 : 2.1, t, { pose: [[0, "oferece"], [h + q, "balancaRamo"]], cara: "riso", olhar: 0.4, cima: [[0, -0.7], [h + q, 0.4]], tomba: 9 * (1 - ease((t - q - 0.2) / 0.4)), k: i * 2, mao: g(0, 0, 0.72, palma(1, t < h + q ? 60 : -24 + S(t * 8 + i) * 16)) })).join(""));
  }, { tr: "funde", som: [[0.3, "vento"], [0.9, "risada"]] }),
  cena("Jo 12,13", "jo13a", "e saíram ao seu encontro, clamando:", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 860, 1.22], [d, 540, 800, 1]]), l = [["homem", 0, -300], ["mulher", 0.05, 250], ["idosa", 0.2, -110], ["homem2", 0.12, 420], ["mulher2", 0.3, 90]];
    return porta(c, t, "ouro", { luzPorta: 0.95 }) + cam(c, plateia(t, 1070, 1082, 1, 0.6, 0.6, { boca: "a" }) + l.map(([n, q, dx], i) => { const v = cl((u - q * 0.5) * 1.5); return [v, comRamo(n, 540 + dx * v * 1.45, lerp(1082, 1240, v), lerp(0.9, 2.1, v), t, { anda: "corre", fala: 1, k: i * 2, olhar: 0 })]; }).sort((a, b) => a[0] - b[0]).map((p) => p[1]).join("") + ["menino2", "menina"].map((n, i) => P(n, lerp(540, i ? 720 : 300, u), lerp(1100, 1330, u), lerp(1.2, 2.3, u), t, { anda: "corre", pose: "alegria", cara: "riso", fala: 2, k: i * 3 + 1, olhar: 0 })).join(""));
  }, { som: [[0.1, "passos"], [0.7, "risada"]] }),

  // Lucas 19: os fariseus
  cena("Lc 19,39", "lc39a", "Então alguns fariseus", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), r = S(t * 5);
    return campo(c, t, "ouro") + cam(c, plateia(t, 1000, 1090, 3, 0.85, 1.05, { boca: "a" }) + fari(2, 250, 1220, 2.15, t, { pose: "cruzados", olhar: 0.6 }) + fari(1, 830, 1220, 2.15, t, { dir: -1, pose: "queixo", olhar: 0.6 }) + fari(0, 540, 1240, 2.4, t, { pose: "cruzados", olhar: [[0, -0.7], [0.8, 0.7]] }) + P("menina2", 20, 1300, 2.1, t, { pose: "alegria", cara: "riso", fala: 1, k: 2 }) + P("menino", 1060, 1300, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", fala: 1, k: 5 }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  cena("Lc 19,39", "lc39a", "que estavam no meio do povo lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.08, 1.02), u = sai(t / 1.1);
    return ruaDeFesta(c, t) + cam(c, plateia(t, 1000, 1080, 3, 0.8, 1, { boca: "a" }) + clarao(330, 850, 520, 0.7) + montado(lerp(120, 270, u), 1225, 1.95, t, { anda: u < 0.95 ? 1 : 0, cara: "feliz", olhar: 0.7 }) + fari(2, lerp(1420, 1150, u), 1210, 1.95, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "maos", olhar: 0.7 }) + fari(0, lerp(1190, 890, u), 1235, 2.15, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : [[0, "pare"]], fala: [[0, 0], [1.2, 1]], olhar: 0.7, cima: 0.4 }));
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  cena("Lc 19,39", "lc39b", "“Mestre, repreende os teus discípulos.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return campo([540, 760, 1.2], t, "ouro") + cam(c, plateia(t, 1000, 1060, 2, 0.95, 1.1, { boca: "a", pula: 26 }) + [["pedro", 720, 0], ["joao", 900, 1], ["andre", 1080, 2], ["tiago", 1270, 3]].map(([n, x, i]) => ap(n, x, 1190 + salto((t + i * 0.13) % 0.55, 0, 50, 0.55), 1.9, t, { pose: "alegria", fala: 2, cara: "riso", olhar: S(t * 3 + i) * 0.5, cima: 0.4 })).join("") + fari(0, 330, 1330, 2.75, t, { pose: [[0, "maos"], [0.5, "aponta"]], fala: 1, cara: "bravo", olhar: [[0, -0.6], [0.6, 0.5], [1.5, -0.6]] }));
  }, { som: [[0.4, "risada"]] }),
  cena("Lc 19,40", "lc40", "Ele lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 560);
    return campo([540, 760, 1.2], t, "ouro") + cam(c, plateia(t, 1000, 1060, 2, 0.95, 1.1, {}) + clarao(420, 780, 760, 0.8) + montado(420, 1290, 2.5, t, { cara: [[0, "feliz"], [0.4, "serio"]], pose: [[0, "redea"], [0.45, "bencao"]], fala: [[0, 0], [0.6, 1]], olhar: 0.7 }) + fari(0, 950, 1300, 2.2, t, { dir: -1, pose: "peito", olhar: 0.7, cima: 0.5, cara: "surpresa" }));
  }, { tr: "funde" }),
  cena("Lc 19,40", "lc40", "“Eu vos digo: se eles se calarem,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 830), h = 0.7, v = ease((t - h) / 0.5);
    return campo(c, t, "ouro") + multiplica("#b59ac0", 0.35 * v) + cam(c, plateia(t, 1000, 1080, 3, 0.85, 1.05, { bracos: v < 0.4 ? 1 : 0, pula: 14 * (1 - v), boca: v < 0.4 ? "a" : undefined }) + [["menino", 150, 1], ["menina", 410, 1], ["menino2", 680, -1], ["menina2", 940, -1]].map(([n, x, e], i) => P(n, x, 1290, 2.35, t, { dir: e, k: i * 2, pose: [[0, "balancaRamo"], [h + i * 0.08, "tapa11"]], cara: [[0, "riso"], [h + i * 0.08, "surpresa"]], fala: [[0, 2], [h, 0]], olhar: [[0, 0], [1.3, 0.7], [2, -0.7]], mao: t < h + i * 0.08 ? g(0, 0, 0.72, palma(1, S(t * 8) * 16 - 24)) : "" })).join(""));
  }, { som: [[0.1, "risada"], [0.9, "vento"]] }),
  cena("Lc 19,40", "lc40", "as próprias pedras gritarão.”", (t, d) => {
    const [a, b] = treme(t, 4), c = [540 + a, 850 + b, lerp(1.1, 1.22, t / d)], l = [[150, 1190, 1, 0], [560, 1215, 1.5, 1], [960, 1195, 1.05, 2], [-250, 1200, 1.2, 3], [1350, 1200, 1.2, 4]];
    return campo(c, t, "ouro", { semArvore: 1 }) + cam(c, clarao(540, 1010, 800, 0.9) + raios(540, 1050, 1000, t, 26, 0.4) + l.map(([x, y, s, k]) => { const p = S(t * 26 + k * 2); return g(x, y - Math.abs(S(t * 11 + k)) * 16, [s * (1 + p * 0.03), s * (1 - p * 0.04)], pedra() + `<path d="M-96 -62 l26 18 l-10 24 M70 -86 l-12 30 l24 20 l-8 26 M-20 -100 l10 26 l-18 18" stroke="#ffe28a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, p * 3) + clarao(x, y - 50 * s, 170 * s, 0.7) + ecos(x + 60 * s, y - 130 * s, t + k * 0.3, 3, 1) + ecos(x - 60 * s, y - 130 * s, t + k * 0.3 + 0.2, 3, -1); }).join("") + g(330, 960 + salto(t, 0.4, 130, 0.6), 1, ave(t, "#8a5a3c")) + g(790, 870 + salto(t, 0.8, 120, 0.6), 0.9, ave(t, "#fff", 3)));
  }, { tr: "luz", som: [[0, "batida"], [0.3, "coro"], [0.7, "batida"]] }),

  // Lucas 19: Jesus chora
  cena("Lc 19,41", "lc41", "Quando chegou perto e viu a cidade,", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 320, 830, 1.2], [d, 580, 790, 1]]);
    return campo(c, t, "tarde", { cidade: [900, 900, 1.35], luz: 0.4, semArvore: 1 }) + cam(c, g(-160, 1150, 1.5, oliveira(t, 1, OLIVA.tarde)) + clarao(300, 860, 520, 0.6) + montado(lerp(140, 290, u), 1235, 2.05, t, { anda: u < 0.96 ? 1 : 0, cara: [[0, "feliz"], [d * 0.62, "triste"]], olhar: 0.7, cima: 0.2 }) + g(1230, 1160, 1.5, oliveira(t, 3, OLIVA.tarde)));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"], [1.2, "vento"]] }),
  cena("Lc 19,41", "lc41", "Jesus chorou sobre ela, dizendo:", (t, d) => campo([700, 760, 1.35], t, "tarde", { cidade: [980, 860, 1], luz: 0.5, semArvore: 1 }) + clarao(500, 780, 860, 0.7) + P("jesus", 500, 1500, lerp(3.35, 3.6, ease(t / d)), t, { pose: "peito", cara: "triste", lagrima: 1, olhar: [[0, 0.7], [1.2, 0.5]], cima: [[0, 0.1], [1.3, -0.4]], inclina: 3 }), { som: [[0.4, "vento"]] }),
  cena("Lc 19,42", "lc42a", "“Ah, se ao menos neste dia que agora te foi dado", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.08, ease(u))];
    return campo(c, t, "tarde", { cidade: [540, 830, 1.35], luz: 0.6, semArvore: 1, atras: cam(c, clarao(540, 500, 720, 0.9) + `<circle cx="540" cy="${n1(lerp(430, 520, u))}" r="84" fill="#ffe3a0"/>`, 0.2) }) + cam(c, clarao(540, 960, 420, 0.7) + P("jesus", 540, 1290, 2.3, t, { pose: [[0, "peito"], [0.7, "ombros"]], cara: "triste", lagrima: 1, fala: 1, olhar: [[0, -0.5], [1.6, 0.5]] }) + ap("pedro", 130, 1310, 2, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + ap("joao", 950, 1310, 2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }));
  }, {}),
  cena("Lc 19,42", "lc42a", "também tu conhecesses o que te pode trazer a paz!", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.1), a = ease((t - 0.5) / 0.7);
    return vila(c, t, "ouro") + cam(c, clarao(540, 760, 900, 0.8) + raios(540, 560, 1100, t, 26, 0.35) + P("homem", lerp(180, 395, a), 1220, 2.2, t, { pose: [[0, "estende"], [0.8, "abraco"]], cara: [[0, "feliz"], [0.9, "riso"]], olhar: 0.7, roupa: { tunica: "#d98a4a", manto: "#4f7f9a" } }) + P("homem2", lerp(900, 675, a), 1220, 2.15, t, { dir: -1, pose: [[0, "estende"], [0.8, "abraco"]], cara: [[0, "feliz"], [1, "riso"]], olhar: 0.7, k: 4 }) + P("idosa", -120, 1215, 1.9, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + P("menina", 960, 1270, 2, t, { dir: -1, pose: "alegria", cara: "riso", cima: 0.7, k: 3 }) + P("menino2", 130, 1275, 2, t, { pose: "alegria", cara: "riso", cima: 0.7, k: 6 })) + g(lerp(120, 560, u), 430 - 70 * S(u * PI), 1.6, ave(t) + g(56, 0, 0.45, ramoOliva(1, 70)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  cena("Lc 19,42", "lc42b", "Mas agora isso está escondido aos teus olhos.”", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.06, 1);
    return campo(c, t, "tarde", { cidade: [700, 860, 1.25], luz: 0.5, semArvore: 1 }) + nevoa(t, u, 730) + multiplica("#8a6a90", 0.35 * u) + cam(c, clarao(260, 860, 520, 0.7) + P("jesus", 260, 1300, 2.6, t, { pose: [[0, "leva"], [1.3, "peito"]], cara: "triste", lagrima: 1, fala: 1, olhar: 0.7, cima: [[0, 0.2], [2, -0.3]] }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),

  // Mateus 21: a entrada
  cena("Mt 21,10", "mt10", "Quando ele entrou em Jerusalém,", (t, d) => {
    const u = t / d, c = zum(t, d, 1.02, 1.14, 540, 860);
    return porta(c, t, "ouro", { luzPorta: 0.95 }) + cam(c, plateia(t, 1075, 1095, 1, 0.8, 0.8, { boca: "a" }) + vezes(8, (i) => (i % 2 ? palmaNoChao(230 + i * 90, 1200 + i * 14, 0.8, 84) : capaNoChao(220 + i * 90, 1190 + i * 16, 0.8, CAPAS[i]))) + clarao(540, 880, 560, 0.85) + montado(lerp(430, 520, u), lerp(1230, 1180, u), lerp(2, 1.7, u), t, { anda: 1, cara: "feliz", olhar: 0.4 }) + comRamo("mulher2", 110, 1250, 2, t, { fala: 1, k: 2 }) + comRamo("homem", 965, 1250, 2, t, { dir: -1, fala: 1, k: 5 }) + comRamo("menina2", -190, 1270, 2, t, { fala: 1, k: 7 }) + comRamo("idosa", 1260, 1240, 1.9, t, { dir: -1, fala: 1, k: 8 }));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "porta"], [0.5, "coro"]] }),
  cena("Mt 21,10", "mt10", "a cidade inteira ficou agitada,", (t, d) => {
    const c = chaves(t, [[0, 440, 780, 1.08], [d, 640, 780, 1]]), k = (q) => pop(t, q, 0.35), o = (e, kk) => ({ dir: e, pose: "maos", cara: "surpresa", fala: 1, olhar: S(t * 4 + kk) * 0.8, k: kk });
    return vila(c, t, "ouro", { casas: [] }) + cam(c, casaJanela("r1", 190, 1100, 1.35, "#f4d79c", boneco({ tipo: "mulher", ...o(1, 1) }, t), k(0.1), t) + casaJanela("r2", 640, 1100, 1.42, "#edc88c", boneco({ tipo: "idoso", ...o(-1, 3) }, t), k(0.4), t) + casaJanela("r3", 1090, 1100, 1.35, "#f0cd90", boneco({ tipo: "homem2", ...o(-1, 5) }, t), k(0.7), t) + casaJanela("r4", -270, 1100, 1.35, "#e3b87a", boneco({ tipo: "idosa", ...o(1, 7) }, t), k(0.3), t) + casaJanela("r5", 1540, 1100, 1.35, "#e3b87a", boneco({ tipo: "mulher2", ...o(-1, 8) }, t), k(0.6), t) + P("homem", lerp(-420, 820, t / d), 1230, 1.75, t, { anda: "corre", cara: "surpresa", olhar: 0.5, k: 2 }) + P("menino2", lerp(1300, 200, t / d), 1290, 1.85, t, { dir: -1, anda: "corre", cara: "riso", olhar: 0.5 }) + [0, 1, 2].map((i) => g(lerp(240, 900, t / d) + i * 80, 1300 + salto((t + i * 0.2) % 0.6, 0, 70, 0.6), 1.15, galinha(t, i * 2, { anda: 1, cor: ["#f3e6cf", "#d98f5a", "#8a5a3c"][i] }))).join(""));
  }, { som: [[0.1, "batida"], [0.4, "porta"], [0.8, "passos"]] }),
  cena("Mt 21,10", "mt10", "e perguntavam: “Quem é este?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return vila(c, t, "ouro") + cam(c, plateia(t, 1040, 1080, 2, 0.85, 1, { bracos: 0 }) + P("homem2", 270, 1240, 2.35, t, { pose: [[0, "queixo"], [0.8, "ombros"]], fala: [[0, 0], [0.8, 1]], cara: "surpresa", olhar: 0.6 }) + P("idosa", 560, 1260, 2.3, t, { pose: [[0, "cochicha"]], cara: "surpresa", olhar: [[0, -0.7], [1.2, 0.7]], fala: 1, k: 3 }) + P("homem", 850, 1240, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.6, "ombros"]], cara: "surpresa", olhar: 0.6, k: 5, fala: [[0, 0], [1.1, 1]] })) + pergunta(300, 420, 190, t, 0.7) + pergunta(850, 400, 160, t, 1);
  }, { som: [[0.7, "batida"]] }),
  cena("Mt 21,11", "mt11", "E o povo respondia:", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return porta(c, t, "ouro") + cam(c, plateia(t, 1000, 1110, 3, 0.9, 1.15, { boca: "a", pula: 26 }) + [["menina2", 130], ["mulher", 400], ["homem", 680], ["menino", 950]].map(([n, x], i) => (i === 3 ? (a, b, c2, e, f2, o) => P(a, b, c2, e, f2, { pose: "alegria", cara: "riso", ...o }) : comRamo)(n, x, 1265 + salto((t + i * 0.15) % 0.55, 0, 44, 0.55), 2.15, t, { dir: x < 540 ? 1 : -1, fala: [[0, 0], [0.4, 2]], k: i * 2 })).join(""));
  }, { tr: "funde", som: [[0.2, "coro"], [0.6, "risada"]] }),
  cena("Mt 21,11", "mt11", "“Este é Jesus,", (t, d) => campo([540, 770, 1.3], t, "ouro") + clarao(520, 780, 980, 1) + raios(520, 740, 1300, t, 30, 0.5) + cam(zum(t, d, 1, 1.08, 540, 760), plateia(t, 1060, 1110, 2, 1.1, 1.3, { boca: "a" }) + montado(500, 1460, 3, t, { anda: 1, cara: "riso", olhar: [[0, 0.5], [0.8, -0.2]] })) + letreiro("Jesus", LARGO ? -30 : 540, LARGO ? 480 : 235, 150, t, 0.15, OURO), { tr: "luz", som: [[0.1, "coro"]] }),
  cena("Mt 21,11", "mt11", "o profeta de Nazaré da Galileia.”", (t, d) => {
    const u = pop(t, 0.3, 0.45), c = zum(t, d, 1.02, 1.08);
    return porta([540, 780, 1.06], t, "ouro") + cam(c, P("menina", 700, 830, 1.9, t, { dir: -1, pose: "alegria", fala: 2, cara: "riso", olhar: 0.3 }) + P("homem", 690, 1240, 2.35, t, { dir: -1, pose: "segura11", fala: 1, cara: "riso", olhar: 0.6 }) + P("idoso", 180, 1250, 2.2, t, { pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.4 })) + bolha(270, 440, 0.95 * u, `<clipPath id="nz"><rect x="-206" y="-146" width="412" height="282" rx="108"/></clipPath><g clip-path="url(#nz)"><rect x="-220" y="-160" width="440" height="320" fill="#a4dcf5"/><path d="M-220 40 Q-60 -60 60 -40 Q160 -20 220 30 V160 H-220Z" fill="#a7d58c"/>${vezes(6, (i) => g(-130 + i * 52, 26 - (i % 3) * 22, 0.34, casa(170, 180 + (i % 2) * 50, "#fbeecb")))}<path d="M-220 90 Q0 66 220 92 V160 H-220Z" fill="#84c072"/>${g(-150, 110, 0.4, arvore(t))}${g(150, 112, 0.4, arvore(t, 2))}</g><text y="126" text-anchor="middle" font-family="Literata" font-weight="700" font-size="66" fill="#fff" stroke="#2a1608" stroke-width="12" paint-order="stroke">Nazaré</text>`, 1);
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  cena("Jo 12,13", "jo13b", "Bendito seja o Rei de Israel,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 800);
    return porta([540, 780, 1.1], t, "ouro", { luzPorta: 0.9 }) + cam(c, plateia(t, 1040, 1090, 2, 0.85, 1, { boca: "a", pula: 18 }) + clarao(540, 820, 760, 0.95) + raios(540, 780, 1100, t, 26, 0.4) + montado(500, 1270, 2.35, t, { anda: 1, cara: "riso", pose: [[0, "redea"], [0.7, "bencao"]], olhar: [[0, 0.6], [1.1, -0.4]] }) + comRamo("homem2", 60, 1290, 2.25, t, { fala: 2, k: 3 }) + comRamo("mulher2", 1010, 1290, 2.25, t, { dir: -1, fala: 2, k: 6 }) + comRamo("menino", -250, 1300, 2.2, t, { fala: 2, k: 8 }) + comRamo("idosa", 1310, 1290, 2.1, t, { dir: -1, fala: 1, k: 1 }));
  }, { som: [[0.1, "coro"], [0.5, "risada"]] }),
];
POSES.tapa11 = () => ({ d: [16, -196], e: [-16, -196], frente: 1 });
POSES.segura11 = (t) => ({ d: [60, -276 + S(t * 3) * 2], e: [-60, -276 + S(t * 3) * 2] });
