# CreatorFlow AI – Como usar

## 1. Criar a tabela no Supabase (só uma vez)

1. Abra: https://app.supabase.com  
2. Entre no projeto  
3. No menu lateral: **SQL Editor**  
4. Clique em **New query**  
5. Copie todo o conteúdo do arquivo **`supabase/migrations/001_create_projects_table.sql`**  
6. Cole no editor e clique em **Run** (ou Ctrl+Enter)

Se aparecer “Success” ou não der erro, a tabela foi criada.

---

## 2. Rodar o projeto

No terminal, na pasta do projeto:

```bash
npm run dev
```

Depois abra no navegador: **http://localhost:3000**

---

## 3. Gerar e ver roteiros

1. Na home, preencha: **Video Topic**, **Niche**, **Style**, **Estimated Duration**  
2. Clique em **Generate Content**  
3. Aguarde a geração (alguns segundos)  
4. Você será redirecionado para a página do roteiro, onde dá para ver e copiar:
   - Título  
   - Script  
   - Descrição SEO  
   - Tags  

Não precisa de MCP nem de mais nenhuma configuração além do que está no `.env.local` e da tabela no Supabase.
