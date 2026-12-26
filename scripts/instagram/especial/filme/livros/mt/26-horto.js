// inclui: 26-pecas.js
const G14 = "14-getsemani";
const planos = [
  M26("a", 33, "Pedro tomou a palavra e lhe disse:", 0, { usa: [G14, "Pedro lhe disse: “Ainda que todos"], tr: "funde" }),
  M26("a", 33, "“Ainda que todos se escandalizem por tua causa,", 0, { usa: [G14, "se escandalizem por tua causa,"] }),
  M26("a", 33, "eu nunca me escandalizarei.”", 0, { usa: [G14, "eu não me escandalizarei.”"], som: [[0.3, "batida"]] }),
  M26("b", 34, "Jesus lhe respondeu: “Em verdade te digo:", 0, { usa: [G14, "Jesus lhe respondeu: “Em verdade te digo:"], tr: "funde" }),
  M26("b", 34, "nesta mesma noite,", 0, { usa: [G14, "hoje, nesta mesma noite,"], tr: "funde", som: [[0.3, "vento"]] }),
  M26("b", 34, "antes que o galo cante,", 0, { usa: [G14, "antes que o galo cante duas vezes,"], tr: "funde" }),
  M26("b", 34, "tu me negarás três vezes.”", 0, { usa: [G14, "tu me negarás três vezes.”"], tr: "funde" }),
  M26("c", 35, "Pedro lhe disse:", 0, { usa: [G14, "Mas Pedro insistia ainda mais:"], tr: "funde" }),
  M26("c", 35, "“Ainda que seja preciso morrer contigo,", 0, { usa: [G14, "“Mesmo que eu tenha de morrer contigo,"] }),
  M26("c", 35, "não te negarei.”", 0, { usa: [G14, "não te negarei.”"] }),
  M26("c", 35, "E todos os outros discípulos disseram o mesmo.", 0, { usa: [G14, "E todos os outros diziam o mesmo."], tr: "funde" }),
  M26("d", 43, "Voltou outra vez e os encontrou dormindo,", 0, { usa: [G14, "Ao voltar, encontrou-os outra vez dormindo,"], tr: "funde", som: [[0.2, "passos"]] }),
  M26("d", 43, "porque os seus olhos estavam pesados.", 0, { usa: [G14, "porque os seus olhos estavam pesados,"] }),
  M26("e", 44, "Deixou-os, afastou-se de novo", 0, { usa: [G14, "Foi outra vez orar,"], tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  M26("e", 44, "e orou pela terceira vez,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return noJardim(c, t, { lua: [860, 360, 66] }) + cam(c, feixe(540, -300, 540, 1260, 80, 380, 0.55 * ease(t / 1)) + clarao(540, 900, 620, 0.75) + g(860, 1150, 1.1, rocha()) + rezando(500, 1235, 2.2, t, { dir: 1, cara: "triste", cima: 0.7, olhar: 0.3 })) + folhas(t, 8, "#6f8a90");
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M26("e", 44, "dizendo as mesmas palavras.", 0, { usa: [G14, "e sim o que tu queres.”"], tr: "luz", som: [[0.3, "coro"]] }),
];
