// inclui: pecas-confissao.js
const TITULO = "Sete obras de misericórdia";
const POBRE = { tunica: "#a59a82", manto: "#857a60", faixa: "#6b5f49", turbante: undefined };
const pobre = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { ...o, roupa: { ...POBRE, pele: 1, ...(o.roupa ?? {}) } });
const rua = (c, t, n = "dia", luz = 0, chao = "#d9b27e") => cam(c, ceu(n), 0.08) + (n === "noite" || n === "madrugada" ? cam(c, estrelas(t, 50, 800), 0.12) : cam(c, nuvem(-60 + t * 14, 300, 0.9, n === "tempestade" ? 0.6 : 0.95) + nuvem(720 + t * 9, 210, 0.8, n === "tempestade" ? 0.6 : 0.95), 0.2)) + cam(c, vezes(8, (i) => g(-420 + i * 250, 1060, 1.15, casa(210, 330 + (i % 3) * 70, (n === "noite" ? ["#6d6590", "#7c7192", "#5f5a86"] : n === "tempestade" ? ["#8d8794", "#7f7a8a", "#9a92a0"] : ["#e0c08e", "#e8cda0", "#d4a877"])[i % 3], { luz: luz * (i % 2 ? 0.9 : 0.6) }))), 0.7) + cam(c, `<path d="M-900 1080 H2100 V2400 H-900Z" fill="${n === "noite" ? "#4b4772" : n === "tempestade" ? "#77727f" : chao}"/>${vezes(16, (i) => `<ellipse cx="${-500 + i * 150}" cy="${1130 + (i % 4) * 50}" rx="54" ry="11" fill="#000" opacity=".06"/>`)}`);
const parede = (t, cor = "#e6bd86", chao = "#b5834f") => ret(cor) + vezes(20, (i) => `<rect x="${-80 + (i % 4) * 330 + (Math.floor(i / 4) % 2) * 150}" y="${100 + Math.floor(i / 4) * 220}" width="250" height="92" rx="16" fill="#000" opacity=".05"/>`) + `<rect x="-100" y="1140" width="1300" height="900" fill="${chao}"/>`;
const porta = (id, x, y, s, u, dentro = "") => g(x, y, s, `<path d="M-150 0 V-340 Q0 -500 150 -340 V0Z" fill="#ffcf70"/><clipPath id="${id}"><path d="M-138 0 V-336 Q0 -484 138 -336 V0Z"/></clipPath><g clip-path="url(#${id})">${dentro}</g><g transform="translate(-138 0) scale(${(0.1 + 0.9 * (1 - u)).toFixed(3)} 1)"><path d="M0 0 V-336 Q138 -484 276 -336 V0Z" fill="#7d4f2a"/><path d="M70 0 V-396 M138 0 V-410 M206 0 V-396" stroke="#5c3b22" stroke-width="6"/><circle cx="240" cy="-180" r="14" fill="${OURO}"/></g><path d="M-150 0 V-340 Q0 -500 150 -340 V0" fill="none" stroke="#5c3b22" stroke-width="22"/>`);
const cela = (c, t, dentro = "") => ret("#262b4d") + cam(c, `<rect x="-500" y="-400" width="2100" height="1560" fill="#474d75"/>${vezes(35, (i) => `<rect x="${-460 + (i % 7) * 310 + (Math.floor(i / 7) % 2) * 150}" y="${-60 + Math.floor(i / 7) * 230}" width="280" height="190" rx="18" fill="#fff" opacity=".045"/>`)}<rect x="-500" y="1150" width="2100" height="1300" fill="#30355a"/><path d="M700 560 V400 Q790 310 880 400 V560Z" fill="#9db4ee"/><path d="M740 330 V560 M790 320 V560 M840 330 V560" stroke="#262b4d" stroke-width="13"/>` + feixe(790, 480, 520, 1200, 80, 230, 0.35) + dentro);
const poco = (t) => `<path d="M-150 0 V-110 Q0 -150 150 -110 V0 Q0 40 -150 0Z" fill="#a79c90"/>${vezes(8, (i) => `<rect x="${-140 + (i % 4) * 72}" y="${-92 + Math.floor(i / 4) * 44}" width="62" height="34" rx="10" fill="#fff" opacity=".14"/>`)}<ellipse cy="-112" rx="150" ry="34" fill="#c4bab0"/><ellipse cy="-112" rx="118" ry="22" fill="#2d84b5"/><path d="M-130 -110 V-420 M130 -110 V-420" stroke="#7d5230" stroke-width="20"/><path d="M-190 -400 L0 -500 L190 -400Z" fill="#a56d3f"/><path d="M-120 -350 H120" stroke="#6b4426" stroke-width="18"/><path d="M10 -350 V-150" stroke="#d9c7a0" stroke-width="7"/>`;
const jarra = (cor = "#c9663f") => `<path d="M-26 -60 H26 L20 -40 Q56 -10 40 36 Q0 58 -40 36 Q-56 -10 -20 -40Z" fill="${cor}"/><path d="M26 -46 Q62 -36 42 4" stroke="${cor}" stroke-width="11" fill="none"/><path d="M-42 6 Q0 22 42 6" stroke="#fff3da" stroke-width="6" fill="none" opacity=".7"/>`;
const jorra = (x, y, y2, t, l = 18) => `<path d="M${x} ${y} Q${n1(x + 20 + S(t * 20) * 3)} ${y + 20} ${x + 24} ${y2}" stroke="#7cc8ee" stroke-width="${n1(l + S(t * 25) * 3)}" fill="none" stroke-linecap="round"/><path d="M${x + 4} ${y + 8} Q${x + 22} ${y + 26} ${x + 26} ${y2}" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const tigela = (c = "") => `<path d="M-52 -14 H52 Q46 36 0 38 Q-46 36 -52 -14Z" fill="#a8643a"/><ellipse cy="-14" rx="52" ry="12" fill="#7d4526"/>${c}`;
const trouxa = `<path d="M-50 20 Q-70 -50 0 -56 Q70 -50 50 20 Q0 44 -50 20Z" fill="#3f7a86"/><path d="M-52 -8 Q0 16 52 -12 M-44 22 Q0 40 44 18 M-30 -44 Q-44 -8 -26 34 M28 -46 Q44 -8 26 32 M0 -56 V40" stroke="#8fc4c9" stroke-width="5" fill="none"/><path d="M0 -52 Q-46 -84 -40 -50 Q-20 -44 0 -52 Q46 -84 40 -50 Q20 -44 0 -52Z" fill="#2f5f69"/><circle cy="-52" r="12" fill="#2f5f69"/>`;
const frio = (t, k = 0) => S(t * 42 + k) * 5;
const selo = (n, t, x = 130, y = 330) => numero(n, x, y, 1.05 * pop(t, 0.05, 0.4));
const sepultura = (x, y, s, t) => g(x, y, s, `<path d="M-230 0 Q-200 -86 0 -92 Q200 -86 230 0Z" fill="#9a6b46"/><path d="M-230 0 Q-200 -86 0 -92 Q-120 -50 -130 0Z" fill="#fff" opacity=".1"/><path d="M0 -80 V-440 M-104 -326 H104" stroke="#7d4f2a" stroke-width="34" stroke-linecap="round"/>`) + g(x - 90 * s, y - 40 * s, 1.1, flor(t, 1, "#fff", 1)) + g(x + 90 * s, y - 40 * s, 1.1, flor(t, 3, "#ffe08a", 1));

const planos = [
  { f: 0, t: "Você conhece as sete obras de misericórdia do corpo?", limpo: 1, som: [[0.3, "passos"], [1.4, "coro"]], d: abertura("Sete obras", "de misericórdia", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 1050), u = sai(t / 1.3);
    return rua([c[0], c[1] - 180, c[2]], t, "tarde", 0.6) + cam(c, `<rect x="-900" y="1260" width="2900" height="1300" fill="#d9b27e"/>` + clarao(640, 1180, 620, 0.8) + pobre(780, 1600, 2.6, t, { dir: -1, pose: [[0, "colo"], [1.2, "maos"]], cara: [[0, "triste"], [1.2, "riso"]], olhar: 0.6, k: 6 }) + P("menina2", lerp(-100, 330, u), 1620, 3, t, { anda: u < 0.97 ? "anda" : 0, pose: "oferece", cara: "feliz", olhar: 0.7, cima: 0.3, mao: g(18, -12, 1.2, pao(1.1)) }));
  }, "Quaresma em desenho") },
  Q(1, "São gestos de amor", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, clarao(540, 760, 620, 0.7) + P("menina2", 540, 1260, 3.8, t, { cara: "riso", olhar: 0, pose: "peito", k: 4 }) + coracao(850, 600, 1.7 * pop(t, 0.3), t));
  }, { tr: "luz", som: [[0.3, "estouro"]] }),
  Q(1, "para socorrer quem precisa.", (t, d) => {
    const x = lerp(130, 330, sai(t / 1)), c = zoom(t, d, 1, 1.12, 540, 820);
    return rua(c, t, "dia") + cam(c, clarao(600, 900, 520, 0.7) + pobre(790, 1240, 2.3, t, { dir: -1, ajoelha: [[0, 1], [0.9, 1], [1.5, 0]], pose: [[0, "colo"], [0.9, "maos"]], cara: [[0, "triste"], [1, "riso"]], olhar: 0.6, cima: 0.2, k: 6 }) + P("mulher", x, 1240, 2.3, t, { anda: t < 0.95 ? "anda" : 0, pose: "estende", cara: "feliz", olhar: 0.7, k: 2 }));
  }, { som: [[0, "passos"]] }),
  Q(2, "Dar de comer a quem tem fome.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820), m = t > 0.9;
    return casaDentro(c, t) + cam(c, clarao(560, 860, 560, 0.7) + pobre(790, 1240, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7, k: 6, mao: m ? g(-4, -8, 1.2, pao(1.1)) : "" }) + P("mulher", 290, 1240, 2.4, t, { pose: m ? "maos" : "oferece", cara: "riso", olhar: 0.7, k: 2, mao: m ? "" : g(20, -14, 1.2, pao(1.1)) })) + selo(1, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.9, "risada"]] }),
  Q(3, "Dar de beber a quem tem sede.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "dia") + cam(c, g(880, 1180, 1.35, poco(t)) + clarao(380, 830, 520, 0.7) + pobre(290, 1210, 2.25, t, { ajoelha: 0.9, k: 6, pose: "oferece", cara: "riso", olhar: 0.7, cima: 0.3, mao: g(0, -10, 0.9, tigela()) }) + jorra(520, 900, 1010, t, 22) + P("menino2", 760, 1210, 2.5, t, { dir: -1, pose: "despeja", cara: "riso", olhar: 0.7, cima: 0.1, mao: g(0, -20, 0.95, jarra(), 96) })) + selo(2, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.3, "agua"]] }),
  Q(4, "Vestir quem não tem roupa.", (t, d) => {
    const v = ease((t - 0.7) / 0.5), c = zoom(t, d, 1, 1.12, 540, 820), q = t < 1.2 ? frio(t) : 0;
    return rua(c, t, "tempestade") + cam(c, clarao(360, 900, 560 * v, 0.7) + P("menino", 330 + q, 1250, 3, t, { pose: "peito", cara: [[0, "triste"], [1.1, "riso"]], olhar: 0.6, cima: 0.4, k: 5, roupa: { tunica: v > 0.6 ? "#d9a94a" : "#a59a82", manto: v > 0.6 ? "#d9a94a" : "#a59a82", faixa: v > 0.6 ? "#33507a" : "#6b5f49", pele: 0 } }) + P("homem2", 770, 1230, 2.4, t, { dir: -1, pose: [[0, "oferece"], [1.2, "peito"]], cara: "feliz", olhar: 0.7, cima: -0.4, k: 2, roupa: { manto: v > 0.05 ? "#5d86b5" : "#d9a94a" } }) + (v > 0.03 && v < 0.97 ? g(lerp(700, 330, v), lerp(900, 1050, v), 2.1, `<path d="M-60 -50 Q0 -80 60 -50 L${n1(80 + S(t * 20) * 8)} 70 Q0 96 ${n1(-80 + S(t * 18) * 8)} 70Z" fill="#d9a94a"/>`, -20 * (1 - v)) : "")) + selo(3, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.1, "vento"]] }),
  Q(5, "Acolher o peregrino.", (t, d) => {
    const u = ease((t - 0.05) / 0.45), v = ease((t - 0.5) / 0.7), c = zoom(t, d, 1, 1.12, 560, 830);
    return cam(c, parede(t, "#5f5a86", "#3f3c63") + clarao(700, 860, 900 * u, 0.95) + porta("pa", 740, 1160, 1.75, u, P("idosa", 0, 0, 1.32, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.7 })) + pobre(lerp(200, 330, v), 1210, 2.3, t, { anda: v > 0.02 && v < 0.98 ? "anda" : 0, k: 6, pose: "maos", cara: [[0, "surpresa"], [0.6, "riso"]], olhar: 0.7, cima: 0.2, roupa: { turbante: "#c9b48a", tunica: "#7f9aa0", manto: "#5a6f7a" } }) + g(110, 1230, 1.1, trouxa, -8)) + chuva(t, 45, 0.35) + selo(4, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.1, "porta"]] }),
  Q(6, "Visitar os doentes.", (t, d) => {
    const u = sai((t - 0.05) / 0.7), c = zoom(t, d, 1, 1.12, 520, 820);
    return casaDentro(c, t) + cam(c, clarao(420, 900, 620, 0.6) + g(540, 1140, 1.4, cama(deitado("idoso", t, { cara: [[0, "triste"], [0.7, "riso"]], olhar: -0.3, manta: "#c2543f" }))) + P("menina", lerp(1250, 920, u), 1270, 2.5, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: "oferece", cara: "riso", olhar: 0.7, mao: g(24, 0, 1.1, flor(t, 1, "#ff8fa6", 1) + g(-26, 6, 1, flor(t, 3, "#fff1a0", 0.9), -16) + g(28, 6, 1, flor(t, 5, "#b9a2ff", 0.9), 16)) })) + selo(5, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.1, "passos"]] }),
  Q(7, "Visitar os presos.", (t, d) => {
    const u = sai((t - 0.05) / 0.8), c = zoom(t, d, 1.08, 1, 500, 820);
    return cela(c, t, clarao(640, 900, 640 * u, 0.9) + P("homem", 270, 1210, 2.4, t, { pose: [[0, "colo"], [0.7, "estende"]], cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.7, cima: 0.1, k: 6, roupa: { ...POBRE, pele: 0 } }) + [500, 590].map((x) => `<rect x="${x}" y="200" width="24" height="1010" fill="#20243f"/>`).join("") + P("mulher", lerp(1200, 830, u), 1220, 2.4, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: "estende", cara: "riso", olhar: 0.7, k: 2, mao: g(-4, -10, 1, lamparina(t)) })) + selo(6, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.1, "passos"]] }),
  Q(8, "E sepultar os mortos.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "madrugada") + cam(c, clarao(540, 860, 620, 0.8) + sepultura(560, 1160, 1.1, t) + confessor(180, 1250, 2.2, t, { cara: "reza", pose: "ora" }) + P("mulher", 910, 1250, 2.2, t, { dir: -1, cara: [[0, "triste"], [0.9, "reza"]], pose: "ora", k: 2 })) + selo(7, t);
  }, { tr: "funde", som: [[0.05, "estouro"], [0.4, "coro"]] }),
  Q(9, "Jesus disse:", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return colinas(c, t, "ouro") + cam(c, raios(540, 740, 1100, t, 26, 0.45) + P("jesus", 540, 1240, 2.9, t, { fala: 1, cara: "feliz", olhar: 0, pose: "abre" }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(9, "“Foi a mim que o fizestes.”", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 820);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1100, t, 26, 0.45) + pobre(880, 1240, 2.1, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "peito", k: 6 }) + P("menina2", 220, 1270, 2.7, t, { cara: "riso", olhar: 0.6, cima: 0.5, pose: "maos", k: 4 }) + P("jesus", 530, 1220, 2.45, t, { fala: 1, cara: "riso", olhar: [[0, 0], [1, -0.5]], pose: "peito" }) + coracao(540, 400, 1.3 * pop(t, 0.5), t));
  }),
  Q(10, "Escolha uma para esta semana", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 820, 560, 0.7) + P("menina2", 540, 1260, 3.8, t, { cara: "feliz", olhar: [[0, -0.6], [d * 0.6, 0.6]], cima: 0.6, pose: "procura", k: 4 }));
  }, { tr: "funde" }),
  Q(10, "e comece perto de você.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 860, 560, 0.8) + P("idosa", 760, 1240, 2.3, t, { dir: -1, pose: "cobre", cara: "riso", olhar: 0.6, cima: -0.3, k: 3 }) + P("menina2", 330, 1270, 3, t, { pose: "oferece", cara: "riso", olhar: 0.7, cima: 0.5, k: 4, mao: g(18, -6, 0.95, tigela()) }) + coracao(560, 520, 1.3 * pop(t, 0.4), t));
  }, { som: [[0.5, "risada"]] }),
  { f: 11, ...fecho((t, d) => nave([540, 820, 1.06], t) + clarao(540, 800, 700, 0.8) + P("menina2", 540, 1450, 4.4, t, { cara: "reza", pose: "ora", k: 4 }), "As obras de misericórdia no app."), t: "Jesus, ensinai-nos a amar!" },
];
