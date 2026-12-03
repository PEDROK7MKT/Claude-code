# Motor de prospecção PK7 (Google Apps Script + API do Claude)

Roda dentro da planilha **"PK7 · Prospecção e-mail"**, na conta **contato@pk7.com.br**. Funciona sozinho todo dia útil, sem o plano do Claude e sem o Claude for Chrome. Usa os créditos da API da Anthropic, que são cobrados à parte do plano.

## Instalação (uns 15 minutos, uma vez só)

### 1. Pegue a chave da API e coloque um teto de gasto
1. Acesse https://console.anthropic.com com a conta que tem os US$ 100.
2. Vá em **API Keys > Create Key** e crie uma chave com o nome `motor-pk7`. Copie a chave e **não cole no chat**.
3. Em **Settings > Limits** (ou Billing), defina um **limite de gasto mensal de US$ 20**. O motor deve gastar de US$ 2 a 5 por mês; o limite é só para o caso de algo dar errado.

### 2. Cole o código na planilha
1. Abra a planilha "PK7 · Prospecção e-mail" logado em contato@pk7.com.br.
2. Clique em **Extensões > Apps Script**.
3. Apague o que estiver no arquivo `Código.gs` e cole **todo** o conteúdo de:
   https://raw.githubusercontent.com/PEDROK7MKT/Claude-code/claude/compassionate-franklin-9vm8wi/prospeccao/motor/Codigo.gs
4. Clique em **Salvar** (ícone de disquete).

### 3. Configure o projeto
1. No Apps Script, clique na **engrenagem (Configurações do projeto)**.
2. Em **Fuso horário**, escolha **(GMT-03:00) São Paulo**.
3. Em **Propriedades do script > Adicionar propriedade**:
   - `ANTHROPIC_API_KEY` = a chave do passo 1.
   - Opcional: `PLACES_API_KEY` = chave da Places API (New) do Google Cloud. Ela serve para o motor achar sozinho 20 empresas sem site por dia. Exige faturamento ativo no Google Cloud, que tem uma cota gratuita mensal; confira os preços lá. Sem essa chave, o motor usa só as empresas que já estão na planilha.
4. Salve.

### 4. Ligue
1. Volte para a planilha e recarregue a página (F5). Vai aparecer o menu **Motor PK7**.
2. Clique em **Motor PK7 > 1. Testar conexão com o Claude**. O Google vai pedir autorização: escolha a conta contato@ e clique em **Avançado > Acessar (não seguro) > Permitir**. O aviso aparece porque o script é seu, não publicado; é normal.
3. A mensagem deve ser "Claude respondeu: ok".
4. Clique em **Motor PK7 > 2. Ligar o motor**.

Pronto. Os envios começam em **10/12/2026**, depois dos 80 e-mails que o Chrome deixou programados. Para mudar essa data, crie a propriedade `INICIO` com o formato `2026-12-10`.

## O que ele faz
| Quando | O quê |
|---|---|
| A cada 10 min, seg–sex, das 08:30 às 17:30 | Envia 1 e-mail. Primeiro os acompanhamentos vencidos, depois os primeiros contatos. Limite por dia: **20 na 1ª semana, 30 na 2ª e 40 a partir da 3ª**. |
| No primeiro contato | O Claude escreve o e-mail com os dados reais da linha (empresa, segmento, nota, avaliações, observação). Empresa sem site recebe a oferta de site e Google; empresa com site recebe a de tráfego e IA no WhatsApp. |
| 4 dias úteis depois | 1 acompanhamento para quem não respondeu, com a mensagem anterior citada. |
| A cada hora | Lê as respostas e marca na planilha: **interesse**, **dúvida** ou **não contatar**. Aplica os marcadores `PK7/Responder` ou `PK7/Não contatar` no Gmail. Quem diz "não" nunca mais recebe. |
| A cada hora | Procura e-mails devolvidos. Se passar de 5 no dia, **pausa sozinho**. |
| Todo dia às 07h | (com a chave da Places) acha empresas sem site; escreve as mensagens de WhatsApp na coluna "mensagem pronta"; e **manda para contato@ um resumo** com quem responder e a lista de WhatsApp do dia. |

**O que fica com você:**
- responder os interessados (o motor não responde ninguém);
- mandar os WhatsApps, 15 a 20 por dia, um a um;
- continuar pondo leads na planilha (pelo Chrome, à mão ou pela Places API).

## Menu "Motor PK7"
- **Ver status:** limite do dia, quantos foram enviados, respostas e gasto estimado com o Claude.
- **Pausar / retomar:** para ou volta a enviar.
- **Enviar 1 agora:** teste manual, funciona até fora do horário.
- **Desligar o motor:** remove todos os agendamentos.
- A aba **"Motor log"** registra tudo o que o motor faz.

## Custos
- **Claude Opus 5.5** (US$ 4 por 1M tokens de entrada, US$ 20 por 1M de saída): cerca de US$ 0,02 a 0,04 por e-mail ou classificação. Com 40 e-mails por dia, dá uns **US$ 1 a 2 por semana**. Os US$ 100 duram meses.
- **Gmail:** sem custo. **Apps Script:** sem custo.
- **Places API:** opcional; veja os preços no Google Cloud.

## Regras que o motor já cumpre (não mude)
- Só envia para e-mails que estão na planilha. Ele não adivinha nem compra listas.
- Todo e-mail sai com assinatura, telefone, site e a linha "responda 'não' que eu não envio mais".
- Nunca envia WhatsApp.
- Envia um e-mail por vez, devagar, e sobe o volume aos poucos para proteger o domínio pk7.com.br.
