# Prompt para o Claude for Chrome: análise do Google Search Console (pk7.com.br)

**Como usar:**
1. Abra o Chrome já logado na conta Google dona do Search Console.
2. Cole o bloco abaixo no Claude for Chrome.
3. Quando ele terminar, **copie o relatório inteiro e cole aqui no Claude Code**. Eu transformo cada achado em mudança no site.

```
Você vai fazer uma análise completa, só de leitura, do Google Search Console do site www.pk7.com.br
(https://search.google.com/search-console) e me entregar um relatório no formato pedido no final.

== CONTEXTO DO SITE ==
- Site institucional do Pedro R Gomes (PK7): tráfego pago, IA no WhatsApp e automação de vendas, com foco em Goiânia e região.
- O domínio canônico é https://www.pk7.com.br/. https://pk7.com.br e http:// redirecionam (308) para o www.
- Em 23/11/2026 entraram 10 páginas novas. O sitemap (https://www.pk7.com.br/sitemap.xml) tem estas 15 URLs:
  1. https://www.pk7.com.br/
  2. https://www.pk7.com.br/pedro-r-gomes/
  3. https://www.pk7.com.br/servicos/
  4. https://www.pk7.com.br/trafego-pago-goiania/
  5. https://www.pk7.com.br/gestor-de-trafego-goiania/
  6. https://www.pk7.com.br/ia-whatsapp-goiania/
  7. https://www.pk7.com.br/agencia-de-marketing-digital-goiania/
  8. https://www.pk7.com.br/trafego-pago-barreiras/
  9. https://www.pk7.com.br/trafego-pago-luis-eduardo-magalhaes/
  10. https://www.pk7.com.br/cases/
  11. https://www.pk7.com.br/atendimento/
  12. https://www.pk7.com.br/blog/
  13. https://www.pk7.com.br/blog/quanto-custa-trafego-pago-goiania/
  14. https://www.pk7.com.br/blog/gestor-de-trafego-ou-agencia/
  15. https://www.pk7.com.br/blog/por-que-o-trafego-pago-nao-vende/
- O site bloqueia de propósito os endereços /hunter e /api/ (painel privado, com noindex e Disallow no robots.txt).
  Se eles aparecerem como "bloqueado" ou "excluído pela tag noindex", isso é CORRETO: só cite e não trate como problema.
- Buscas que queremos ganhar: tráfego pago goiânia, gestor de tráfego goiânia, gestão de tráfego goiânia,
  agência de marketing digital goiânia, ia no whatsapp / atendimento automático whatsapp goiânia,
  tráfego pago barreiras, tráfego pago luís eduardo magalhães, quanto custa tráfego pago,
  além das buscas pela marca: pedro r gomes, pedrok ads, pk7.

== REGRAS (OBRIGATÓRIAS) ==
- Só leitura. NÃO altere configurações, usuários, proprietários, associações, domínio preferido, parâmetros, nada.
- NUNCA use a ferramenta "Remoções", NUNCA mexa em "Rejeitar links" e NUNCA adicione ou remova usuários.
- Você PODE fazer só duas ações de escrita:
  a) Em "Sitemaps": se https://www.pk7.com.br/sitemap.xml não estiver enviado, ou estiver com erro, ou com data de leitura anterior a 23/11/2026, reenvie esse mesmo endereço.
  b) Em "Inspeção de URL": para cada uma das 15 URLs acima que estiver como "A URL não está no Google", clique em "Solicitar indexação".
     O limite diário é de cerca de 10. Se ele aparecer, pare e anote quais ficaram faltando.
- Se houver mais de uma propriedade (por exemplo "pk7.com.br" de domínio e "https://www.pk7.com.br/" de prefixo), use a de DOMÍNIO e anote quais existem.
- Não invente números. Se um relatório estiver vazio ou com "dados insuficientes", escreva exatamente isso.
  O site é novo, então pouco dado é normal.
- Os dados do Search Console têm 2 a 3 dias de atraso. Anote a data mais recente disponível.
- Se algo pedir login, verificação ou confirmação que você não consegue fazer, pare e me diga.

== O QUE LEVANTAR ==
1. PROPRIEDADE: nome e tipo da propriedade, se está verificada e a data mais recente com dados.

2. DESEMPENHO (Desempenho > Resultados da pesquisa; tipo de pesquisa: Web; ative as 4 métricas: cliques, impressões, CTR e posição média)
   a) Totais dos últimos 28 dias e dos últimos 3 meses.
   b) Comparação "antes × depois das páginas novas": compare de 23/11/2026 até a data mais recente com o período anterior de mesmo tamanho (Comparar > Personalizado).
   c) Aba CONSULTAS (3 meses): até 50 consultas, ordenadas por impressões, com cliques, impressões, CTR e posição.
   d) Para cada uma das buscas-alvo da lista acima, digite em "+ Novo > Consulta > Consultas que contêm" e anote se aparece e com que números.
      Se não aparecer, escreva "sem impressões".
   e) Aba PÁGINAS (3 meses): todas as páginas com cliques, impressões, CTR e posição.
   f) Para as 5 páginas com mais impressões, clique na página e veja a aba CONSULTAS dela. Anote as 10 principais consultas de cada uma.
   g) Abas PAÍSES e DISPOSITIVOS: totais.
   h) Aparência na pesquisa: anote os itens que aparecerem (por exemplo, "breadcrumbs").

3. INDEXAÇÃO
   a) Indexação > Páginas: total de páginas indexadas e não indexadas. Para CADA motivo de "por que as páginas não estão indexadas", anote o motivo, a quantidade e até 5 URLs de exemplo (clique no motivo para vê-las).
   b) Sitemaps: status, data do envio, data da última leitura e quantidade de páginas encontradas.
   c) Inspeção de URL das 15 URLs, uma por uma. Para cada uma anote:
      - status ("A URL está no Google" ou não, e o motivo);
      - data do último rastreamento e "Usuário principal" (rastreador de smartphone ou computador);
      - canônico declarado pelo usuário × canônico selecionado pelo Google;
      - se foi descoberta pelo sitemap;
      - se você solicitou a indexação agora.

4. EXPERIÊNCIA
   a) Core Web Vitals (dispositivos móveis e computador): quantidade de URLs boas, que precisam de melhoria e ruins, e o problema citado. Se aparecer "dados insuficientes", anote isso.
   b) HTTPS: quantidade de URLs HTTPS e não HTTPS, e problemas.

5. MELHORIAS E DADOS ESTRUTURADOS
   Para cada item que aparecer no menu (por exemplo: Breadcrumbs, Perguntas frequentes, Snippets de avaliação, Perfis, Organização, Artigos), anote os itens válidos, os inválidos e o texto exato de cada erro ou aviso, com URL de exemplo.

6. SEGURANÇA E AÇÕES MANUAIS: o que aparece em "Ações manuais" e em "Problemas de segurança".

7. LINKS (menu Links)
   - Links externos: as principais páginas vinculadas, os principais sites vinculadores e os principais textos de link.
   - Links internos: as principais páginas vinculadas, com a quantidade.

8. CONFIGURAÇÕES (só leitura)
   - Estatísticas de rastreamento: total de solicitações nos últimos 90 dias, tempo médio de resposta e status do host (robots.txt, DNS, conectividade).
   - Detalhamento por resposta (200, 301/308, 404 etc.), com exemplos de URLs que não sejam 200.
   - Associações: se há Google Analytics, Google Ads ou outros associados.

== ANÁLISE QUE QUERO DE VOCÊ ==
Com base só nos dados acima, liste:
A) PERTO DO TOPO: consultas com posição média entre 4 e 20 e pelo menos algumas impressões (diga qual página aparece para cada uma).
B) MUITA IMPRESSÃO, POUCO CLIQUE: consultas ou páginas com CTR abaixo do normal para a posição delas.
C) CANIBALIZAÇÃO: a mesma consulta mostrando mais de uma página do site.
D) BUSCAS SEM PÁGINA CERTA: consultas que trazem uma página que não é a ideal (por exemplo, "tráfego pago goiânia" caindo na home e não em /trafego-pago-goiania/).
E) PROBLEMAS DE INDEXAÇÃO a resolver, em ordem de gravidade.
F) As 10 ações de maior impacto, em ordem, cada uma com o dado que a justifica.

== FORMATO DO RELATÓRIO (siga exatamente) ==
Entregue em Markdown, com estes títulos e tabelas:

# Relatório Search Console — pk7.com.br — [data de hoje]
## 0. Resumo em 5 linhas
## 1. Propriedade
## 2. Desempenho
### 2a Totais | ### 2b Antes × depois de 23/11 | ### 2c Top consultas (tabela: consulta | cliques | impressões | CTR | posição)
### 2d Buscas-alvo (tabela: busca | aparece? | impressões | posição | página que aparece)
### 2e Páginas (tabela) | ### 2f Consultas por página | ### 2g Países e dispositivos | ### 2h Aparência
## 3. Indexação
### 3a Motivos de não indexação (tabela: motivo | qtd | URLs de exemplo) | ### 3b Sitemap
### 3c Inspeção das 15 URLs (tabela: URL | status | último rastreamento | canônico Google = declarado? | indexação solicitada agora?)
## 4. Experiência
## 5. Dados estruturados (tabela: tipo | válidos | inválidos | erro exato | URL exemplo)
## 6. Segurança e ações manuais
## 7. Links
## 8. Rastreamento e associações
## 9. Análise (A a F)
## 10. Ações que você executou (sitemap e indexação) e o que ficou pendente

Terminar com a linha: "FIM DO RELATÓRIO — colar no Claude Code".
```

## O que eu faço com o relatório
- **Título e descrição** das páginas com muita impressão e pouco clique: reescrevo.
- **Consultas perto do topo:** reforço a página certa com texto, FAQ e links internos.
- **Canibalização e buscas caindo na página errada:** ajusto os links internos e o foco de cada página.
- **Erros de indexação, canônico e dados estruturados:** corrijo no código.
- **Buscas sem página:** viram as próximas páginas ou artigos do blog.

Depois disso, repita esta análise **a cada 30 dias** para medir a evolução.
