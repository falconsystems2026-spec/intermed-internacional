# Preparação para backend real

O protótipo é 100% estático e mantém o estado apenas na memória da aba. Para evoluir para produção:

1. **Autenticação e autorização no servidor.** Substituir `demoEnter()` (demo/demo.js) por login real; a função de cada usuário deve vir do servidor, isolada por edição, função e faculdade. O bloqueio visual atual do JavaScript não é segurança.
2. **API e banco de dados.** Cada tipo de tela em `screens.json` (`kind`: table, form, dashboard, scan, order…) corresponde a um recurso de API. As tabelas e formulários hoje usam dados fixos do `index.html`; trocar por chamadas `fetch` a endpoints como `/api/edicoes`, `/api/partidas`, `/api/ingressos`, `/api/pedidos`.
3. **Pagamentos.** Pix, cartão e boleto são apenas visuais. Integrar um provedor com tokenização; nunca armazenar dados de cartão.
4. **Ingressos, cortesias e QR Codes.** Gerar tokens assinados de curta duração vinculados a conta, pedido e edição, com consumo atômico e idempotente e trilha de auditoria.
5. **Placar e súmulas em tempo real.** WebSocket ou SSE, publicando somente placares homologados nos endpoints públicos.
6. **Bolões.** Sem valores reais até análise jurídica e autorizações aplicáveis.
7. **PWA.** Manter o cache apenas de recursos públicos; não guardar dados pessoais no cache do service worker.
8. **Dados pessoais e documentos.** Armazenamento criptografado, acesso por perfil e política de privacidade (LGPD/legislação paraguaia).

Ponto de extensão: `window.INTERMED_DEMO.backend` (hoje `null`) pode receber o cliente da API quando ele existir.
