# CreatorFlow AI

MVP web app para **gerar roteiros de YouTube** com IA e **visualizar/copiar** o resultado.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- OpenAI API
- Supabase (Postgres)

## Funcionalidades (MVP)

- Formulário na home para gerar conteúdo (topic/niche/style/duration)
- API `POST /api/projects` gera:
  - **Título** do vídeo
  - **Script** (intro, seções, conclusão)
  - **Descrição SEO**
  - **10 tags**
- Salva o resultado no Supabase (`projects`)
- Redireciona para `/projects/[id]` para ver e copiar tudo

## Pré-requisitos

- Node.js 20+
- Conta no Supabase (projeto criado)
- Chave da OpenAI

## Configuração (do zero)

### 1) Instalar dependências

```bash
npm install
```

### 2) Variáveis de ambiente

Crie o arquivo `.env.local` (não commitado) a partir de `.env.example`.

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...  # opcional (recomendado para produção)
OPENAI_API_KEY=sk-...
```

### 3) Criar tabela no Supabase

No Supabase Dashboard:

- **SQL Editor** → **New query**
- Cole o conteúdo de `supabase/migrations/001_create_projects_table.sql`
- Execute

> Observação: a migração habilita RLS e cria **políticas públicas apenas para SELECT/INSERT** (MVP). Antes de lançar, substitua por políticas por usuário (Auth).

### 4) Rodar o app

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## Scripts úteis

- **lint**:

```bash
npm run lint
```

- **build**:

```bash
npm run build
```

- **testar credenciais** (OpenAI + Supabase):

```bash
npm run test:connections
```

## Estrutura de pastas (resumo)

- `app/` – rotas e páginas (App Router)
- `app/api/projects/route.ts` – gera conteúdo e salva no Supabase
- `app/projects/[id]/page.tsx` – página de visualização do projeto
- `components/ScriptDisplay.tsx` – UI do resultado (copiar título/script/descrição/tags)
- `lib/openai/*` – cliente OpenAI
- `lib/supabase/*` – clientes Supabase (browser/server)
- `supabase/migrations/*` – SQL para tabela
- `types/*` – tipos compartilhados

## Segurança (importante)

- **Nunca** commite `.env.local`.
- Se uma chave vazou, **revogue/rotacione** imediatamente.
- Para produção:
  - adicionar autenticação (Supabase Auth)
  - trocar políticas RLS públicas por políticas por usuário
  - rate limit no endpoint `/api/projects`

## Deploy

Funciona bem na Vercel. Você precisa configurar as mesmas variáveis em **Project Settings → Environment Variables**.

## Licença

Defina uma licença no arquivo `LICENSE` antes de publicar.
