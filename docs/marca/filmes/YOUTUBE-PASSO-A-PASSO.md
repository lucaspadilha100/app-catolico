# Ligar o YouTube (uma vez só, no computador, com a conta Google do app)

1. **Canal:** youtube.com > foto > Criar um canal. Nome "Minha Igrejinha", identificador `@minhaigrejinhaapp`.
2. **Telefone:** youtube.com/verify. Sem isso não há capa própria nem vídeo com mais de 15 minutos (os filmes completos).
3. **Projeto:** console.cloud.google.com > Novo projeto "Minha Igrejinha YouTube". Em APIs e serviços > Biblioteca, ativar "YouTube Data API v3".
4. **Tela de permissão:** Google Auth Platform > Começar. Público "Externo", e-mail do app. Depois, em Público, "Publicar aplicativo" (em teste, a chave vence em 7 dias).
5. **Cliente:** Clientes > Criar cliente > "Aplicativo da Web". Em URIs de redirecionamento: `https://developers.google.com/oauthplayground`. Guardar o ID e a chave secreta.
6. **Chave permanente:** developers.google.com/oauthplayground > engrenagem > "Use your own OAuth credentials" > colar ID e chave. No campo de escopo: `https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube`. Authorize APIs, escolher o canal, em "app não verificado" seguir em Avançado, permitir. Depois "Exchange authorization code for tokens" e copiar o Refresh token.
7. **GitHub:** Settings > Secrets and variables > Actions, no repositório do app: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`. Nunca no chat nem em arquivo.

Desde 2/11/2026, vídeo enviado por projeto sem auditoria não fica mais preso em privado (histórico de revisões da YouTube Data API). Limite grátis: 100 envios por dia.
