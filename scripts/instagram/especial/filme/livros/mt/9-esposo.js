// inclui: 9-pecas.js
const R9 = "mt-9-14-15", O9 = "5-odres";
const planos = [
  M9("a", 14, "Então os discípulos de João", [R9, "Então os discípulos de João"], { tr: "funde", musica: "caminho", som: [[0.2, "passos"]] }),
  M9("a", 14, "vieram até ele e perguntaram:", [R9, "vieram até ele e perguntaram:"]),
  M9("b", 14, "“Por que nós e os fariseus jejuamos com frequência,", [R9, "“Por que nós e os fariseus jejuamos com frequência,"], { tr: "funde" }),
  M9("b", 14, "e os teus discípulos não jejuam?”", [R9, "e os teus discípulos não jejuam?”"], { som: [[0.3, "risada"]] }),
  M9("a", 15, "Jesus lhes respondeu: “Por acaso os convidados do casamento", [R9, "Jesus lhes respondeu: “Por acaso os convidados do casamento"], { tr: "funde" }),
  M9("a", 15, "podem ficar tristes enquanto o Esposo está com eles?", [R9, "Mas virão dias em que o Esposo"], { tr: "luz", musica: "gloria", som: [[0.3, "risada"]] }),
  M9("b", 15, "Mas virão dias em que o Esposo", [R9, "será tirado deles,"], { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  M9("b", 15, "será tirado deles,", [O9, "em que o Esposo será tirado deles."], { som: [[0.3, "vento"]] }),
  M9("b", 15, "e então eles jejuarão.", [R9, "e então eles jejuarão.”"]),
  M9("a", 16, "Ninguém põe remendo de pano novo", [O9, "“Ninguém corta um remendo de uma roupa nova para pôr numa roupa velha;"], { tr: "funde", musica: "sereno" }),
  M9("a", 16, "em roupa velha,", [O9, "e o remendo novo não combina com a velha."]),
  M9("a", 16, "porque o remendo arranca parte da roupa,", (t, d) => { const c = zum(t, d, 1.04, 1.16, 540, 820); return salaZ(c, t, "dia") + cam(c, `<rect x="-900" y="1150" width="3000" height="1400" fill="#a87448"/>` + g(540, 1200, 1.55, tunica9(0.35 * ease((t - 0.5) / 0.4))) + (t > 0.5 ? faiscas(560, 860, t, 0.5, 10, 260) : "")); }, { som: [[0.6, "estouro"]] }),
  M9("a", 16, "e o rasgão fica maior.", (t, d) => { const c = zum(t, d, 1.02, 1.12), u = ease((t - 0.2) / 0.9); return salaZ(c, t, "dia") + cam(c, `<rect x="-900" y="1150" width="3000" height="1400" fill="#a87448"/>` + quem("idosa", 200, 1240, 2.2, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + g(690, 1160, 1.25, tunica9(u))); }, { som: [[0.4, "estouro"]] }),
  M9("a", 17, "Também não se põe vinho novo", [O9, "E ninguém põe vinho novo"], { tr: "funde", som: [[0.3, "agua"]] }),
  M9("a", 17, "em odres velhos;", [O9, "em odres velhos;"]),
  M9("a", 17, "senão os odres arrebentam,", [O9, "senão, o vinho novo arrebenta os odres,"], { som: [[0.6, "explosao"]] }),
  M9("a", 17, "o vinho se derrama", [O9, "o vinho se derrama"], { som: [[0.1, "agua"]] }),
  M9("a", 17, "e os odres se perdem.", [O9, "e os odres se perdem."]),
  M9("b", 17, "O vinho novo se põe em odres novos,", [O9, "Mas o vinho novo deve ser posto em odres novos,"], { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  M9("b", 17, "e assim os dois se conservam.”", [O9, "e assim se conservam os dois, o vinho e os odres."], { som: [[0.3, "risada"]] }),
];
