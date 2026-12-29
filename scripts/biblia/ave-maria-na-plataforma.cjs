const { chromium } = require("playwright");

(async () => {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  const ids = new Set();
  pagina.on("response", async (r) => {
    if (!r.url().includes("api.youversion.com/v1/bibles")) return;
    try {
      for (const b of (await r.json()).data ?? []) ids.add(b.id);
    } catch {}
  });
  await pagina.goto("https://platform.youversion.com/content-library/bibles", { waitUntil: "domcontentloaded", timeout: 30000 });
  for (let i = 0; i < 30 && ids.size < 1000; i++) await pagina.waitForTimeout(1000);
  await navegador.close();
  if (ids.size < 1000) {
    console.log("não deu para ler o catálogo");
    process.exit(2);
  }
  console.log(ids.has(4542) ? "LIBERADA: a Ave-Maria (4542) está na plataforma" : `ainda não: ${ids.size} Bíblias no catálogo, sem a Ave-Maria (4542)`);
})();
