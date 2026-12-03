# Plano de migração do e-mail — @hotelbougainvillebarreiras.com.br

**Quando usar:** se o desenvolvedor anterior não liberar o acesso às caixas `contato@` e
`reservas@` (hospedadas na Uni5, na conta dele). Como o domínio está com a agência, dá para
recriar **os mesmos endereços** em outro provedor, no nome do hotel. O endereço impresso em
cartões, panfletos e na TV continua valendo.

**O que se perde:** os e-mails antigos que estão na Uni5, a menos que a senha seja recuperada
antes (aí dá para copiar tudo via IMAP — passo 6).

## 1. Escolher o provedor

| | Zoho Mail | Google Workspace |
|---|---|---|
| Interface | Própria (web e app) | Gmail (web e app) |
| Custo | Tem plano gratuito para poucas caixas* | Pago por usuário/mês* |
| Recomendado para | Economia, 2 caixas | Quem já usa Gmail no dia a dia |

\* Conferir preços e planos atuais no site de cada um antes de contratar.

## 2. Criar a conta e verificar o domínio
1. Cadastrar a organização "Hotel Bougainville" com o domínio `hotelbougainvillebarreiras.com.br`.
2. O provedor mostra um **registro TXT de verificação** (ex.: `zoho-verification=...` ou
   `google-site-verification=...`). Criar no Registro.br (passo 4) e clicar em verificar.
3. Criar as caixas: `contato@`, `reservas@` (e outras que o hotel quiser).

## 3. Registros que vão mudar (valores de referência — usar os que o painel mostrar)

**Zoho Mail**
| Tipo | Nome | Valor | Prioridade |
|---|---|---|---|
| MX | (vazio) | mx.zoho.com | 10 |
| MX | (vazio) | mx2.zoho.com | 20 |
| MX | (vazio) | mx3.zoho.com | 50 |
| TXT | (vazio) | `v=spf1 include:zohomail.com ~all` | — |
| TXT | (painel) | chave DKIM gerada no painel da Zoho | — |

**Google Workspace**
| Tipo | Nome | Valor | Prioridade |
|---|---|---|---|
| MX | (vazio) | smtp.google.com | 1 |
| TXT | (vazio) | `v=spf1 include:_spf.google.com ~all` | — |
| TXT | google._domainkey | chave DKIM gerada no Admin Console | — |

**Para os dois (proteção contra golpes com o nome do hotel):**
| Tipo | Nome | Valor |
|---|---|---|
| TXT | _dmarc | `v=DMARC1; p=none; rua=mailto:reservas@hotelbougainvillebarreiras.com.br` |

## 4. Fazer a troca no Registro.br (modo avançado da zona)
1. **Remover** os 2 MX antigos (`mx-vip-01.uni5.net` e `mx-vip-02.uni5.net`).
2. **Adicionar** os MX do novo provedor.
3. **Trocar** o TXT do SPF (`include:_spf.uni5.net`) pelo do novo provedor — só pode existir
   **um** registro SPF.
4. Adicionar DKIM e DMARC.
5. **Não mexer** nos registros do site: `A` do domínio (216.198.79.1) e `CNAME` do `www`.
6. Depois que tudo funcionar, apagar os CNAME antigos da Uni5: `mail`, `smtp`, `imap`, `pop`,
   `webmail`, `autodiscover`, `autoconfig` (e `ftp`, quando não precisar mais do backup).

Os novos e-mails começam a chegar em poucos minutos a algumas horas.

## 5. Testar
- Enviar um e-mail de um Gmail pessoal para `reservas@` e para `contato@`.
- Responder de volta e ver se não cai em spam.
- A agência confere os registros publicados de fora (MX, SPF, DKIM, DMARC).

## 6. Trazer os e-mails antigos (só se a senha da Uni5 for recuperada)
Ferramenta de migração do provedor (Zoho: "Migração de e-mail"; Google: "Migração de dados"),
origem **IMAP**: servidor `imap-vip.uni5.net`, porta 993 (SSL), usuário e senha de cada caixa.

## 7. Depois da migração
- Atualizar o e-mail no site (`build.py` → `HOTEL["email"]`), no Google, no Booking e nas OTAs.
- Guardar as senhas no gerenciador do Chrome da conta do hotel e ativar verificação em 2 etapas.
