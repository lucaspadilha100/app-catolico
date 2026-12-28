// inclui: elenco-9.js
const { f, q } = livroEx(22);
const Z = [1, 1.07, 540, 860], ZR = [1.07, 1, 540, 860], ZC = [1.1, 1.18, 540, 840];
const naMesa = (l, c) => (t, d) => { const k = [540, 860, 1 + 0.06 * t / d]; return mesaEx9(l) + cam(k, c(t, d)); };
const planos = [
  f(15, "Se alguém seduzir uma virgem", naMesa(0.4, () => g(540, 900, vG(1.9, 2.2), veuFlorEx9(0))), { tr: "luz", musica: "sereno", som: [[0.3, "vento"]] }),
  q(15, "que ainda não está prometida em casamento", LAR, { h: 0.6, janela: vG(620, 660) }, Z, (t) => [clarao(vG(620, 660), 560, 260, 0.5), g(vG(540, 540), 1250, 1.5, arcaG47(t, 1, 0.9)), g(vG(540, 540), 1010, 0.75, veuFlorEx9(0))]),
  q(15, "e dormir com ela,", ALDEIA7, { h: 0.94, estr: 1, lua: [vG(800, 1100), 400], casas: [] }, Z, (t) => [casaPertoEx7(vG(540, 540), 1190, 1.35, 1), clarao(vG(540, 540), 1060, 220, 0.5 * (1 - cl(t / 1.0)))], { som: [[0.3, "vento"]] }),
  f(15, "pagará o dote da moça", naMesa(0.45, (t, d) => g(540, 860, 1.2, panoMesaEx9(330, 180)) + g(540, 900, 2.1, moedasEx9(Math.floor(cl(0.2 + t / (d * 0.6)) * 9)))), { som: [[0.3, "batida"], [0.7, "batida"]] }),
  q(15, "e casará com ela.", LAR, { h: 0.42 }, Z, (t) => [mesaPostaG(540, 1290, vG(300, 360), g(-150, -128, 0.95, tacaSimplesEx7()) + g(150, -128, 0.95, tacaSimplesEx7()) + g(0, -128, 0.9, pilhaAzimosEx5(3))), coroaFloresEx(540, 1066, 1.2), clarao(540, 1040, 360, 0.4)], { som: [[0.4, "coro"]] }),
  q(16, "Se o pai da moça não quiser dá-la a ele,", PORTAC, { h: 0.7, u: 0, x: 540 }, ZR, (t) => [], { tr: "luz", som: [[0.3, "porta"]] }),
  q(16, "o sedutor pagará ao pai tanto dinheiro", PORTAC, { h: 0.74, u: 0, x: vG(620, 660) }, [1.1, 1.2, 540, 900], (t) => [clarao(vG(520, 560), vG(1140, 1060), 300, 0.6), g(vG(520, 560), vG(1220, 1130), 1.9, bolsaG(1.1))], { som: [[0.3, "batida"]] }),
  f(16, "quanto se costuma dar como dote a uma virgem.", (t, d) => { const k = [540, 860, 1 + 0.06 * t / d]; return soloSecoEx7(k) + cam(k, clarao(540, 820, 460, 0.4) + g(540, 1110, vG(1.75, 2.0), balancaEx9(t, cl(t / 1.4), g(0, 4, 0.8, moedasEx9(9))))); }),
  q(17, "Castigarás com a morte", NUBLA9, { h: 0.55 }, ZR, (t) => [g(540, 1230, vG(1.0, 1.2), bancoEx9(260)), folhasSecasEx9(t, 12)], { tr: "luz", musica: "tenso", som: [[0.3, "trovao"]] }),
  q(17, "os que praticam feitiçaria e encantamentos.", PORTAC, { h: 0.95, gh: 0.9, u: 0, x: -1400, vaso: 0 }, Z, (t, d) => { const u = cl(t / d); return [g(vG(540, 540), 1230, 1.5, jarroTombado49(t, 0, 1)), fumacaG46(t + 3, vG(520, 520), 1140, 0.7 * (1 - 0.5 * u), 6), raios(vG(1100, 1600), 300, 1500, t, 16, 0.3 * u), clarao(vG(900, 1300), 560, 760, 0.9 * u)]; }, { som: [[0.3, "vento"]] }),
  q(18, "Quem tiver relação com um animal", PASTO9, { h: 0.92, casas: [], flor: 0 }, ZR, (t) => [g(vG(540, 540), 1236, 1.5, porteiraEx9(1)), nuvensPretasEx3(t, [540, 860, 1])], { tr: "luz", som: [[0.3, "vento"]] }),
  q(18, "será castigado com a morte.", CAN, { h: 0.88, seco: 0.8, tendas: [], flor: 0 }, Z, (t) => [nuvensPretasEx3(t, [540, 860, 1]), relampagoEx3(t, [0.5], 0.25), folhasSecasEx9(t, 14)], { som: [[0.6, "trovao"]] }),
  q(19, "Quem oferecer sacrifício a outros deuses,", CAN, { h: 0.86, seco: 0.8, tendas: [], flor: 0 }, ZR, (t) => [g(vG(540, 540), 1230, 1.4, cobertoEx7(1)), folhasSecasEx9(t, 10)], { tr: "luz", som: [[0.3, "vento"]] }),
  q(19, "e não somente ao único e verdadeiro Senhor,", CAN, { h: 0.36, seco: 0.2, tendas: [], flor: 0 }, Z, (t) => [luzRezaEx3(t, 540, 1150), raios(540, 200, 1300, t, 22, 0.2), g(540, 1230, 1.15, altarPedrasEx7(t, 1, 1, 0)), costasEx9("juizEx7", vG(180, 60), 1262, 1.4, t, { ajoelha: 1, pose: "abre" }), costasEx9("vizinhaEx9", vG(900, 1020), 1262, 1.35, t, { ajoelha: 1, pose: "abre" })], { som: [[0.3, "coro"]] }),
  q(19, "será castigado com a morte.", NUBLA9, { h: 0.6 }, ZC, (t) => [kG("juizEx7", 540, 1320, 2.0, t, { pose: "cabisbaixoG", cara: "sereno", cima: -0.4 })], { som: [[0.4, "trovao"]] }),
].map(graveEx9);
