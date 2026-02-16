/**
 * Script para testar conexões com OpenAI e Supabase
 * Execute com: npx tsx scripts/test-connections.ts
 */

import { config } from "dotenv";
import { resolve } from "path";

// Carregar variáveis de ambiente
config({ path: resolve(process.cwd(), ".env.local") });

async function testOpenAI() {
  console.log("🔍 Testando conexão com OpenAI...");
  
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    console.error("❌ OPENAI_API_KEY não encontrada");
    return false;
  }

  if (!apiKey.startsWith("sk-")) {
    console.error("❌ OPENAI_API_KEY parece estar incorreta (deve começar com 'sk-')");
    return false;
  }

  try {
    const response = await fetch("https://api.openai.com/v1/models", {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    if (response.ok) {
      console.log("✅ Conexão com OpenAI bem-sucedida!");
      return true;
    } else {
      const error = await response.json();
      console.error("❌ Erro na conexão com OpenAI:", error.error?.message || "Erro desconhecido");
      return false;
    }
  } catch (error) {
    console.error("❌ Erro ao conectar com OpenAI:", error);
    return false;
  }
}

async function testSupabase() {
  console.log("\n🔍 Testando conexão com Supabase...");
  
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const key = serviceRoleKey ?? anonKey;

  if (!url || !key) {
    console.error("❌ Variáveis do Supabase não encontradas");
    console.error(
      "   Necessário: NEXT_PUBLIC_SUPABASE_URL e (NEXT_PUBLIC_SUPABASE_ANON_KEY ou SUPABASE_SERVICE_ROLE_KEY)"
    );
    return false;
  }

  if (!url.startsWith("https://") || !url.includes(".supabase.co")) {
    console.error("❌ NEXT_PUBLIC_SUPABASE_URL parece estar incorreta");
    console.error("   Deve ser: https://xxxxx.supabase.co");
    return false;
  }

  try {
    // Testar conexão básica
    const response = await fetch(`${url}/rest/v1/`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
    });

    if (response.ok || response.status === 404) {
      // 404 é OK, significa que a API está respondendo
      console.log("✅ Conexão com Supabase bem-sucedida!");
      
      // Verificar se a tabela projects existe
      const tableResponse = await fetch(`${url}/rest/v1/projects?select=id&limit=1`, {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
      });

      if (tableResponse.status === 200) {
        console.log("✅ Tabela 'projects' encontrada!");
      } else if (tableResponse.status === 404 || tableResponse.status === 406) {
        console.warn("⚠️  Tabela 'projects' não encontrada. Execute o SQL de migração.");
      } else if (tableResponse.status === 401 || tableResponse.status === 403) {
        console.warn(
          "⚠️  Não foi possível listar a tabela 'projects' (RLS/bloqueio esperado com ANON key)."
        );
        console.warn(
          "   Dica: defina SUPABASE_SERVICE_ROLE_KEY para checagem completa (server-only)."
        );
      } else {
        console.warn("⚠️  Não foi possível verificar a tabela 'projects'");
      }
      
      return true;
    } else {
      const error = await response.text();
      console.error("❌ Erro na conexão com Supabase:", error);
      return false;
    }
  } catch (error) {
    console.error("❌ Erro ao conectar com Supabase:", error);
    return false;
  }
}

async function main() {
  console.log("🚀 Testando configurações da API...\n");
  
  const openaiOk = await testOpenAI();
  const supabaseOk = await testSupabase();

  console.log("\n" + "=".repeat(50));
  if (openaiOk && supabaseOk) {
    console.log("✅ Todas as conexões estão funcionando!");
    console.log("\n📝 Próximos passos:");
    console.log("   1. Certifique-se de que a tabela 'projects' foi criada no Supabase");
    console.log("   2. Execute: npm run dev");
    console.log("   3. Acesse: http://localhost:3000");
  } else {
    console.log("❌ Algumas conexões falharam. Verifique as configurações acima.");
    process.exit(1);
  }
}

main().catch(console.error);
