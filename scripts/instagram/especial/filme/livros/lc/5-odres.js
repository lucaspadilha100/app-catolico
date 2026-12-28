// inclui: 5-pecas.js
const crucifixo5 = (s, t, o = {}) => {
  const m = o.mad ?? "#7d5230", p = o.pele ?? "#d9a981", cb = o.cabelo ?? "#5c3a1f", pn = o.pano ?? "#fdf6ea", q = 8;
  return g(0, 0, s, `<rect x="-19" y="-640" width="38" height="650" rx="5" fill="${m}"/><rect x="-206" y="-462" width="412" height="38" rx="5" fill="${m}"/>` + (o.semCorpo ? "" : `${o.halo === 0 ? "" : clarao(6, -462, 190, 0.75) + `<circle cx="6" cy="-462" r="62" fill="none" stroke="${OURO}" stroke-width="5" opacity=".95"/>`}<path d="M-30 -394 Q-88 -402 -160 -440 M30 -394 Q88 -402 160 -440" stroke="${p}" stroke-width="25" fill="none" stroke-linecap="round"/><circle cx="-164" cy="-442" r="14" fill="${p}"/><circle cx="164" cy="-442" r="14" fill="${p}"/><path d="M-26 -236 Q-26 -160 -13 -104 H15 Q26 -160 26 -236Z" fill="${p}"/><ellipse cx="2" cy="-98" rx="19" ry="13" fill="${p}"/><path d="M-42 -406 Q0 -420 42 -406 Q44 -336 30 -276 H-30 Q-44 -336 -42 -406Z" fill="${p}"/><path d="M-36 -296 Q0 -280 36 -296 L42 -216 Q4 -200 -38 -214Z" fill="${pn}"/><path d="M30 -292 q24 22 18 84 l-20 -8 q-6 -40 2 -76Z" fill="${pn}"/>` + g(0, -424, 1, `<path d="M-42 -42 Q-50 6 -34 26 Q0 38 34 26 Q50 6 42 -42Z" fill="${cb}"/><ellipse cy="-36" rx="38" ry="37" fill="${p}"/><path d="M-37 -34 Q-38 10 0 16 Q38 10 37 -34 Q24 -26 14 -28 Q0 -32 -14 -28 Q-24 -26 -37 -34Z" fill="${cb}"/>${o.vulto ? "" : `<path d="M-22 -40 q8 7 15 0 M7 -40 q8 7 15 0" stroke="${TINTA}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-7 -17 q7 4 14 0" stroke="#e8c4a4" stroke-width="3.500" fill="none" stroke-linecap="round"/>`}<path d="M-40 -34 Q-46 -78 0 -78 Q46 -78 40 -34 Q34 -56 0 -58 Q-34 -56 -40 -34Z" fill="${cb}"/>`, q)));
};
const festa5 = (c, t, dentro = "") => patio(c, t, "noite") + cam(c, vezes(9, (i) => g(-420 + i * 240, 420 + 60 * S(i * 1.7), 0.7, lanterna(t + i, 1), S(t * 1.5 + i) * 6)) + `<path d="M-700 400 Q-200 520 60 400 T820 400 T1800 420" stroke="#6b4426" stroke-width="7" fill="none"/>` + dentro) + op(0.18, ret("#ffb347"));
const mesa5 = (x, y, l, s = 1.6, n = 7) => g(x, y, s, farta5(l, n));
const docel5 = (t, vento = 0) => `<path d="M-330 0 V-700 M330 0 V-700" stroke="#8a5e36" stroke-width="26"/><path d="M-370 -700 Q0 -820 370 -700 Q${n1(300 + vento * 40)} -600 ${n1(330 + vento * 50)} -560 Q180 -640 0 -600 Q-180 -640 ${n1(-330 + vento * 50)} -560 Q-300 -620 -370 -700Z" fill="#fffaf0"/><path d="M-370 -700 Q0 -820 370 -700" stroke="#e3b04a" stroke-width="16" fill="none"/>${vezes(11, (i) => g(-340 + i * 68, -704 - 56 * S(PI * (i + 0.6) / 11.2), 0.8, flor(t, i, ["#e8737a", "#f6c95c", "#fff"][i % 3])))}`;
const petalas5 = (t, n = 16, x0 = 0, w = 1080, v = 1) => vezes(n, (i) => { const u = (t * 0.22 * v + sem(i)) % 1; return `<ellipse cx="${n1(x0 + sem(i + 9) * w + S(t * 2 + i) * 40 + u * 120)}" cy="${n1(300 + u * 920)}" rx="17" ry="10" fill="${["#f29ca4", "#fff", "#f6c95c"][i % 3]}" transform="rotate(${n1(t * 90 + i * 40)} ${n1(x0 + sem(i + 9) * w + S(t * 2 + i) * 40 + u * 120)} ${n1(300 + u * 920)})"/>`; });
const tambor5 = (t) => `<ellipse rx="76" ry="24" fill="#fbf3df" stroke="#8a4a2a" stroke-width="9"/><path d="M-76 0 V74 Q0 112 76 74 V0 Q0 44 -76 0Z" fill="#c9563f"/><path d="M-60 14 L-30 88 L0 26 L30 88 L60 14" stroke="${OURO}" stroke-width="7" fill="none"/>`;
const alunos5 = [["rapaz", 0], ["moco", 1], ["menino", 2]];

