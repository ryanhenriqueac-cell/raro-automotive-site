# Histórico

## 0.6.0 — 11/12/2026
- Horário: segunda a sexta 8h às 18h, sábado 8h às 14h. Topo mostra "Aberto agora" ou quando abre; Contato e dados estruturados mostram o horário. No rodapé, só o mapa (pedido do proprietário).
- Site no ar em https://raroautomotive.com.br (GitHub Pages, HTTPS).
- Endereço informado pelo proprietário: R. Gustavo da Silveira, 1000 - Horto Florestal, BH. Mapa do Google no rodapé, barra de endereço no topo e dados estruturados `AutoRepair`.
- Rodapé: direitos centralizados; Política de privacidade na coluna Contato; link de créditos das fotos movido para a legenda da faixa de serviços.
- Ícone da aba: "RR" laranja (as letras R da logo oficial) sobre círculo marinho, a pedido do proprietário.

## 0.5.0 — 11/12/2026
- Pronto para o GitHub Pages: export estático, `public/CNAME`, publicação automática pelo GitHub Actions e reconstrução mensal.
- Endereços com barra no final (`trailingSlash`); `rotaAgendar` é `/agendar/`.
- Orientações das luzes do painel aprovadas pelo proprietário.
- WhatsApp (31) 99785-1561 confirmado pelo proprietário.

## 0.4.0 — 11/12/2026
- Abertura com vídeo de oficina no lugar da foto do Audi A3. Pausável; não toca com movimento reduzido ou economia de dados.
- Showroom de marcas removido: passava a ideia de oficina só para carros caros.
- Nova seção "O que seu carro está pedindo?" (`src/data/necessidades.ts`): faixa de cartões que passa sozinha para o lado (`FaixaNecessidades.tsx`). Para com mouse em cima, foco, toque ou no botão de pausa; com movimento reduzido, fica parada.
- "O que seu carro está pedindo?" vem logo depois da abertura; os painéis "Tudo o que seu carro precisa" ficaram mais baixos e, no celular, viraram faixas.
- "Mais do que uma oficina": a foto de ferramentas deu lugar a um painel da marca (`PainelMarca.tsx`), até haver foto real da oficina.
- Foto de Eletrônica trocada: a antiga era de uma placa de roteador, não de carro.
- Fotos de revisão, freios, suspensão e motor vindas do Flickr (CC BY 2.0), creditadas em `/creditos`.

## 0.3.0 — 11/12/2026
- Seção de marcas virou um showroom com carros recortados (`public/carros`).
- O gráfico de sinal foi trocado pelas luzes do painel (`src/data/luzes.ts`), a pedido da RARO: conteúdo técnico precisa ser entendido por leigos.
- `/agendar` aceita `sintoma`.

## 0.2.0 — 11/12/2026
- Fotos de carros atuais no lugar dos antigos, com página `/creditos`.
- Seção de marcas: Audi, BMW, Volvo, Land Rover e Volkswagen.
- Agendamento de cinco para quatro etapas.
- Barra de endereço e horário ao vivo (aparece quando `empresa.endereco` ou `horarios` forem preenchidos).
- Faixa de avisos com data (`src/config/aviso.ts`).

## 0.1.0 — 11/12/2026
Primeira versão do site.
