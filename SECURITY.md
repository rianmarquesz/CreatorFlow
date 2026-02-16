# Segurança

## Nunca commite segredos

- `.env.local` deve ficar fora do Git (já está no `.gitignore`).
- Se você suspeitar que uma chave vazou (log, print, commit, etc.), **rotacione imediatamente**:
  - OpenAI: revogar e gerar nova key
  - Supabase: rotacionar keys e revisar permissões/políticas

## Recomendações para produção

- **Autenticação**: adicionar Supabase Auth.
- **RLS**: substituir políticas públicas por políticas por usuário (`user_id`).
- **Rate limiting**: proteger `POST /api/projects` para evitar abuso/custos.
- **Observabilidade**: logs estruturados + monitoramento.

