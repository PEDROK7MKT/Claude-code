# Painel Bougainville — sistema de hóspedes e avaliações (em construção)

Endereço previsto: **painel.hotelbougainvillebarreiras.com.br**, no domínio do próprio hotel e com
acesso só por login (recepção, gerência e agência).
Demo funcional: **https://bougainville-painel.vercel.app** (código em `painel/`), com dados fictícios guardados só no navegador.
Protótipo visual antigo: `sistema/prototipo/painel.html`. Roteiro da apresentação: `sistema/roteiro-demo-santana.md`.

## Objetivo
Registrar quem entra e sai do hotel e, no check-out, pedir a avaliação no Google com 1 clique.
Com isso o hotel ganha avaliações todos os dias, sem depender da memória da recepção.

## Funções da 1ª versão
1. **Check-in rápido:** nome, WhatsApp, cidade, empresa (opcional), apartamento e datas de entrada e saída.
2. **Painel do dia:** ocupação, check-ins previstos e check-outs do dia.
3. **Botão "Pedir avaliação"** em cada check-out. Abre o WhatsApp da recepção com a mensagem
   pronta e o link direto do Google (`/avaliar`), e registra data e hora do envio.
4. **Histórico do hóspede:** estadias anteriores, para receber bem quem volta.
5. **Empresas e grupos:** reservas de equipes, como os bloqueios da Bahia Farm Show.
6. **Relatório mensal:** pedidos enviados × avaliações novas no Google, hóspedes por cidade e empresas que mais se hospedam.

## Regras que o sistema segue
- **Google:** o pedido vai para **todos** os hóspedes, sem filtrar quem gostou e sem brinde em troca.
- **LGPD:** coleta só os dados necessários, com aviso ao hóspede no check-in; acesso com senha e
  registro de quem acessou; dados guardados no Brasil sempre que possível; o hóspede pode pedir para apagar os seus dados.
- **Segurança:** conexão HTTPS, senhas fortes, cópia de segurança diária.

## Etapas
| Etapa | Entrega | Status |
|---|---|---|
| 1 | Escopo e protótipo visual | ✅ Concluído (dez/2026) |
| 2 | Check-in/check-out e painel do dia | ✅ Demo funcionando (bougainville-painel.vercel.app) |
| 3 | Botão de avaliação pelo WhatsApp e histórico de envios | ✅ Demo funcionando |
| 4 | Empresas/grupos e relatório mensal | ✅ Demo funcionando |
| 4b | Banco de dados compartilhado, logins individuais e endereço painel.hotelbougainvillebarreiras.com.br | Após aprovação da gerência |
| 5 | Treinamento da recepção (30 min) e início do uso | Planejado |

## Depois (versão 2)
- Envio automático pela API oficial do WhatsApp Business, sem a recepção clicar. Tem custo por
  mensagem cobrado pela Meta, por isso fica para depois de validar a versão 1.
- Leitura automática do total de avaliações do Google para o painel.
