# Intermed Internacional · Protótipo de demonstração (V5)

Protótipo navegável e instalável (PWA) da plataforma Intermed Internacional, publicado a partir do projeto visual **V5** aprovado.
É um **ambiente de demonstração**: todos os dados são fictícios, não há pagamentos, apostas, bolões pagos nem coleta de dados pessoais.

## Como acessar
1. Abra **https://falconsystems2026-spec.github.io/intermed-internacional/** em qualquer navegador, inclusive janela anônima.
2. Clique em **Entrar** e escolha um dos 13 perfis de demonstração. Não é preciso digitar e-mail ou senha.
3. Para trocar de perfil, use **⇄ Trocar perfil de demonstração** no menu (o estado simulado da sessão é mantido).

| Perfil | Tela inicial | O que demonstra |
|---|---|---|
| Participante | Início | Jogos ao vivo, calendário, festas e ingressos, bar, loja, votações, bolão, carteira |
| Atleta | Meu perfil esportivo | Perfil, conquistas, retrospectiva, carteirinha, documentos |
| Representante da faculdade | Painel da faculdade | Equipes, atletas, escalação, recursos, votações, alojamento, bolão |
| Arbitragem e mesários | Painel da arbitragem | Escala, check-in, súmula e placar ao vivo |
| Segurança | Painel de segurança | Validação de ingressos e alojamento (QR simulado) |
| Gerente operacional | Painel operacional | Ocorrências, monitor de segurança e do bar |
| Caixa do bar | Painel do caixa | Vendas e retirada |
| Bartender | Painel do bar | Fila de preparo e entrega |
| Garçom | Painel do garçom | Entregas por mesa/área |
| Funcionário da loja | Painel da loja | Pedidos e retiradas |
| Promoter | Painel do promoter | Link/cupom, vendas e comissões |
| Patrocinador | Painel do patrocinador | Entregas publicitárias e materiais |
| Administrador geral | Painel de comando | **Acesso integral**: todas as 200 telas, cortesias, validação de ingressos, alojamentos, retiradas, entregas, financeiro, funcionários |

## Estrutura
```
index.html            Protótipo V5 original (200 telas, imagens incorporadas) – referência visual preservada
demo/demo.css         Camada de publicação: faixa "Ambiente de demonstração", grade de perfis, menu inferior
demo/demo.js          Camada de publicação: 13 perfis, menu inferior por perfil, troca de perfil
manifest.webmanifest  Manifesto PWA (ícone oficial, tela cheia, início no login)
sw.js                 Service worker (cache somente da interface pública)
assets/               Logos e ícones oficiais (WebP/PNG com transparência)
screens.json          Inventário das 200 telas (id, perfil, título, tipo)
assets.json           Imagens do V5 em base64 (referência)
docs/                 Relatório de testes, notas de backend e capturas
vercel.json           Cabeçalhos de hospedagem (service worker, manifesto, noindex)
```

## Publicação
Site estático, sem etapa de build, hospedado gratuitamente no GitHub Pages: cada `git push` na branch `main` publica automaticamente no mesmo endereço (leva cerca de 1 minuto). O `vercel.json` já está pronto caso o projeto seja ligado à Vercel depois.

Para testar localmente: `python3 -m http.server 8080` dentro desta pasta e abrir `http://localhost:8080`.

## Próximos passos (produção)
Ver [docs/BACKEND.md](docs/BACKEND.md) e o [relatório de testes](docs/RELATORIO_TESTES.md).
