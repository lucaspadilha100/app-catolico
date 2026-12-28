# Ligar o YouTube (uma vez só, no computador, com a conta Google do app)

1. **Canal:** youtube.com > foto > Criar um canal. Nome "Minha Igrejinha", identificador `@minhaigrejinhaapp`.
2. **Telefone:** youtube.com/verify. Sem isso não há capa própria nem vídeo com mais de 15 minutos (os filmes completos).
3. **Projeto:** console.cloud.google.com > Novo projeto "Minha Igrejinha YouTube". Em APIs e serviços > Biblioteca, ativar "YouTube Data API v3".
4. **Tela de permissão:** Google Auth Platform > Começar. Público "Externo", e-mail do app. Depois, em Público, "Publicar aplicativo" (em teste, a chave vence em 7 dias).
5. **Cliente:** Clientes > Criar cliente > "Aplicativo da Web". Em URIs de redirecionamento: `https://developers.google.com/oauthplayground`. Guardar o ID e a chave secreta.
6. **Chave permanente:** developers.google.com/oauthplayground > engrenagem > "Use your own OAuth credentials" > colar ID e chave. No campo de escopo: `https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube`. Authorize APIs, escolher o canal, em "app não verificado" seguir em Avançado, permitir. Depois "Exchange authorization code for tokens" e copiar o Refresh token.
7. **GitHub:** Settings > Secrets and variables > Actions, no repositório do app: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`. Nunca no chat nem em arquivo.

Desde 2/11/2026, vídeo enviado por projeto sem auditoria não fica mais preso em privado (histórico de revisões da YouTube Data API). Limite grátis: 100 envios por dia.

## O que o robô envia
- Capítulos deitados, marcados para a hora do Instagram: `scripts/youtube/capitulo.mjs`.
- Todo vídeo que saiu em Reels, como Short, até algumas horas depois: `scripts/youtube/curtos.mjs`. O endereço do vídeo e a legenda vêm do `publicados.json` do dia (ramo `instagram`), de hoje e de ontem. O que já foi enviado fica em `refs/youtube/registro`, chave `curtos`.

## TikTok
O TikTok não aprova aplicativo que só posta na própria conta (Content Sharing Guidelines), e sem aprovação o vídeo sai privado. Caminho: Buffer, que tem API no plano grátis e aceita vídeo por endereço público (o mesmo do `publicados.json`). Chave só no segredo `BUFFER_API_KEY`.

O robô: `scripts/tiktok/enviar.mjs` e `.github/workflows/tiktok.yml`. Mesma fonte do YouTube (`publicados.json`), um vídeo a cada 40 minutos, até 8 na fila (o plano grátis guarda poucos). Só funciona com `"ligado": true` em `tiktok.json`; o do YouTube, em `youtube.json`. Teste: mudar `tiktok-pedido.json` deixa um rascunho no Buffer, sem publicar. O registro fica em `refs/tiktok/registro`.
