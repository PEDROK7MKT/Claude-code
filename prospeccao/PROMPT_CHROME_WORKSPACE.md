# Prompt para o Claude for Chrome: revisar e configurar o Google Workspace da PK7

Cole no Claude for Chrome com a conta **contato@pk7.com.br** logada. No fim, ele entrega um relatório em Markdown para você colar no Claude Code.

```
Você vai revisar e configurar o Google Workspace da PK7 (domínio pk7.com.br, conta contato@pk7.com.br, super administrador),
deixando tudo profissional e seguro. Faça as partes em ordem. No final, entregue o relatório em Markdown descrito no fim.

== REGRAS (OBRIGATÓRIAS) ==
- NÃO contrate, faça upgrade ou altere o plano/faturamento. NÃO adicione usuários (custam licença). NÃO exclua nada.
- NÃO altere DNS, MX ou domínios (o DNS fica na Vercel e já está certo: MX, SPF, DKIM e DMARC publicados).
- NÃO ATIVE a "aplicação obrigatória" (enforcement) da verificação em duas etapas: isso pode trancar a conta. Só confira se está PERMITIDA.
- NÃO troque senhas. NÃO desative a conta nem serviços.
- Upload de arquivo do computador (logo, foto) e qualquer coisa que peça celular/SMS: PARE e peça para o Pedro fazer; anote como pendente.
- Antes de qualquer tela de termos, cobrança ou confirmação com risco, PARE e pergunte.
- Se algo não existir no plano atual, anote "não disponível no plano" e siga.

== PARTE 1: ADMIN — CONTA (https://admin.google.com) ==
1.1 Conta > Configurações da conta > Perfil: nome da organização "PK7"; e-mail de contato contato@pk7.com.br; idioma Português (Brasil). Anote o que mudou.
1.2 Conta > Configurações da conta > Personalização > Logotipo personalizado: PEÇA ao Pedro para enviar o arquivo "logo-pk7-selo-320x132.png" (ele já tem). Confirme depois.
1.3 Conta > Domínios > Gerenciar domínios: anote o status de pk7.com.br (verificado? Gmail ativado?). Não altere nada.
1.4 Faturamento > Assinaturas: anote o plano, quantidade de licenças e data de renovação (somente leitura).

== PARTE 2: ADMIN — SEGURANÇA ==
2.1 Segurança > Autenticação > Verificação em duas etapas: confirme que "Permitir que os usuários ativem a verificação em duas etapas" está LIGADO. Não ative a aplicação obrigatória.
2.2 Abra https://myaccount.google.com/security: anote se a verificação em duas etapas da contato@ está ativa. Se não estiver, anote como PENDENTE para o Pedro (precisa do celular dele).
2.3 Na mesma página, anote e-mail e telefone de recuperação. Se faltarem, anote como PENDENTE para o Pedro (sugestão: e-mail pedrokadsmktt@gmail.com e o celular dele).
2.4 Segurança > Visão geral / Central de alertas: anote alertas abertos, se houver (não resolva nada sozinho).
2.5 Segurança > Política de senhas: se permitido, exija senha forte com no mínimo 12 caracteres (vale na próxima troca). Não force troca agora.

== PARTE 3: ADMIN — GMAIL (Apps > Google Workspace > Gmail) ==
3.1 Autenticar e-mail (DKIM), domínio pk7.com.br: o status precisa ser "Autenticando e-mails". Se estiver "Não autenticando", clique em INICIAR AUTENTICAÇÃO. NÃO gere chave nova.
3.2 Segurança (Proteção contra spam, phishing e malware / Segurança): ative as proteções RECOMENDADAS que estiverem desligadas
    (verificação avançada antes da entrega; proteção contra anexos e links suspeitos; proteção contra falsificação de domínio).
    Use a ação padrão sugerida pelo Google (avisar ou mover para spam). Anote cada uma que você ligou.
3.3 Configurações do usuário final: confirme que os "Modelos" (respostas prontas) estão permitidos e que a "Delegação de e-mail" está desligada.
3.4 Endereços: em Diretório > Usuários > contato@ > Informações do usuário > Endereços de e-mail alternativos, adicione o alias
    pedro@pk7.com.br (alias é gratuito). Se já existir, só anote.

== PARTE 4: GMAIL DA CONTATO@ (https://mail.google.com > Configurações > Ver todas as configurações) ==
4.1 Geral: idioma Português (Brasil); "Cancelar envio" = 30 segundos; Modelos: confira se está ativo em Avançado; salve.
4.2 Contas > Enviar e-mail como: nome "Pedro R Gomes | PK7". Se o alias pedro@ foi criado, adicione também "Pedro R Gomes | PK7 <pedro@pk7.com.br>"
    (mas mantenha contato@ como PADRÃO: o motor de prospecção envia por ela).
4.3 Assinatura: abra https://www.pk7.com.br/email/ em outra aba, clique em "Copiar assinatura", volte ao Gmail,
    Geral > Assinatura > Criar nova "PK7" > cole; em "Padrões de assinatura", escolha PK7 para novos e-mails e respostas; salve.
    (Se já existir uma assinatura "PK7" em texto simples, substitua pela nova.)
4.4 Modelos: na mesma página https://www.pk7.com.br/email/ há 4 respostas prontas (seção 3). Para cada uma: copie, abra Escrever,
    cole no corpo, coloque o assunto indicado abaixo, e salve com ⋮ > Modelos > Salvar rascunho como modelo > Salvar como novo modelo:
    "PK7 · interessado", "PK7 · confirmação diagnóstico", "PK7 · proposta", "PK7 · agora não". Depois descarte o rascunho.
4.5 Marcadores: garanta que existem "PK7/Responder" e "PK7/Não contatar" (crie se faltarem).
4.6 Pasta "Programados": anote quantos e-mails programados existem e as datas (não altere nada).

== PARTE 5: GOOGLE AGENDA (https://calendar.google.com) ==
5.1 Configurações: fuso horário (GMT-03:00) Horário de Brasília; horário de trabalho seg–sex 08:30–18:00 (se a opção existir).
5.2 Crie uma "Agenda de horários" (Criar > Agenda de horários):
    título "Diagnóstico gratuito PK7 · 30 min"; duração 30 min; disponibilidade seg–sex 09:00–12:00 e 14:00–17:30;
    intervalo de 15 min entre reuniões; máximo 4 por dia; antecedência mínima de 4 horas; conferência: Google Meet;
    no formulário, peça nome, e-mail, telefone e "nome da empresa"; descrição:
    "30 minutos para ver como a sua empresa aparece hoje no Google e o que dá para melhorar para receber mais contatos. Sem compromisso."
    Salve e copie o LINK DA PÁGINA DE AGENDAMENTO para o relatório. Se não estiver disponível no plano, anote.

== PARTE 6: GOOGLE DRIVE (https://drive.google.com) ==
6.1 Crie a pasta "PK7" com as subpastas: "Prospecção", "Diagnósticos", "Propostas", "Clientes", "Marca e kit".
6.2 Mova a planilha "PK7 · Prospecção e-mail" para "PK7/Prospecção" (só mover, não copiar).

== PARTE 7: CONTA GOOGLE DA CONTATO@ (https://myaccount.google.com) ==
7.1 Informações pessoais: nome "Pedro R Gomes" (nome: Pedro R, sobrenome: Gomes). Foto: PEÇA ao Pedro para enviar
    "avatar-pk7-azul.jpg" (baixe de https://www.pk7.com.br/email/avatar-pk7-azul.jpg se ele precisar) e anote como pendente/feito.
7.2 Dados e privacidade > Idioma: Português (Brasil). Fuso: São Paulo.

== RELATÓRIO FINAL (entregue em Markdown, e salve também como Google Doc "PK7 · Workspace — configuração" na pasta PK7) ==
# Google Workspace PK7 — relatório de configuração — [data]
## Resumo (5 linhas)
## Feito (tabela: área | item | antes → depois)
## Pendente para o Pedro (lista numerada, com o link exato de onde fazer: logo, foto, 2 etapas, recuperação…)
## Dados importantes
- Plano | licenças | renovação
- DKIM: status | proteções do Gmail ligadas
- Alias criado: sim/não
- Link da agenda de diagnóstico: [link]
- E-mails programados: quantidade por data
## Não disponível no plano / não feito e por quê
## Alertas ou problemas encontrados
Terminar com: "FIM — colar no Claude Code".
```

## Depois
Cole aqui o relatório. Se o **link da agenda de diagnóstico** estiver nele, eu troco o botão da assinatura e dos modelos ("Agendar diagnóstico gratuito") para abrir direto a agenda, no lugar do WhatsApp, e ajusto o motor também.
