import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import { gradeAnswer, QUESTION_TYPES } from "../_shared/question-rules.js";

type SubmittedAnswer = {
  question_id: string;
  option_id: string;
};

type AnswerKey = Record<string, unknown>;

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status });
}

const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Tem de ser igual ao GAME_SIZE de src/lib/questions/api.ts
const ANSWERS_PER_ATTEMPT = 5;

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
    const operation = body.operation;
    const rawAnswers = body.answers;

    if (operation !== "multiplication" && operation !== "division") {
      return json({ error: "A operação informada é inválida." }, 400);
    }

    // Cada partida tem 5 perguntas (mesmo valor de GAME_SIZE no front-end).
    if (
      !Array.isArray(rawAnswers) ||
      rawAnswers.length !== ANSWERS_PER_ATTEMPT
    ) {
      return json(
        { error: `A partida deve conter ${ANSWERS_PER_ATTEMPT} respostas.` },
        400,
      );
    }

    const answers: SubmittedAnswer[] = [];

    for (const item of rawAnswers) {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        return json({ error: "Uma das respostas está inválida." }, 400);
      }

      const answer = item as Record<string, unknown>;

      if (
        typeof answer.question_id !== "string" ||
        !UUID.test(answer.question_id) ||
        typeof answer.option_id !== "string" ||
        answer.option_id.length < 1 ||
        answer.option_id.length > 80
      ) {
        return json({ error: "Uma das respostas está inválida." }, 400);
      }

      answers.push({
        question_id: answer.question_id,
        option_id: answer.option_id,
      });
    }

    const questionIds = answers.map((answer) => answer.question_id);

    if (new Set(questionIds).size !== questionIds.length) {
      return json({ error: "A partida contém questões repetidas." }, 400);
    }

    const userId = ctx.userClaims?.id;

    if (!userId) {
      return json({ error: "Faça login para salvar a partida." }, 401);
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

    if (profile?.role !== "student") {
      return json({ error: "Esta função é exclusiva para alunos." }, 403);
    }

    const { data: questions, error: questionsError } = await admin
      .from("questions")
      .select("id, operation, difficulty, question_type, content, created_by")
      .in("id", questionIds);

    if (questionsError) {
      console.error("Erro ao consultar questões:", questionsError);
      return json({ error: "Não foi possível consultar as questões." }, 500);
    }

    if (!questions || questions.length !== answers.length) {
      return json({ error: "Uma ou mais questões não foram encontradas." }, 400);
    }

    const questionById = new Map(questions.map((question) => [
      question.id,
      question,
    ]));

    // Questões criadas por professor só valem para os alunos vinculados a ele.
    // (is_active não é exigido: desativar vale para as PRÓXIMAS partidas.)
    const teacherIds = [
      ...new Set(
        questions
          .map((question) => question.created_by)
          .filter((id): id is string => typeof id === "string"),
      ),
    ];

    let linkedTeachers = new Set<string>();

    if (teacherIds.length) {
      const { data: links, error: linkError } = await admin
        .from("student_teacher_links")
        .select("teacher_id")
        .eq("student_id", userId)
        .in("teacher_id", teacherIds)
        .is("unlinked_at", null);

      if (linkError) {
        console.error("Erro ao consultar vínculo:", linkError);
        return json({ error: "Não foi possível consultar as questões." }, 500);
      }

      linkedTeachers = new Set((links ?? []).map((link) => link.teacher_id));
    }

    for (const answer of answers) {
      const question = questionById.get(answer.question_id);

      if (
        !question ||
        (question.created_by && !linkedTeachers.has(question.created_by)) ||
        question.operation !== operation ||
        !QUESTION_TYPES.includes(question.question_type)
      ) {
        return json(
          { error: "A partida contém uma questão inválida para essa operação." },
          400,
        );
      }

      // Confere só o formato da resposta (alternativa existente ou número digitado).
      // O gabarito é consultado depois.
      const formatOnly = gradeAnswer(
        question,
        { correct_option_id: "", check: { a: 1, b: 1, op: "*" } },
        answer.option_id,
      );

      if (!formatOnly.ok) {
        return json(
          { error: "Uma resposta não combina com a questão informada." },
          400,
        );
      }
    }

    const { data: answerRows, error: answerError } = await admin
      .from("question_answers")
      .select("question_id, answer_key")
      .in("question_id", questionIds);

    if (answerError) {
      console.error("Erro ao consultar gabaritos:", answerError);
      return json({ error: "Não foi possível calcular o resultado." }, 500);
    }

    if (!answerRows || answerRows.length !== answers.length) {
      return json({ error: "Falta o gabarito de uma ou mais questões." }, 500);
    }

    const keyByQuestionId = new Map(
      answerRows.map((row) => [
        row.question_id,
        row.answer_key as AnswerKey,
      ]),
    );

    let correctAnswers = 0;
    const answerHistory: {
      question_id: string;
      position: number;
      option_id: string;
      is_correct: boolean;
      operation: string;
      difficulty: string;
    }[] = [];

    for (const [index, answer] of answers.entries()) {
      const question = questionById.get(answer.question_id);

      if (!question) {
        return json(
          { error: "Uma ou mais questões não foram encontradas." },
          400,
        );
      }
      // Mesma correção do check-answer (question-rules.js).
      const graded = gradeAnswer(
        question,
        keyByQuestionId.get(answer.question_id),
        answer.option_id,
      );

      if (!graded.ok) {
        if (graded.reason === "invalid_key") {
          console.error("Formato inválido no gabarito.");
          return json({ error: "Os dados de uma questão estão incompletos." }, 500);
        }
        return json(
          { error: "Uma resposta não combina com a questão informada." },
          400,
        );
      }

      if (graded.correct) correctAnswers++;

      answerHistory.push({
        question_id: answer.question_id,
        position: index + 1,
        // Alternativa escolhida ou, nas perguntas de digitar, o número digitado.
        option_id: graded.answer,
        is_correct: graded.correct,
        operation: question.operation,
        difficulty: question.difficulty,
      });
    }

    const { data: attempt, error: insertError } = await admin
      .from("game_attempts")
      .insert({
        student_id: userId,
        operation,
        difficulty: "mixed",
        total_questions: answers.length,
        correct_answers: correctAnswers,
      })
      .select("id, completed_at")
      .single();

    if (insertError || !attempt) {
      console.error("Erro ao salvar partida:", insertError);
      return json({ error: "Não foi possível salvar a partida." }, 500);
    }

    // Histórico: quais questões caíram na partida. Isso também impede que uma
    // questão já usada seja apagada ou alterada pelo professor.
    const { error: historyError } = await admin
      .from("game_attempt_answers")
      .insert(
        answerHistory.map((row) => ({ attempt_id: attempt.id, ...row })),
      );

    if (historyError) {
      console.error("Erro ao salvar respostas da partida:", historyError);
      // Desfaz a partida para não ficar resultado sem histórico.
      await admin.from("game_attempts").delete().eq("id", attempt.id);
      return json({ error: "Não foi possível salvar a partida." }, 500);
    }

    return json({
      ok: true,
      attempt_id: attempt.id,
      total_questions: answers.length,
      correct_answers: correctAnswers,
      completed_at: attempt.completed_at,
    });
  }),
};