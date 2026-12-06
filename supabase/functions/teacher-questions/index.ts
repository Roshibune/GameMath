import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import {
  formFromQuestion,
  questionFromForm,
  validateDraft,
  validateQuestion,
} from "../_shared/question-rules.js";

// Área de perguntas do professor.
// Toda gravação passa por aqui: o navegador não escreve nas tabelas de questões.
//
// POST { action: "list" }
// POST { action: "save", id?, form, activate }   cria ou edita (rascunho ou ativa)
// POST { action: "set_active", id, active }      ativa (com validação) ou desativa
// POST { action: "delete", id }                  só rascunhos nunca usados em partidas

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status });
}

const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type QuestionRow = {
  id: string;
  created_by: string | null;
  operation: string;
  difficulty: string;
  question_type: string;
  prompt: string;
  content: Record<string, unknown>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

type AnswerRow = {
  question_id: string;
  answer_key: Record<string, unknown>;
  explanation: string;
};

// deno-lint-ignore no-explicit-any
type Admin = any;

/** Junta a linha da questão com o gabarito, no formato usado pelas regras. */
function fullQuestion(row: QuestionRow, answer?: AnswerRow) {
  return {
    id: row.id,
    operation: row.operation,
    difficulty: row.difficulty,
    question_type: row.question_type,
    is_active: row.is_active,
    prompt: row.prompt,
    explanation: answer?.explanation ?? "",
    content: row.content,
    answer_key: answer?.answer_key ?? {},
  };
}

/** Ids (dentre os informados) que já apareceram em alguma partida. */
async function usedIds(admin: Admin, ids: string[]): Promise<Set<string>> {
  const used = new Set<string>();
  if (ids.length === 0) return used;
  const { data, error } = await admin
    .from("game_attempt_answers")
    .select("question_id")
    .in("question_id", ids);
  if (error) throw error;
  for (const row of data ?? []) used.add(row.question_id);
  return used;
}

/** Busca uma questão do próprio professor. */
async function ownQuestion(admin: Admin, id: unknown, teacherId: string) {
  if (typeof id !== "string" || !UUID.test(id)) {
    return { error: json({ error: "Questão inválida." }, 400) };
  }
  const { data, error } = await admin
    .from("questions")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    console.error("Erro ao consultar questão:", error);
    return { error: json({ error: "Não foi possível consultar a questão." }, 500) };
  }
  if (!data || data.created_by !== teacherId) {
    return { error: json({ error: "Questão não encontrada entre as suas." }, 404) };
  }
  return { row: data as QuestionRow };
}

async function listQuestions(admin: Admin, teacherId: string) {
  const { data: rows, error } = await admin
    .from("questions")
    .select("*")
    .or(`created_by.is.null,created_by.eq.${teacherId}`)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Erro ao listar questões:", error);
    return json({ error: "Não foi possível carregar as questões." }, 500);
  }

  const questions = (rows ?? []) as QuestionRow[];
  const ids = questions.map((q) => q.id);

  const { data: answers, error: answerError } = ids.length
    ? await admin
      .from("question_answers")
      .select("question_id, answer_key, explanation")
      .in("question_id", ids)
    : { data: [], error: null };

  if (answerError) {
    console.error("Erro ao listar gabaritos:", answerError);
    return json({ error: "Não foi possível carregar as questões." }, 500);
  }

  const answerById = new Map(
    ((answers ?? []) as AnswerRow[]).map((a) => [a.question_id, a]),
  );

  let used: Set<string>;
  try {
    used = await usedIds(
      admin,
      questions.filter((q) => q.created_by === teacherId).map((q) => q.id),
    );
  } catch (e) {
    console.error("Erro ao consultar histórico:", e);
    return json({ error: "Não foi possível carregar as questões." }, 500);
  }

  // Oficiais inativas ficam de fora: não aparecem para ninguém.
  // Uma questão com dados estranhos não pode derrubar a lista inteira:
  // ela aparece com o problema descrito, para o professor corrigir.
  const items = questions
    .filter((q) => q.created_by === teacherId || q.is_active)
    .map((q) => {
      const full = fullQuestion(q, answerById.get(q.id));
      const mine = q.created_by === teacherId;
      let form: unknown = null;
      let problems: string[] = [];
      try {
        form = formFromQuestion(full);
        // O que falta para poder ativar (só faz sentido nas do professor).
        problems = mine ? validateQuestion({ ...full, is_active: true }) : [];
      } catch (e) {
        console.error("Questão com formato inesperado:", q.id, e);
        problems = ["os dados desta questão estão em um formato inesperado"];
      }
      return {
        id: q.id,
        origin: mine ? "mine" : "official",
        is_active: q.is_active,
        used: used.has(q.id),
        operation: q.operation,
        difficulty: q.difficulty,
        question_type: q.question_type,
        presentation: (q.content as { presentation?: string })?.presentation ?? "story",
        has_answer: answerById.has(q.id),
        prompt: q.prompt,
        updated_at: q.updated_at ?? q.created_at,
        created_at: q.created_at,
        form,
        problems,
      };
    });

  const mine = items.filter((q) => q.origin === "mine");
  return json({
    questions: items,
    // Resumo para o painel avisar quando o banco oficial não foi carregado.
    summary: {
      official_active: items.filter((q) => q.origin === "official").length,
      mine_total: mine.length,
      mine_active: mine.filter((q) => q.is_active).length,
      mine_drafts: mine.filter((q) => !q.is_active).length,
    },
  });
}

