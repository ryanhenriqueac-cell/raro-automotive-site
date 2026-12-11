# Arquitetura

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, Lucide. Todas as páginas são estáticas.

```
src/
  app/
    (site)/        páginas com cabeçalho e rodapé
    links/         /links, sem cabeçalho (destino do QR Code)
    layout.tsx     fontes, metadata, dados estruturados
    robots.ts  sitemap.ts  not-found.tsx
  components/
    layout/  secoes/  ui/  agendamento/  projetos/
  config/          empresa, redes, navegação, SEO, recursos
  data/            serviços, projetos, fotos, FAQ, depoimentos, necessidades
  lib/             whatsapp.ts, metadata.ts
public/            marca/, fotos/ e video/
```

## Decisões

| Decisão | Motivo |
|---|---|
| Sem backend | A solicitação vira mensagem de WhatsApp. Nada é gravado. |
| Sem biblioteca de animação | CSS resolve (`animation-timeline: view()`). Sem suporte, o conteúdo aparece normal. |
| Pendências só em desenvolvimento | `emDesenvolvimento` em `src/config/recursos.ts`. Em produção, dado ausente some. |
| Sem domínio, sem indexação | `NEXT_PUBLIC_SITE_URL` ausente gera `noindex` e `Disallow: /`. |
| `AutoRepair` só com endereço | Antes disso, os dados estruturados usam `Organization`. |
| Site estático (`output: "export"`) | Hospedado no GitHub Pages, sem servidor. Fotos sem otimização em tempo real: salve-as já no tamanho certo. |
| Reconstrução mensal | `.github/workflows/publicar.yml` roda todo dia 1º: mantém o ano do rodapé e os avisos com data em dia. |
| `scripts/achatar-prefetch.mjs` | Cria os arquivos de pré-carregamento com o nome que o navegador pede; o GitHub Pages não reescreve endereços. |

## Agendamento

`src/components/agendamento/Agendamento.tsx`. Quatro etapas em estado local. Aceita parâmetros: `/agendar?marca=&modelo=&servico=<id>&modalidade=busca&sintoma=`. Os ids estão em `opcoesAgendamento` (`src/data/servicos.ts`). A mensagem é montada em `src/lib/whatsapp.ts`.

## Expansão

Área do cliente, painel e RR Manager devem entrar em novos grupos de rotas (`src/app/(cliente)`), sem alterar `(site)`. O tipo `Solicitacao` é o ponto de contato para uma futura API.
