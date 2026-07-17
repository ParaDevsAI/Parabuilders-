# CRUA — Landing page

Landing page institucional para o estúdio criativo **CRUA**, construída em
Next.js (App Router) + TypeScript + Tailwind, no estilo **neo-brutalista**.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Deploy na Vercel

```bash
npx vercel
```

Ou conecte o repositório diretamente pelo dashboard da Vercel — não precisa
de configuração extra, o `next.config.mjs` já está pronto.

## Estrutura

```
app/
  layout.tsx      -> fonte (Space Grotesk), metadata
  page.tsx         -> composição das seções
  globals.css       -> tokens de utilidade (halftone, grid, text-outline)
components/
  Nav.tsx           -> navegação fixa + menu mobile
  Hero.tsx          -> headline principal
  About.tsx          -> manifesto + estatísticas
  Portfolio.tsx      -> cases numerados ("Caso Nº 01")
  Testimonials.tsx   -> depoimentos
  CtaFinal.tsx        -> chamada final de contato
  Footer.tsx           -> rodapé
  ui/Button.tsx         -> botão com variantes (primary/secondary/outline)
  ui/Badge.tsx            -> badge/sticker rotacionado
tailwind.config.ts    -> tokens centralizados (cores, sombras, animações)
```

## Design tokens

Todas as cores, sombras e fontes do sistema neo-brutalista estão
centralizadas em `tailwind.config.ts` sob `theme.extend`, usando o prefixo
`neo-` (`bg-neo-accent`, `shadow-neo-md`, etc). Para ajustar a paleta ou
sombras do site inteiro, edite só esse arquivo.

## Próximos passos sugeridos

- Trocar os textos de exemplo (cases, depoimentos, e-mail) pelo conteúdo real.
- Adicionar imagens reais dos projetos nos cards de portfólio.
- Conectar o botão "Bora conversar" a um formulário ou serviço de e-mail.