async function saveQuestion(
  admin: Admin,
  teacherId: string,
  body: Record<string, unknown>,
) {
  const activate = body.activate === true;
  const id = body.id === undefined || body.id === null ? null : body.id;

  if (!body.form || typeof body.form !== "object" || Array.isArray(body.form)) {
    return json({ error: "Envie os dados da questão." }, 400);
  }

  const q = questionFromForm(body.form, { isActive: activate });
  const problems = activate
    ? validateQuestion(q, { requireId: false })
    : validateDraft(q);

  if (problems.length) {
    return json({
      error: activate
        ? "A questão ainda não pode ser ativada."
        : "Não foi possível salvar o rascunho.",
      problems,
    }, 422);
  }

  const questionFields = {
    operation: q.operation,
    difficulty: q.difficulty,
    question_type: q.question_type,
    prompt: q.prompt,
    content: q.content,
    is_active: q.is_active,
    updated_at: new Date().toISOString(),
  };
  const answerFields = {
    answer_key: q.answer_key,
    explanation: q.explanation,
  };

  // ---------- Edição ----------
  if (id !== null) {
    const found = await ownQuestion(admin, id, teacherId);
    if (found.error) return found.error;

    try {
      if ((await usedIds(admin, [found.row.id])).size) {
        return json({
          error:
            "Esta questão já foi usada em partidas e não pode ser alterada. Desative-a e crie uma cópia.",
        }, 409);
      }
    } catch (e) {
      console.error("Erro ao consultar histórico:", e);
      return json({ error: "Não foi possível salvar a questão." }, 500);
    }

    const { error: updateError } = await admin
      .from("questions")
      .update(questionFields)
      .eq("id", found.row.id);

    if (updateError) {
      console.error("Erro ao atualizar questão:", updateError);
      return json({ error: "Não foi possível salvar a questão." }, 500);
    }

    const { error: answerError } = await admin
      .from("question_answers")
      .upsert({ question_id: found.row.id, ...answerFields });

    if (answerError) {
      console.error("Erro ao atualizar gabarito:", answerError);
      // Sem gabarito atualizado, a questão não pode ficar ativa.
      await admin.from("questions").update({ is_active: false }).eq("id", found.row.id);
      return json({ error: "Não foi possível salvar o gabarito da questão." }, 500);
    }

    return json({ ok: true, id: found.row.id, is_active: q.is_active });
  }

  // ---------- Criação ----------
  const { data: created, error: insertError } = await admin
    .from("questions")
    .insert({ ...questionFields, created_by: teacherId })
    .select("id")
    .single();

  if (insertError || !created) {
    console.error("Erro ao criar questão:", insertError);
    return json({ error: "Não foi possível criar a questão." }, 500);
  }

  const { error: answerError } = await admin
    .from("question_answers")
    .insert({ question_id: created.id, ...answerFields });

  if (answerError) {
    console.error("Erro ao salvar gabarito:", answerError);
    await admin.from("questions").delete().eq("id", created.id);
    return json({ error: "Não foi possível salvar o gabarito da questão." }, 500);
  }

  return json({ ok: true, id: created.id, is_active: q.is_active }, 201);
}

