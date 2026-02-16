# Configuração da API - CreatorFlow AI

## ✅ Configuração Concluída

### Variáveis de Ambiente Configuradas

O arquivo `.env.local` foi configurado com:

- ✅ `NEXT_PUBLIC_SUPABASE_URL` - URL corrigida para formato completo
- ✅ `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Chave anônima do Supabase
- ✅ `SUPABASE_SERVICE_ROLE_KEY` - (Recomendado) chave server-only para o backend
- ✅ `OPENAI_API_KEY` - Chave da API OpenAI

### Melhorias Implementadas

1. **Validação de URL do Supabase**
   - A API agora valida se a URL está no formato correto
   - Formato esperado: `https://xxxxx.supabase.co`

2. **Validação de Credenciais**
   - Verificação de todas as variáveis de ambiente na inicialização
   - Mensagens de erro mais descritivas

3. **Script de Teste**
   - Criado script para testar conexões
   - Execute: `npm run test:connections`

## 🧪 Testar Conexões

Para verificar se tudo está configurado corretamente:

```bash
npm run test:connections
```

Este script irá:
- ✅ Testar conexão com OpenAI
- ✅ Testar conexão com Supabase
- ✅ Verificar se a tabela `projects` existe

## 📋 Próximos Passos

### 1. Criar Tabela no Supabase

Execute o SQL em `supabase/migrations/001_create_projects_table.sql` no Supabase Dashboard:

1. Acesse [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto
3. Vá em **SQL Editor**
4. Cole e execute o SQL do arquivo de migração

### 2. Verificar Configuração

Execute o teste de conexões:

```bash
npm run test:connections
```

### 3. Iniciar Aplicação

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 🔍 Verificação Manual

### Testar OpenAI

A chave OpenAI parece estar correta (começa com `sk-proj-`).

### Testar Supabase

A URL do Supabase foi corrigida para: `https://apkuyqifwsdrcanywklf.supabase.co`

**Nota:** Para produção, use `SUPABASE_SERVICE_ROLE_KEY` no servidor (backend) e mantenha-a fora do frontend. A chave `anon` é pública e está sujeita às regras de RLS.

## 🐛 Troubleshooting

### Erro: "Database configuration error"

- Verifique se a URL do Supabase está completa
- Verifique se a chave anônima está correta
- Execute `npm run test:connections` para diagnóstico

### Erro: "OpenAI API configuration error"

- Verifique se a chave OpenAI está correta
- Certifique-se de que a chave tem permissões adequadas

### Erro: "Failed to save project to database"

- Certifique-se de que a tabela `projects` foi criada
- Verifique as políticas RLS no Supabase
- Execute o SQL de migração novamente

## 📝 Estrutura do .env.local

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_aqui
SUPABASE_SERVICE_ROLE_KEY=sua_chave_service_role_server_only
OPENAI_API_KEY=sk-sua_chave_aqui
```

**Importante:** O arquivo `.env.local` não deve ser commitado no Git (já está no .gitignore).
