import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import { gradeAnswer } from "../_shared/question-rules.js";

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status });
}

const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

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

    if (
      !payload ||
      typeof payload !== "object" ||
      Array.isArray(payload)
    ) {
      return json({ error: "Os dados enviados são inválidos." }, 400);
    }

    const body = payload as Record<string, unknown>;
    const questionId =
      typeof body.question_id === "string" ? body.question_id : "";
    // option_id é a resposta do aluno: o id da alternativa escolhida ou,
    // nas perguntas de digitar, o número digitado (como texto).
    const rawAnswer = body.option_id ?? body.answer;
    const optionId =
      typeof rawAnswer === "string"
        ? rawAnswer
        : typeof rawAnswer === "number"
        ? String(rawAnswer)
        : "";

    if (!UUID.test(questionId)) {
      return json({ error: "A questão informada é inválida." }, 400);
    }

    if (optionId.trim().length < 1 || optionId.length > 80) {
      return json({ error: "A resposta informada é inválida." }, 400);
    }

    const userId = ctx.userClaims?.id;

    if (!userId) {
      return json({ error: "Faça login para responder." }, 401);
    }

    // O cliente administrativo é usado apenas nesta função de servidor.
    // Ele consulta tabelas que o navegador não pode acessar.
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

    if (profile?.role !== "student") {
      return json({ error: "Esta função é exclusiva para alunos." }, 403);
    }

    const { data: question, error: questionError } = await admin
      .from("questions")
      .select("question_type, content, created_by")
      .eq("id", questionId)
      .maybeSingle();

    if (questionError) {
      console.error("Erro ao consultar questão:", questionError);
      return json({ error: "Não foi possível consultar a questão." }, 500);
    }

    if (!question) {
      return json({ error: "Questão não encontrada." }, 404);
    }

    // Não exigimos is_active aqui: desativar uma questão vale para as PRÓXIMAS
    // partidas. Quem já está jogando consegue terminar a partida.
    // Questão criada por professor: só os alunos vinculados a ele podem responder.
    if (question.created_by) {
      const { data: link, error: linkError } = await admin
        .from("student_teacher_links")
        .select("id")
        .eq("student_id", userId)
        .eq("teacher_id", question.created_by)
        .is("unlinked_at", null)
        .maybeSingle();

      if (linkError) {
        console.error("Erro ao consultar vínculo:", linkError);
        return json({ error: "Não foi possível consultar a questão." }, 500);
      }

      if (!link) {
        return json({ error: "Questão não encontrada." }, 404);
      }
    }

    const { data: answer, error: answerError } = await admin
      .from("question_answers")
      .select("answer_key, explanation")
      .eq("question_id", questionId)
      .maybeSingle();

    if (answerError) {
      console.error("Erro ao consultar resposta:", answerError);
      return json({ error: "Não foi possível conferir a resposta." }, 500);
    }

    if (!answer) {
      return json({ error: "O gabarito da questão não foi encontrado." }, 500);
    }

    if (typeof answer.explanation !== "string") {
      console.error("Formato inválido na explicação da questão.");
      return json({ error: "Os dados da questão estão incompletos." }, 500);
    }

    // A correção é a mesma do submit-attempt e dos scripts (question-rules.js).
    const graded = gradeAnswer(question, answer.answer_key, optionId);

    if (!graded.ok) {
      if (graded.reason === "invalid_key") {
        console.error("Formato inválido no gabarito da questão.");
        return json({ error: "Os dados da questão estão incompletos." }, 500);
      }
      return json(
        {
          error: question.question_type === "numeric_input"
            ? "Digite só números."
            : "Essa alternativa não pertence à questão.",
        },
        400,
      );
    }

    return json({
      correct: graded.correct,
      explanation: answer.explanation,
      ...(graded.feedback ? { feedback: graded.feedback } : {}),
    });
  }),
};