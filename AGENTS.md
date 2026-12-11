# Regras para agentes (Claude Code, Codex e outros)

Leia antes de mudar algo: este arquivo, `docs/PROGRESS.md` e o documento do assunto em `docs/`.

## Regras que não se quebram

1. **Nunca inventar dados**: endereço, telefone, horário, preço, avaliação, certificação, equipamento, tempo de mercado. Sem confirmação, o campo fica `null` ou a lista fica vazia.
2. **Logo intocável**: usar só `public/marca/raro-automotive.png`, sempre sobre fundo escuro. Não redesenhar, não recolorir, não usar o monograma RR no conteúdo (exceção: ícone da aba, ver `docs/BRANDING.md`).
3. **Serviço não confirmado** fica `pendente` em `src/data/servicos.ts`.
4. **Não sugerir vínculo** com montadoras nem posicionar a RARO como oficina só para carros de luxo.
5. **Busca e entrega**: nunca anunciar como gratuita.
6. **Data do agendamento** é sempre preferência, nunca confirmação.
7. **Fotos de terceiros** não podem parecer serviços da RARO. Ocultar placas.
8. **Linguagem de leigo**: nada de termos ou gráficos que só técnico entende.
9. Sem deploy, compra, domínio ou rastreamento sem autorização do proprietário.

## Código

- Nomes em português; textos em português do Brasil, na segunda pessoa ("você", "seu carro").
- Conteúdo em `src/data`, configuração em `src/config`. Componente não guarda dado comercial.
- Server Components por padrão; `"use client"` só com interação real.
- Dependências novas precisam de motivo. Animação é CSS.
- Utilitários do Tailwind vencem as classes de `globals.css` (camada `components`). Não misture os dois para `display`.
- Botões: componente `Botao` ou classes `btn btn-laranja|marinho|contorno`.
- Texto laranja só sobre fundo escuro. Sobre fundo claro não há contraste.

## Ao terminar

Rode `npm run lint`, `npm run typecheck` e `npm run build`. Atualize `docs/PROGRESS.md` e `docs/CHANGELOG.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
