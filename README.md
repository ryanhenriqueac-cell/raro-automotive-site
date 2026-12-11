# RARO Automotive — site oficial

Site institucional com foco em levar o visitante ao WhatsApp. Next.js 16, TypeScript e Tailwind CSS 4. Sem banco de dados.

## Rodar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev        # http://localhost:4310 (mostra avisos de pendência)
npm run build
npm start          # http://localhost:4311 (serve a pasta out/, igual ao site no ar)
npm run lint
npm run typecheck
```

## Publicação

O site é estático e fica no GitHub Pages, com o domínio `raroautomotive.com.br` (`public/CNAME`).
Cada envio para a branch `main` publica sozinho (`.github/workflows/publicar.yml`), com
`NEXT_PUBLIC_SITE_URL=https://raroautomotive.com.br`, o que libera a indexação no Google.

As portas 3000, 3100 e 3200 já eram usadas por outros programas nesta máquina.
O primeiro build precisa de internet, para baixar as fontes.

## Onde editar

| Quero mudar | Arquivo |
|---|---|
| WhatsApp, endereço, horário, mapa, CNPJ | `src/config/empresa.ts` |
| Aviso de férias ou feriado | `src/config/aviso.ts` |
| Instagram, YouTube | `src/config/redes.ts` |
| Serviços (confirmar, desativar) | `src/data/servicos.ts` |
| Fotos | `src/data/fotos.ts` e `public/fotos` |
| Projetos realizados | `src/data/projetos.ts` |
| Avaliações | `src/data/depoimentos.ts` |
| Cartões "O que seu carro está pedindo?" | `src/data/necessidades.ts` |
| Vídeo da abertura | `public/video/` e `src/components/secoes/Hero.tsx` |
| Perguntas frequentes | `src/data/faq.ts` |
| Etapas de atendimento e de busca | `src/data/processos.ts` |
| Menu | `src/config/navegacao.ts` |
| Cores e estilos | `src/app/globals.css` |
| SEO | `src/config/seo.ts` |

## Antes de publicar

1. Defina `NEXT_PUBLIC_SITE_URL` (veja `.env.example`). Sem isso o site bloqueia o Google.
2. Resolva as pendências de `docs/PROGRESS.md`.

Documentação: [AGENTS.md](AGENTS.md) e pasta [docs](docs).
