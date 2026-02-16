# 🔑 Informações sobre Credenciais do Supabase

## ⚠️ Problema Identificado

A chave que você está usando (`sb_publishable_5w1cWIR0YB25lr8afdS60g_Cjw692vA`) é uma **chave de publicação** do Supabase, que não tem permissões para acessar o Data API.

## ✅ Solução

Você precisa usar a chave **`anon`** (anônima) do Supabase, que tem o formato: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 📍 Onde Encontrar a Chave Correta

1. Acesse o [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto
3. Vá em **Settings** → **API**
4. Na seção **Project API keys**, copie a chave **`anon` public** (não a `service_role`)

## 🔄 Atualizar .env.local

Substitua a linha:
```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_5w1cWIR0YB25lr8afdS60g_Cjw692vA
```

Por:
```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...sua_chave_anon_aqui
```

## ✅ Credenciais Corretas

- **URL:** `https://apkuyqifwsdrcanywklf.supabase.co` ✅ (correta)
- **Chave:** Precisa ser a chave `anon` do Dashboard ✅

## 🧪 Testar Novamente

Após atualizar a chave, execute:

```bash
npm run test:connections
```

Isso verificará se as conexões estão funcionando corretamente.
