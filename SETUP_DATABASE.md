# Configuração do Banco de Dados Supabase

## Passos para Configurar

### 1. Criar Tabela no Supabase

1. Acesse o [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto
3. Vá em **SQL Editor**
4. Execute o SQL do arquivo `supabase/migrations/001_create_projects_table.sql`

Ou copie e cole o seguinte SQL:

```sql
-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic TEXT NOT NULL,
  niche TEXT NOT NULL,
  style TEXT NOT NULL,
  duration TEXT NOT NULL,
  title TEXT NOT NULL,
  script TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'processing',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_niche ON projects(niche);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (adjust based on your auth requirements)
CREATE POLICY "Allow all operations on projects"
  ON projects
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

### 2. Verificar Variáveis de Ambiente

Certifique-se de que seu arquivo `.env.local` contém:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima
OPENAI_API_KEY=sua_chave_openai
```

### 3. Testar a Conexão

Após criar a tabela, você pode testar a aplicação:

1. Execute `npm run dev`
2. Acesse `http://localhost:3000`
3. Preencha o formulário e gere um script
4. Verifique se o projeto foi salvo no Supabase através do Dashboard

### Notas Importantes

- **Row Level Security (RLS)**: Atualmente configurado para permitir todas as operações. Você deve ajustar as políticas conforme sua necessidade de autenticação.
- **Row Level Security (RLS)**: Atualmente configurado com políticas públicas de **SELECT/INSERT** para o MVP (sem login). Antes de lançar, substitua por políticas por usuário (Supabase Auth).
- **Índices**: Criados para melhorar performance em consultas comuns.
- **Triggers**: Configurado para atualizar automaticamente o campo `updated_at`.
