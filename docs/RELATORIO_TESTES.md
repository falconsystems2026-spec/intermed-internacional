# Relatório de testes · 06/12/2026

Endereço testado: https://falconsystems2026-spec.github.io/intermed-internacional/ (HTTPS, público)

| Verificação | Resultado |
|---|---|
| 200 telas do V5 abertas como Administrador | 200/200 renderizadas, nenhum erro de JavaScript |
| 13 perfis de demonstração pelo login | 13/13 entram na tela inicial correta |
| Cada perfil abre todas as telas do próprio escopo | sem falhas |
| Perfil sem permissão tentando tela de outro perfil | bloqueado com aviso (ex.: garçom → financeiro) |
| Botões com navegação (≈21.600 verificados em todas as telas) | nenhum destino inexistente |
| Imagens visíveis (logos, cidades, modalidades, mascotes) | todas carregadas |
| Celular (375×812) | sem rolagem lateral, menu inferior em todos os perfis, menu lateral pelo ☰ |
| Computador (1280×800) | menu lateral agrupado |
| PWA | manifesto válido (2 ícones oficiais), service worker ativo em HTTPS, contexto seguro |
| Acesso sem conta | página pública responde 200 sem login de GitHub, Vercel ou Claude |

## Limitações
- A instalação na tela inicial foi validada pelos requisitos (HTTPS + manifesto + service worker ativo); o toque final de "Adicionar à tela inicial" precisa ser feito num celular real (Android: menu ⋮ → Instalar app; iPhone/Safari: Compartilhar → Adicionar à Tela de Início).
- Participante e Atleta usam o mesmo conjunto de telas do V5; mudam a tela inicial e o rótulo do perfil. Promoter e Patrocinador compartilham a área "Comercial" do V5, cada um com sua tela inicial e menu inferior.
- Tudo é simulado: login, pagamentos (Pix/cartão/boleto), QR Codes, placares, cortesias e pedidos. O estado fica só na memória da aba e some ao recarregar.
- Hospedagem no GitHub Pages (gratuita, deploy automático a cada push). A ligação com a Vercel não foi concluída porque a conta Vercel está associada a outro usuário do GitHub; o `vercel.json` está pronto para isso.
- A página tem `noindex` para não aparecer em buscadores enquanto for demonstração.
