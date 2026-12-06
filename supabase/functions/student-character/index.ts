import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const OPTIONAL_CATEGORIES = ["costas", "oculos", "cabeca", "acessorio"];

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return json({ error: "Método não permitido." }, 405);
    }

    const studentId = ctx.userClaims?.id;

    if (!studentId) {
      return json({ error: "Faça login para continuar." }, 401);
    }

    let body: {
      action?: unknown;
      itemId?: unknown;
      category?: unknown;
    };

    try {
      body = await req.json();
    } catch {
      return json({ error: "Envie os dados em formato JSON." }, 400);
    }

    const action = typeof body.action === "string" ? body.action : "";
    const admin = ctx.supabaseAdmin;

    const { data: student, error: studentError } = await admin
      .from("profiles")
      .select("user_id")
      .eq("user_id", studentId)
      .eq("role", "student")
      .maybeSingle();

    if (studentError) {
      console.error("Erro ao consultar perfil do aluno:", studentError);
      return json({ error: "Não foi possível verificar seu perfil agora." }, 500);
    }

    if (!student) {
      return json({ error: "Esta função está disponível apenas para alunos." }, 403);
    }

    if (action === "equip") {
      const itemId = typeof body.itemId === "string" ? body.itemId : "";

      if (!itemId) {
        return json({ error: "Escolha um item para equipar." }, 400);
      }

      const { data: item, error: itemError } = await admin
        .from("character_items")
        .select("id, category")
        .eq("id", itemId)
        .maybeSingle();

      if (itemError) {
        console.error("Erro ao consultar o item:", itemError);
        return json({ error: "Não foi possível consultar o item agora." }, 500);
      }

      if (!item) {
        return json({ error: "Esse item não existe." }, 404);
      }

      const { data: unlocked, error: unlockedError } = await admin
        .from("student_unlocked_items")
        .select("item_id")
        .eq("student_id", studentId)
        .eq("item_id", item.id)
        .maybeSingle();

      if (unlockedError) {
        console.error("Erro ao consultar itens liberados:", unlockedError);
        return json({ error: "Não foi possível verificar seus itens agora." }, 500);
      }

      if (!unlocked) {
        return json({ error: "Esse item ainda está bloqueado." }, 403);
      }

      const { error: equipError } = await admin
        .from("student_equipped_items")
        .upsert(
          {
            student_id: studentId,
            category: item.category,
            item_id: item.id,
            equipped_at: new Date().toISOString(),
          },
          { onConflict: "student_id,category" },
        );

      if (equipError) {
        console.error("Erro ao equipar o item:", equipError);
        return json({ error: "Não foi possível equipar o item agora." }, 500);
      }

      return json({ ok: true });
    }

    if (action === "unequip") {
      const category = typeof body.category === "string" ? body.category : "";

      if (!OPTIONAL_CATEGORIES.includes(category)) {
        return json({ error: "Essa parte do personagem não pode ficar vazia." }, 400);
      }

      const { error: removeError } = await admin
        .from("student_equipped_items")
        .delete()
        .eq("student_id", studentId)
        .eq("category", category);

      if (removeError) {
        console.error("Erro ao remover o item:", removeError);
        return json({ error: "Não foi possível tirar o item agora." }, 500);
      }

      return json({ ok: true });
    }

    return json({ error: "Ação inválida." }, 400);
  }),
};
