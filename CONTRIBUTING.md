# Contribuindo

Obrigado por contribuir com o CreatorFlow AI.

## Setup rápido

1. Instale dependências:

```bash
npm install
```

2. Configure `.env.local` (veja `.env.example`).
3. Crie a tabela no Supabase (veja `supabase/migrations/001_create_projects_table.sql`).
4. Rode o projeto:

```bash
npm run dev
```

## Padrões

- TypeScript `strict`
- Código limpo e legível
- Preferir funções pequenas e tipos compartilhados em `types/`

## Checks antes do PR

```bash
npm run lint
npm run build
```

