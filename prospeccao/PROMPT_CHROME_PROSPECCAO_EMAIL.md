# Prompt para o Claude for Chrome: configurar contato@pk7.com.br e prospectar por e-mail

**Antes de colar:**
- Abra o Chrome logado em **contato@pk7.com.br** (Google Workspace).
- Se quiser, edite a linha `SEGMENTOS` do prompt.

**Já feito por mim (03/12):** no DNS do pk7.com.br estão publicados o **MX do Google**, o **SPF** e o **DKIM**, e eu adicionei o **DMARC**.

**Por que o volume é limitado:** a caixa foi criada em 02/12. Uma conta nova que manda centenas de e-mails frios no primeiro dia cai no spam e pode ser **suspensa pelo Google**, e isso queima o domínio pk7.com.br para sempre. Por isso o plano é:
- **15 e-mails hoje**;
- **mais 80 programados** para os próximos 4 dias úteis. O Gmail envia sozinho, mesmo sem o plano do Claude ativo.

```
Você vai configurar o e-mail contato@pk7.com.br e fazer prospecção ativa por e-mail para a PK7 hoje, 03/12/2026.
Trabalhe de forma autônoma dentro das regras abaixo. Eu autorizo enviar e programar os e-mails desta tarefa,
dentro dos limites definidos, sem pedir confirmação a cada um.

== QUEM SOMOS ==
PK7 · Pedro R Gomes. Pedro é gestor de tráfego pago (Meta Ads e Google Ads) e implanta atendimento com IA no WhatsApp
e automação de vendas. É de Goiânia, atende presencialmente em Goiânia e região e online no Brasil.
Site: https://www.pk7.com.br · WhatsApp: (62) 99368-4568 · Oferta: diagnóstico gratuito de 30 minutos.

== ALVO ==
CIDADES: Goiânia e Aparecida de Goiânia
SEGMENTOS (nesta ordem): clínicas odontológicas; clínicas de estética; imobiliárias; escolas de idiomas e cursos profissionalizantes
Perfil ideal: empresa local, de pequeno a médio porte, que vende por conversa (WhatsApp, telefone, agendamento) e tem site próprio.
NÃO prospectar: agências e profissionais de marketing (concorrentes); franquias e redes nacionais;
órgãos públicos; hospitais grandes; empresas sem site; quem já for cliente da PK7.

== REGRAS INEGOCIÁVEIS (anti-spam, LGPD e proteção da conta) ==
1. Só use e-mails PUBLICADOS PELA PRÓPRIA EMPRESA, como contato comercial, no site dela ou no Perfil da Empresa no Google.
   NUNCA adivinhe e-mails (nome@empresa), NUNCA use listas compradas ou de terceiros e NUNCA pegue e-mail pessoal
   de funcionário em redes sociais. Se não houver e-mail público, pule a empresa.
2. Um e-mail por empresa, um destinatário por mensagem. Sem CC/CCO em massa, sem anexo, sem imagem, sem rastreador
   e sem encurtador de link. Texto simples.
3. LIMITES: hoje no máximo 15 envios imediatos, com pelo menos 4 minutos entre um e outro.
   Programados: no máximo 20 por dia útil, nas datas indicadas na Parte 4. Total da tarefa: no máximo 95 e-mails.
4. Todo e-mail tem: nome e empresa reais do remetente, telefone, site e a linha de descadastro do modelo.
5. Personalização obrigatória: cada e-mail cita UMA observação VERDADEIRA que você verificou com seus próprios olhos
   (veja a lista na Parte 3). Nunca invente dado, elogio falso, intimidade ("como conversamos") ou urgência falsa.
   Nunca critique ou ofenda a empresa.
6. Nunca prometa resultado, número de vendas, posição no Google ou preço.
7. Se o Gmail mostrar qualquer aviso de limite, bloqueio, "mensagem não enviada" ou atividade suspeita:
   PARE TUDO imediatamente e me avise. Não tente contornar.
8. Não altere configurações do Admin do Google Workspace além do item 1.3. Não crie usuários. Não aceite cobrança.

== PARTE 1: CONFIGURAR O E-MAIL (10 min) ==
1.1 Gmail > Configurações > Ver todas as configurações > Contas: em "Enviar e-mail como", defina o nome "Pedro R Gomes | PK7".
1.2 Geral > Assinatura: crie a assinatura "PK7", em texto simples, e defina como padrão para novos e-mails e respostas:
    Pedro R Gomes
    PK7 · tráfego pago, IA no WhatsApp e automação de vendas
    (62) 99368-4568 · www.pk7.com.br
    Goiânia (GO)
1.3 Em https://admin.google.com > Apps > Google Workspace > Gmail > "Autenticar e-mail", domínio pk7.com.br:
    se o status for "Não está autenticando e-mails", clique em "INICIAR AUTENTICAÇÃO".
    Não gere uma chave nova: o registro DKIM já está publicado no DNS. Anote o status final.
1.4 Mande um e-mail de teste para pedrokadsmktt@gmail.com com o assunto "teste PK7".
    Depois abra esse e-mail, use "Mostrar original" e anote se SPF, DKIM e DMARC aparecem como PASS.
    (Se não tiver acesso a essa caixa, pule e anote.)

== PARTE 2: MONTAR A LISTA (planilha) ==
2.1 No Google Planilhas (conta contato@pk7.com.br), crie a planilha "PK7 · Prospecção e-mail" com as colunas:
    data | empresa | segmento | cidade | site | e-mail | fonte do e-mail (URL) | observação verificada |
    assunto | status | enviado/programado para | resposta | próximo passo
    status possíveis: pendente | enviado | programado | respondeu-interesse | respondeu-não | não contatar | sem e-mail
2.2 Para cada segmento, pesquise no Google Maps "[segmento] em Goiânia" (e depois em Aparecida de Goiânia).
    Para cada empresa: abra o site > procure e-mail na página de contato, no rodapé e em "Fale conosco" >
    colete UMA observação verdadeira (Parte 3) > preencha a linha.
2.3 Meta: 95 linhas com e-mail válido, cerca de 25 por segmento. Registre também as puladas, com status "sem e-mail", para não repetir.
2.4 Esta planilha é a memória da tarefa: se a conversa reiniciar, retome de onde ela parou e nunca contate duas vezes a mesma empresa.

== PARTE 3: OBSERVAÇÕES PERMITIDAS (escolha uma que você verificou) ==
- O site não tem botão de WhatsApp (ou tem só um formulário).
- O site não tem agendamento online ou orçamento rápido.
- A empresa tem X avaliações com nota Y no Google (use como elogio verdadeiro).
- Na Biblioteca de Anúncios da Meta (https://www.facebook.com/ads/library, país Brasil, nome da empresa)
  não aparecem anúncios ativos; ou aparecem anúncios ativos (então fale de aproveitar melhor quem já clica).
- O último post do Instagram linkado no site é de mais de 30 dias atrás.
- O site demora ou fica quebrado no celular (só se for evidente).

== PARTE 4: ESCREVER E ENVIAR ==
Modelo (adapte as partes entre colchetes, mantenha o tom curto e humano, no máximo 120 palavras):

Assunto (varie entre estes): "[Empresa] + clientes pelo WhatsApp" | "pergunta rápida sobre a [Empresa]" | "ideia para a [Empresa]"

Olá, pessoal da [Empresa], tudo bem?

Sou o Pedro R Gomes, da PK7, aqui de Goiânia. Cuido de tráfego pago e de atendimento com IA no WhatsApp para [segmento no plural].

[Observação verdadeira, em 1 frase.] Em [segmento], é justamente aí que muito cliente se perde: a pessoa chega pelo Google ou por um anúncio e esfria antes de ser atendida.

Faço um diagnóstico gratuito de 30 minutos, presencial aqui em Goiânia ou por vídeo, mostrando onde dá para ganhar mais clientes com o que vocês já têm. Faz sentido conversarmos esta semana?

Abraço,
[assinatura padrão]

Se não fizer sentido para vocês, é só responder "não" que eu não envio mais nada.

ENVIO:
4.1 Hoje (03/12): envie os 15 primeiros, um por vez, com 4 a 6 minutos de intervalo. Marque cada um como "enviado" com o horário.
4.2 Os próximos 80: escreva cada e-mail e use "Programar envio" do Gmail (seta ao lado de Enviar > Programar envio > Escolher data e hora):
    - sexta 04/12: 20 e-mails, entre 08:30 e 11:30, um a cada 8 a 10 minutos
    - segunda 07/12: 20, mesmo horário
    - terça 08/12: 20, mesmo horário
    - quarta 09/12: 20, mesmo horário
    Marque cada um como "programado" com data e hora. O Gmail aceita até 100 programados; não passe de 80.
4.3 Distribua os segmentos entre os dias, sem mandar 20 do mesmo segmento no mesmo dia.

== PARTE 5: RESPOSTAS (ao longo do dia) ==
A cada 10 e-mails enviados, olhe a caixa de entrada:
- Interesse ("pode ser", "como funciona", "quanto custa"): responda na mesma conversa, curto:
  "Que bom! Me diga dois horários que funcionam para vocês nesta ou na próxima semana, ou, se preferir, me chame no WhatsApp (62) 99368-4568."
  Não fale preço. Marque "respondeu-interesse" e anote o próximo passo.
- "Não", "remova" ou irritação: não responda. Marque "não contatar". Se houver um e-mail programado para a mesma empresa, cancele.
- Resposta automática ou endereço inválido (bounce): marque na planilha e não reenvie.
  Se os bounces passarem de 5 no dia, pare os envios e me avise.

== RELATÓRIO FINAL (me entregue no fim) ==
# Prospecção PK7 — 03/12/2026
- Configuração: nome do remetente | assinatura | status do DKIM | teste SPF/DKIM/DMARC
- Planilha: link | total de empresas | com e-mail | puladas
- Enviados hoje: N | programados: N (por data) | respostas: interesse N, não N, bounces N
- Tabela dos interessados: empresa | contato | o que disseram | próximo passo
- Problemas ou avisos do Gmail
Terminar com: "FIM — colar no Claude Code".
```

## Depois que o plano vencer (você faz, sem Claude)
- **Os 80 programados saem sozinhos** de 04/12 a 09/12. Para ver ou cancelar, abra a pasta **"Programados"** do Gmail.
- **Responda os interessados** no mesmo dia. A planilha mostra quem é.
- **Acompanhamento:** 4 dias úteis depois de cada envio, responda **na mesma conversa** a quem não respondeu, uma única vez:
  > Oi, pessoal da [Empresa]! Só trazendo de volta a mensagem abaixo. Se fizer sentido, 30 minutos já mostram onde está o maior vazamento de clientes. Se não for o momento, sem problema.
- **Quem pediu para sair:** respeite sempre e mantenha marcado como "não contatar".
- **Ritmo das próximas semanas:** até 30 e-mails por dia. Suba devagar, só se as respostas e os bounces estiverem saudáveis.
