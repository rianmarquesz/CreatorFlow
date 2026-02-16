/**
 * Validação de variáveis de ambiente
 * Garante que todas as variáveis necessárias estão configuradas
 */

function getEnvVar(key: string, required = true): string {
  const value = process.env[key];
  
  if (required && !value) {
    throw new Error(
      `Variável de ambiente ${key} não está configurada. Verifique seu arquivo .env.local`
    );
  }
  
  return value || "";
}

function validateSupabaseUrl(url: string): void {
  if (!url.startsWith("https://") || !url.includes(".supabase.co")) {
    throw new Error(
      `NEXT_PUBLIC_SUPABASE_URL parece estar incorreta. Deve ser uma URL completa como: https://xxxxx.supabase.co`
    );
  }
}

function validateOpenAIKey(key: string): void {
  if (!key.startsWith("sk-")) {
    throw new Error(
      `OPENAI_API_KEY parece estar incorreta. Deve começar com "sk-"`
    );
  }
}

// Validação no servidor (não expõe valores)
export function validateEnv() {
  const supabaseUrl = getEnvVar("NEXT_PUBLIC_SUPABASE_URL");
  const supabaseKey = getEnvVar("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  const openaiKey = getEnvVar("OPENAI_API_KEY", false); // Não expor no cliente

  validateSupabaseUrl(supabaseUrl);
  
  if (openaiKey) {
    validateOpenAIKey(openaiKey);
  }

  return {
    supabaseUrl,
    supabaseKey,
    openaiKey,
  };
}

// Variáveis públicas (podem ser acessadas no cliente)
export const env = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
} as const;
