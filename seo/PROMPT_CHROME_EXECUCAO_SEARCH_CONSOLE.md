# Prompt para o Claude for Chrome: execução pós-relatório do Search Console (dez/2026)

**Como usar:**
1. Abra o Chrome logado na conta Google dona do Search Console. Para a parte 4, tenha também o Facebook/Meta logado.
2. Cole o bloco abaixo no Claude for Chrome.
3. No fim, **cole aqui o relatório que ele devolver**. Com os IDs do GA4 e do Pixel, eu ligo a medição do site.

O Perfil da Empresa no Google (GMN) ficou **adiado** (decisão de 02/12/2026), até haver um endereço para a verificação. O prompt dele continua em `seo/PROMPT_CHROME_GMN.md` para quando for a hora.

```
Você vai executar uma lista de tarefas para o site https://www.pk7.com.br (do Pedro R Gomes, marca PK7).
Faça na ordem, uma parte de cada vez, e me entregue o relatório no formato do final.

== REGRAS (OBRIGATÓRIAS) ==
- Faça SÓ o que está descrito aqui. Não altere outras configurações, usuários, proprietários ou permissões.
- NUNCA use "Remoções" nem "Rejeitar links" no Search Console. NUNCA remova propriedades, contas ou fluxos de dados.
- NUNCA aceite cobrança, plano pago, cartão de crédito ou campanha de anúncio.
  Se aparecer uma tela de termos de serviço, me mostre e PERGUNTE antes de aceitar.
- NÃO crie um Pixel ou conjunto de dados novo na Meta. Só leia o que existe.
- Não instale nada no site e não cole códigos em lugar nenhum. Os IDs você só anota no relatório.
- Se algo pedir login, verificação por SMS ou e-mail, ou uma decisão que não esteja aqui, pare e me pergunte.
- Não invente: se não encontrar algo, escreva "não encontrado".

== PARTE 1: GOOGLE SEARCH CONSOLE (propriedade de domínio "pk7.com.br") ==
1.1 Vá em Melhorias (ou "Aparência na pesquisa") > "Página de perfil".
    Abra o erro "O tipo de objeto do campo mainEntity não é válido" e clique em "VALIDAR CORREÇÃO".
    (A correção já está no ar desde 02/12/2026.) Anote o status que aparecer.
1.2 Em "Inspeção de URL", para cada URL abaixo, nesta ordem:
    cole a URL > espere o resultado > clique em "TESTAR URL ATIVO" > se o teste passar, clique em "SOLICITAR INDEXAÇÃO".
      1. https://www.pk7.com.br/
      2. https://www.pk7.com.br/pedro-r-gomes/
      3. https://www.pk7.com.br/gestor-de-trafego-goiania/
      4. https://www.pk7.com.br/agencia-de-marketing-digital-goiania/
      5. https://www.pk7.com.br/blog/gestor-de-trafego-ou-agencia/
      6. https://www.pk7.com.br/cases/
      7. https://www.pk7.com.br/servicos/
      8. https://www.pk7.com.br/atendimento/
    Para /pedro-r-gomes/, anote também o que o teste ativo mostra em "Página de perfil" (válido ou inválido).
    Se aparecer o aviso de cota diária excedida, pare e anote quais URLs ficaram faltando.
1.3 Em "Sitemaps", confira se https://www.pk7.com.br/sitemap.xml continua "Processado".
    Se a última leitura for anterior a 02/12/2026, reenvie o mesmo endereço.

== PARTE 2: BING WEBMASTER TOOLS (https://www.bing.com/webmasters) ==
2.1 Entre com a mesma conta Google ("Sign in with Google").
2.2 Se o site www.pk7.com.br (ou pk7.com.br) já estiver lá, vá para o 2.3.
    Se não estiver, use a opção "Import from Google Search Console" e importe só a propriedade pk7.com.br.
    Se a importação não estiver disponível, pare e me diga.
2.3 Em "Sitemaps", confira se https://www.pk7.com.br/sitemap.xml está enviado. Se não estiver, envie.
2.4 Em "URL Submission", envie de uma vez estas 15 URLs (uma por linha):
    https://www.pk7.com.br/
    https://www.pk7.com.br/pedro-r-gomes/
    https://www.pk7.com.br/servicos/
    https://www.pk7.com.br/trafego-pago-goiania/
    https://www.pk7.com.br/gestor-de-trafego-goiania/
    https://www.pk7.com.br/ia-whatsapp-goiania/
    https://www.pk7.com.br/agencia-de-marketing-digital-goiania/
    https://www.pk7.com.br/trafego-pago-barreiras/
    https://www.pk7.com.br/trafego-pago-luis-eduardo-magalhaes/
    https://www.pk7.com.br/cases/
    https://www.pk7.com.br/atendimento/
    https://www.pk7.com.br/blog/
    https://www.pk7.com.br/blog/quanto-custa-trafego-pago-goiania/
    https://www.pk7.com.br/blog/gestor-de-trafego-ou-agencia/
    https://www.pk7.com.br/blog/por-que-o-trafego-pago-nao-vende/
    Se a cota for menor que 15, envie na ordem acima até a cota e anote o que faltou.
2.5 Anote o que aparecer em "Site Scan" ou "SEO Reports", se houver (só leitura).

== PARTE 3: GOOGLE ANALYTICS 4 (https://analytics.google.com) ==
3.1 Veja se já existe uma propriedade GA4 para o site pk7.com.br
    (Administrador > procure em todas as contas uma propriedade com fluxo de dados da Web para www.pk7.com.br).
3.2 SE EXISTIR: anote o nome da conta, o nome da propriedade e o "ID da métrica" do fluxo da Web (formato G-XXXXXXXXXX).
3.3 SE NÃO EXISTIR, crie (e me pergunte antes de aceitar os termos):
    - Conta: "PK7"
    - Propriedade: "pk7.com.br"; fuso horário (GMT-03:00) Brasília / São Paulo; moeda Real brasileiro (BRL)
    - Detalhes da empresa: setor "Serviços para empresas e indústria" (ou o mais próximo), tamanho "Pequeno"
    - Objetivos: "Gerar leads"
    - Fluxo de dados: Web, URL https://www.pk7.com.br, nome "Site PK7", "Medição otimizada" LIGADA
    - Ao final, NÃO siga as instruções de instalação de tag. Só anote o "ID da métrica" (G-...).
3.4 Associe ao Search Console: na propriedade GA4, Administrador > Vinculações de produtos > "Links do Search Console" > Vincular.
    Escolha a propriedade pk7.com.br e o fluxo "Site PK7" (ou o fluxo da Web existente) e conclua.
3.5 No GA4, marque o evento "generate_lead" como evento principal ("Eventos principais" ou "Conversões").
    Se ele ainda não aparecer na lista por falta de dados, crie como novo evento principal com o nome exato generate_lead.

== PARTE 4: META (só leitura) ==
4.1 Abra https://business.facebook.com/events_manager2 (Gerenciador de Eventos).
4.2 Anote o nome e o ID de cada Pixel ou conjunto de dados que existir (número de 15 ou 16 dígitos),
    a qual portfólio empresarial pertence e se ele já recebeu eventos de pk7.com.br.
    Se houver mais de um, anote todos. Não crie nenhum e não mude configurações.

== FORMATO DO RELATÓRIO ==
# Execução pk7.com.br — [data]
## 1. Search Console
- 1.1 Validação da Página de perfil: [status]
- 1.2 Tabela: URL | teste ativo ok? | indexação solicitada? | observação
- 1.3 Sitemap: [status, última leitura, reenviado?]
## 2. Bing Webmaster Tools
- site adicionado/importado? | sitemap | URLs enviadas (quantas, quais faltaram) | achados do Site Scan
## 3. Google Analytics 4
- existia ou foi criada? | conta | propriedade | ID da métrica G-... | vínculo com o Search Console feito? | generate_lead marcado?
## 4. Meta
- tabela: nome do pixel | ID | portfólio | recebeu eventos de pk7.com.br?
## 5. Pendências e perguntas para o Pedro
Terminar com: "FIM — colar no Claude Code".
```

## O que eu faço com o relatório
- **ID do GA4 (G-…) e do Pixel:** coloco em `assets/js/pk7.js`. A partir daí, cada clique no WhatsApp conta como lead em `generate_lead` (GA4) e `Contact` (Meta), com a página de onde veio.
- **Achados do Bing:** corrijo no site o que for real.

## Mensagem para pedir link aos clientes (você manda, um a um)
> Oi, [nome]! Tudo certo? Uma ajuda rápida: no rodapé do site de vocês, dá para colocar "Site e marketing por PK7" com link para https://www.pk7.com.br/trafego-pago-goiania/ ? Isso ajuda muito a PK7 a aparecer no Google aqui em Goiânia. Se precisar, eu mesmo ajusto. Obrigado!

Peça para quem já tem site feito por você. A **Hebreus Barbershop** e o **Instituto Décio Carrilho** já têm link para a home; vale pedir que apontem para a página de Goiânia acima.
