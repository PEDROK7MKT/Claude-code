# Prompts para o Claude no Chrome — Hotel Bougainville

Cole um prompt por vez no painel do Claude no Chrome, logado na conta **hotelbougainville2@gmail.com**.
Os arquivos citados estão na pasta do projeto (Google Drive/GitHub) — baixe antes no computador.

---

## 1. Google — foto de perfil, capa e dados essenciais
```
Estou no painel "Sua empresa no Google" do Hotel Bougainville (Barreiras-BA).
1) Em "Fotos": envie como LOGO o arquivo foto-perfil-roxa.png e como CAPA o arquivo
   foto-capa-google.jpg (estão na pasta Downloads). Se pedir recorte, centralize.
2) Em "Editar perfil", confira e corrija só o que estiver diferente:
   - Nome: Hotel Bougainville · Categoria: Hotel
   - Endereço: Av. Clériston Andrade, 1521 · Vila Brasil · Barreiras - BA · 47801-250
   - Telefone principal (77) 99944-3086 · adicional (77) 3613-2429
   - Site: https://hotelbougainvillebarreiras.com.br/?utm_source=google&utm_medium=organic&utm_campaign=perfil-empresa
   - Horário: aberto 24 horas · Check-in 13:00 · Check-out 11:00
ANTES de salvar nome ou endereço, me mostre antes/depois. Não exclua nada.
Relatório: o que mudou e o que ficou aguardando aprovação do Google.
```

## 2. Google — posts da semana (repetir 2x por semana)
```
No painel do Hotel Bougainville, clique em "Adicionar atualização" (Posts).
Use o próximo post da lista do arquivo calendario-posts-dez-fev.md (pasta Downloads):
suba a imagem indicada, cole o texto exatamente como está, escolha o botão e cole o link
indicado. NÃO coloque telefone no texto (o Google recusa). Antes de publicar, me mostre
a prévia. Depois me diga qual número de post foi publicado.
```

## 3. Google — comodidades e detalhes do hotel
```
No painel do Hotel Bougainville, abra "Detalhes do hotel" / comodidades e marque:
Wi-Fi gratuito, café da manhã gratuito, estacionamento gratuito, ar-condicionado,
recepção 24h, elevador, lavanderia, serviço de limpeza, proibido fumar,
pagamento com cartão de crédito/débito, PIX e dinheiro.
Marque como NÃO: piscina, aceita animais. Não marque nada que não esteja nesta lista.
Salve e me diga o que ficou marcado.
```

## 4. Instagram — bio (repassar ao responsável pelas redes sociais)
```
Abra instagram.com/hotelbougainville (logado na conta do hotel) > Editar perfil.
Bio:
🌸 Hotel em Barreiras-BA
☕ Café da manhã incluso · 🚗 Estacionamento grátis
🕐 Recepção 24h · 📍 Av. Clériston Andrade, 1521
📲 Reservas: (77) 99944-3086
Link: https://hotelbougainvillebarreiras.com.br/?utm_source=instagram&utm_medium=social&utm_campaign=bio
Antes de salvar, me mostre como ficou.
```

## 5. Facebook — nome e contatos (repassar ao responsável pelas redes sociais)
```
Abra facebook.com/hotelbougainvillebarreiras (como administrador da página) > Editar.
- Nome da página: Hotel Bougainville (B maiúsculo)
- Telefone: (77) 99944-3086 · WhatsApp: (77) 99944-3086
- Site: https://hotelbougainvillebarreiras.com.br
- Endereço: Av. Clériston Andrade, 1521, Vila Brasil, Barreiras - BA, 47801-250
Se a mudança de nome pedir aprovação do Facebook, envie e me avise.
```

## 6. Booking.com — correções (precisa do login do extranet)
```
Estou logado no extranet do Booking (admin.booking.com) do Hotel Bougainville.
Siga a lista do arquivo correcoes-booking.md: check-in 13:00, check-out 11:00, café da
manhã incluso (buffet), CEP 47801-250, telefone (77) 99944-3086, sem piscina, não aceita
animais. Antes de salvar cada seção, me mostre a alteração. Não mexa em tarifas nem
disponibilidade.
```

## 7. Google — fotos do hotel (5 a 10 por semana)
```
No painel do Hotel Bougainville, abra "Fotos" > "Adicionar fotos".
Envie as fotos da pasta 3-fotos-do-hotel (Downloads), nesta ordem, até 10 por vez:
quartos, banheiros, cafe-da-manha, recepcao, areas-comuns, fachada.
Se o Google pedir categoria, use: Quartos, Comida e bebida, Interior, Exterior.
Não apague nenhuma foto antiga sem me mostrar antes. Relatório: quantas subiram.
```

## 8. Google — link oficial de pedir avaliação
```
No painel do Hotel Bougainville, clique em "Solicitar avaliações" (ou "Pedir avaliações").
Copie o link curto que aparecer (g.page/.../review) e me envie. Não compartilhe em lugar
nenhum ainda.
```

## 9. Vercel — ligar a medição de visitas do site
```
Abra vercel.com, entre na conta da agência e abra o projeto "hotel-bougainville".
Clique na aba "Analytics" e depois em "Enable" (Web Analytics). Se aparecer opção de
plano, escolha a gratuita (Hobby) — não contrate nada pago sem me perguntar.
Depois me diga se ficou "Enabled".
```
Depois que estiver ligado: avisar o Claude Code para mudar `ANALYTICS = True` no
`build.py` e publicar o site de novo (1 minuto). A partir daí o relatório mensal passa a
trazer visitas, páginas mais vistas e de onde vieram (Google, posts, WhatsApp).