async function setActive(
  admin: Admin,
  teacherId: string,
  body: Record<string, unknown>,
) {
  if (typeof body.active !== "boolean") {
    return json({ error: "Informe se a questão deve ficar ativa." }, 400);
  }

  const found = await ownQuestion(admin, body.id, teacherId);
  if (found.error) return found.error;

  if (body.active) {
    const { data: answer, error } = await admin
      .from("question_answers")
      .select("question_id, answer_key, explanation")
      .eq("question_id", found.row.id)
      .maybeSingle();

    if (error) {
      console.error("Erro ao consultar gabarito:", error);
      return json({ error: "Não foi possível conferir a questão." }, 500);
    }

    const problems = validateQuestion({
      ...fullQuestion(found.row, answer ?? undefined),
      is_active: true,
    });

    if (problems.length) {
      return json({ error: "A questão ainda não pode ser ativada.", problems }, 422);
    }
  }

  const { error: updateError } = await admin
    .from("questions")
    .update({ is_active: body.active, updated_at: new Date().toISOString() })
    .eq("id", found.row.id);

  if (updateError) {
    console.error("Erro ao mudar status:", updateError);
    return json({ error: "Não foi possível mudar o status da questão." }, 500);
  }

  return json({ ok: true, id: found.row.id, is_active: body.active });
}

async function deleteQuestion(
  admin: Admin,
  teacherId: string,
  body: Record<string, unknown>,
) {
  const found = await ownQuestion(admin, body.id, teacherId);
  if (found.error) return found.error;

  if (found.row.is_active) {
    return json({ error: "Desative a questão antes de excluir." }, 409);
  }

  try {
    if ((await usedIds(admin, [found.row.id])).size) {
      return json({
        error: "Esta questão já foi usada em partidas. Ela fica guardada no histórico.",
      }, 409);
    }
  } catch (e) {
    console.error("Erro ao consultar histórico:", e);
    return json({ error: "Não foi possível excluir a questão." }, 500);
  }

  // O gabarito sai junto (on delete cascade).
  const { error } = await admin.from("questions").delete().eq("id", found.row.id);
  if (error) {
    console.error("Erro ao excluir questão:", error);
    return json({ error: "Não foi possível excluir a questão." }, 500);
  }

  return json({ ok: true, id: found.row.id });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return json({ error: "Método não permitido." }, 405);
    }

    let payload: unknown;
    try {
      payload = await req.json();
    } catch {
      return json({ error: "Envie os dados em formato JSON." }, 400);
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return json({ error: "Os dados enviados são inválidos." }, 400);
    }

    const userId = ctx.userClaims?.id;
    if (!userId) {
      return json({ error: "Faça login para acessar esta função." }, 401);
    }

    const admin = ctx.supabaseAdmin;

    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("role")
      .eq("user_id", userId)
      .maybeSingle();

    if (profileError) {
      console.error("Erro ao consultar perfil:", profileError);
      return json({ error: "Não foi possível validar o perfil." }, 500);
    }

    if (profile?.role !== "teacher") {
      return json({ error: "Esta função é exclusiva para professores." }, 403);
    }

    const body = payload as Record<string, unknown>;

    switch (body.action) {
      case "list":
        return await listQuestions(admin, userId);
      case "save":
        return await saveQuestion(admin, userId, body);
      case "set_active":
        return await setActive(admin, userId, body);
      case "delete":
        return await deleteQuestion(admin, userId, body);
      default:
        return json({ error: "Ação desconhecida." }, 400);
    }
  }),
};