const planos = [
  L5("a", 33, "Eles disseram a Jesus:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return festa5(c, t, quem("dan", 835, 1160, 2.15, t, { dir: -1, pose: "maos", fala: 1, cara: "surpresa", olhar: 0.7 }) + J(520, 1160, 2.2, t, { pose: "queixo", cara: "feliz", olhar: 0.7 }) + levi5(225, 1160, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + quem("eli", 1130, 1160, 2.1, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }) + quem("tiago", -140, 1160, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + mesa5(480, 1190, 500));
  }, { tr: "funde", musica: "noite", som: [[0.4, "risada"]] }),
  L5("b", 33, "“Os discípulos de João jejuam muitas vezes", (t, d) => {
    const c = vai(t, d, 500, 570, 1.04);
    return deserto(c, t, "madrugada") + cam(c, P("joao", 540, 1210, 2.35, t, { pose: "ora", cara: "reza", cima: 0.6 }) + quem("noe", 215, 1235, 2, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.4 }) + quem("rapaz", 860, 1245, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.4 }) + quem("moco", -170, 1235, 2, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + quem("idoso", 1260, 1235, 2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L5("b", 33, "e fazem orações,", (t, d) => {
    const c = vai(t, d, 510, 570, 1.03);
    return sinag(c, t, "dia") + cam(c, doutores(t, [[0, 235]], 1235, 2.3, { pose: "aponta7", fala: 1 }) + quem("menino", 560, 1255, 2.2, t, { dir: -1, pose: "leva7", cara: "feliz", olhar: 0.6, mao: g(0, 26, 0.26, rolo(t + 3, 1, 0.6)) }) + quem("moco", 830, 1240, 2.05, t, { dir: -1, pose: "leva7", cara: "feliz", olhar: 0.6, mao: g(0, 26, 0.28, rolo(t + 3, 1, 0.6)) }) + quem("rapaz", 1150, 1255, 2.2, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.6 }) + doutores(t, [[2, -150]], 1235, 2.2, { pose: "maos" }));
  }, { tr: "desliza", som: [[0.3, "papel"]] }),
  L5("b", 33, "e os discípulos dos fariseus também.", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return salaZ(c, t, "dia") + cam(c, quem("moco", 540, 1200, 2.7, t, { pose: "barriga", cara: "feliz", olhar: S(t * 1.6) * 0.5, cima: -0.4 }) + g(540, 1150, 1.7, mesa(330, g(-150, -34, 0.9, vaso(1, "#7fa8b8")) + g(110, -34, 1.25, prato5()))));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  L5("b", 33, "Por que, então,", (t, d) => {
    const c = zum(t, d, 1.05, 1.12);
    return salaZ(c, t, "noite") + cam(c, clarao(780, 960, 420, 0.7) + g(800, 1180, 1.9, lamparina(t)) + quem("noe", 400, 1250, 2.6, t, { ajoelha: 1, pose: "ora", cara: "reza", tomba: S(t * 2.2) * 4 }));
  }, { som: [[0.3, "coro"]] }),
  L5("b", 33, "os teus comem e bebem?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), h = d * 0.62;
    return festa5(c, t, quem("pedro", 540, 1180, 2.5, t, { pose: [[0, "leva7"], [0.4, "boca"], [h, "maos"]], cara: [[0, "riso"], [h, "surpresa"]], olhar: [[0, 0], [h, 0.7]] }) + quem("andre", 215, 1180, 2.2, t, { pose: "ergue7", mao: taca5(1), cara: [[0, "riso"], [h, "surpresa"]], olhar: 0.5 }) + quem("joao", 865, 1180, 2.2, t, { dir: -1, pose: "leva7", mao: g(0, -10, 0.8, pao(1)), cara: [[0, "riso"], [h, "surpresa"]], olhar: 0.5 }) + quem("tiago", -150, 1180, 2.1, t, { pose: "boca", cara: "riso" }) + quem("filipe", 1230, 1180, 2.1, t, { dir: -1, pose: "ergue7", mao: taca5(1), cara: "riso" }) + mesa5(540, 1210, 520));
  }, { tr: "desliza", som: [[0.3, "risada"], [1.3, "sombra"]] }),
  L5("a", 34, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return festa5(c, t, clarao(540, 760, 560, 0.5) + J(540, 1180, 2.7, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 }) + quem("eli", -120, 1180, 2.2, t, { pose: "queixo", olhar: 0.7 }) + quem("dan", 1220, 1180, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + mesa5(540, 1220, 520));
  }, { tr: "funde" }),
  L5("b", 34, "“Por acaso podeis fazer jejuar os amigos do Esposo", (t, d) => {
    const c = vai(t, d, 500, 580, 1.03), b = (i) => Math.abs(S(t * 6 + i * 1.1)) * 46;
    return vila(c, t, "ouro") + cam(c, `<path d="M-700 380 Q-200 520 100 390 T860 400 T1800 380" stroke="#a5703f" stroke-width="8" fill="none"/>${vezes(16, (i) => `<path d="M${-560 + i * 140} ${n1(420 + 40 * S(i * 1.9))} l50 0 l-25 66Z" fill="${["#e8737a", "#f6c95c", "#58b3a8", "#8f6bb0"][i % 4]}"/>`)}` + quem("rapaz", 215, 1250 - b(0), 2.35, t, { pose: "leva7", mao: g(0, 0, 0.9, tambor5(t)), cara: "riso", olhar: 0.5 }) + quem("rute", 540, 1240 - b(1), 2.15, t, { pose: "ergue7", mao: `<circle r="46" fill="#fbf3df" stroke="#c9663f" stroke-width="13"/>${vezes(6, (i) => `<circle cx="${n1(C(i * 1.05) * 46)}" cy="${n1(S(i * 1.05) * 46)}" r="9" fill="${OURO}"/>`)}`, cara: "riso" }) + quem("noe", 860, 1240 - b(2), 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }) + quem("menina2", -170, 1250 - b(3), 2.1, t, { pose: "alegria", cara: "riso" }) + quem("dan", 1250, 1240 - b(1.5), 2.1, t, { dir: -1, pose: "alegria", cara: "riso" }));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "risada"], [0.7, "batida"], [1.3, "batida"], [1.9, "risada"]] }),
  L5("b", 34, "enquanto o Esposo está com eles?", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return vila(c, t, "ouro") + cam(c, clarao(540, 800, 620, 0.7) + g(540, 1225, 1.05, docel5(t)) + P("homem", 420, 1235, 2.15, t, { roupa: NOIVO5, pose: "peito", cara: "riso", olhar: 0.6, k: 2 }) + P("mulher", 665, 1235, 2.05, t, { roupa: NOIVA5, dir: -1, pose: "ora", cara: "riso", olhar: 0.6, k: 4 }) + petalas5(t) + quem("menina", -110, 1255, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + quem("rapaz", 1200, 1255, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.2, "coro"], [1, "risada"]] }),
  L5("a", 35, "Mas virão dias", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / d);
    return vila(c, t, "ouro") + op(u, vila(c, t, "noite")) + cam(c, g(540, 1225, 1.05, docel5(t, S(t * 5) * 1.5)) + petalas5(t, 14, -100, 1080, 2.2)) + multiplica("#5a5f8a", 0.35 * u) + rajada(t, 5);
  }, { tr: "funde", som: [[0.1, "vento"], [0.8, "sombra"]] }),
  L5("a", 35, "em que o Esposo será tirado deles.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.3) / 1.2);
    return cam(c, `<rect x="-1200" y="-400" width="3500" height="1300" fill="#6a5a78"/><rect x="-1200" y="830" width="3500" height="1600" fill="#4d3f58"/>`) + cam(c, `<rect x="350" y="250" width="380" height="420" rx="14" fill="#8a5230"/><rect x="374" y="274" width="332" height="372" fill="#f4b36a"/><path d="M540 274 V646 M374 396 H706" stroke="#8a5230" stroke-width="26"/><path d="M430 840 L650 840 L800 1230 L280 1230Z" fill="#f4b36a" opacity="${n1(0.5 * u * 10) / 10}"/><path d="M540 838 V1232 M386 945 H694" stroke="#3a2f46" stroke-width="40" opacity="${(0.85 * u).toFixed(2)}"/>` + g(110, 1100, 1.2, mesa(170, g(-60, -46, 1, pao(1)) + g(80, -40, 1, taca5(1)))) + g(1000, 1100, 1.2, mesa(170, g(0, -40, 1, prato5())))) + poeira(t, 14);
  }, { som: [[0.4, "sombra"]] }),
  L5("a", 35, "Então, naqueles dias, eles jejuarão.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), cruz5 = (x, y, cor = "#4a4048") => `<path d="M${x} ${y - 24} V${y + 24} M${x - 17} ${y - 7} H${x + 17}" stroke="${cor}" stroke-width="10" stroke-linecap="round" opacity="${ease((t - 0.4) / 0.5).toFixed(2)}"/>`;
    return igreja(c, t).replace(g(540, 520, 0.85, cruz(1, "#f0d9a0", "#d9b86a")), g(540, 560, 0.52, crucifixo5(1, 0, { mad: "#f0d9a0", halo: 0 }))) + cam(c, P("padre", 250, 1240, 2.35, t, { roupa: { manto: "#9a6cb8", estola: "#6b3f8f" }, pose: "oferece", cara: "feliz", olhar: 0.7, mao: g(20, 0, 0.62, prato5(`<ellipse cy="-6" rx="62" ry="13" fill="#5a5058"/>`)) }) + quem("mulher2", 560, 1240, 2.15, t, { dir: -1, pose: "ora", cara: "reza" }) + quem("menino", 850, 1255, 2.25, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6 }) + cruz5(562, 690, "#c9c1c6") + cruz5(846, 838) + quem("noe", 1190, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "reza" }) + quem("idosa", -150, 1240, 2.1, t, { pose: "ora", cara: "reza" }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "coro"]] }),
  L5("a", 36, "Contou-lhes também esta comparação:", (t, d) => {
    const c = zum(t, d, 1.03, 1.09), k = S(t * 2.6) * 6;
    return festa5(c, t, J(370, 1190, 2.6, t, { pose: "leva7", fala: 1, cara: "riso", olhar: [[0, 0.7], [1, -0.2]] }) + g(700, 960, 1.05, `<path d="M-120 -90 Q0 ${n1(-120 + k)} 130 -90 L120 110 Q0 ${n1(80 + k)} -110 120Z" fill="#d9483c"/><path d="M-120 -90 Q0 ${n1(-120 + k)} 130 -90 L128 -52 Q0 ${n1(-80 + k)} -118 -52Z" fill="#f6c95c"/>`) + quem("menino2", 860, 1215, 2.1, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + quem("eli", -130, 1190, 2.1, t, { pose: "queixo", olhar: 0.7 }) + quem("dan", 1190, 1190, 2.1, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.6, "papel"]] }),
  L5("b", 36, "“Ninguém corta um remendo de uma roupa nova para pôr numa roupa velha;", (t, d) => {
    const c = zum(t, d, 1, 1.06), n = Math.floor(cl(t / (d * 0.9)) * 12), q = (i) => i < 4 ? [360 + i * 120, 560] : i < 8 ? [780, 560 + (i - 4) * 120] : [780 - (i - 8) * 120, 990], [ax, ay] = q(Math.min(11, n)), f = Math.abs(S(t * 7));
    return cam(c, pano55("#b8a084", "#8f7758") + `<path d="M250 420 l60 30 l-30 50 l70 20 M900 1080 l-50 -40 l40 -30 l-60 -30 M930 420 l-40 50 l30 40" stroke="#6b5540" stroke-width="12" fill="none" stroke-linecap="round"/>` + `<rect x="340" y="540" width="460" height="470" rx="18" fill="#d9483c"/>${vezes(6, (i) => `<circle cx="${440 + (i % 2) * 230}" cy="${640 + Math.floor(i / 2) * 140}" r="26" fill="#f6c95c"/>`)}${vezes(n, (i) => { const [x, y] = q(i); return `<path d="M${x - 14} ${y - 26} L${x + 14} ${y + 26}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`; })}` + `<path d="M${n1(ax + 26 + 60 * f)} ${n1(ay - 200 - 60 * f)} Q${n1(ax + 180)} ${n1(ay - 60)} ${ax} ${ay}" stroke="#fff" stroke-width="7" fill="none"/>` + g(ax + 10 + 60 * f, ay - 10 - 70 * f, 1.25, agulha5, 20) + maozona(ax + 130 + 60 * f, ay - 190 - 70 * f, 200, 0.9, "#3f8f8a", PELE[1]));
  }, { tr: "desliza", som: [[0.3, "batida"], [0.9, "batida"], [1.5, "batida"]] }),
  L5("b", 36, "senão, estraga a nova,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = sai((t - 0.7) / 0.5);
    return salaZ(c, t, "dia") + cam(c, g(400, 850, 1.35, tunica5("#d9483c", "#a8322c", vezes(4, (i) => `<circle cx="${-70 + (i % 2) * 140}" cy="${-110 + Math.floor(i / 2) * 250}" r="17" fill="#f6c95c"/>`) + (u > 0 ? `<path d="M-60 -40 l30 -10 l28 12 l34 -10 l22 14 l-6 40 l10 36 l-40 8 l-30 -8 l-40 8 l-4 -40Z" fill="#7a4a34"/>` : ""))) + g(lerp(400, 640, u), lerp(850, 760, u), 1.35 * lerp(0.98, 1, u), `<path d="M-60 -40 l30 -10 l28 12 l34 -10 l22 14 l-6 40 l10 36 l-40 8 l-30 -8 l-40 8 l-4 -40Z" fill="#e85a4c" stroke="#a8322c" stroke-width="5"/>`, 14 * u) + quem("mara", 850, 1245, 2.2, t, { dir: -1, pose: [[0, "leva7"], [0.8, "cobre5"]], cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.7, "papel"], [0.9, "sombra"]] }),
  L5("b", 36, "e o remendo novo não combina com a velha.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), k = S(t * 2.4) * 5;
    return vila(c, t, "dia") + cam(c, quem("idoso", 235, 1240, 2.3, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + g(745, 870, 1.25, tunica5("#b8a084", "#8f7758", `<path d="M-60 -50 H66 V70 H-56Z" fill="#d9483c" stroke="#fff" stroke-width="7" stroke-dasharray="16 12"/><circle cx="-14" cy="-10" r="13" fill="#f6c95c"/><circle cx="30" cy="34" r="13" fill="#f6c95c"/><path d="M66 70 l24 26 l-8 22 M-56 -50 l-26 -22" stroke="#6b5540" stroke-width="8" fill="none"/>`), k) + quem("mulher", 1230, 1240, 2.1, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.7 }) + quem("menina2", -120, 1255, 2.1, t, { pose: "aponta7", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.5, "estouro"]] }),
  L5("a", 37, "E ninguém põe vinho novo", (t, d) => {
    const c = vai(t, d, 510, 570, 1.03), p = (i) => Math.max(0, S(t * 7 + i * 1.6)) * 46;
    return pergola5(c, t, "dia", quem("noe", 270, 1130 - p(0), 2, t, { pose: "cruzados", cara: "riso", olhar: 0.5 }) + quem("rute", 540, 1130 - p(1.4), 2, t, { pose: "maos", cara: "riso", olhar: S(t * 2) * 0.5 }) + quem("rapaz", 810, 1140 - p(2.8), 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }) + `<path d="M70 1010 H1010 L980 1240 H100Z" fill="#b98f5f"/><path d="M50 990 H1030 V1040 H50Z" fill="#cfa878"/>${vezes(24, (i) => `<circle cx="${100 + i * 38.5}" cy="${n1(992 - (i % 2) * 14 + S(t * 7 + i) * 5)}" r="22" fill="${["#7a3f8a", "#9a5aaa", "#6a2f5a"][i % 3]}"/>`)}` + jorro5(1000, 1140, 1090, 1250, 26) + g(1130, 1270, 1.2, vaso(1, "#c2703f")) + vezes(6, (i) => { const u = (t * 1.4 + i / 6) % 1; return `<circle cx="${n1(200 + i * 130)}" cy="${n1(960 - 150 * S(PI * u))}" r="${n1(12 * (1 - u) + 4)}" fill="#8a2a4a"/>`; }));
  }, { tr: "funde", som: [[0.1, "agua"], [0.6, "risada"]] }),
  L5("a", 37, "em odres velhos;", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease(t / d);
    return pergola5(c, t, "dia", jorro5(260, 560, 540, 700, 24) + g(210, 560, 1.5, vaso(1, "#c2703f"), 62) + g(540, 1000, lerp(1.25, 1.35, u), odre5(t, lerp(0.1, 0.8, u), { velho: 1 })) + quem("dan", 880, 1250, 2.2, t, { dir: -1, pose: "coca", cara: "surpresa", olhar: 0.7 }) + g(1230, 1250, 1.5, galinha(t, 2)));
  }, { som: [[0.1, "agua"]] }),
  L5("b", 37, "senão, o vinho novo arrebenta os odres,", (t, d) => {
    const h = d * 0.6, q = t - h, c = q > 0 ? [540 + S(q * 55) * 14 * Math.exp(-q * 4), 790, 1.1] : zum(t, d, 1.02, 1.16), u = cl(t / h);
    return colinas(c, t, "dia") + cam(c, trilha5 + quem("dan", 200, 1235, 2.2, t, { pose: [[0, "puxa"], [h, "ombros"]], cara: [[0, "feliz"], [h, "surpresa"]], olhar: 0.7 }) + g(650, 1245, 1.9, burrico(t, { anda: q < 0 })) + (q < 0 ? g(650, 960, 1 + 0.35 * u + 0.03 * S(t * 30) * u, odre5(t, 0.7 + 0.7 * u, { velho: 1 }), S(t * 24) * 5 * u) : g(650, 960, 1.1, murcho5) + clarao(650, 900, 340, 1 - q * 2) + vezes(26, (i) => { const a = i * 0.24 * 1.05, r = 430 * sai(q / 0.7) * (0.6 + 0.5 * sem(i)); return `<circle cx="${n1(650 + C(a) * r)}" cy="${n1(920 + S(a) * r + 420 * q * q)}" r="${n1(12 + 16 * sem(i + 4))}" fill="${i % 3 ? "#8a2a4a" : "#b5486a"}"/>`; })));
  }, { tr: "desliza", som: [[1.5, "estouro"], [1.6, "agua"]] }),
  L5("b", 37, "o vinho se derrama", (t, d) => {
    const c = zum(t, d, 1, 1.05), w = lerp(120, 460, ease(t / d));
    return cam(c, `<rect x="-1200" y="-500" width="3500" height="3200" fill="#dcb98a"/>${vezes(60, (i) => `<rect x="${-560 + (i % 10) * 230 + (Math.floor(i / 10) % 2) * 110}" y="${260 + Math.floor(i / 10) * 190}" width="200" height="160" rx="44" fill="${["#e8cfa0", "#d3ae7c", "#e0c190"][i % 3]}"/>`)}<path d="M430 -300 Q${n1(540 - w)} 300 ${n1(520 - w)} 760 Q${n1(560 - w)} 1080 540 1100 Q${n1(560 + w)} 1060 ${n1(560 + w)} 700 Q${n1(560 + w * 0.6)} 260 640 -300Z" fill="#8a2a4a"/><path d="M${n1(560 - w * 0.6)} 420 Q${n1(520 - w * 0.6)} 700 ${n1(560 - w * 0.4)} 900" stroke="#c0607f" stroke-width="18" fill="none" stroke-linecap="round"/>` + g(540, 330, 2.3, murcho5) + g(540, 760 + S(t * 3) * 14, 1.1, folhaUva("#78ae58"), t * 40) + g(430, 1190 - Math.abs(S(t * 12)) * 40, 2.4, galinha(t * 2, 1)) + g(1240, 1180 - Math.abs(S(t * 12 + 1)) * 40, 2, galinha(t * 2, 2)));
  }, { som: [[0, "agua"], [0.7, "risada"]] }),
  L5("b", 37, "e os odres se perdem.", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return colinas(c, t, "dia") + cam(c, trilha5 + `<ellipse cx="600" cy="1240" rx="420" ry="40" fill="#8a2a4a" opacity=".8"/>` + quem("dan", 540, 1230, 2.6, t, { pose: "oferece", cara: "triste", olhar: -0.2, cima: -0.7 }) + g(570, 1000 + S(t * 3) * 4, 1.25, murcho5, S(t * 3) * 3) + vezes(3, (i) => `<ellipse cx="${520 + i * 60}" cy="${n1(1060 + ((t * 1.2 + i / 3) % 1) * 160)}" rx="9" ry="15" fill="#8a2a4a"/>`) + g(1210, 1240, 1.8, vira(burrico(t, {}))));
  }, { som: [[0.3, "sombra"]] }),
  L5("a", 38, "Mas o vinho novo deve ser posto em odres novos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / d);
    return pergola5(c, t, "ouro", clarao(560, 960, 520, 0.7) + jorro5(330, 600, 560, 730, 24) + quem("noe", 225, 1240, 2.15, t, { pose: "ergue7", cara: "riso", olhar: 0.7 }) + g(300, 590, 1.35, vaso(1, "#c2703f"), 58) + g(560, 1020, lerp(1.2, 1.36, u), odre5(t, lerp(0.2, 1.1, u), { fita: "#3f8f8a" })) + quem("rapaz", 880, 1255, 2.25, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + g(1230, 1130, 1, odre5(t, 1, { fita: "#8f6bb0" })) + g(-130, 1130, 1, odre5(t, 1, { fita: "#e3b04a" })));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "agua"], [1.4, "coro"]] }),
  L5("a", 38, "e assim se conservam os dois, o vinho e os odres.", (t, d) => {
    const u = 130 * t / d, c = [540, 780, 1.04];
    return colinas(c, t, "ouro") + cam(c, trilha5 + clarao(560, 940, 560, 0.6) + quem("dan", 800 + u * 0.8, 1235, 2.15, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: -0.4 }) + g(380 + u * 0.8, 1245, 1.9, burrico(t, { anda: 1 })) + g(320 + u * 0.8, 1000 + S(t * 8) * 5, 0.86, odre5(t, 1, { fita: "#3f8f8a" }), -5) + g(520 + u * 0.8, 1010 + S(t * 8 + 1) * 5, 0.8, odre5(t, 1, { fita: "#8f6bb0" }), 6) + quem("menina", -260 + u, 1255, 2, t, { anda: "corre", pose: "alegria", cara: "riso" }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "risada"]] }),
  L5("a", 39, "E ninguém que bebe vinho velho", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), h = d * 0.45;
    return salaZ(c, t, "dia") + cam(c, quem("idoso", 520, 1210, 2.6, t, { pose: [[0, "leva7"], [h, "boca"]], cara: [[0, "feliz"], [h + 0.5, "reza"]], olhar: 0.2 }) + g(540, 1200, 1.7, mesa(330, g(-190, -40, 1.1, vaso(1, "#8a6a52")) + g(110, -40, 1.1, taca5(1)) + g(230, -40, 1, pao(1)))));
  }, { tr: "funde", som: [[0.5, "agua"]] }),
  L5("a", 39, "quer logo o novo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), k = S(t * 6) * 5;
    return salaZ(c, t, "dia") + cam(c, quem("idoso", 300, 1240, 2.35, t, { pose: "pare", cara: "feliz", olhar: 0.7, tomba: -4 }) + quem("rapaz", 800, 1255, 2.4, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + g(620, 960, 1.15, vaso(1, "#e0703a") + g(0, -120, 0.8, uvas(1)), k) + quem("mara", 1230, 1240, 2.1, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.4, "estouro"]] }),
  L5("a", 39, "porque diz:", (t, d) => {
    const c = zum(t, d, 1.06, 1.16);
    return salaZ(c, t, "dia") + cam(c, quem("idoso", 540, 1330, 3, t, { pose: "fala7", fala: 1, cara: "riso", olhar: S(t * 3) * 0.5 }));
  }, {}),
  L5("a", 39, "‘O velho é melhor.’”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), teia = (x, y, s) => g(x, y, s, `<path d="M0 0 L120 30 M0 0 L90 90 M0 0 L30 120 M60 15 Q70 50 45 45 Q50 70 15 60 M100 25 Q110 80 75 75 Q80 110 25 100" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>`);
    return cam(c, `<rect x="-1200" y="-400" width="3500" height="3000" fill="#7a5a44"/><rect x="-1200" y="1160" width="3500" height="1500" fill="#5a4030"/><path d="M-1200 560 H2300" stroke="#4d3524" stroke-width="30"/>${vezes(13, (i) => g(-560 + i * 180, 545, 0.95, vaso(1, ["#8a6a52", "#a5703f", "#6f5a4a"][i % 3])))}`) + cam(c, clarao(540, 860, 620, 0.6) + quem("idoso", 510, 1240, 2.6, t, { pose: "abraco", cara: "riso", tomba: S(t * 3) * 4 }) + g(640 + S(t * 3) * 8, 1100, 2.1, vaso(1, "#8a6a52"), S(t * 3) * 4) + teia(600, 960, 0.8) + g(880, 1190, 1.7, lamparina(t)) + quem("rapaz", 1230, 1240, 2.1, t, { dir: -1, pose: "ombros", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.3, "risada"], [0.9, "coro"]] }),
];
