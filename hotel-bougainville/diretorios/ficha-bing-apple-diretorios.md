# Bing, Apple e diretórios: ficha de cadastro do Hotel Bougainville

**Por que isso importa:** o ChatGPT, o Copilot e o DuckDuckGo usam o **Bing** para buscar na
internet, e o Mapas da Apple é o mapa padrão do iPhone. Ter um perfil correto nesses lugares
aumenta a chance de o hotel aparecer quando alguém pergunta a uma IA "hotel em Barreiras com
café da manhã" ou procura no iPhone.

Use **sempre os mesmos dados** abaixo, letra por letra. Dados diferentes entre plataformas
confundem o Google e as IAs.

---

## 1. Dados padrão (copiar e colar)

| Campo | Valor |
|---|---|
| Nome | Hotel Bougainville |
| Categoria principal | Hotel |
| Categorias extras (se pedir) | Pousada/Hospedagem · Hotel de negócios |
| Endereço | Av. Clériston Andrade, 1521 |
| Bairro | Vila Brasil |
| Cidade / UF | Barreiras – BA |
| CEP | 47801-250 |
| País | Brasil |
| Coordenadas (se pedir o pino) | -12.1424303, -44.9838270 |
| Telefone principal | (77) 99944-3086 (recepção e WhatsApp) |
| Telefones adicionais | (77) 3613-2429 · (77) 3613-9779 |
| Site | https://hotelbougainvillebarreiras.com.br/ |
| Horário | Aberto 24 horas, todos os dias |
| Check-in / check-out | 13:00 / 11:00 |
| Pagamento | Cartão de crédito e débito, PIX, dinheiro |
| Instagram | https://www.instagram.com/hotelbougainville/ |
| Facebook | https://www.facebook.com/hotelbougainvillebarreiras/ |
| Logo | `google-perfil/foto-perfil-roxa.png` (720×720) |
| Capa | `google-perfil/foto-capa-google.jpg` (1920×1080) |
| Fotos | pasta `fotos/2026/` (quartos, banheiros, café, recepção, áreas comuns, fachada) |

**Comodidades (marcar SIM):** Wi-Fi gratuito · café da manhã incluso · estacionamento gratuito ·
ar-condicionado · recepção 24 horas · elevador · lavanderia · limpeza do quarto · quartos não
fumantes · aceita cartão.
**Marcar NÃO:** piscina · academia · restaurante · aceita animais · serviço de quarto (room service).

**Descrição curta (até 300 caracteres):**
Hotel em Barreiras (BA), perto do centro, com apartamentos renovados, café da manhã incluso, estacionamento e Wi-Fi grátis e recepção 24 horas. Ideal para viagens de trabalho e famílias.

**Descrição completa:**
O Hotel Bougainville fica na Av. Clériston Andrade, 1521, em Barreiras (BA), a cerca de 1,5 km do centro e 10 km do Aeroporto de Barreiras. Os apartamentos foram renovados e contam com ar-condicionado, TV de tela plana, frigobar, mesa de trabalho, Wi-Fi grátis e banheiro privativo, nas opções individual, duplo, triplo e quádruplo. O café da manhã está incluso, com buffet de pães, bolos, frutas, sucos e pratos quentes regionais. O hotel oferece recepção 24 horas, elevador, lavanderia e estacionamento gratuito. Uma base prática para quem vem a trabalho no Oeste da Bahia, para famílias e para quem visita o Rio de Ondas e as cachoeiras da região.

---

## 2. Bing Places (prioridade 1)
- Endereço novo: **bing.com/forbusiness** (o antigo bingplaces.com redireciona para lá).
- Caminho mais rápido: **importar do Perfil da Empresa no Google**. Como o perfil do Google já
  está verificado na conta hotelbougainville2@gmail.com, a importação costuma sair verificada
  na hora. Se o Bing pedir verificação extra, as opções são ligação, SMS ou e-mail; por carta
  leva de 7 a 14 dias.
- Se a importação falhar: entrar com a **mesma conta Google que administra o perfil** e tentar de
  novo. Se falhar de novo, criar manualmente com os dados da seção 1.
- Prompt pronto: `prompts-navegador.md`, **prompt 12**.

## 3. Apple Business Connect (prioridade 2)
- businessconnect.apple.com. Precisa de um Apple ID (de preferência um criado para o hotel).
- A Apple verifica por ligação para o telefone do hotel ou por documento da empresa (CNPJ).
- Prompt pronto: **prompt 13**.

## 4. Outros cadastros encontrados na internet (corrigir aos poucos)
Na pesquisa de hoje, o hotel aparece em sites que copiam os dados do Booking, alguns com
informações **erradas**:

| Site | O que está errado | Como corrigir |
|---|---|---|
| Kayak, Skyscanner, Hoteis.com e clones | Check-in 12h / check-out 12h; "room service" | Corrigir no Booking (`otas/correcoes-booking.md`); esses sites copiam de lá |
| Atrápalo | Fala em **piscina** (o hotel não tem) | Idem: marcar "sem piscina" no Booking |
| Cvent (cvent.com, rede de eventos corporativos) | Perfil existe, sem dono | Reivindicar como fornecedor: é usado por organizadores de eventos e viagens de empresas |

## 5. Ordem sugerida
1. Bing Places (importar do Google) → 2. Bing Webmaster (prompt 11) → 3. Apple Business Connect →
4. TripAdvisor (prompt 14) → 5. Cvent → 6. corrigir o Booking (resolve os clones).
