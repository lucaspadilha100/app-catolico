// inclui: 23-monte-pecas.js
const planos = [
  L23(80, 50, "Havia um homem chamado José,", SAB("Havia um homem chamado José,"), { tr: "luz", som: [[0.3, "vento"]] }),
  L23(80, 50, "membro do sinédrio, homem bom e justo,", SAB("membro do sinédrio, homem bom e justo,"), { tr: "funde" }),
  L23(81, 51, "que não tinha concordado com a decisão dos outros", SAB("que não tinha concordado com a decisão dos outros"), { tr: "funde" }),
  L23(81, 51, "nem com o que eles tinham feito.", SAB("nem com o que eles tinham feito."), { pausa: 0.6 }),
  L23(82, 51, "Era de Arimateia, cidade da Judeia,", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.12], [d, 500, 780, 1.02]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(820, 520, 760, 0.9), 0.2) + cam(c, nuvens15(t, "#fff", 0.9, 280), 0.2) + cam(c, monte(960, 60, 1.2, "#d9b880") + `<path d="M260 1060 Q620 780 1100 1060Z" fill="#c9a86c"/>` + vezes(9, (i) => g(420 + (i % 5) * 100 + Math.floor(i / 5) * 50, 1010 - Math.floor(i / 5) * 74 - (2 - Math.abs((i % 5) - 2)) * 22, 0.5, `<rect x="-80" y="-130" width="160" height="150" fill="${i % 2 ? "#f1dcb8" : "#e4c896"}"/><rect x="-90" y="-142" width="180" height="20" rx="6" fill="#c9a872"/><path d="M-22 20 V-44 Q0 -70 22 -44 V20Z" fill="#7d5a40"/>`)), 0.5) + cam(c, `<path d="M-1200 1120 Q540 1060 2300 1120 V2400 H-1200Z" fill="#b9a868"/>` + g(1130, 1160, 1.5, oliveira15(t, 2)) + g(-160, 1160, 1.4, oliveira15(t, 4)) + arimateia(270, 1235, 2.15, t, { cara: "sereno", pose: "maos", olhar: 0.6, cima: 0.1 }));
  }, { tr: "luz" }),
  L23(82, 51, "e também esperava o Reino de Deus.", SE15("que também esperava o Reino de Deus."), { tr: "luz", pausa: 0.7, som: [[0.3, "coro"]] }),
  L23(83, 52, "Este homem foi até Pilatos", SAB("Este homem foi até Pilatos"), { tr: "funde", som: [[0.2, "passos"]] }),
  L23(83, 52, "e lhe pediu o corpo de Jesus.", SAB("e lhe pediu o corpo de Jesus."), { tr: "funde", pausa: 0.6 }),
  L23(84, 53, "Depois de descê-lo da cruz,", SAB("Depois de descê-lo da cruz,"), { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  L23(84, 53, "envolveu-o num lençol", SAB("envolveu-o num lençol"), { tr: "funde" }),
  L23(84, 53, "e o colocou num sepulcro cavado na rocha,", SAB("e o colocou num sepulcro cavado na rocha,"), { tr: "funde", som: [[0.3, "passos"]] }),
  L23(84, 53, "onde ninguém ainda tinha sido posto.", SAB("onde ninguém ainda tinha sido posto."), { tr: "funde", pausa: 1, som: [[0.4, "coro"]] }),
  L23(85, 54, "Era o dia da preparação,", SE15("pois era o dia da preparação,"), { tr: "funde", musica: "sereno" }),
  L23(85, 54, "e o sábado já estava começando.", (t, d) => {
    const u = ease(t / d), c = zoom2(t, d, 1.02, 1.08);
    return cam(c, ceu("tarde"), 0.08) + op(u * 0.85, cam(c, ceu("noite"), 0.08)) + cam(c, clarao(200, lerp(960, 1040, u), 700, 0.9 - 0.4 * u), 0.25) + cam(c, estrelinha(300, 420, 1.8 * u, 0, 0.9) + estrelinha(640, 330, 1.4 * cl(u * 1.6 - 0.4), 0, 0.9) + estrelinha(880, 470, 1.4 * cl(u * 1.6 - 0.6), 0, 0.9), 0.1) + cam(c, monte(1010, 50, 1.2, "#5f4a78") + g(420, 1040, 1.25, cidade15("#6a5084", "#574270", u)) + `<rect x="-1400" y="1036" width="3900" height="400" fill="#574270"/>`, 0.5) + cam(c, `<path d="M-1200 1150 Q540 1110 2300 1150 V2600 H-1200Z" fill="#3f3358"/>`);
  }, { tr: "funde", pausa: 0.8, som: [[0.4, "vento"]] }),
  L23(86, 55, "As mulheres que tinham vindo com Jesus da Galileia", SAB("As mulheres que tinham vindo com Jesus da Galileia"), { tr: "funde", som: [[0.2, "passos"]] }),
  L23(86, 55, "acompanharam José e observaram o sepulcro", SAB("acompanharam José e observaram o sepulcro"), { tr: "funde" }),
  L23(86, 55, "e como o corpo de Jesus tinha sido colocado nele.", SAB("e como o corpo de Jesus tinha sido colocado nele."), { tr: "funde", pausa: 0.8 }),
  L23(87, 56, "Depois voltaram e prepararam aromas e bálsamos.", SAB("Depois voltaram e prepararam aromas e bálsamos."), { tr: "funde" }),
  L23(88, 56, "E no sábado ficaram sem fazer coisa alguma,", SAB("E no sábado ficaram sem fazer coisa alguma,"), { tr: "funde", som: [[0.4, "vento"]] }),
  L23(88, 56, "segundo a Lei.", SAB("segundo a Lei."), { tr: "funde", pausa: 1.4, som: [[0.3, "coro"]] }),
];
