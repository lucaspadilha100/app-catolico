// inclui: ../mt/28-pecas.js
const PAULO_AT = { tunica: "#3f7a5a", manto: "#a9562f", faixa: "#7a3a22", pele: 1, cabelo: "#4a2e18", barba: 1, calvo: 1 };
const ELENCO = {
  pedro: ["pedro", {}, 2],
  joao: ["evangelista", { aureola: 0 }, 1.3],
  andre: ["andre", {}, 3.1],
  tiago: ["tiago", {}, 4.7],
  filipeApostolo: ["homem", { tunica: "#c9a23f", manto: "#3f8f86", pele: 2, cabelo: "#1d120a", faixa: "#7a5a1f" }, 5.2],
  tome: ["homem", { tunica: "#5f8f9a", manto: "#b5793f", pele: 1, cabelo: "#8a5527", faixa: "#35565e" }, 6.1],
  bartolomeu: ["homem", { tunica: "#c9b48a", manto: "#6f3f5a", pele: 3, cabelo: "#5a3a1f", longo: 1, faixa: "#6f3f5a" }, 7.3],
  mateus: ["homem", { tunica: "#7a5aa0", manto: "#d9a94a", pele: 0, cabelo: "#2a1a0c", turbante: "#e9dcc0", faixa: "#4a3568" }, 8.2],
  tiagoAlfeu: ["homem", { tunica: "#a87f4f", manto: "#4f6f5a", pele: 1, cabelo: "#6b4a2c", barba: 2, faixa: "#5a4226" }, 9.4],
  simaoZelote: ["homem", { tunica: "#4f6a8f", manto: "#c9a45a", pele: 2, cabelo: "#17100a", faixa: "#2f4560" }, 10.1],
  judasTadeu: ["homem", { tunica: "#5fa08a", manto: "#8a6a3f", pele: 0, cabelo: "#8a5a2c", longo: 1, faixa: "#3f6f5f" }, 11.6],
  matias: ["homem", { tunica: "#d9c08a", manto: "#8a4f6a", faixa: "#5f3448", pele: 2, cabelo: "#2e1d10", longo: 1 }, 6.6],
  paulo: ["homem", PAULO_AT, 4.4],
  barnabe: ["homem", { tunica: "#d9a45a", manto: "#4f7f6f", faixa: "#7a5230", pele: 1, cabelo: "#6b4a2c", barba: 1 }, 2.4],
  estevao: ["estevao", {}, 3.5],
  filipe: ["homem2", { tunica: "#d98a4a", manto: "#4f6a8f", faixa: "#33465f", pele: 2, cabelo: "#2a1a0c" }, 5.7],
  silas: ["homem", { tunica: "#8f7ab0", manto: "#e0b45a", faixa: "#5a4a78", pele: 3, cabelo: "#1d120a", barba: 1 }, 7.9],
  timoteo: ["homem2", { tunica: "#7fb08a", manto: "#efd49a", faixa: "#4f7a5a", pele: 1, cabelo: "#5a3a1f" }, 8.8],
  lucas: ["homem", { tunica: "#6f9fb5", manto: "#7a5230", faixa: "#4a3320", pele: 0, cabelo: "#3a2413", barba: 1 }, 9.9],
  joaoMarcos: ["homem2", { tunica: "#c98a4f", manto: "#5a8f8a", faixa: "#3a5f5c", pele: 0, cabelo: "#6b4423" }, 10.7],
  ananiasDeDamasco: ["idoso", { tunica: "#cbb58a", manto: "#5f7f9a", faixa: "#3f566a", pele: 2 }, 3.3],
  gamaliel: ["fariseu", { tunica: "#e6dcc0", manto: "#5a4f7a", faixa: "#5a4f7a", cabelo: "#efeae0", barba: 2 }, 6.4],
  cornelio: ["homem2", { tunica: "#7d3a2c", manto: "#b98a4f", faixa: "#d9b060", pele: 1, cabelo: "#3a2413" }, 5.1],
  apolo: ["homem", { tunica: "#e0b87a", manto: "#3f5f8f", faixa: "#2a4266", pele: 3, cabelo: "#17100a", barba: 1 }, 4.9],
  aquila: ["homem", { tunica: "#9ab07a", manto: "#8f5a3a", faixa: "#5a3a26", pele: 2, cabelo: "#2e1d10", barba: 1 }, 2.9],
  priscila: ["mulher", { tunica: "#f0cfa8", manto: "#c9743f", veu: "#d98f5a", faixa: "#8a4a26", pele: 2, cabelo: "#2a1a10" }, 6.9],
  lidia: ["mulher", { tunica: "#e9d2ee", manto: "#7a3f96", veu: "#9a5fb5", faixa: "#d9a94a", pele: 1, cabelo: "#2a1a10" }, 3.7],
  tabita: ["idosa", { tunica: "#cfe0c8", manto: "#6f8f6a", veu: "#eef2e6", faixa: "#4f6f4a", pele: 1 }, 4.2],
  rode: ["menina", { tunica: "#e0a04a", manto: "#e0a04a", faixa: "#8a5a22", pele: 2, cabelo: "#2a1a10" }, 2.2],
  eutico: ["menino", { tunica: "#7f9fd0", manto: "#7f9fd0", faixa: "#4a6696", pele: 1 }, 5.9],
  herodes: ["rei", {}, 7.1],
  felix: ["homem2", { tunica: "#f1ead8", manto: "#5a6f8f", faixa: "#d9a94a", pele: 0, cabelo: "#8d8076", barba: 0 }, 3.9],
  festo: ["homem2", { tunica: "#f1ead8", manto: "#6f7a4f", faixa: "#d9a94a", pele: 1, cabelo: "#3a2413", barba: 0 }, 4.6],
  agripa: ["rei", { tunica: "#2f6f7a", manto: "#d9a441", pele: 1, cabelo: "#3a2413", barba: 1 }, 5.5],
  berenice: ["mulher", { tunica: "#f3dcb8", manto: "#2f6f7a", veu: "#d9a441", faixa: "#d9a441", pele: 1, cabelo: "#17100a" }, 8.5],
  tribuno: ["soldado", { tunica: "#5a3a2c", manto: "#8f6a3f", faixa: "#d9b060", pele: 1 }, 6.8],
};
const OS_DOZE = ["pedro", "joao", "tiago", "andre", "filipeApostolo", "tome", "bartolomeu", "mateus", "tiagoAlfeu", "simaoZelote", "judasTadeu", "matias"];
const at = (nome, x, y, s, t, o = {}) => P(ELENCO[nome][0], x, y, s, t, { k: ELENCO[nome][2], ...o, roupa: { ...ELENCO[nome][1], ...(o.roupa ?? {}) } });
const paulo = (x, y, s, t, o = {}) => at("paulo", x, y, s, t, o);
const pedroAt = (x, y, s, t, o = {}) => at("pedro", x, y, s, t, o);
