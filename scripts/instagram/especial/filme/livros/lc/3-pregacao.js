// inclui: ../mc/1-inicio.js
const L3 = (f, v, t, d, o = {}) => ({ f, ref: `Lc 3,${v}`, t, d, ...o });
const JA = (f, v, t, usa, o = {}) => ({ f, ref: `Lc 3,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const zum = (t, d, a, b, x = 540, y = 780) => [x, y, lerp(a, b, ease(t / d))];
const vira = (c) => `<g transform="scale(-1 1)">${c}</g>`;
POSES.noPeito = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
POSES.queixo = (t) => ({ d: [20, -172 + S(t * 3) * 2], e: [30, -112], frente: 1 });
POSES.entrega = (t) => ({ d: [104, -128 + S(t * 3) * 3], e: [62, -112 + S(t * 3) * 3], frente: 1 });
POSES.leva = (t) => ({ d: [120, -150 + S(t * 3) * 3], e: [-58, -80] });
POSES.carga = (t) => ({ d: [70, -196 + S(t * 3) * 2], e: [-70, -196 + S(t * 3) * 2], frente: 1 });
const batistaS = (x, y, s, t, o = {}) => batista(x, y, s, t, { cara: "serio", ...o });
const zac3 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 3, ...o, roupa: { tunica: "#eadfc6", manto: "#3f7480", faixa: "#c98a3e", turbante: "#f5ecd6", calvo: 0, cabelo: "#f1ece0", pele: 1 } });
const isa3 = (x, y, s, t, o = {}) => P("idosa", x, y, s, t, { k: 6, ...o, roupa: { tunica: "#f0dcbc", manto: "#b5623f", veu: "#f3e6cc", faixa: "#8a4a2e", cabelo: "#ece8df", pele: 3 } });
const abraao3 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 4, ...o, roupa: { tunica: "#f0dcb0", manto: "#3f8272", faixa: "#8a5a2e", calvo: 0, turbante: "#fff6e0", cabelo: "#f6f3ec", longo: 1, pele: 1 } });
const PUBL = [{ tunica: "#3f7a78", manto: "#d9a94a", turbante: "#c9683f", cabelo: "#2e1d10", faixa: "#8a4a2e", pele: 1, barba: 1 }, { tunica: "#a8506a", manto: "#5f7fa8", turbante: "#e8d3a4", cabelo: "#5a3a1f", faixa: OURO, pele: 0, barba: 1 }];
const publ = (i, x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: i * 3 + 2, ...o, roupa: PUBL[i] });
const legio = (i, x, y, s, t, o = {}) => P("soldado", x, y, s, t, { k: i * 1.9 + 4, cara: "serio", ...o, roupa: { pele: [1, 0, 3][i % 3], ...(o.roupa ?? {}) } });
const margemPerto = (c, t, n, dentro) => margem(c, t, n) + cam(c, `<path d="M-1200 1050 Q400 1015 2400 1060 V2400 H-1200Z" fill="${{ dia: "#d9b878", ouro: "#d9a765", tarde: "#c9985e" }[n]}"/>${vezes(9, (i) => `<ellipse cx="${-460 + i * 240}" cy="${1190 + sem(i) * 130}" rx="${24 + sem(i + 2) * 26}" ry="9" fill="#000" opacity=".08"/>`)}` + dentro);
// a víbora: só o corpo que ondula, a cabeça e a língua
const vibora = (t, k = 0, cor = "#7f8f4a") => { const y = (u) => S(u * 9 - t * 11 + k) * 20 * (1 - u * 0.35); let p = `M-190 ${n1(y(0))}`; for (let i = 1; i <= 18; i++) p += ` L${n1(-190 + i * 18)} ${n1(y(i / 18))}`; return `<path d="${p}" stroke="${cor}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" stroke="#000" stroke-opacity=".16" stroke-width="10" stroke-dasharray="14 20" fill="none"/>${g(146, y(1), 1, `<path d="M${n1(34 + Math.max(0, S(t * 14 + k)) * 6)} 0 h22 l12 -8 M56 0 l12 8" stroke="#c8453c" stroke-width="5" fill="none" stroke-linecap="round" opacity="${S(t * 14 + k) > 0 ? 1 : 0}"/><ellipse cx="12" rx="32" ry="20" fill="${cor}"/><circle cx="18" cy="-8" r="5.500" fill="${TINTA}"/><circle cx="20" cy="-10" r="1.800" fill="#fff"/>`)}`; };
const macieira = (t, k, cheia = 1, s = 1) => g(0, 0, s, arvore(t, k) + (cheia > 0 ? vezes(8, (i) => g([-70, -30, 20, 62, -52, 4, 48, -10][i], [-190, -250, -232, -196, -150, -176, -150, -140][i] - 10, cheia, `<circle r="17" fill="#d9483a"/><circle cx="-6" cy="-6" r="5" fill="#fff" opacity=".5"/><path d="M0 -16 q4 -12 12 -12" stroke="#5a3a1f" stroke-width="4" fill="none"/>`)) : ""));
const seca = (t, s = 1, k = 0) => g(0, 0, s, `<path d="M-26 6 Q-8 -80 -14 -170 M-14 -130 Q-60 -170 -96 -250 M-12 -170 Q20 -220 70 -270 M-14 -170 Q-16 -240 -34 -310 M-64 -192 L-110 -196 M36 -236 L40 -300" stroke="#7d6a5a" stroke-width="22" stroke-linecap="round" fill="none"/>${vezes(3, (i) => { const v = (t * 0.45 + i / 3 + k) % 1; return `<path transform="translate(${n1(-60 + i * 60 + S(v * 8 + i) * 26)} ${n1(-250 + v * 250)}) rotate(${n1(v * 260)})" d="M0 -14 Q18 0 0 16 Q-18 0 0 -14Z" fill="#b98a4a"/>`; })}`);
const machado = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 150 V-150" stroke="#8a5a34" stroke-width="22" stroke-linecap="round"/><path d="M-12 -152 H40 Q96 -168 112 -196 Q136 -110 112 -34 Q92 -66 40 -76 H-12Z" fill="#b9c1cc"/><path d="M112 -196 Q136 -110 112 -34 Q100 -52 88 -60 Q104 -114 88 -178Z" fill="#eef2f6"/>`, r);
const tunica3 = (cor, cor2, s = 1, t = 0) => g(0, 0, s, `<path d="M-46 -96 Q0 -74 46 -96 L108 -52 L82 -4 L56 -22 L${n1(66 + S(t * 3) * 5)} 104 Q0 122 ${n1(-66 + S(t * 3) * 5)} 104 L-56 -22 L-82 -4 L-108 -52Z" fill="${cor}"/><path d="M-26 -88 Q0 -72 26 -88 M-58 60 Q0 76 60 60" stroke="${cor2}" stroke-width="9" fill="none"/>`);
const trigo = (t, k = 0) => `<path d="M0 0 Q${n1(6 + S(t * 2 + k) * 8)} -90 ${n1(S(t * 2 + k) * 16)} -170" stroke="#c9972f" stroke-width="8" fill="none"/>${g(S(t * 2 + k) * 16, -170, 1, vezes(4, (i) => `<ellipse cx="-11" cy="${-6 - i * 20}" rx="10" ry="15" fill="#e6b53f" transform="rotate(-24 -11 ${-6 - i * 20})"/><ellipse cx="11" cy="${-6 - i * 20}" rx="10" ry="15" fill="#f0c659" transform="rotate(24 11 ${-6 - i * 20})"/>`) + `<path d="M0 -76 V-116" stroke="#d9a63a" stroke-width="5"/>`)}`;
const feixeT = (t, s = 1) => g(0, 0, s, [-46, -28, -10, 10, 28, 46].map((x, i) => g(x * 0.4, 0, 0.9, trigo(t * 0.3, i), x * 0.55)).join("") + `<path d="M-30 -58 Q0 -44 30 -58" stroke="#a8642f" stroke-width="13" fill="none" stroke-linecap="round"/>`);
const pa = (s = 1, r = 0, c = "") => g(0, 0, s, `<path d="M0 190 V-60" stroke="#8a5a34" stroke-width="17" stroke-linecap="round"/><path d="M-66 -64 H66 L54 -190 Q0 -210 -54 -190Z" fill="#b57a42"/><path d="M-34 -78 V-186 M0 -78 V-194 M34 -78 V-186" stroke="#8a5a34" stroke-width="7"/>${c}`, r);
const palha = (x, y, t, n = 26, vx = 420) => vezes(n, (i) => { const v = (t * (0.5 + sem(i) * 0.3) + i / n) % 1; return `<path transform="translate(${n1(x + vx * v)} ${n1(y - 330 * v + sem(i + 4) * 150 + S(v * 9 + i) * 24)}) rotate(${n1(v * 500 + i * 30)})" d="M-18 0 H18" stroke="${i % 2 ? "#f3dc92" : "#e0bd62"}" stroke-width="6" stroke-linecap="round" opacity="${(1 - v).toFixed(2)}"/>`; });
const graos = (x, y0, y1, t, n = 22, l = 100) => vezes(n, (i) => { const v = (t * 1.5 + i / n) % 1; return `<ellipse cx="${n1(x + (sem(i) - 0.5) * l * (0.5 + v))}" cy="${n1(lerp(y0, y1, v * v))}" rx="8" ry="12" fill="${i % 2 ? "#e6b53f" : "#f6d271"}"/>`; });
const eira = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 12, 290, 1) + nuvem(780 + t * 9, 210, 0.8), 0.2) + cam(c, monte(960, 50, 1.1, "#d9b85a"), 0.4) + cam(c, `<path d="M-1200 1040 Q500 1000 2300 1040 V2400 H-1200Z" fill="#e0bd6a"/>${vezes(34, (i) => g(-560 + i * 66, 1050 + (i % 3) * 8, 0.62, trigo(t, i)))}`, 0.8) + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#cfa35a"/><ellipse cx="540" cy="1250" rx="760" ry="110" fill="#ecd08c"/>`);
const fogueira = (x, y, s, t) => g(x, y, s, `<circle cy="-90" r="330" fill="url(#clarao)" opacity="${(0.85 + 0.1 * S(t * 11)).toFixed(2)}"/><path d="M-120 14 L70 -34 M120 14 L-70 -34 M-130 0 H130" stroke="#6b4426" stroke-width="30" stroke-linecap="round"/>${[[-70, 1.9, 0], [66, 1.8, 2], [0, 2.9, 1], [-30, 2.1, 3], [36, 2.2, 4]].map(([a, q, i]) => g(a, 0, q * (1 + 0.1 * S(t * 9 + i)), `<path d="M-26 0 Q-40 -40 ${n1(S(t * 8 + i) * 9)} ${n1(-98 - S(t * 12 + i) * 9)} Q40 -40 26 0Z" fill="${i % 2 ? "#ff9a2e" : "#f2702a"}"/><path d="M-13 0 Q-20 -24 ${n1(S(t * 9 + i) * 5)} -54 Q20 -24 13 0Z" fill="#ffe27a"/>`)).join("")}${vezes(9, (i) => { const v = (t * 0.7 + i / 9) % 1; return `<circle cx="${n1(-80 + sem(i) * 160 + S(v * 8 + i) * 30)}" cy="${n1(-110 - v * 420)}" r="${n1(8 * (1 - v) + 2)}" fill="#ffd35c" opacity="${(1 - v).toFixed(2)}"/>`; })}`);
const povoB = (t, y, s, l, f = () => ({})) => l.map(([p, x], i) => P(p, x, y + (i % 2) * 34, s, t, { k: i * 1.9 + 1, dir: x < 540 ? 1 : -1, olhar: 0.6, cima: 0.3, cara: "surpresa", ...f(i, x) })).join("");

const planos = [
  L3(1, 2, "Foi então que a palavra do Senhor veio a João,", (t, d) => {
    const u = ease((t - 0.25) / 1), c = zum(t, d, 1.02, 1.12);
    return areal(c, t, "madrugada") + clarao(540, 300, 900 * u, 0.9 * u) + raios(540, 240, 1300 * u, t, 24, 0.5 * u) + cam(c, feixe(540, -200, 540, 1240, 90, 300, 0.6 * u) + batistaS(540, 1230, 2.5, t, { ajoelha: [[0, 0], [0.7, 1]], pose: [[0, "peito"], [0.8, "ora"]], cara: [[0, "surpresa"], [0.9, "reza"]], cima: 0.7, balanca: 1.2 }) + g(150, 1300, 1.1, ovelha(t))) + rajada(t, 4);
  }, { tr: "luz", som: [[0.2, "vento"], [0.6, "coro"]] }),
  L3(1, 2, "filho de Zacarias,", (t, d) => {
    const c = zum(t, d, 1.04, 1.16);
    return casaDentro(c, t, {}) + cam(c, clarao(540, 860, 560, 0.7) + zac3(360, 1240, 2.5, t, { pose: "peito", cara: [[0, "feliz"], [0.8, "riso"]], olhar: 0.7, cima: -0.3 }) + isa3(750, 1230, 2.25, t, { dir: -1, pose: "carrega", colo: { acordado: 1, cabelo: "#3a2312", manta: "#cfe0a8" }, cara: "riso", olhar: 0.5, cima: -0.5 }));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  L3(1, 2, "no deserto.", (t, d) => {
    const x = lerp(330, 520, t / d), c = [540, lerp(820, 770, t / d), lerp(1.12, 0.98, ease(t / d))];
    return areal(c, t, "ouro") + clarao(880, 420, 560, 0.9) + cam(c, g(950, 1190, [-1.5, 1.5], camelo(t)) + batista(x, 1225, 2.3, t, { anda: "anda", pose: "lampada", mao: bastao, cara: "feliz", olhar: 0.6, cima: 0.3 }) + g(150, 1300, 1.1, gafanhoto(t))) + rajada(t, 3);
  }, { tr: "funde", som: [[0.1, "passos"]] }),

  L3(3, 3, "Ele percorreu toda a região do Jordão,", (t, d) => {
    const x = 200 + t * 230, c = [x + 200, 790, 1.04];
    return margem(c, t) + cam(c, agua(t, 1000, 1) + `<path d="M-1200 1120 Q300 1080 1100 1130 T3400 1110 V2400 H-1200Z" fill="#8fbf6b"/><path d="M-1200 1190 Q300 1160 1100 1200 T3400 1180 V1300 Q1500 1270 700 1290 T-1200 1310Z" fill="#e6cf96"/>${vezes(9, (i) => g(-500 + i * 420, 1125, 0.8, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))}` + batista(x, 1245, 2.35, t, { anda: "anda", pose: "lampada", mao: bastao, cara: "feliz", olhar: 0.7 }) + P("menino", x - 330, 1260, 1.9, t, { anda: "corre", cara: "riso", olhar: 0.7, k: 4 }) + g(x + 520, 1250, 1.2, vira(ovelha(t * 2)))) + bando(300 + t * 170, 380, t, 5, "#fff");
  }, { tr: "luz", som: [[0.1, "passos"], [0.9, "passaros"]] }),
  L3(3, 3, "pregando o batismo de penitência", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), h = d * 0.5;
    return rio(c, t, 1140, batista(540, 1190, 2.4, t, { pose: [[0, "prega"], [h, "estende"]], fala: 1, cara: [[0, "serio"], [h, "feliz"]], olhar: [[0, -0.6], [h, 0.6]], balanca: 0.7 }), [["mulher2", 130, 1250], ["idoso", 330, 1330], ["homem", 760, 1330], ["idosa", 960, 1250]].map(([p, x, y], i) => P(p, x, y, 1.9, t, { dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [h + i * 0.15, "ora"]], cara: [[0, "surpresa"], [h + i * 0.15, i % 2 ? "reza" : "triste"]], olhar: 0.6, cima: 0.5, k: i * 2 })).join(""), "tarde");
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  JA(3, 3, "para o perdão dos pecados,", ["1-inicio", "para o perdão dos pecados."], { tr: "luz", som: [[0.45, "agua"], [0.8, "coro"]] }),

  JA(4, 4, "como está escrito no livro", ["1-inicio", "Como está escrito no profeta Isaías:"], { tr: "funde" }),
  L3(4, 4, "do profeta Isaías:", (t, d) => {
    const u = ease((t - 0.1) / 0.8), c = zum(t, d, 1.05, 1.14, 540, 760);
    return ret("#2a1d3a") + estrelas(t, 80, 1500) + cam(c, clarao(540, 700, 800 * u, 0.9) + raios(540, 700, 1000 * u, t, 22, 0.35 * u) + g(540, 700, 1.9, rolo(t * 1.6, 1, 0.12 + 0.88 * u, 6)) + isaias(540, 1500, 2.2, t, { pose: "ergue", cara: "feliz", cima: 0.9, olhar: 0 })) + poeira(t, 22, "#ffe9ae");
  }, { som: [[0.2, "vento"]] }),
  JA(5, 4, "“Voz de quem clama no deserto:", ["1-inicio", "Voz de quem clama no deserto:"], { tr: "funde", som: [[0.1, "vento"], [0.7, "passaros"]] }),
  JA(5, 4, "Preparai o caminho do Senhor,", ["1-inicio"], { tr: "luz", som: [[0.2, "batida"]] }),
  JA(5, 4, "endireitai as suas estradas.", ["1-inicio", "endireitai as suas veredas.”"], { tr: "sobe", som: [[0.2, "vento"]] }),

  L3(6, 5, "Todo vale será aterrado,", (t, d) => {
    const u = ease((t - 0.35) / 1.1), c = zum(t, d, 1.04, 1, 480), y = lerp(1500, 1010, u);
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-40 + t * 14, 280, 1) + nuvem(760 + t * 10, 210, 0.8), 0.2) + cam(c, monte(900, 40, 1.4, "#a9cfa0"), 0.4)
      + cam(c, `<path d="M-1200 1000 H200 L330 1700 H-1200Z" fill="#cf9f62"/><path d="M880 1000 H2300 V1700 H750Z" fill="#cf9f62"/><path d="M200 1000 L330 1700 H750 L880 1000 L760 1000 L690 1500 H390 L320 1000Z" fill="#a8784a"/><clipPath id="vale3"><path d="M200 990 L330 1700 H750 L880 990Z"/></clipPath><path clip-path="url(#vale3)" d="M150 ${n1(y)} Q360 ${n1(y - 26 * S(t * 6) * (1 - u))} 540 ${n1(y)} T930 ${n1(y)} V2000 H150Z" fill="#dcb070"/><path d="M-1200 1000 H210 V1040 H-1200Z M870 1000 H2300 V1040 H870Z" fill="#7fb860"/>${op(u, `<rect x="200" y="1000" width="690" height="42" fill="#7fb860"/>`)}`
        + vezes(7, (i) => { const v = cl((t - i * 0.13) / 0.8); return v <= 0 || v >= 1 ? "" : pedrinha(330 + i * 70, lerp(620, 1200, v * v), 0.8); })
        + P("homem", 100, 1000, 1.95, t, { pose: [[0, "despeja"], [1.3, "alegria"]], cara: [[0, "serio"], [1.3, "riso"]], olhar: 0.7, cima: -0.5 }) + g(lerp(1010, u > 0.98 ? 620 : 1010, ease((t - 1.45) / 0.5)) - 60, 1000, 1.4, vira(ovelha(t * 2))));
  }, { tr: "luz", som: [[0.3, "batida"], [0.8, "batida"]] }),
  L3(6, 5, "todo monte e toda colina serão aplainados.", (t, d) => {
    const u = ease((t - 0.4) / 1.3), c = zum(t, d, 1, 1.06), al = (h, f) => { let p = "M-900 1500"; for (let x = -900; x <= 1980; x += 40) p += ` L${x} ${n1(1090 - (h * Math.pow(Math.abs(S(x / 300 + f)), 1.5)) * (1 - u) - 8 * S(x / 90 + f))}`; return p + " L1980 2400 H-900Z"; }, topo = (x, h, f) => 1090 - h * Math.pow(Math.abs(S(x / 300 + f)), 1.5) * (1 - u);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 760, 600 + 300 * u, 0.5 + 0.4 * u) + raios(540, 820, 900 * u, t, 22, 0.4 * u), 0.2) + cam(c, `<path d="${al(640, 0.7)}" fill="#c9a36a"/>`, 0.5) + cam(c, `<path d="${al(470, 0)}" fill="#8fbf6b"/>` + g(470, topo(470, 470, 0) + 6 + S(t * 26) * 5 * (u > 0.02 && u < 0.98 ? 1 : 0), 1.7, `${ovelha(t)}`) + g(880, topo(880, 470, 0) + 10, 1, arvore(t, 2)) + g(150, topo(150, 470, 0) + 10, 1.05, arvore(t, 4)) + g(1330, topo(1330, 470, 0) + 10, 1.2, arvore(t, 5)) + g(-250, topo(-250, 470, 0) + 10, 1.2, arvore(t, 1)) + op((u - 0.6) * 2.5, vezes(9, (i) => g(-300 + i * 200, 1140, 0.8, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))));
  }, { tr: "desliza", som: [[0.3, "trovao"]] }),
  L3(6, 5, "Os caminhos tortos ficarão retos,", (t, d) => {
    const u = ease((t - 0.35) / 0.9), pt = (q) => [540 + S(q * 10) * 330 * (1 - u), lerp(-150, 2050, q)], n = 60; let p = ""; for (let i = 0; i <= n; i++) p += `${i ? "L" : "M"}${pt(i / n).map(n1).join(" ")} `;
    const q = 0.56 - 0.22 * cl(t / d), [x, y] = pt(q);
    return ret("#8fc46a") + vezes(26, (i) => { const a = -440 + sem(i) * 1960, b = 200 + sem(i + 40) * 1100; return Math.abs(a - 540) < 400 ? "" : g(a, b, 0.8 + sem(i + 7) * 0.5, `<circle r="70" cy="6" fill="#000" opacity=".1"/><circle r="66" fill="#4f9a55"/><circle cx="-14" cy="-14" r="42" fill="#65b06a"/>`); }) + `<path d="${p}" stroke="#c9a062" stroke-width="172" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${p}" stroke="#f3dfae" stroke-width="150" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` + g(x, y + 60, 1.1, jumento(t, 1)) + P("menina", x + 10, y + 90 + 110, 1.4, t, { anda: "anda", cara: "riso", k: 3 }) + vezes(8, (i) => g(i % 2 ? 860 : 220, 330 + i * 120, pop(t, 0.7 + i * 0.07, 0.4) * 0.9, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])));
  }, { tr: "sobe", som: [[0.4, "vento"], [1, "passos"]] }),
  L3(6, 5, "e os caminhos ásperos ficarão planos.", (t, d) => {
    const h = d * 0.5, liso = ease((t - h + 0.25) / 0.4), x = 250 + t * 210, b = (1 - liso) * Math.abs(S(t * 15)) * 34, c = [x + 190, 800, 1.1];
    return areal(c, t, "dia") + cam(c, `<path d="M-1200 1170 H2900 V1300 H-1200Z" fill="#f1d9a2"/>${op(1 - liso, vezes(16, (i) => pedrinha(-300 + i * 130, 1196 + (i % 2) * 16, 0.42 + sem(i) * 0.3)))}` + g(x - 60, 1210 - b, 1, `<path d="M-190 -120 H60 L40 -30 H-170Z" fill="#a56d3f"/><path d="M60 -70 H200" stroke="#6b4426" stroke-width="14"/>${[-60].map((q) => `<g transform="translate(${q} -26) rotate(${n1(t * 300)})"><circle r="50" fill="none" stroke="#6b4426" stroke-width="16"/>${vezes(6, (i) => `<path d="M0 0 V-46" stroke="#6b4426" stroke-width="8" transform="rotate(${i * 60})"/>`)}</g>`).join("")}`, (1 - liso) * S(t * 15) * 7) + P("idoso", x - 120, 1096 - b * 1.3, 1.6, t, { pose: liso > 0.7 ? "alegria" : "cobre", cara: liso > 0.7 ? "riso" : "surpresa", olhar: 0.6, k: 3 }) + g(x + 260, 1220 - b * 0.4, 1.7, jumento(t, 1)));
  }, { tr: "desliza", som: [[0.1, "batida"], [0.6, "batida"], [1.5, "risada"]] }),
  L3(7, 6, "E todos verão", (t, d) => {
    const c = zum(t, d, 1.08, 1), h = 0.5, l = ease((t - 0.3) / 0.9);
    return colinas(c, t, "ouro") + clarao(980, 420, 900 * l, 0.95 * l) + raios(1000, 400, 1400 * l, t, 24, 0.4 * l) + cam(c, [["idosa", -230], ["homem2", -20], ["mulher2", 190], ["menino", 380], ["idoso", 580], ["mulher", 790], ["soldado", 1000], ["menina", 1190], ["homem", 1380]].map(([p, x], i) => P(p, x, 1215 + (i % 2) * 54, 2, t, { k: i * 1.7, pose: [[0, "parado"], [h + i * 0.05, ["procura", "peito", "maos", "alegria"][i % 4]]], cara: [[0, "feliz"], [h + i * 0.05, i % 2 ? "riso" : "surpresa"]], olhar: [[h, 0], [h + 0.4, 0.8]], cima: [[h, 0], [h + 0.4, 0.6]] })).join(""));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  L3(7, 6, "a salvação de Deus.”", (t, d) => {
    const u = ease(t / d), s = lerp(1.5, 2.7, u), c = [540, 760, 1.02];
    return ceu("ouro") + clarao(540, 620, 1100, 1) + raios(540, 620, 1400, t, 28, 0.55) + monte(980, 24, 1, "#a9cf80") + `<path d="M430 975 H650 L1080 1960 H0Z" fill="#fff3cf"/>` + vezes(10, (i) => { const e = i % 2 ? 1 : -1, y = 1010 + Math.floor(i / 2) * 70; return g(540 + e * (190 + Math.floor(i / 2) * 78), y, 0.9 + Math.floor(i / 2) * 0.16, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])); }) + cam(c, P("jesus", 540, lerp(1060, 1260, u), s, t, { anda: "anda", pose: t < d * 0.6 ? undefined : "abre", cara: "feliz", olhar: 0 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),

  L3(8, 7, "João dizia às multidões", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return margemPerto(c, t, "dia", `<g transform="translate(520 1120)">${pedra(1.15)}</g>` + batistaS(520, 1040, 2.2, t, { pose: [[0, "abre"], [0.7, "prega"]], fala: 1, olhar: [[0, -0.6], [0.8, 0.6]], balanca: 0.8 }) + povoB(t, 1250, 1.9, [["mulher", -330], ["homem2", -130], ["idoso", 90], ["mulher2", 270], ["homem", 800], ["idosa", 980], ["menino", 1160], ["homem2", 1360]], () => ({ pose: "maos" })));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  L3(8, 7, "que vinham para ser batizadas por ele:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), v = (i) => (t * 0.2 + i / 7) % 1;
    return rio(c, t, 1150, batista(800, 1200, 2.3, t, { dir: -1, pose: [[0, "estende"], [1, "batizar"]], mao: "", cara: "feliz", olhar: 0.6 }), `<path d="M-1200 1130 Q-100 1130 360 1240 Q560 1330 620 1960 H-1200Z" fill="#8fbf6b"/>` + vezes(7, (i) => { const q = v(i), x = lerp(-420, 500, q), y = lerp(1160, 1290, q); return `${i ? "|" : ""}${n1(q * 1000).padStart(8, "0")}~` + P(["mulher", "homem2", "idoso", "menina", "homem", "mulher2", "idosa"][i], x, y, lerp(1.4, 1.95, q), t, { anda: "anda", cara: i % 2 ? "serio" : "feliz", olhar: 0.7, k: i * 1.9 }); }).split("|").sort().map((x) => x.split("~")[1]).join(""));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "agua"]] }),
  L3(9, 7, "“Raça de víboras,", (t, d) => {
    const c = zum(t, d, 1.1, 1.2, 540, 820), l = sai((t - 0.15) / 0.5);
    return areal(c, t, "tarde") + cam(c, g(280, 1050, 2.2, pedrinha(0, 0, 1)) + [[0, 540, 1050, 1.7, "#6f8038"], [1.7, 430, 940, 1.35, "#8f5f35"], [3.1, 680, 860, 1.1, "#5a7050"]].map(([k, x, y, s, cor]) => g(lerp(x - 260, x + 90, l) + t * 60, y, s, vibora(t, k, cor))).join("") + g(170, 1130, 3, pedrinha(0, 0, 1)) + g(960, 1300, 1.3, vira(ovelha(t * 4)))) + multiplica("#8a6a7a", 0.18);
  }, { som: [[0.1, "sombra"]] }),
  L3(9, 7, "quem vos ensinou a fugir", (t, d) => {
    const c = zum(t, d, 1.02, 1.14);
    return margemPerto(c, t, "tarde", batistaS(330, 1240, 2.6, t, { pose: [[0, "peito"], [0.4, "aponta"]], fala: 1, olhar: 0.7, balanca: 1 }) + publ(1, 740, 1220, 2.05, t, { dir: -1, pose: "noPeito", cara: "surpresa", olhar: 0.6 }) + P("fariseu", 985, 1235, 2.05, t, { dir: -1, pose: "maos", cara: [[0, "serio"], [0.7, "surpresa"]], olhar: 0.6, k: 4 }));
  }),
  L3(9, 7, "da ira que está para vir?", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.1, 1, 540, 760), b = t > 1 && t < 1.14;
    return areal(c, t, "tempestade") + nuvem(-300 + u * 160, 360, 2.6, 0.95, "#3f465c") + nuvem(260 + u * 120, 270, 2.8, 0.95, "#4d556e") + nuvem(860 + u * 90, 380, 2.6, 0.95, "#3f465c") + (b ? ret("#fff", 0.35) + `<path d="M800 420 L700 640 L790 640 L690 900" stroke="#fff6c4" stroke-width="16" fill="none" stroke-linejoin="round"/>` : "") + cam(c, povoB(t, 1230, 1.95, [["homem", 90], ["mulher", 300], ["idoso", 540], ["homem2", 770], ["mulher2", 990], ["idosa", -160], ["homem", 1240]], (i) => ({ pose: i % 2 ? "cobre" : "noPeito", cara: i % 2 ? "surpresa" : "triste", cima: 0.9, balanca: 1.4 }))) + rajada(t, 8);
  }, { tr: "funde", som: [[0.1, "vento"], [1, "trovao"]] }),

  L3(10, 8, "Dai, portanto, frutos que mostrem verdadeira penitência,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = pop(t, 0.5, 0.7);
    return colinas(c, t, "dia") + cam(c, clarao(700, 700, 520 * cl(u), 0.7) + g(700, 1190, 2.3, macieira(t, 1, cl(u, 0, 1.1))) + P("homem", 210, 1235, 2.1, t, { pose: [[0, "ora"], [1.3, "leva"]], cara: [[0, "reza"], [0.7, "surpresa"], [1.3, "riso"]], olhar: 0.7, cima: [[0.5, 0], [1, 0.6]], mao: t > 1.4 ? `<circle r="20" cy="-20" fill="#d9483a"/>` : "" }) + P("menina", 1000, 1260, 2, t, { dir: -1, pose: [[0, "maos"], [1.2, "alegria"]], cara: "riso", olhar: 0.6, cima: 0.8 }));
  }, { tr: "luz", som: [[0.5, "coro"]] }),
  L3(10, 8, "e não comeceis a dizer:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return margem([640, 740, 1.6], t, "dia") + cam(c, batistaS(540, 1500, 3.6, t, { pose: [[0, "peito"], [0.3, "nega"]], fala: 1, olhar: t > 0.3 ? S(t * 9) * 0.5 : 0, cara: "serio" }));
  }),
  L3(10, 8, "‘Nós temos Abraão como pai.’", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.15) / 0.5), y = 330;
    return margemPerto(c, t, "dia", g(540, 0, 1, `<rect x="-230" y="${y}" width="460" height="${n1(560 * u)}" fill="#f6e6ba"/><clipPath id="abr3"><rect x="-230" y="${y}" width="460" height="${n1(560 * u)}"/></clipPath><g clip-path="url(#abr3)">${clarao(0, 560, 300, 0.7)}${abraao3(0, 930, 1.75, t, { pose: "abre", cara: "feliz" })}</g><rect x="-262" y="${y - 40}" width="524" height="46" rx="20" fill="#a56d3f"/><rect x="-262" y="${n1(y + 560 * u - 8)}" width="524" height="46" rx="20" fill="#a56d3f"/>`) + P("fariseu", 190, 1245, 2.15, t, { pose: [[0, "peito"], [0.4, "apontaAlto"]], fala: 1, cara: "serio", olhar: 0.5, cima: 0.4 }) + publ(1, 890, 1245, 2.15, t, { dir: -1, pose: "peito", fala: 1, cara: "serio", olhar: 0.5, cima: 0.3 }));
  }, { tr: "desliza", som: [[0.2, "vento"]] }),
  L3(11, 8, "Porque eu vos digo:", (t, d) => {
    const u = ease((t - 0.4) / 1), c = [540, lerp(760, 860, u), lerp(1.02, 1.16, u)];
    return margem(c, t, "ouro") + clarao(540, 200, 1000 * u, 0.95 * u) + raios(540, 160, 1600 * u, t, 26, 0.5 * u) + cam(c, agua(t, 1000, 1) + `<path d="M-1200 1110 Q500 1070 2300 1120 V2400 H-1200Z" fill="#d9b878"/>` + feixe(540, -300, 620, 1300, 90, 380, 0.6 * u) + batista(270, 1220, 2.3, t, { pose: [[0, "peito"], [0.6, "apontaAlto"]], fala: 1, cara: "serio", olhar: 0.4, cima: 0.7 }) + [[560, 1240, 1.2], [720, 1300, 1.5], [890, 1230, 1.2], [1010, 1330, 1.4]].map(([x, y, s]) => pedrinha(x, y, s)).join(""));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  L3(11, 8, "até destas pedras", (t, d) => {
    const c = [540, 860, lerp(1.1, 1.28, ease(t / d))], u = ease((t - 0.3) / 0.8);
    return margem([540, 740, 1.6], t, "ouro") + cam(c, agua(t, 900, 1) + `<path d="M-1200 1010 Q500 970 2300 1020 V2400 H-1200Z" fill="#d9b878"/>` + [[250, 1120, 1.7], [480, 1040, 1.4], [600, 1170, 1.9], [820, 1070, 1.6], [960, 1180, 1.5], [90, 1210, 1.4], [1230, 1100, 1.7], [-150, 1130, 1.7]].map(([x, y, s], i) => { const b = u * (0.6 + 0.4 * S(t * 6 + i)); return clarao(x, y - 30, 260 * b, 0.95) + g(x, y + salto(t, 0.7 + i * 0.12, 26, 0.3), 1, pedrinha(0, 0, s)) + op(0.5 * b, `<ellipse cx="${x}" cy="${y - 22}" rx="${48 * s}" ry="${30 * s}" fill="#fff3c4"/>`); }).join("") + g(740, 1250, 1.1, `<g transform="scale(-1 1)">${ovelha(t)}</g>`));
  }, { som: [[0.6, "batida"], [0.9, "batida"]] }),
  L3(11, 8, "Deus pode fazer nascer filhos para Abraão.", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), q = (i) => 0.12 + i * 0.16;
    return ret("#141a48") + estrelas(t, 110, 1100, 40) + cam(c, clarao(540, 620, 900, 0.6) + `<path d="M-1200 1040 Q500 990 2300 1050 V2400 H-1200Z" fill="#c9a066"/>` + abraao3(540, 1080, 2.35, t, { pose: [[0, "peito"], [0.5, "abre"]], cara: [[0, "surpresa"], [0.6, "riso"]], cima: -0.3, olhar: [[0, -0.5], [1, 0.5]] }) + [["menino", 130, 1230], ["menina", 330, 1290], ["menina2", 745, 1290], ["menino2", 950, 1230], ["menina", -130, 1260], ["menino", 1210, 1260]].map(([p, x, y], i) => { const v = t - q(i); return v < 0 ? clarao(x, y - 30, 220, 0.9) + pedrinha(x, y, 1.5) : clarao(x, y - 120, 300 * (1 - cl(v / 0.6)), 1) + P(p, x, y + salto(v, 0, 110, 0.4), 2 * pop(v, 0, 0.35), t, { dir: x < 540 ? 1 : -1, pose: "alegria", cara: "riso", olhar: 0.3, k: i * 2 }) + faiscas(x, y - 150, t, q(i), 10, 190, i); }).join(""));
  }, { tr: "luz", som: [[0.15, "estouro"], [0.6, "risada"]] }),

  L3(12, 9, "O machado já está encostado", (t, d) => {
    const u = sai((t - 0.1) / 0.5), c = zum(t, d, 1.02, 1.12, 540, 860);
    return colinas([540, 740, 1.5], t, "tarde") + cam(c, g(620, 1190, 3.6, `<path d="M-34 8 Q-22 -90 -26 -400 H30 Q26 -90 44 8Z" fill="#7d5230"/><path d="M-34 8 Q-70 12 -96 30 M44 8 Q80 12 110 34 M4 10 V40" stroke="#7d5230" stroke-width="20" stroke-linecap="round" fill="none"/>`) + g(lerp(-120, 330, u), lerp(700, 1030, u), 1.5, machado(1, lerp(-60, 24, u)))) + (t > 0.55 && t < 1 ? vezes(6, (i) => `<circle cx="${n1(430 + (sem(i) - 0.5) * 300 * (t - 0.5) * 2)}" cy="${n1(1130 - 160 * (t - 0.5) * sem(i + 3))}" r="${n1(16 * (1 - t))}" fill="#e8c890"/>`) : "");
  }, { tr: "desliza", som: [[0.5, "batida"]] }),
  L3(12, 9, "na raiz das árvores.", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.15], [d, 640, 900, 1.05]]);
    return colinas(c, t, "tarde") + cam(c, `<path d="M-1200 1010 Q500 980 2300 1020 V2400 H-1200Z" fill="#6f9a4f"/><path d="M-1200 1090 H2300 V2400 H-1200Z" fill="#8a5a34"/><path d="M-1200 1090 H2300" stroke="#5f3f22" stroke-width="10"/>` + [[230, 0], [640, 1], [1060, 2], [-240, 3], [1450, 4]].map(([x, i]) => g(x, 1080, 1.7, i % 2 ? seca(t, 1, i * 0.2) : macieira(t, i, 1)) + `<path d="M${x} 1080 Q${x - 60} 1150 ${x - 130} 1180 M${x} 1080 Q${x + 10} 1160 ${x - 20} 1240 M${x} 1080 Q${x + 70} 1150 ${x + 140} 1190" stroke="#c9985e" stroke-width="16" fill="none" stroke-linecap="round"/>`).join("") + g(770, 1000, 0.95, machado(1, 38)));
  }),
  L3(13, 9, "Toda árvore que não dá bom fruto", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), h = d * 0.45;
    return colinas(c, t, "tarde") + cam(c, g(250, 1190, 2, macieira(t, 2, 1)) + g(800, 1190, 2.2, seca(t, 1)) + P("homem", 530, 1245, 2, t, { pose: [[0, "leva"], [h, "queixo"]], cara: [[0, "feliz"], [h, "triste"]], olhar: [[0, -0.7], [h - 0.1, -0.7], [h + 0.2, 0.8]], cima: 0.7 }) + g(1020, 1270, 1.1, `<g transform="scale(-1 1)">${ovelha(t * 0.6)}</g>`));
  }, { som: [[0.3, "vento"]] }),
  L3(13, 9, "será cortada", (t, d) => {
    const u = ease((t - 0.3) / 0.7), c = [540, 790, 1.08];
    return colinas(c, t, "tarde") + cam(c, `<g transform="translate(600 1190) rotate(${n1(78 * u * u)})">${seca(t, 2.2)}</g>` + g(600, 1200, 1.4, `<path d="M-46 0 L-36 -60 H36 L46 0Z" fill="#7d6a5a"/><ellipse cy="-60" rx="37" ry="12" fill="#e0c08e"/><ellipse cy="-60" rx="20" ry="6" fill="none" stroke="#a8784a" stroke-width="4"/>`) + g(300, 1000, 1.1, machado(1, lerp(-30, 40, sai(t / 0.3))))) + (u > 0.9 ? vezes(8, (i) => `<circle cx="${680 + i * 70}" cy="${n1(1180 - sem(i) * 90 * (t - 0.9) * 2)}" r="${n1(30 * (1 - (t - 0.9)))}" fill="#e8c890" opacity=".7"/>`) : "");
  }, { som: [[0.25, "batida"], [0.9, "batida"]] }),
  L3(13, 9, "e lançada ao fogo.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 820), v = cl((t - 0.05) / 0.6);
    return ret("#1b1836") + estrelas(t, 60, 800) + cam(c, `<path d="M-1200 1130 Q540 1090 2300 1140 V2400 H-1200Z" fill="#4a3a4a"/>` + fogueira(560, 1180, 2, t) + (v < 1 ? g(lerp(120, 540, v), lerp(900, 1060, v) - 200 * 4 * v * (1 - v) * 0.6, 1.5, `<path d="M-120 0 H120 M30 0 L70 -46" stroke="#7d6a5a" stroke-width="28" stroke-linecap="round"/>`, v * 200) : "") + P("homem2", 190, 1240, 1.95, t, { pose: [[0, "despeja"], [0.6, "peito"]], cara: "serio", olhar: 0.7 }) + P("menino", 940, 1250, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 })) + multiplica("#ffb070", 0.12);
  }, { tr: "funde", som: [[0.5, "estouro"]] }),

  L3(14, 10, "As multidões lhe perguntavam:", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return margemPerto(c, t, "dia", batista(540, 1130, 2.2, t, { pose: "maos", cara: "feliz", olhar: [[0, -0.7], [d * 0.5, 0.7]] }) + povoB(t, 1250, 1.95, [["homem", -340], ["mulher2", -130], ["idoso", 100], ["mulher", 300], ["homem2", 790], ["idosa", 990], ["menino", 1190], ["homem", 1390]], (i) => ({ fala: Math.floor(t * 3 + i) % 3 === 0 ? 1 : 0, pose: ["estende", "maos", "ora", "peito"][i % 4], cima: 0.2 })));
  }, { tr: "luz", som: [[0.2, "passos"]] }),
  L3(14, 10, "“O que devemos fazer, então?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return margem([400, 740, 1.6], t) + cam(c, P("idoso", 130, 1420, 2.6, t, { pose: "maos", cara: "triste", olhar: 0.6, cima: 0.4, k: 6 }) + P("mulher", 950, 1420, 2.6, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.4, k: 2 }) + P("homem", 540, 1500, 3.1, t, { pose: [[0, "noPeito"], [0.8, "maos"]], fala: 1, cara: "surpresa", olhar: 0.3, cima: 0.5 }));
  }),
  L3(15, 11, "Ele respondia:", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return margem([700, 740, 1.6], t) + cam(c, batista(540, 1480, 3.4, t, { pose: [[0, "peito"], [0.5, "maos"]], fala: 1, cara: "feliz", olhar: [[0, 0.6], [0.8, 0]] }));
  }, { tr: "funde" }),
  L3(15, 11, "“Quem tem duas túnicas", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return casaDentro(c, t, {}) + cam(c, `<path d="M-900 470 H2000" stroke="#8a5a34" stroke-width="12"/>` + g(700, 590, 1.9 * pop(t, 0.35, 0.4), tunica3("#d9663a", "#8a3a22", 1, t)) + g(930, 590, 1.9 * pop(t, 0.75, 0.4), tunica3("#4f8fb0", "#2c5a78", 1, t + 1)) + P("homem", 300, 1240, 2.4, t, { pose: [[0, "parado"], [0.4, "aponta"]], cara: "feliz", olhar: 0.7, cima: 0.5 }));
  }, { tr: "desliza", som: [[0.35, "estouro"], [0.75, "estouro"]] }),
  L3(15, 11, "dê uma a quem não tem,", (t, d) => {
    const u = ease((t - 0.35) / 0.6), c = zum(t, d, 1.02, 1.12), ve = t > 1.05;
    return casaDentro(c, t, {}) + cam(c, clarao(720, 860, 480 * u, 0.8) + P("homem", 300, 1240, 2.35, t, { pose: ve ? "peito" : "entrega", cara: [[0, "feliz"], [1.05, "riso"]], olhar: 0.7 }) + P("homem2", 800, 1240, 2.3, t, { dir: -1, pose: ve ? "alegria" : "entrega", cara: [[0, "triste"], [0.5, "surpresa"], [1.05, "riso"]], olhar: 0.6, k: 4, roupa: ve ? { tunica: "#4f8fb0", manto: "#4f8fb0", faixa: "#2c5a78" } : { tunica: "#b9a98f", manto: "#a08f74", faixa: "#7d6a50" } }) + (ve ? faiscas(760, 900, t, 1.05, 14, 260) : g(lerp(430, 560, u), 1090, 1.5, tunica3("#4f8fb0", "#2c5a78", 1, t))));
  }, { som: [[1, "coro"]] }),
  L3(15, 11, "e quem tem comida", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return casaDentro(c, t, {}) + cam(c, P("mulher2", 540, 1130, 2.4, t, { pose: [[0, "oferece"], [0.8, "maos"]], cara: "riso", olhar: [[0, -0.5], [0.8, 0.5]], cima: -0.3 }) + g(540, 1090, 1, mesa(400, g(-230, -50, 1.3, cesto(g(-36, -40, 1, pao()) + g(34, -42, 1, pao()) + g(0, -62, 1, pao()), 0.8)) + g(40, -36, 1.2, peixe()) + g(250, -44, 1.2, pao()))));
  }, { tr: "desliza", som: [[0.3, "batida"]] }),
  L3(15, 11, "faça o mesmo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), v = t > 0.7;
    return mercado(c, t) + cam(c, clarao(540, 900, 520, 0.6) + P("mulher2", 270, 1240, 2.2, t, { pose: "entrega", cara: "riso", olhar: 0.7, mao: v ? "" : g(0, -14, 1, pao()) }) + P("idosa", 700, 1245, 2.1, t, { dir: -1, pose: v ? "carrega" : "entrega", cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.6, mao: v ? g(0, -14, 1, pao()) : "" }) + P("menino", 930, 1260, 1.95, t, { dir: -1, pose: [[0, "maos"], [0.9, "alegria"]], cara: "riso", olhar: 0.6, k: 3 }));
  }, { som: [[0.8, "risada"]] }),

  L3(16, 12, "Também vieram publicanos", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 790, 1.06];
    return margemPerto(c, t, "ouro", [0, 1].map((i) => publ(i, lerp(-330, 540 - i * 300, u), 1230 + i * 20, 2.3, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "noPeito", cara: "serio", olhar: 0.6 }) + g(lerp(-330, 540 - i * 300, u) + 66, 1080, 1, `<path d="M-32 10 Q-44 -30 -14 -42 H14 Q44 -30 32 10 Q0 18 -32 10Z" fill="#8a5a34"/><path d="M-16 -42 H16" stroke="${OURO}" stroke-width="8"/>`)).join("") + P("mulher", 960, 1220, 1.95, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("idoso", 1180, 1220, 1.95, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L3(16, 12, "para serem batizados e lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), h = d * 0.55;
    return rio(c, t, 1150, batista(380, 1200, 2.35, t, { pose: [[0, "batizar"], [h, "peito"]], mao: t < h ? concha : "", cara: "feliz", olhar: 0.7 }) + publ(0, 690, 1240, 2.15, t, { dir: -1, pose: "ora", cara: [[0, "reza"], [h, "feliz"]], fala: t > h + 0.4 ? 1 : 0, cima: 0.4, olhar: 0.5 }) + (t < h ? pingos(646, 640, 760, t) : ""), publ(1, 960, 1300, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }), "ouro");
  }, { som: [[0.3, "agua"]] }),
  L3(16, 12, "“Mestre, o que devemos fazer?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return margem([600, 740, 1.6], t, "ouro") + cam(c, publ(1, 860, 1430, 2.7, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + publ(0, 420, 1470, 3, t, { pose: [[0, "maos"], [0.7, "noPeito"]], fala: 1, cara: "surpresa", olhar: 0.2, cima: 0.4 }));
  }),
  L3(17, 13, "Ele lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return margemPerto(c, t, "ouro", batistaS(400, 1240, 2.6, t, { pose: [[0, "peito"], [0.5, "leva"]], fala: 1, olhar: 0.7 }) + publ(0, 790, 1240, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + publ(1, 965, 1220, 1.95, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7 }));
  }),
  L3(17, 13, "“Não cobreis nada além", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 820);
    return mercado([540, 740, 1.3], t) + cam(c, publ(0, 540, 1190, 2.4, t, { pose: [[0, "carrega"], [0.5, "nega"]], cara: "serio", olhar: [[0, -0.5], [0.5, 0.3]], cima: -0.3 }) + g(540, 1130, 1, mesa(430, vezes(10, (i) => `<ellipse cx="${-250 + (i % 5) * 34}" cy="${-34 - Math.floor(i / 5) * 14}" rx="24" ry="10" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`) + vezes(12, (i) => `<ellipse cx="${190 + (i % 3) * 48}" cy="${-34 - Math.floor(i / 3) * 14}" rx="24" ry="10" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`))));
  }, { tr: "desliza", som: [[0.3, "batida"]] }),
  L3(17, 13, "do que vos foi ordenado.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.5) / 0.6);
    return mercado([540, 740, 1.3], t) + cam(c, publ(0, 330, 1210, 2.3, t, { pose: "entrega", cara: [[0, "serio"], [0.9, "riso"]], olhar: 0.7 }) + P("mulher", 770, 1220, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.6, "entrega"], [1.2, "peito"]], cara: [[0, "triste"], [0.7, "surpresa"], [1.2, "riso"]], olhar: 0.7 }) + vezes(4, (i) => { const v = ease((t - 0.45 - i * 0.12) / 0.45); return g(lerp(470, 640, v), 950 - 90 * S(v * PI) + i * 6, 1, `<circle r="22" fill="${OURO}" stroke="#b5822a" stroke-width="5"/>`); }) + g(540, 1160, 1, mesa(400, vezes(5, (i) => `<ellipse cx="${-150 + i * 34}" cy="-34" rx="24" ry="10" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`))));
  }, { som: [[0.6, "batida"], [1.2, "risada"]] }),

  L3(18, 14, "Os soldados também lhe perguntavam:", (t, d) => {
    const u = ease(t / (d * 0.7)), c = [540, 790, lerp(1, 1.08, t / d)];
    return margemPerto(c, t, "dia", batista(880, 1240, 2.4, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + [2, 1, 0].map((i) => legio(i, lerp(-500 - i * 60, 520 - i * 230, u), 1230 + (i % 2) * 26, 2.1, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "peito", olhar: 0.7, fala: i === 0 && u > 0.95 ? 1 : 0 })).join(""));
  }, { tr: "luz", som: [[0.1, "passos"], [0.6, "passos"]] }),
  L3(18, 14, "“E nós, o que devemos fazer?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return margem([500, 740, 1.6], t) + cam(c, legio(1, 170, 1420, 2.6, t, { pose: "maos", cara: "surpresa", olhar: 0.5 }) + legio(2, 910, 1420, 2.6, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5 }) + P("homem2", 540, 1490, 3.1, t, { pose: [[0, "peito"], [0.6, "noPeito"]], fala: 1, cara: "surpresa", olhar: 0.3, cima: 0.3, roupa: { tunica: "#a8352c", manto: "#7d211b", faixa: "#d9b060", pele: 1, cabelo: "#3b2412" } }));
  }),
  L3(18, 14, "João lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return margemPerto(c, t, "dia", batistaS(690, 1240, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.5, "leva"]], fala: 1, olhar: 0.7 }) + legio(0, 310, 1240, 2.2, t, { pose: "peito", olhar: 0.7 }) + legio(1, 130, 1220, 2, t, { pose: "maos", olhar: 0.7 }));
  }, { tr: "funde" }),
  L3(19, 14, "“Não maltrateis ninguém,", (t, d) => {
    const x = lerp(330, 560, t / d), c = [x + 60, 800, 1.1];
    return mercado(c, t) + cam(c, P("idosa", x + 260, 1240, 2, t, { anda: "anda", pose: "peito", cara: "riso", olhar: -0.5 }) + legio(0, x - 70, 1240, 2.15, t, { anda: "anda", pose: "carga", cara: "feliz", olhar: 0.6 }) + g(x - 70, 1240 - 296 * 2.15 + S(t * 8.5) * 8, 1.25, cesto(g(-36, -40, 1, `<circle r="26" fill="#d9483a"/>`) + g(20, -44, 1, `<circle r="26" fill="#f0a83a"/>`) + g(60, -36, 1, `<circle r="24" fill="#8fbf4a"/>`), 1)));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L3(19, 14, "não acuseis ninguém falsamente", (t, d) => {
    const h = d * 0.48, c = zum(t, d, 1.02, 1.12);
    return mercado(c, t) + cam(c, legio(1, 290, 1240, 2.3, t, { pose: [[0, "aponta"], [h, "maos"], [h + 0.7, "leva"]], cara: [[0, "bravo"], [h, "triste"], [h + 0.7, "feliz"]], olhar: 0.7 }) + P("homem", 770, 1240, 2.2, t, { dir: -1, pose: [[0, "noPeito"], [h + 0.6, "peito"]], cara: [[0, "surpresa"], [h + 0.5, "feliz"]], olhar: 0.6, tomba: t < h ? -6 : 0, k: 3 }) + P("mulher", 1000, 1220, 1.95, t, { dir: -1, pose: "maos", cara: [[0, "triste"], [h + 0.6, "feliz"]], olhar: 0.6 }));
  }, { som: [[0.1, "sombra"]] }),
  L3(19, 14, "e contentai-vos com o vosso salário.”", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return margemPerto(c, t, "tarde", legio(0, 470, 1240, 2.5, t, { pose: [[0, "carrega"], [0.9, "peito"]], cara: [[0, "serio"], [0.9, "riso"]], olhar: [[0, 0.2], [0.9, 0.7]], cima: [[0, -0.7], [0.9, 0]], mao: g(20, -16, 0.95, `<path d="M-32 10 Q-44 -30 -14 -42 H14 Q44 -30 32 10 Q0 18 -32 10Z" fill="#8a5a34"/><path d="M-16 -42 H16" stroke="${OURO}" stroke-width="8"/><circle cx="0" cy="-10" r="11" fill="${OURO}"/>`) }) + g(850, 1250, 1.5, vira(ovelha(t * 2))) + P("menino", 160, 1255, 1.95, t, { pose: "alegria", cara: "riso", olhar: 0.6, k: 2 }));
  }, { som: [[0.9, "risada"]] }),

  L3(20, 15, "O povo estava na expectativa,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return margemPerto(c, t, "ouro", batista(540, 1110, 1.9, t, { pose: "ora", cara: "reza", cima: 0.4 }) + povoB(t, 1260, 2.05, [["homem", -260], ["mulher", -20], ["idoso", 200], ["mulher2", 860], ["homem2", 1080], ["idosa", 1320]], (i) => ({ pose: i % 2 ? "maos" : "queixo", cara: i % 2 ? "surpresa" : "serio", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  L3(20, 15, "e todos se perguntavam no coração", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return margem([560, 740, 1.6], t, "ouro") + cam(c, [["mulher", 230], ["homem2", 800]].map(([p, x], i) => P(p, x, 1430, 2.8, t, { dir: i ? -1 : 1, pose: "noPeito", cara: ["feliz", "surpresa"][i], olhar: 0.4, cima: 0.5, k: i * 4 }) + coracao(x + (i ? 30 : -30), 1080, 0.95 * pop(t, 0.5 + i * 0.35, 0.4), t)).join(""));
  }),
  L3(20, 15, "se João não seria o Cristo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = pop(t, 0.35, 0.5);
    return margemPerto(c, t, "ouro", batista(540, 1240, 2.4, t, { pose: [[0, "peito"], [1.1, "nega"]], cara: [[0, "surpresa"], [1.1, "serio"]], olhar: [[0, -0.5], [1, 0.5]] }) + P("mulher2", 130, 1250, 2, t, { pose: "leva", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + P("homem", 960, 1250, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.2, k: 3 })) + letreiro("?", 215, 500, 170 * cl(u), t, 0.35, OURO) + letreiro("?", 870, 500, 170, t, 0.7, OURO);
  }, { som: [[0.4, "estouro"]] }),
  L3(21, 16, "João respondeu a todos:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return rio(c, t, 1160, batista(540, 1200, 2.7, t, { pose: [[0, "maos"], [0.5, "abre"]], fala: 1, cara: "feliz", olhar: [[0, -0.7], [0.9, 0.7]] }), povoB(t, 1330, 1.8, [["idoso", 130], ["mulher", 310], ["homem2", 780], ["mulher2", 960]], () => ({ pose: "maos", cima: 0.6 })));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  JA(21, 16, "“Eu vos batizo com água,", ["mc-1-7-11", "Eu vos batizei com água,"], { som: [[0.5, "agua"]] }),
  JA(22, 16, "mas virá alguém", ["mc-1-7-11", "“Depois de mim vem alguém"], { tr: "luz" }),
  JA(22, 16, "mais forte do que eu.", ["mc-1-7-11", "mais forte do que eu."], { som: [[0.2, "coro"]] }),
  JA(22, 16, "Não sou digno", ["mc-1-7-11", "Não sou digno nem de me abaixar"]),
  JA(22, 16, "de desamarrar a correia das suas sandálias.", ["mc-1-7-11", "para desamarrar a correia das suas sandálias."]),
  JA(23, 16, "Ele vos batizará", ["mc-1-7-11", "mas ele vos batizará"], { tr: "luz" }),
  JA(23, 16, "no Espírito Santo", ["mc-1-7-11", "no Espírito Santo.”"], { tr: "funde", som: [[0.2, "vento"], [0.8, "coro"]] }),
  L3(23, 16, "e no fogo.", (t, d) => {
    const u = sai(t / 0.7), c = zum(t, d, 1.02, 1.14, 540, 760);
    return ret("#3a1430") + clarao(540, 640, 1000 * u, 0.95) + raios(540, 640, 1300 * u, t, 26, 0.45) + cam(c, vezes(9, (i) => g(-260 + i * 200, 1330 + (i % 2) * 40, (3 + (i % 3)) * u, `<path d="M-30 0 Q-46 -44 ${n1(S(t * 8 + i) * 10)} ${n1(-120 - S(t * 11 + i) * 10)} Q46 -44 30 0Z" fill="${i % 2 ? "#ff8a2e" : "#f2602a"}"/><path d="M-15 0 Q-22 -28 ${n1(S(t * 9 + i) * 5)} -66 Q22 -28 15 0Z" fill="#ffe27a"/>`)) + `<rect x="-1200" y="1322" width="3500" height="1200" fill="#a8362a"/>` + vezes(7, (i) => g(-420 + i * 320, 1990, (6 + (i % 2)) * u, `<path d="M-30 0 Q-46 -44 ${n1(S(t * 7 + i) * 7)} -112 Q46 -44 30 0Z" fill="${i % 2 ? "#e0522a" : "#c9402a"}"/>`)) + g(540, 640, 2.3, ave(t))) + vezes(16, (i) => { const v = (t * 0.6 + i / 16) % 1; return `<circle cx="${n1(-200 + sem(i) * 1500 + S(v * 7 + i) * 40)}" cy="${n1(1250 - v * 1100)}" r="${n1(9 * (1 - v) + 3)}" fill="#ffd35c" opacity="${(1 - v).toFixed(2)}"/>`; });
  }, { tr: "funde", som: [[0.1, "estouro"]] }),

  L3(24, 17, "Ele já tem a pá na mão", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return eira(c, t) + clarao(540, 620, 760, 0.7) + cam(c, P("jesus", 420, 1250, 2.5, t, { pose: "leva", cara: "sereno", olhar: 0.4, mao: pa(0.95, 4) }) + g(110, 1260, 1.5, feixeT(t)) + g(980, 1260, 1.4, feixeT(t + 1)));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L3(24, 17, "e vai limpar bem o terreiro do trigo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = S(t * 4);
    return eira(c, t) + cam(c, `<path d="M420 1250 Q640 1080 860 1250Z" fill="#e6b53f"/>` + palha(560, 820, t, 34, 640) + graos(640, 760, 1190, t, 26, 200) + P("jesus", 300, 1250, 2.4, t, { pose: "oferece", cara: "sereno", olhar: 0.7, cima: 0.3, mao: "" }) + g(560 + v * 10, 930 - v * 34, 1.15, pa(1, 58 - v * 8, vezes(8, (i) => `<ellipse cx="${-40 + i * 11}" cy="${-130 - (i % 3) * 14}" rx="8" ry="12" fill="#f0c659"/>`))));
  }, { som: [[0.2, "vento"], [0.9, "vento"]] }),
  L3(24, 17, "Guardará o trigo no seu celeiro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return eira(c, t) + cam(c, g(560, 1210, 1, `<path d="M-330 0 V-420 L0 -640 L330 -420 V0Z" fill="#b5703f"/><path d="M-370 -400 L0 -660 L370 -400" stroke="#8a4a2a" stroke-width="42" fill="none" stroke-linejoin="round"/><path d="M-190 0 V-360 H190 V0Z" fill="#5a3420"/>${clarao(0, -120, 330, 0.95)}<path d="M-190 0 Q-150 -${n1(130 + 90 * t / d)} 0 -${n1(190 + 110 * t / d)} Q150 -${n1(130 + 90 * t / d)} 190 0Z" fill="#f0c659"/>${vezes(20, (i) => `<ellipse cx="${n1(-150 + sem(i) * 300)}" cy="${n1(-14 - sem(i + 9) * 110)}" rx="8" ry="12" fill="#d9a02f"/>`)}`) + graos(560, 700, 960, t, 24, 150) + P("homem", 175, 1250, 1.9, t, { anda: "anda", pose: "carga", cara: "riso", olhar: 0.7 }) + g(175, 1250 - 296 * 1.9 + S(t * 8.5) * 8, 1.1, feixeT(t, 1), 80) + P("mulher", 940, 1250, 1.9, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  L3(24, 17, "mas queimará a palha", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 820);
    return eira(c, t, "tarde") + multiplica("#5a4a7a", 0.45) + cam(c, fogueira(600, 1230, 1.7, t) + palha(170, 1040, t, 24, 420) + g(120, 1270, 1.2, `<path d="M-150 0 Q-120 -120 0 -130 Q120 -120 150 0Z" fill="#e0bd62"/>${vezes(12, (i) => `<path d="M${-120 + i * 20} ${-8 - sem(i) * 80} l${20 - sem(i + 3) * 40} -22" stroke="#f3dc92" stroke-width="6" stroke-linecap="round"/>`)}`));
  }, { tr: "funde", som: [[0.3, "estouro"]] }),
  L3(24, 17, "num fogo que nunca se apaga.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.2, 540, 860);
    return ret("#170f2a") + cam(c, `<path d="M-1200 1180 Q540 1130 2300 1190 V2400 H-1200Z" fill="#2c2038"/>` + fogueira(640, 1210, 2.3, t) + g(990, 1280, 1.1, vira(ovelha(t))) + batistaS(200, 1290, 1.95, t, { pose: "peito", olhar: 0.6 })) + multiplica("#ff9a5a", 0.1);
  }, { som: [[0.2, "vento"]] }),

  L3(25, 18, "E assim, com muitas outras exortações,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return margemPerto(c, t, "tarde", clarao(540, 700, 520, 0.6) + batista(540, 1130, 2.4, t, { pose: [[0, "prega"], [1, "abre"]], fala: 1, cara: "feliz", olhar: S(t * 1.6) * 0.7 }) + povoB(t, 1270, 1.9, [["idosa", -280], ["homem", -70], ["menina", 130], ["idoso", 300], ["mulher2", 790], ["menino", 960], ["homem2", 1140], ["mulher", 1350]], (i) => ({ ajoelha: i % 3 === 0 ? 1 : 0, pose: "maos", cara: i % 2 ? "feliz" : "riso" })));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  L3(25, 18, "João anunciava o Evangelho ao povo.", (t, d) => {
    const x = 240 + t * 190, c = [x + 180, 790, 1.03];
    return margem(c, t, "ouro") + cam(c, `<path d="M-1200 1060 Q300 1020 1100 1070 T3400 1050 V2400 H-1200Z" fill="#c9a062"/>` + batista(x + 330, 1220, 2.35, t, { anda: "anda", pose: "prega", fala: 1, cara: "feliz", olhar: -0.4 }) + ["menino", "mulher", "homem2", "idoso", "menina2", "mulher2"].map((p, i) => P(p, x + 60 - i * 190, 1240 + (i % 2) * 30, 1.9, t, { anda: "anda", cara: i % 2 ? "feliz" : "riso", olhar: 0.7, k: i * 1.7 })).join("") + g(x - 1080, 1270, 1.2, ovelha(t * 3))) + bando(520 + t * 150, 360, t, 6, "#fff");
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
];
